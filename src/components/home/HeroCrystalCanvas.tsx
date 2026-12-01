"use client";

import { useEffect, useRef } from "react";

const VERT_SRC = `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FRAG_SRC = `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 outColor;

uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

// Sharp angular ridge noise
float ridgeNoise(vec2 p) {
  float sum = 0.0;
  float amp = 0.50;
  mat2 rot = mat2(0.84, 0.54, -0.54, 0.84);
  for (int i = 0; i < 4; i++) {
    float n = 1.0 - abs(noise2(p) * 2.0 - 1.0);
    sum += pow(n, 2.4) * amp;
    p = rot * p * 2.15 + vec2(3.7, 2.3);
    amp *= 0.44;
  }
  return sum;
}

mat2 rot2(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

// Faceted inverted diamond crystal prism matching ref-home-hero-clean-1440.png
float sdShard(vec3 p, vec3 b) {
  // Inverted wedge tapering cleanly down into the rock base
  float taper = clamp(0.76 + (p.y / max(b.y, 0.05)) * 0.48, 0.24, 1.32);
  vec3 q = vec3(abs(p.x) / taper, abs(p.y), abs(p.z) / taper) - b;
  float box = length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
  // Crisp angled crown bevel planes
  float crown = (p.y * 0.68 + abs(p.x) * 0.58 + abs(p.z) * 0.42) - b.y * 0.84;
  float shoulder = (p.y * 0.35 + (p.x * 0.72 - p.z * 0.36)) - b.y * 0.62;
  return max(box, max(crown, shoulder));
}

float mountainHeight(vec2 xz) {
  // Exact silhouette matching ref-home-hero-clean-1440.png:
  // Left shoulder crag -> central valley saddle -> towering central-right alpine summit -> right twin ridge
  float pLeft    = exp(-pow((xz.x + 0.78) / 0.28, 2.0)) * 0.28;
  float pLowMid  = exp(-pow((xz.x + 0.44) / 0.24, 2.0)) * 0.33;
  float pSaddle  = exp(-pow((xz.x + 0.08) / 0.22, 2.0)) * 0.20;
  float pMain    = exp(-pow((xz.x - 0.28) / 0.30, 2.0)) * 0.74;
  float pTwinR   = exp(-pow((xz.x - 0.66) / 0.26, 2.0)) * 0.52;
  float pFarR    = exp(-pow((xz.x - 1.02) / 0.26, 2.0)) * 0.24;

  // Sharp triangular crest shaping along Z and X
  float zEnv = exp(-pow((xz.y + 0.02) / 0.44, 2.0));
  float xEnv = smoothstep(1.38, 0.88, abs(xz.x));

  float ridgeProfile = (pLeft + pLowMid + pSaddle + pMain + pTwinR + pFarR) * zEnv * xEnv;
  float micro = ridgeNoise(xz * 3.8 + vec2(1.4, 0.7)) * 0.21 * zEnv * xEnv;
  // Wind-carved diagonal geological gullies swept down toward lower-left
  float gullies = (1.0 - abs(sin((xz.x * 11.0 + xz.y * 6.5) + micro * 7.5))) * 0.032 * smoothstep(0.05, 0.5, ridgeProfile);

  return ridgeProfile + micro + gullies - 0.16;
}

vec2 mapScene(vec3 p) {
  float h = mountainHeight(p.xz);
  float dRock = (p.y - h) * 0.62;

  // Crystal 1: Upright crisp left crystal emerging from left shoulder (x ≈ -0.68)
  vec3 p1 = p - vec3(-0.66, 0.11, 0.14);
  p1.xy *= rot2(-0.10);
  p1.xz *= rot2(0.45);
  float c1 = sdShard(p1, vec3(0.075, 0.125, 0.07));

  // Crystal 2: Hero large inverted diamond shard wedged in central saddle (x ≈ -0.10), tilted -28deg
  vec3 p2 = p - vec3(-0.08, 0.21, 0.16);
  p2.xy *= rot2(-0.46);
  p2.yz *= rot2(0.20);
  p2.xz *= rot2(-0.34);
  float c2 = sdShard(p2, vec3(0.135, 0.195, 0.115));

  float dCrystal = min(c1, c2);
  if (dCrystal < dRock) {
    return vec2(dCrystal, 2.0);
  }
  return vec2(dRock, 1.0);
}

vec3 calcNormal(vec3 p) {
  vec2 e = vec2(0.005, 0.0);
  return normalize(vec3(
    mapScene(p + e.xyy).x - mapScene(p - e.xyy).x,
    mapScene(p + e.yxy).x - mapScene(p - e.yxy).x,
    mapScene(p + e.yyx).x - mapScene(p - e.yyx).x
  ));
}

float bayer4(vec2 fragCoord) {
  int x = int(mod(fragCoord.x, 4.0));
  int y = int(mod(fragCoord.y, 4.0));
  int idx = x + y * 4;
  float m[16] = float[16](
     0.0,  8.0,  2.0, 10.0,
    12.0,  4.0, 14.0,  6.0,
     3.0, 11.0,  1.0,  9.0,
    15.0,  7.0, 13.0,  5.0
  );
  return (m[idx] + 0.5) / 16.0;
}

void main() {
  vec2 uv = (v_uv - 0.5) * vec2(u_res.x / u_res.y, 1.0);

  float aspect = u_res.x / max(u_res.y, 1.0);
  float camZ = aspect < 1.3 ? 2.5 : 2.95;
  vec3 ro = vec3(u_mouse.x * 0.045, 0.44 + u_mouse.y * 0.02, camZ);
  vec3 target = vec3(0.02, 0.20, 0.0);
  vec3 fw = normalize(target - ro);
  vec3 rt = normalize(cross(fw, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(rt, fw);
  vec3 rd = normalize(fw * 1.56 + rt * uv.x + up * uv.y);

  float t = 0.5;
  float matId = 0.0;
  bool hit = false;
  float minDist = 10.0;
  for (int i = 0; i < 72; i++) {
    vec3 p = ro + rd * t;
    vec2 res = mapScene(p);
    minDist = min(minDist, res.x);
    if (res.x < 0.004) {
      hit = true;
      matId = res.y;
      break;
    }
    t += res.x;
    if (t > 5.4) break;
  }

  // Subtle dithered atmospheric pixel-dust halo near silhouette
  if (!hit) {
    float sideFade = smoothstep(0.08, 0.24, v_uv.x) * smoothstep(0.92, 0.76, v_uv.x);
    float dustMask = smoothstep(0.055, 0.005, minDist) * smoothstep(0.18, 0.40, v_uv.y) * sideFade;
    float particleChance = hash21(floor(gl_FragCoord.xy));
    if (dustMask > 0.08 && particleChance > (1.0 - dustMask * 0.12)) {
      outColor = vec4(0.32, 0.33, 0.38, 0.40);
      return;
    }
    outColor = vec4(0.0);
    return;
  }

  vec3 pos = ro + rd * t;
  vec3 n = calcNormal(pos);
  vec3 v = -rd;

  float drift = sin(u_time * 0.38) * 0.07;
  // Balanced top-right + slight front key light to sculpt BOTH right summit ridge and left rock facets
  vec3 lKey = normalize(vec3(0.32 + drift, 0.92, 0.48));
  vec3 lRim = normalize(vec3(-0.35, 0.90, -0.35));

  float diff = max(dot(n, lKey), 0.0);
  float rim  = pow(1.0 - max(dot(n, v), 0.0), 3.0);
  float ridgeCrest = pow(max(dot(n, vec3(0.0, 1.0, 0.0)), 0.0), 2.5);
  vec3 halfDir = normalize(lKey + v);
  float spec = pow(max(dot(n, halfDir), 0.0), 36.0);

  vec3 col = vec3(0.0);
  float lum = 0.0;

  if (matId < 1.5) {
    // High-detail fine silver-white ridge striations over deep obsidian basalt
    float striation = pow(ridgeNoise(pos.xz * 12.0 + vec2(pos.y * 4.5, -pos.x * 2.0)), 1.6);
    float facetLit = pow(diff, 2.2) * 0.55 + rim * 0.32 + spec * 0.85;
    float silverMask = clamp(facetLit * (0.45 + striation * 0.95) - ridgeCrest * 0.12, 0.0, 1.0);
    vec3 obsidian = vec3(0.065, 0.068, 0.076);
    vec3 charcoal = vec3(0.24, 0.25, 0.28);
    vec3 silver = vec3(0.90, 0.92, 0.98);
    col = mix(obsidian, mix(charcoal, silver, smoothstep(0.45, 0.92, silverMask)), silverMask);
    lum = mix(0.06, 0.78, silverMask);
  } else {
    // Luminous faceted quartz diamond crystal: icy white core + violet/cyan + coral-amber edge bevels
    float nDiff = length(calcNormal(pos + vec3(0.015, 0.015, 0.0)) - n);
    float facetPattern = ridgeNoise(pos.xy * 18.0 + pos.zy * 14.0);
    float coreBright = smoothstep(0.15, 0.95, max(dot(n, v), 0.0) * 0.7 + facetPattern * 0.65);
    float edgeGlow = smoothstep(0.18, 0.72, nDiff * 1.45 + rim * 0.9 + spec * 1.0);

    float wave = fract(pos.x * 3.5 + pos.y * 4.0 + facetPattern * 0.5 + u_time * 0.06);
    vec3 violet = vec3(0.62, 0.48, 1.0);
    vec3 iceCyan = vec3(0.68, 0.88, 1.0);
    vec3 coralPeach = vec3(1.0, 0.62, 0.52);

    vec3 prism = wave < 0.45
      ? mix(violet, iceCyan, wave / 0.45)
      : mix(iceCyan, coralPeach, (wave - 0.45) / 0.55);

    vec3 coreColor = mix(vec3(0.24, 0.20, 0.36), vec3(0.96, 0.95, 1.0), coreBright);
    col = mix(coreColor, mix(prism, vec3(1.0, 0.97, 0.99), clamp(spec + rim * 0.5, 0.0, 1.0)), clamp(edgeGlow * 0.85 + 0.25, 0.0, 1.0));
    lum = clamp(0.38 + coreBright * 0.42 + edgeGlow * 0.35, 0.0, 1.0);
  }

  // Clean atmospheric fade into #171719
  float bottomFade = smoothstep(0.12, 0.38, v_uv.y);
  float sideFade = smoothstep(0.06, 0.19, v_uv.x) * smoothstep(0.94, 0.81, v_uv.x);
  float topFade = smoothstep(0.98, 0.88, v_uv.y);
  float mask = bottomFade * sideFade * topFade;

  // Ordered 4x4 Bayer dither quantization (4 levels) for crisp fine pixel stipple
  float dither = bayer4(gl_FragCoord.xy);
  float grain = (hash21(gl_FragCoord.xy) - 0.5) * 0.04;
  float levels = 4.0;
  float q = floor(clamp(lum * 0.96 + grain, 0.0, 0.999) * levels + dither) / levels;

  float alpha = mask * smoothstep(0.02, 0.16, q + (matId > 1.5 ? 0.48 : 0.22));
  vec3 finalCol = mix(vec3(0.09, 0.09, 0.10), col, clamp(q * 0.92 + (matId > 1.5 ? 0.28 : 0.10), 0.0, 1.0));

  outColor = vec4(finalCol * alpha, alpha);
}`;

export function HeroCrystalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const width = 480;
    const height = 236;
    canvas.width = width;
    canvas.height = height;

    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        targetMouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        targetMouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      }
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const gl = canvas.getContext("webgl2", {
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
      premultipliedAlpha: true,
    });

    if (gl) {
      const compile = (type: number, src: string) => {
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          gl.deleteShader(shader);
          return null;
        }
        return shader;
      };

      const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
      const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
      const prog = gl.createProgram();

      if (vs && fs && prog) {
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);

        if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
          const buf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, buf);
          gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
            gl.STATIC_DRAW
          );

          const posLoc = gl.getAttribLocation(prog, "a_pos");
          const resLoc = gl.getUniformLocation(prog, "u_res");
          const timeLoc = gl.getUniformLocation(prog, "u_time");
          const mouseLoc = gl.getUniformLocation(prog, "u_mouse");

          gl.useProgram(prog);
          gl.enableVertexAttribArray(posLoc);
          gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
          gl.viewport(0, 0, width, height);
          gl.clearColor(0, 0, 0, 0);

          let rafId = 0;
          const start = performance.now();

          const render = (now: number) => {
            mouseX += (targetMouseX - mouseX) * 0.06;
            mouseY += (targetMouseY - mouseY) * 0.06;

            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.uniform2f(resLoc, width, height);
            gl.uniform1f(timeLoc, prefersReducedMotion ? 0 : (now - start) * 0.001);
            gl.uniform2f(mouseLoc, mouseX, mouseY);
            gl.drawArrays(gl.TRIANGLES, 0, 6);

            if (!prefersReducedMotion) {
              rafId = requestAnimationFrame(render);
            }
          };

          rafId = requestAnimationFrame(render);

          return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener("pointermove", onPointerMove);
            gl.deleteBuffer(buf);
            gl.deleteProgram(prog);
            gl.deleteShader(vs);
            gl.deleteShader(fs);
          };
        }
      }
    }

    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, width, height);
      const grad = ctx.createLinearGradient(0, 40, 0, height);
      grad.addColorStop(0, "rgba(180, 180, 195, 0.7)");
      grad.addColorStop(0.5, "rgba(28, 28, 34, 0.9)");
      grad.addColorStop(1, "rgba(23, 23, 25, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(60, height);
      ctx.lineTo(145, 130);
      ctx.lineTo(205, 155);
      ctx.lineTo(295, 58);
      ctx.lineTo(355, 92);
      ctx.lineTo(430, height);
      ctx.closePath();
      ctx.fill();
    }

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ imageRendering: "pixelated" }}
      className="pointer-events-none h-full w-full object-contain"
    />
  );
}
