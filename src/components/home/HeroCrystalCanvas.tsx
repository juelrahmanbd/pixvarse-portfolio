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

float ridgeNoise(vec2 p) {
  float sum = 0.0;
  float amp = 0.54;
  mat2 rot = mat2(0.82, 0.57, -0.57, 0.82);
  for (int i = 0; i < 4; i++) {
    float n = 1.0 - abs(noise2(p) * 2.0 - 1.0);
    sum += pow(n, 2.35) * amp;
    p = rot * p * 2.15 + vec2(4.2, 1.9);
    amp *= 0.45;
  }
  return sum;
}

mat2 rot2(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

// Sharp angular planar-cut quartz crystal monolith SDF (straight polygonal facets)
float sdCrystalPrism(vec3 p, vec3 b) {
  vec3 ap = abs(p);
  // Crisp flat prism core with slanted chamfered crown & tapered base wedge
  float box = max(ap.x - b.x, max(ap.y - b.y, ap.z - b.z));
  float crown = (p.y * 0.62 + ap.x * 0.55 + ap.z * 0.42) - b.y * 0.92;
  float bevelX = (ap.x * 0.82 + ap.z * 0.58) - b.x * 1.12;
  float wedge = (-p.y * 0.35 + ap.x * 0.88) - b.x * 1.05;
  return max(max(box, crown), max(bevelX, wedge));
}

float mountainHeight(vec2 xz) {
  // Asymmetric alpine ridge matching live reference composition:
  // Left shoulder (c1) -> valley saddle (c2) -> soaring central-right peak -> right shoulder ridge (c3)
  float pFarL  = exp(-pow((xz.x + 1.12) / 0.28, 2.0)) * 0.22;
  float pLeft  = exp(-pow((xz.x + 0.54) / 0.26, 2.0)) * 0.38;
  float pMain  = exp(-pow((xz.x - 0.28) / 0.30, 2.0)) * 0.74;
  float pTwin  = exp(-pow((xz.x - 0.72) / 0.27, 2.0)) * 0.54;
  float pRight = exp(-pow((xz.x - 1.16) / 0.28, 2.0)) * 0.24;

  float zEnv = exp(-pow(xz.y / 0.48, 2.0));
  float xEnv = smoothstep(1.58, 0.92, abs(xz.x));

  float macro = (pFarL + pLeft + pMain + pTwin + pRight) * zEnv * xEnv;
  float detail = ridgeNoise(xz * 3.9 + vec2(2.4, 1.1)) * 0.24 * zEnv * xEnv;
  float ridges = ridgeNoise(vec2(xz.x * 7.8 - xz.y * 3.4, xz.y * 6.2 + xz.x * 2.5)) * 0.08 * macro;

  return macro + detail + ridges - 0.16;
}

vec2 mapScene(vec3 p) {
  float h = mountainHeight(p.xz);
  float dRock = (p.y - h) * 0.62;

  // Crystal 1 (Left under Pill 1): sharp tall prism jutting out of left crag
  vec3 p1 = p - vec3(-0.84, 0.16, 0.14);
  p1.xy *= rot2(-0.18);
  p1.xz *= rot2(0.45);
  float c1 = sdCrystalPrism(p1, vec3(0.115, 0.20, 0.105));

  // Crystal 2 (Center under Pill 2): bold tilted angular diamond quartz in saddle
  vec3 p2 = p - vec3(-0.14, 0.30, 0.18);
  p2.xy *= rot2(0.56);
  p2.yz *= rot2(-0.22);
  p2.xz *= rot2(-0.34);
  float c2 = sdCrystalPrism(p2, vec3(0.17, 0.23, 0.145));

  // Crystal 3 (Right under Pill 3): right shoulder crystalline block
  vec3 p3 = p - vec3(0.60, 0.36, 0.16);
  p3.xy *= rot2(-0.32);
  p3.yz *= rot2(0.18);
  p3.xz *= rot2(0.28);
  float c3 = sdCrystalPrism(p3, vec3(0.18, 0.23, 0.15));

  float dCrystal = min(c1, min(c2, c3));
  if (dCrystal < dRock) {
    return vec2(dCrystal, 2.0);
  }
  return vec2(dRock, 1.0);
}

vec3 calcNormal(vec3 p) {
  vec2 e = vec2(0.0045, 0.0);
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
  float camZ = aspect < 1.3 ? 2.5 : 2.98;
  vec3 ro = vec3(u_mouse.x * 0.045, 0.44 + u_mouse.y * 0.02, camZ);
  vec3 target = vec3(0.0, 0.21, 0.0);
  vec3 fw = normalize(target - ro);
  vec3 rt = normalize(cross(fw, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(rt, fw);
  vec3 rd = normalize(fw * 1.56 + rt * uv.x + up * uv.y);

  float t = 0.5;
  float matId = 0.0;
  bool hit = false;
  float minDist = 10.0;
  for (int i = 0; i < 74; i++) {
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

  // Diagonal glowing reference ray passing behind ridge + atmospheric pixel scatter
  if (!hit) {
    float sideFade = smoothstep(0.06, 0.22, v_uv.x) * smoothstep(0.94, 0.78, v_uv.x);
    float rayY = 0.36 + (v_uv.x - 0.14) * 0.56;
    float rayDist = abs(v_uv.y - rayY);
    float rayBand = exp(-rayDist * 95.0) * sideFade * smoothstep(0.28, 0.85, 1.0 - abs(v_uv.x - 0.52));

    float dustMask = smoothstep(0.055, 0.004, minDist) * smoothstep(0.16, 0.38, v_uv.y) * sideFade;
    float pxHash = hash21(floor(gl_FragCoord.xy));

    if (rayBand > 0.12 && pxHash < rayBand * 0.85) {
      vec3 beamCol = v_uv.x < 0.35
        ? vec3(0.85, 0.42, 0.25)
        : v_uv.x < 0.65
        ? vec3(0.45, 0.52, 1.0)
        : vec3(0.85, 0.62, 0.75);
      outColor = vec4(beamCol * rayBand, rayBand * 0.8);
      return;
    }

    if (dustMask > 0.06 && pxHash > (1.0 - dustMask * 0.16)) {
      outColor = vec4(0.35, 0.36, 0.44, 0.45);
      return;
    }
    outColor = vec4(0.0);
    return;
  }

  vec3 pos = ro + rd * t;
  vec3 n = calcNormal(pos);
  vec3 v = -rd;

  float drift = sin(u_time * 0.38) * 0.06;
  vec3 lKey = normalize(vec3(0.30 + drift, 0.92, 0.45));

  float diff = max(dot(n, lKey), 0.0);
  float rim  = pow(1.0 - max(dot(n, v), 0.0), 3.2);
  vec3 halfDir = normalize(lKey + v);
  float spec = pow(max(dot(n, halfDir), 0.0), 38.0);

  vec3 col = vec3(0.0);
  float lum = 0.0;

  if (matId < 1.5) {
    // Deep obsidian alpine basalt with crisp wind-swept silver summit striations
    float striation = pow(ridgeNoise(pos.xz * 12.5 + vec2(pos.y * 4.5, -pos.x * 2.0)), 1.65);
    float facetLit = pow(diff, 2.35) * 0.52 + rim * 0.35 + spec * 0.90;
    float silverMask = clamp(facetLit * (0.42 + striation * 1.0), 0.0, 1.0);
    vec3 obsidian = vec3(0.06, 0.063, 0.072);
    vec3 charcoal = vec3(0.22, 0.23, 0.27);
    vec3 silver = vec3(0.92, 0.94, 1.0);
    col = mix(obsidian, mix(charcoal, silver, smoothstep(0.45, 0.90, silverMask)), silverMask);
    lum = mix(0.05, 0.80, silverMask);
  } else {
    // Sharp angular quartz prism: dark smoky glass interior + icy white & iridescent violet/coral bevel edges
    float nDiff = length(calcNormal(pos + vec3(0.014, 0.014, 0.0)) - n);
    float ridgeBevel = smoothstep(0.14, 0.55, nDiff * 1.85 + rim * 0.85 + spec * 1.05);
    float facetStreak = ridgeNoise(pos.xy * 11.0 + pos.zy * 9.0);
    float innerFlare = smoothstep(0.58, 0.94, facetStreak * 0.8 + diff * 0.35);

    float colorBand = fract(pos.x * 1.6 + pos.y * 2.8 + u_time * 0.04);
    vec3 violet = vec3(0.62, 0.48, 1.0);
    vec3 iceCyan = vec3(0.75, 0.90, 1.0);
    vec3 hotCoral = vec3(1.0, 0.58, 0.42);

    vec3 prismHue = colorBand < 0.45
      ? mix(violet, iceCyan, colorBand / 0.45)
      : mix(iceCyan, hotCoral, (colorBand - 0.45) / 0.55);

    // Smoky dark obsidian core so crystals look crystalline & translucent instead of pastel lumps
    vec3 smokedInterior = mix(vec3(0.08, 0.08, 0.14), vec3(0.52, 0.48, 0.78), innerFlare * 0.7);
    vec3 brightEdge = mix(prismHue, vec3(1.0, 0.98, 1.0), clamp(spec * 0.9 + rim * 0.55, 0.0, 1.0));
    col = mix(smokedInterior, brightEdge, clamp(ridgeBevel + innerFlare * 0.35, 0.0, 1.0));
    lum = clamp(0.12 + innerFlare * 0.32 + ridgeBevel * 0.88, 0.0, 1.0);
  }

  float bottomFade = smoothstep(0.11, 0.36, v_uv.y);
  float sideFade = smoothstep(0.05, 0.17, v_uv.x) * smoothstep(0.95, 0.83, v_uv.x);
  float topFade = smoothstep(0.98, 0.88, v_uv.y);
  float mask = bottomFade * sideFade * topFade;

  float dither = bayer4(gl_FragCoord.xy);
  float grain = (hash21(gl_FragCoord.xy) - 0.5) * 0.04;
  float levels = 4.0;
  float q = floor(clamp(lum * 0.98 + grain, 0.0, 0.999) * levels + dither) / levels;

  float alpha = mask * smoothstep(0.02, 0.16, q + (matId > 1.5 ? 0.32 : 0.22));
  vec3 finalCol = mix(vec3(0.09, 0.09, 0.10), col, clamp(q * 0.94 + (matId > 1.5 ? 0.22 : 0.10), 0.0, 1.0));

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
