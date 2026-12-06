import{b as J}from"./shader-gradient.CE1njlZ9.js?dpl=dpl_AfqEcNpFnMW2RJ6CfsLMw7vWFZfM";function Q(t,u,g,e){const p=(f,o,i)=>3*f*i*(1-i)**2+3*o*i*i*(1-i)+i**3,l=(f,o,i)=>3*f*(1-i)**2+6*(o-f)*i*(1-i)+3*(1-o)*i*i;return f=>{if(f<=0||f>=1)return Math.min(Math.max(f,0),1);let o=f;for(let i=0;i<8;i++){const c=l(t,g,o);if(Math.abs(c)<1e-6)break;o-=(p(t,g,o)-f)/c}return p(u,e,Math.min(Math.max(o,0),1))}}const j=30,ee=562,r={drive:1200,ease:[.13,0,0,.99],drift:.45,dissolve:.5,hoverYaw:.28,hoverPitch:.2,hoverLerp:.08,pixel:3,levels:4,gain:1.15,glass:"#09080f",lilac:"#8578eb",white:"#f7f2ff",bandA:"#ff7333",bandB:"#5973ff",lineStrength:.26,lineWidth:.29,twin:.45,glint:1.1,glintSharpness:56},_=t=>{const u=parseInt(t.replace("#","").padEnd(6,"0").slice(0,6),16)||0;return[(u>>16&255)/255,(u>>8&255)/255,(u&255)/255]},s=128,te=92,b=12,oe=`
  attribute vec2 aPosition;
  void main() { gl_Position = vec4(aPosition, 0.0, 1.0); }
`,ie=`
  precision highp float;
  uniform sampler2D uAtlas;
  uniform float uCount;
  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uFrom;
  uniform float uTo;
  uniform float uMix;     // eased progress of the half turn, also its angle in half turns: 0 = old icon facing front, 1 = new icon facing front; may start below 0 after an interrupted turn
  uniform float uDir;     // +1 or -1: which way this half turn goes; alternates with every step change
  uniform float uDrift;   // radians of drift within the current step (follows the step timer)
  uniform float uStill;   // 1 = reduced motion
  uniform vec2 uHover;     // mouse hover rotation in radians: x = turn left/right, y = tilt up/down
  uniform float uDissolve; // break-up strength at the swap (tune.dissolve)
  uniform float uCellPx;   // dither cell in canvas px (tune.pixel)
  uniform float uLevels;   // tone steps per channel (tune.levels)
  uniform float uGain;     // exposure before dithering (tune.gain)
  uniform vec3 uGlass;     // colours (tune.glass, lilac, white, bandA, bandB)
  uniform vec3 uLilac;
  uniform vec3 uWhite;
  uniform vec3 uBandA;
  uniform vec3 uBandB;
  uniform vec4 uGleam;     // line strength, line width, twin line, unused
  uniform vec2 uGlint;     // glint strength, sharpness
  ${J}

  const float SIZE = 2.7;        // width of one atlas cell in scene units; the icon spans about -1..1
  const float DEPTH = 0.2;       // half thickness of the extruded icon
  const float BEVEL = 0.02;      // rounding of its edges, which is what catches the rim light
  // Atlas distance (0..1, 0.5 on the stroke edge) to scene units.
  const float FIELD_SCALE = ${(2*b*2.7/s).toFixed(4)};

  float gMorph;
  float gFlat; // distance to the stroke edge in the icon's plane, at the last sampled point

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }

  float iconField(vec2 uv, float index) {
    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return 0.0;
    return texture2D(uAtlas, vec2((index + uv.x) / uCount, uv.y)).r;
  }
  // Signed distance to the extruded icon (negative inside). q is in the icon's own space.
  float solid(vec3 q) {
    vec2 uv = vec2(q.x, -q.y) / SIZE + 0.5;
    // While morphing, the strokes ripple a little so the change reads as flowing, not fading.
    uv += vec2(sin(uv.y * 14.0 + uTime * 3.0), cos(uv.x * 12.0 - uTime * 2.4)) * 0.018 * gMorph * (1.0 - gMorph) * 4.0;
    float flat2d = (0.5 - mix(iconField(uv, uFrom), iconField(uv, uTo), gMorph)) * FIELD_SCALE;
    gFlat = flat2d;
    vec2 w = vec2(flat2d, abs(q.z) - DEPTH) + BEVEL;
    return min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - BEVEL;
  }
  vec3 normalAt(vec3 q) {
    vec2 e = vec2(1.0, -1.0) * 0.03; // wide enough to smooth the field's pixel steps on the side walls
    return normalize(e.xyy * solid(q + e.xyy) + e.yyx * solid(q + e.yyx) + e.yxy * solid(q + e.yxy) + e.xxx * solid(q + e.xxx));
  }
  // Rotate a world vector into the icon's space: nod around X, then turn around Y.
  vec3 toIcon(vec3 v, float angle, float tilt) {
    float ct = cos(tilt), st = sin(tilt), ca = cos(angle), sa = sin(angle);
    v = vec3(v.x, ct * v.y - st * v.z, st * v.y + ct * v.z);
    return vec3(ca * v.x - sa * v.z, v.y, sa * v.x + ca * v.z);
  }

  void main() {
    // The canvas has one pixel per CSS pixel; the picture is built from CELL-sized dither cells, so a cell
    // can shrink inside its own square while it travels.
    vec2 cell = floor(gl_FragCoord.xy / uCellPx);
    vec2 p = ((cell + 0.5) * uCellPx - 0.5 * uResolution) / min(uResolution.x, uResolution.y) * 2.0;

    // Step change: the icon makes a half turn. Through the first quarter turn the old icon loosens into
    // gray pixels; edge-on, the shape is swapped; through the second quarter turn the pixels close up into
    // the new icon and its colour returns. Turning on from -90 degrees after the swap means the new icon
    // ends facing the front, while the whole thing reads as one continuous 180 degree turn.
    // uMix comes from the eased tween (see tune.drive / tune.ease).
    float flip = uDir * (3.1416 * uMix - 3.1416 * step(0.5, uMix));
    gMorph = step(0.5, uMix);
    // Gentle: at most uDissolve of the full break-up, strongest at the swap, none when facing front.
    float wave = abs(sin(3.1416 * uMix));

    // Neighbouring cells share speed and timing (smooth noise, with only a little per-cell variation), so the
    // icon comes apart in flowing clumps and wisps, not as salt-and-pepper squares.
    float speed = mix(noise(cell * 0.07 + 3.0), hash(cell), 0.2);
    // (A cell only reaches its full travel at the very peak, so no group of cells sits still there.)
    float lag = 0.3 * noise(cell * 0.05 + 9.0);
    // Each cell's peak break-up (none for cells whose lag exceeds uDissolve), reached at the swap. The power
    // gives later cells a later start and an earlier settle, but every cell settles exactly when the turn
    // ends, so the pixels and the grey tint keep closing in until the ease reaches 1.
    float peak = clamp((uDissolve - lag) / (1.0 - lag), 0.0, 1.0);
    float local = peak * pow(wave, 1.0 + 6.0 * lag);
    // A travelling piece becomes a soft round dot inside its cell and fades; clumps thin out gradually,
    // more so far from the icon. Everything here is a soft fade: nothing switches on or off.
    vec2 inCell = fract(gl_FragCoord.xy / uCellPx) - 0.5;
    float rounded = 0.0;            // pieces stay square and (almost) full size during the turn
    float shape = mix(max(abs(inCell.x), abs(inCell.y)) * 2.0, length(inCell) * 2.0, rounded);
    float size = 1.0 - 0.08 * local;
    float opacity = 1.0 - smoothstep(size - 0.4 * rounded, size + 0.001, shape);
    float thinning = mix(noise(cell * 0.11 + 13.0), hash(cell + 13.0), 0.3);
    opacity *= 1.0 - smoothstep(thinning - 0.2, thinning + 0.2, local * 0.8) * smoothstep(0.0, 0.12, local);
    opacity *= 1.0 - smoothstep(0.45, 0.9, length(p)) * smoothstep(0.0, 0.15, local);
    opacity *= 1.0 - 0.38 * local;
    if (opacity < 0.01) { gl_FragColor = vec4(0.0); return; }
    // Outward from where the icon was, each piece its own distance, with a slight swirl and scatter.
    float swirl = local * (speed - 0.5) * 0.5;
    p = mat2(cos(swirl), -sin(swirl), sin(swirl), cos(swirl)) * p;
    p /= 1.0 + local * (0.06 + 0.5 * speed);
    p += (vec2(noise(cell * 0.09 + 3.1), noise(cell * 0.09 + 7.3)) - 0.5) * local * local * 0.3;
    // The half turn is added on top of the step's drift.
    float angle = mix(uDrift, 0.3, uStill) + flip + uHover.x;
    float tilt = 0.1 + uHover.y;

    vec3 ro = toIcon(vec3(0.0, 0.0, 3.0), angle, tilt);
    vec3 rd = toIcon(normalize(vec3(p, -2.2)), angle, tilt);
    // The light stays put in the world, so glints travel over the icon as it turns.
    vec3 key = toIcon(normalize(vec3(-0.5, 0.75, 0.6)), angle, tilt);

    float t = 1.5;
    float d = 1.0;
    for (int i = 0; i < 56; i++) {
      d = solid(ro + rd * t);
      if (d < 0.004 || t > 4.6) break;
      t += max(d, 0.006) * 0.9;
    }
    if (d >= 0.004) { gl_FragColor = vec4(0.0); return; }

    vec3 q = ro + rd * t;
    vec3 n = normalAt(q);
    solid(q);
    // 1 right at the stroke's edge on a face, fading towards the middle of the stroke.
    float rim = 1.0 - smoothstep(0.0, 0.07, -gFlat);
    float facing = max(dot(n, -rd), 0.0);
    float diffuse = max(dot(n, key), 0.0);
    vec3 refl = reflect(rd, n);

    // The hero's diamonds: almost black glass, broken up inside by streaky reflections, with white edges
    // and a strong orange-to-blue band of colour on some faces. Little flat lilac anywhere.
    vec3 lilac = uLilac;
    vec3 white = uWhite;
    float faces = abs(n.z);                            // 1 on the front and back, 0 on the extruded sides
    vec3 color = uGlass;

    // Inside the glass: long diagonal reflections that shift as the icon turns.
    vec2 grain = vec2(q.x + q.y, q.y - q.x) * 0.7 * vec2(3.0, 11.0) + n.xy * 4.0 + refl.xy * 2.0;
    float inner = noise(grain) * noise(grain * 2.3 + 5.0);
    float fleck = smoothstep(0.26, 0.58, inner);
    color += fleck * faces * mix(lilac, white, fleck) * 0.8;
    // Angular shards, as on the crystals' faces.
    float shard = hash(floor(vec2(q.x + q.y * 0.55, q.y - q.x * 0.35) * 4.5 + n.xy * 2.0));
    color += shard * shard * 0.14 * faces * lilac;

    // Edges and lit sides go straight to white, with only a thin lilac step before it.
    float glow = pow(1.0 - facing, 2.5) * 0.8 + (1.0 - faces) * (0.05 + 0.95 * diffuse) + rim * faces * (0.6 + 0.4 * diffuse);
    color = mix(color, lilac, smoothstep(0.12, 0.5, glow) * 0.8);
    color = mix(color, white, smoothstep(0.4, 0.9, glow));

    // The colour band: orange with blue right beside it.
    float band = refl.y * 5.0 + refl.x * 3.0 + q.y * 2.2 + q.x * 1.5;
    color += (uBandA * smoothstep(0.8, 0.97, sin(band)) * 0.8 + uBandB * smoothstep(0.8, 0.97, sin(band + 0.55)) * 0.6) * (0.45 + fleck + glow);
    color += pow(max(dot(refl, key), 0.0), uGlint.y) * white * uGlint.x;
    // The glow is a thin shimmering line, not a wash: its position comes from the camera direction in the
    // icon's space (one value for the whole icon), so facing the camera it is a line through the middle and
    // it slides across as the icon turns. (Placing it by the per-pixel reflection made the whole front face
    // light up white when facing the camera.) A fainter twin line follows it. Both are a white gleam.
    vec3 view = normalize(ro);
    float offset = view.x * 5.0 + view.y * 3.0;
    float across = q.x + q.y * 0.6 - offset;
    float line = exp(-pow(across / uGleam.y, 2.0)) + uGleam.z * exp(-pow((across - 0.32) / (uGleam.y * 0.5), 2.0));
    color += line * white * uGleam.x * (0.4 + 0.6 * faces);

    // In transit a piece is plain graphite: it loses the diamond's colour and shine, and gets them back
    // as it settles into the new icon.
    color = mix(color, vec3(dot(color, vec3(0.299, 0.587, 0.114)) * 0.7 + 0.06), smoothstep(0.0, 0.3, local));

    // Same dither as the hero, with the same floor: the darkest glass equals the page background.
    vec3 ink = max(floor(clamp(color * uGain, 0.0, 1.0) * uLevels + bayer8(cell)) / uLevels, vec3(0.090, 0.090, 0.098));
    gl_FragColor = vec4(ink * opacity, opacity);
  }
`;async function ne(t){const u=document.createElement("canvas");u.width=u.height=s;const g=u.getContext("2d",{willReadFrequently:!0}),e=new Uint8Array(t.length*s*s*4),p=async(l,f)=>{const o=getComputedStyle(l,f),i=o.content.replace(/^["']|["']$/g,""),c=new Uint8Array(s*s);if(!i||i==="none"||i==="normal")return c;const a=`${te}px ${o.fontFamily}`;await document.fonts.load(a,i),g.clearRect(0,0,s,s),g.font=a,g.textAlign="center",g.textBaseline="middle",g.fillStyle="#fff",g.fillText(i,s/2,s/2);const v=g.getImageData(0,0,s,s).data;for(let h=0;h<c.length;h++)c[h]=v[h*4+3];return c};for(let l=0;l<t.length;l++){const f=await p(t[l],"::before"),o=await p(t[l],"::after");for(let i=0;i<s;i++)for(let c=0;c<s;c++){const a=o[i*s+c]>127;let v=b*b;for(let E=-b;E<=b;E++){const M=i+E;if(!(M<0||M>=s))for(let d=-b;d<=b;d++){const S=c+d;if(S<0||S>=s)continue;const y=d*d+E*E;y<v&&o[M*s+S]>127!==a&&(v=y)}}const h=Math.sqrt(v)/b,x=(i*t.length*s+l*s+c)*4;e[x]=Math.round((.5+(a?.5:-.5)*h)*255),e[x+1]=f[i*s+c],e[x+3]=255}}return e}async function ae(t,u,g=()=>0){if(t.dataset.mounted)return;t.dataset.mounted="true";const e=t.getContext("webgl",{antialias:!1,alpha:!0,premultipliedAlpha:!0});if(!e)return;const p=e.createProgram();for(const[n,w]of[[e.VERTEX_SHADER,oe],[e.FRAGMENT_SHADER,ie]]){const m=e.createShader(n);e.shaderSource(m,w),e.compileShader(m),e.getShaderParameter(m,e.COMPILE_STATUS)||console.error("[approach visual]",e.getShaderInfoLog(m)),e.attachShader(p,m)}if(e.linkProgram(p),!e.getProgramParameter(p,e.LINK_STATUS))return;e.useProgram(p),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);const l=e.getAttribLocation(p,"aPosition");e.enableVertexAttribArray(l),e.vertexAttribPointer(l,2,e.FLOAT,!1,0,0);const f=await ne(u);e.bindTexture(e.TEXTURE_2D,e.createTexture()),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,u.length*s,s,0,e.RGBA,e.UNSIGNED_BYTE,f);const o=n=>e.getUniformLocation(p,n),i=o("uResolution"),c=o("uTime"),a=o("uFrom"),v=o("uTo"),h=o("uMix"),x=o("uDir"),E=o("uDrift"),M=o("uDissolve"),d={cellPx:o("uCellPx"),levels:o("uLevels"),gain:o("uGain"),glass:o("uGlass"),lilac:o("uLilac"),white:o("uWhite"),bandA:o("uBandA"),bandB:o("uBandB"),gleam:o("uGleam"),glint:o("uGlint")},S=o("uHover"),y=window.matchMedia("(prefers-reduced-motion: reduce)").matches;e.uniform1f(o("uCount"),u.length),e.uniform1f(o("uStill"),y?1:0),t.style.imageRendering="pixelated";let q=Number(t.dataset.state)||0,P=q,A=1,T=-1,z=0;const U=()=>-T*r.drift*z;let X=-1/0,C=1,W="",N=n=>n;const $=n=>{const w=Math.min((n-X)/r.drive,1);return C+(1-C)*N(w)};let I=!1,D=0,O=0;const K=performance.now(),R={x:0,y:0},L={x:0,y:0};let H=0;const B=t.closest("section")??t;B.addEventListener("pointermove",n=>{if(n.pointerType!=="mouse"||y)return;const w=B.getBoundingClientRect(),m=t.getBoundingClientRect(),F=G=>Math.min(Math.max(G,-1),1);R.x=F((n.clientX-(m.left+m.width/2))/(w.width/2)),R.y=-F((n.clientY-(m.top+m.height/2))/(w.height/2))}),B.addEventListener("pointerleave",()=>{R.x=0,R.y=0});const Y=()=>{const n=Math.max(1,Math.min(window.devicePixelRatio||1,ee/Math.max(1,t.clientWidth)));t.width=Math.max(1,Math.round(t.clientWidth*n)),t.height=Math.max(1,Math.round(t.clientHeight*n)),e.viewport(0,0,t.width,t.height),e.uniform2f(i,t.width,t.height)},Z=n=>{e.uniform1f(c,y?0:(n-K)/1e3),e.uniform1f(a,q),e.uniform1f(v,P),r.ease.join()!==W&&(W=r.ease.join(),N=Q(...r.ease)),A=$(n);const w=Math.min((n-(H||n))/(1e3/60),10);H=n;const m=1-Math.pow(1-r.hoverLerp,w);L.x+=(R.x-L.x)*m,L.y+=(R.y-L.y)*m,e.uniform2f(S,L.x*r.hoverYaw,L.y*r.hoverPitch),e.uniform1f(M,r.dissolve),e.uniform1f(d.cellPx,Math.max(1,r.pixel)),e.uniform1f(d.levels,Math.max(1,r.levels)),e.uniform1f(d.gain,r.gain),e.uniform3f(d.glass,..._(r.glass)),e.uniform3f(d.lilac,..._(r.lilac)),e.uniform3f(d.white,..._(r.white)),e.uniform3f(d.bandA,..._(r.bandA)),e.uniform3f(d.bandB,..._(r.bandB)),e.uniform4f(d.gleam,r.lineStrength,Math.max(.005,r.lineWidth),r.twin,0),e.uniform2f(d.glint,r.glint,Math.max(1,r.glintSharpness)),e.uniform1f(h,y?1:A),e.uniform1f(x,T),z=y?0:Math.min(Math.max(g(),0),1),e.uniform1f(E,U()),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_STRIP,0,4)},V=n=>{D=0,!(!I||document.hidden)&&(n-O>=1e3/j&&(O=n,Z(n)),y||(D=requestAnimationFrame(V)))},k=()=>{D||(D=requestAnimationFrame(V))};new ResizeObserver(()=>{Y(),k()}).observe(t),new IntersectionObserver(([n])=>{I=n.isIntersecting,I&&k()}).observe(t),document.addEventListener("visibilitychange",()=>!document.hidden&&k()),new MutationObserver(()=>{const n=Number(t.dataset.state)||0;if(n===P)return;const w=performance.now(),m=A<.5?0:1,F=U()/Math.PI,G=T*(A-m)+F;T=-T,A=G/T,C=A,X=w,q=m?P:q,P=n,k()}).observe(t,{attributes:!0,attributeFilter:["data-state"]}),Y(),k()}function se(t){const u=[...t.querySelectorAll("[data-tab]")],g=[...t.querySelectorAll("[data-panel]")],e=t.querySelector("canvas[data-approach-visual]"),p=()=>{const a=t.querySelector('.ap-auto__tab[aria-selected="true"] .ap-auto__progress'),v=a?getComputedStyle(a).transform:"none";return v.startsWith("matrix(")?parseFloat(v.slice(7)):0};ae(e,u.map(a=>a.querySelector("i")),p);let l=0,f=!1,o=!1;const i=()=>t.classList.toggle("is-paused",o||!f||document.hidden),c=(a,v=!1)=>{l=(a+u.length)%u.length,u.forEach((h,x)=>{h.setAttribute("aria-selected",String(x===l)),h.tabIndex=x===l?0:-1,g[x].hidden=x!==l}),v&&u[l].focus(),e.dataset.state=String(l),t.classList.remove("is-running"),t.offsetWidth,t.classList.add("is-running")};t.addEventListener("animationend",a=>{a.target.classList.contains("ap-auto__progress")&&c(l+1)}),u.forEach((a,v)=>{a.addEventListener("click",()=>c(v)),a.addEventListener("keydown",h=>{h.key!=="ArrowRight"&&h.key!=="ArrowLeft"||(h.preventDefault(),c(l+(h.key==="ArrowRight"?1:-1),!0))})}),t.addEventListener("focusin",a=>{o=a.target.matches(":focus-visible"),i()}),t.addEventListener("focusout",()=>{o=!1,i()}),document.addEventListener("visibilitychange",i),new IntersectionObserver(([a])=>{f=a.isIntersecting,i()}).observe(t),i(),c(0)}document.querySelectorAll("[data-approach]").forEach(se);
