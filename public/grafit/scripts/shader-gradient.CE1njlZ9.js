const T=`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position.xy, 0.0, 1.0);
    }
  `,z=`
    float bayer2(vec2 p) {
      p = mod(floor(p), 2.0);
      return mod(2.0 * p.x + 3.0 * p.y, 4.0);
    }
    float bayer8(vec2 p) {
      return (16.0 * bayer2(p) + 4.0 * bayer2(p / 2.0) + bayer2(p / 4.0) + 0.5) / 64.0;
    }
  `;function B(){return[[.12,.04,.54,.55,.98],[.96,.9,.42,.72,.86],[.91,-.12,.64,.38,.6],[.5,.57,.34,.4,-.48],[.18,.42,.17,.24,.18],[.79,.48,.19,.26,.22],[.27,.88,.22,.18,.16],[.56,.12,.2,.27,.2]].map(([o,u,t,l,e],i)=>({x:o,y:u,rx:t,ry:l,strength:e,angle:0,vx:Math.sin(i*2.4)*.016,vy:Math.cos(i*1.7)*.018,spin:0,phase:i*2.399963}))}const O=`
    uniform vec2 uSize;
    uniform float uScaleY;
    uniform float uOpacity;
    uniform float uCenterReveal;
    uniform float uRadiusX;
    uniform float uDensity;
    uniform float uInkStrength;
    uniform float uOrganic;
    uniform float uSpread;
    uniform vec3 uPaper;
    uniform vec3 uTextColor;
    uniform float uTextColorOverride;
    uniform vec3 uBlue;
    uniform vec3 uOrange;
    uniform vec3 uPurple;
    varying vec2 vUv;
    ${z}

    float gradientHash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }

    #ifdef MESH_GRADIENT
      uniform float uLavaTime;
      uniform vec2 uLavaBalance;
      uniform vec4 uLavaBlobs[8];
      uniform vec4 uLavaShapes[8];
      uniform sampler2D uGlyphs;
      uniform float uGlyphCount;
      uniform float uTypeCellHeight;
      uniform sampler2D uRevealTrail;
      uniform vec2 uRevealTrailSize;

      vec4 meshWeights(vec2 uv) {
        vec2 p = (uv - 0.5) / uSpread + 0.5;
        // Different flow frequencies bend the moving pools without a repeating reset.
        p += vec2(
          sin(p.y * 5.8 + p.x * 2.1 + uLavaTime * 0.19),
          cos(p.x * 5.2 - p.y * 2.4 - uLavaTime * 0.137)
        ) * 0.12;
        float field = 0.04;
        for (int i = 0; i < 8; i++) {
          vec4 blob = uLavaBlobs[i];
          vec4 shape = uLavaShapes[i];
          vec2 delta = p - blob.xy;
          vec2 local = vec2(delta.x * shape.y + delta.y * shape.z,
            -delta.x * shape.z + delta.y * shape.y) / blob.zw;
          field += shape.x * exp(-dot(local, local));
        }
        field = clamp(field * uLavaBalance.x + uLavaBalance.y, 0.0, 1.0);
        float tone = field * 3.0;
        // Dither between neighboring palette tones rather than fading pixel opacity.
        return max(vec4(0.0), vec4(1.0) - abs(vec4(tone) - vec4(0.0, 1.0, 2.0, 3.0)));
      }
    #endif

    void main() {
      // Stretch the gradient field, never the screen-space Bayer pixels.
      float y = 1.0 - vUv.y / max(uScaleY, 0.0001);
      vec4 paper = vec4(1.0, 0.0, 0.0, 0.0);
      vec4 weights = paper;
      #ifdef MESH_GRADIENT
        weights = meshWeights(vUv);
      #else
      if (uScaleY > 0.0 && y >= 0.0) {
        float radius = length(vec2((vUv.x - 0.5) / uRadiusX, y)) / uSpread;
        vec4 center = vec4(0.95, 0.05, 0.0, 0.0);
        vec4 middle = vec4(0.90, 0.0, 0.10, 0.0);
        vec4 warm = vec4(0.65, 0.0, 0.35, 0.0);
        vec4 edge = vec4(0.0, 0.0, 0.0, 1.0);
        weights = mix(center, middle, clamp(radius / 0.4991, 0.0, 1.0));
        weights = mix(weights, warm, clamp((radius - 0.4991) / (0.756 - 0.4991), 0.0, 1.0));
        weights = mix(weights, edge, clamp((radius - 0.756) / (1.0 - 0.756), 0.0, 1.0));
        weights = mix(weights, edge, clamp((y - 0.88) / 0.12, 0.0, 1.0));
        float sideGlow = 1.0 - smoothstep(0.0, 48.0, min(vUv.x, 1.0 - vUv.x) * uSize.x);
        float bottomGlow = 1.0 - smoothstep(48.0, 96.0, (1.0 - y) * uSize.y);
        weights = mix(weights, edge, max(sideGlow * 0.65, bottomGlow));
        // Keep the approved white top fade above the radial field and edge glow.
        weights = mix(paper, weights, clamp(y / 0.28, 0.0, 1.0) * uOpacity);
        // Reveal color inward around a broad white bowl before choosing the 1px inks.
        float bowlRadius = length(vec2((vUv.x - 0.5) / 0.36, (1.0 - vUv.y) / 0.76));
        float bowlCoverage = smoothstep(0.90 - uCenterReveal * 1.14, 1.14 - uCenterReveal * 1.14, bowlRadius);
        weights = mix(paper, weights, bowlCoverage);
      }
      #endif
      // Increase coverage without clipping all dense areas to a solid fill.
      float coloredCoverage = dot(weights.yzw, vec3(1.0));
      float denseCoverage = 1.0 - pow(clamp(1.0 - coloredCoverage, 0.0, 1.0), uDensity);
      weights = vec4(1.0 - denseCoverage, weights.yzw * denseCoverage / max(coloredCoverage, 0.0001));
      float threshold = bayer8(gl_FragCoord.xy);
      vec2 pixel = floor(gl_FragCoord.xy);
      if (uOrganic > 0.0 && gradientHash(pixel + vec2(19.31, 62.47)) < uOrganic) {
        threshold = gradientHash(pixel + vec2(113.1, 79.7));
      }
      vec3 ink = threshold < weights.x ? uPaper
        : threshold < weights.x + weights.y ? uBlue
        : threshold < weights.x + weights.y + weights.z ? uOrange : uPurple;
      #ifdef MESH_GRADIENT
        vec2 cellSize = vec2(uTypeCellHeight * 0.6, uTypeCellHeight);
        vec2 cell = floor(gl_FragCoord.xy / cellSize);
        float revealOpacity = texture2D(uRevealTrail, (cell + 0.5) / uRevealTrailSize).r;
        if (revealOpacity > 0.0) {
          float rowOffset = floor(gradientHash(vec2(cell.y, 0.5)) * uGlyphCount);
          float glyphIndex = mod(cell.x + rowOffset, uGlyphCount);
          vec2 glyphUv = fract(gl_FragCoord.xy / cellSize);
          float glyph = texture2D(uGlyphs, vec2((glyphIndex + glyphUv.x) / uGlyphCount, glyphUv.y)).a;
          // Keep the original dither between letters; lift only glyph strokes in the local hue.
          vec3 localColor = weights.x * uPaper + weights.y * uBlue
            + weights.z * uOrange + weights.w * uPurple;
          vec3 letterLift = localColor * 0.72 + uBlue * 0.36;
          vec3 letterInk = mix(min(vec3(1.0), ink + letterLift * glyph), mix(ink, uTextColor, glyph), uTextColorOverride);
          ink = mix(ink, letterInk, revealOpacity);
        }
      #endif
      gl_FragColor = vec4(mix(uPaper, ink, uInkStrength), 1.0);
      #include <colorspace_fragment>
    }
  `;function R(o,u,t,l=1,e=new Float32Array(240)){for(let r=0;r<12;r++)for(let n=0;n<20;n++){const v=((n+.5)/20-.5)/l+.5,h=((r+.5)/12-.5)/l+.5,C=v+Math.sin(h*5.8+v*2.1+t*.19)*.12,S=h+Math.cos(v*5.2-h*2.4-t*.137)*.12;let g=.04;for(let c=0;c<o.length;c++){const s=o[c],a=u[c],d=C-s.x,m=S-s.y,y=(d*a.y+m*a.z)/s.z,x=(-d*a.z+m*a.y)/s.w;g+=a.x*Math.exp(-(y*y+x*x))}e[r*20+n]=g}e.sort();const f=e[Math.floor(e.length*.15)],w=e[Math.floor(e.length*.85)],p=Math.max(.35,Math.min(3.5,.8/Math.max(.12,w-f))),b=.08-f*p;return{scale:p,offset:b}}export{z as b,B as c,O as g,R as m,T as v};
