import{_ as G}from"./preload-helper.CVfkMyKi.js?dpl=dpl_AfqEcNpFnMW2RJ6CfsLMw7vWFZfM";import{b as U,v as V,m as $,c as X,g as j}from"./shader-gradient.CE1njlZ9.js?dpl=dpl_AfqEcNpFnMW2RJ6CfsLMw7vWFZfM";import{s as z}from"./service-mesh-colors.CrRTafxq.js?dpl=dpl_AfqEcNpFnMW2RJ6CfsLMw7vWFZfM";const O=y=>y,J={development:["var(--color-black)","var(--color-brand-950)","var(--color-brand-800)",z.development],growth:["var(--color-black)","#132d1f","#347c55",z.growth],design:["var(--color-black)","#310e22","#932965",z.design]},Q=["mint","cobalt"].flatMap(y=>["folded","staggered","woven"].map(i=>({id:`${y}-${i}`,label:`${i==="folded"?"Folded bands":i==="staggered"?"Staggered blocks":"Interwoven strips"} / ${y==="mint"?"Mint & lime":"Cobalt"}`,preset:O({pattern:{pixelSize:1},strips:{layout:i,rows:i==="folded"?6:12,palette:y==="mint"?["#79edbd","#ddf64a"]:["var(--color-brand-600)","var(--color-brand-300)"]}})})));Q.map(y=>{const i=y.preset.strips,t=i.layout==="folded"?"flow":i.layout==="staggered"?"slide":"wave",e=t==="flow"?"Flowing folds":t==="slide"?"Sliding blocks":"Light wave";return{id:`animated-${y.id}`,label:`${e} / ${y.id.startsWith("mint")?"Mint & lime":"Cobalt"}`,preset:O({...y.preset,strips:{...i,motion:t,period:t==="flow"?12:t==="slide"?14:10}})}});[{id:"acid-folds",label:"Acid folds / Reference",layout:"folded",rows:6,motion:"flow",period:14,palette:["#79edbd","#ddf64a"]},{id:"acid-signal",label:"Acid signal / Reference",layout:"staggered",rows:12,motion:"wave",period:12,palette:["#79edbd","#ddf64a"]},{id:"acid-columns",label:"Acid columns / Reference",layout:"columns",rows:4,motion:"flow",period:16,palette:["#79edbd","#ddf64a"]},{id:"ultraviolet",label:"Ultraviolet / Diagonal folds",layout:"diagonal",rows:7,motion:"flow",period:16,palette:["#3d21e8","#c78aff","#ff59ae"]},{id:"infrared",label:"Infrared / Woven light",layout:"woven",rows:10,motion:"wave",period:14,palette:["#b61d51","#ff6138","#ffd0a5"]},{id:"glacier",label:"Glacier / Glass columns",layout:"columns",rows:7,motion:"flow",period:18,palette:["#086b85","#77e7f2","#e7ffed"]},{id:"solar",label:"Solar / Chevron folds",layout:"chevron",rows:7,motion:"flow",period:16,palette:["#ed461f","#ffc23f","#fff4ba"]},{id:"petrol",label:"Petrol / Flowing folds",layout:"folded",rows:5,motion:"flow",period:18,palette:["#12656b","#56b8a6","#e9f797"]},{id:"rose-alloy",label:"Rose alloy / Curved pleats",layout:"arc",rows:8,motion:"flow",period:20,palette:["#976bbb","#efa5b6","#ffe6cc"]},{id:"silver",label:"Silver / Signal wave",layout:"staggered",rows:18,motion:"wave",period:16,palette:["#728599","#f1f6ff"]}].map(({id:y,label:i,...t})=>({id:`color-${y}`,label:i,preset:O({pattern:{pixelSize:1},strips:t})}));const K=`
    uniform sampler2D uTones;
    uniform vec3 uInk;
    uniform vec3 uPointer;
    uniform float uEntry;
    uniform float uVisibility;
    uniform float uLifeTime;
    uniform float uLifeEnabled;
    uniform vec2 uFit;
    varying vec2 vUv;

    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    ${U}
    float tone(vec2 p) {
      if (p.x < 0.0 || p.x > 1.0 || p.y < 0.0 || p.y > 1.0) return 0.0;
      return texture2D(uTones, vec2(p.x, 1.0 - p.y)).r;
    }
    vec2 turn(vec2 p, vec2 pivot, float angle) {
      float c = cos(angle), s = sin(angle);
      return pivot + mat2(c, -s, s, c) * (p - pivot);
    }

    vec2 pose(vec2 p, float time) {
      if (uLifeEnabled < 0.5) return p;
      vec2 q = p;
      float open = smoothstep(0.12, 2.7, time);
      // The stem stays rooted. Leaves unfold before the flower finishes opening.
      q.x -= sin(time * 2.0) * 0.009 * smoothstep(0.10, 0.80, q.y);
      float leftLeaf = (1.0 - smoothstep(0.44, 0.51, q.x)) * smoothstep(0.16, 0.25, q.y) * (1.0 - smoothstep(0.43, 0.51, q.y));
      float rightLeaf = smoothstep(0.54, 0.62, q.x) * (1.0 - smoothstep(0.33, 0.43, q.y));
      vec2 leftPose = turn(q, vec2(0.51, 0.23), (1.0 - open) * -0.42 + sin(time * 2.0 - 0.5) * 0.035);
      vec2 rightPose = turn(q, vec2(0.55, 0.15), (1.0 - open) * 0.38 + sin(time * 2.0 + 0.6) * 0.03);
      q += (leftPose - q) * leftLeaf + (rightPose - q) * rightLeaf;
      float angle = atan(q.y - 0.66, q.x - 0.52);
      float petalDelay = 0.16 * (1.0 + sin(angle * 3.0));
      float petals = smoothstep(0.18 + petalDelay, 2.55 + petalDelay, time);
      float breath = sin(time * 2.0 + angle * 2.0) * 0.012 * open;
      vec2 unfolded = vec2(0.52, 0.46) + (q - vec2(0.52, 0.46)) / vec2(mix(0.48, 1.0, petals) + breath, mix(0.72, 1.0, petals));
      return mix(q, unfolded, smoothstep(0.44, 0.52, q.y));
    }

    void main() {
      vec2 tilt = uPointer.xy * uPointer.z;
      vec2 p = (vUv - 0.5) * uFit;
      float angle = tilt.x * 0.035;
      p = mat2(cos(angle), -sin(angle), sin(angle), cos(angle)) * p;
      p *= 1.0 + dot(p, tilt) * 0.13;
      p += 0.5 - tilt * 0.008;
      p = pose(p, uLifeTime);
      float depth = tone(p);
      float density = tone(p + tilt * (depth - 0.3) * 0.035);
      vec2 pointerUv = uPointer.xy * 0.5 + 0.5;
      float hover = (1.0 - smoothstep(0.0, 0.32, length((vUv - pointerUv) * uFit))) * uPointer.z;
      density *= 1.0 + hover * 0.32;
      float noise = hash(floor(gl_FragCoord.xy / 3.0));
      float revealDelay = length(vUv - vec2(0.18, 0.22)) * 0.52 + noise * 0.06;
      density *= smoothstep(revealDelay, revealDelay + 0.3, uEntry) * uVisibility;
      if (min(density, 0.92) < bayer8(gl_FragCoord.xy)) discard;
      gl_FragColor = vec4(uInk, 1.0);
      #include <colorspace_fragment>
    }

  `,_=.85,Z=`
    float tone(vec2 p) {
      if (p.x < 0.0 || p.x > 1.0 || p.y < 0.0 || p.y > 1.0) return 0.0;
      return texture2D(uTones, vec2(p.x, 1.0 - p.y)).r;
    }
    float islandDepth(vec2 p) {
      float canopy = smoothstep(0.46, 0.82, p.y);
      float foreground = exp(-pow((p.y - 0.48) * 6.0, 2.0));
      float relief = smoothstep(0.02, 0.65, tone(p));
      return 0.18 + canopy * 0.34 + foreground * 0.48 + relief * 0.12;
    }
    vec2 project(vec2 uv) {
      #ifdef TYPE_ISLAND
        vec2 base = (uv - uIslandCenter) * uResolution / uIslandSize + 0.5;
        vec2 p = base;
        for (int i = 0; i < 4; i++) {
          float depth = texture2D(uDepth, vec2(p.x, 1.0 - p.y)).r;
          p = base - uIslandTilt * (depth - 0.35);
        }
        return p;
      #else
      vec2 tilt = uPointer.xy * vec2(1.35, 0.35) * uPointer.z;
      vec2 p = (uv - 0.5) * uFit / ${_};
      p.x *= 1.0 + p.x * tilt.x * 0.12;
      p.y *= 1.0 + p.y * tilt.y * 0.12;
      p += 0.5;
      return p - tilt * (islandDepth(p) - 0.18) * 0.042;
      #endif
    }
  `,H=`
    vec4 cloudBackdrop(vec2 skyUv) {
      vec2 backdropUv = skyUv - uPointer.xy * vec2(1.0, 0.35) * uPointer.z * 0.006;
      float phase = uLifeTime * 6.28318530718 / 28.0;
      float band = backdropUv.y * 5.0;
      vec2 drift = vec2((sin(phase + band) - sin(band)) * 0.006, sin(phase) * 0.004);
      vec2 cloudUv = backdropUv + drift;
      // Bend the contours and gently vary their thickness within the same seamless loop.
      float bend = backdropUv.x * 12.0 + band;
      float breath = backdropUv.y * 38.0 - backdropUv.x * 3.0;
      float stretch = backdropUv.x * 8.0 + band * 1.4;
      cloudUv.y += (sin(bend + phase) - sin(bend)) * 0.004
        + (sin(breath + phase * 2.0) - sin(breath)) * 0.0018;
      cloudUv.x += (sin(stretch - phase) - sin(stretch)) * 0.0025;
      vec4 cloud = texture2D(uHalo, vec2(cloudUv.x, 1.0 - cloudUv.y));
      vec4 sky = texture2D(uHalo, vec2(skyUv.x, 1.0 - skyUv.y));
      float raster = bayer8(gl_FragCoord.xy);
      float cloudCoverage = step(raster, cloud.g) * step(0.001, cloud.r) * step(0.001, sky.b);
      float skyCoverage = step(raster, sky.a) * step(0.001, sky.b);
      vec3 cloudInk = mix(uPaperInk, uMistInk, floor(cloud.r * 5.0 + 0.5) / 5.0);
      vec3 skyInk = mix(uPaperInk, uMistInk, floor(sky.b * 5.0 + 0.5) / 5.0);
      float backdropCoverage = cloudCoverage + skyCoverage * (1.0 - cloudCoverage);
      vec3 backdropInk = cloudInk * cloudCoverage + skyInk * skyCoverage * (1.0 - cloudCoverage);
      return vec4(backdropInk, backdropCoverage);
    }
  `,ee=`
    uniform sampler2D uHalo;
    uniform vec3 uMistInk;
    uniform vec3 uPaperInk;
    uniform vec3 uPointer;
    uniform float uLifeTime;
    varying vec2 vUv;
    ${U}
    ${H}
    void main() {
      vec4 backdrop = cloudBackdrop(vUv);
      if (backdrop.a < 0.005) discard;
      gl_FragColor = vec4(backdrop.rgb / backdrop.a, backdrop.a);
      #include <colorspace_fragment>
    }
  `,te=`
    #ifdef TYPE_ISLAND
      uniform sampler2D uGlyphs;
      uniform sampler2D uDepth;
      uniform float uGlyphCount;
      uniform vec2 uResolution;
      uniform vec2 uIslandCenter;
      uniform float uIslandSize;
      uniform vec2 uIslandTilt;
      uniform vec3 uTypeRipples[8];
      uniform float uTypeTime;
      uniform float uTypeCellHeight;
    #endif
    #ifdef DITHER_REVEAL
      uniform sampler2D uRevealTrail;
      uniform vec2 uRevealTrailSize;
    #endif
    uniform sampler2D uTones;
    uniform sampler2D uHalo;
    uniform sampler2D uExterior;
    uniform sampler2D uGrowthMap;
    uniform vec3 uInk;
    uniform vec3 uLeafDarkInk;
    uniform vec3 uLeafLightInk;
    uniform vec3 uWoodInk;
    uniform vec3 uPathInk;
    uniform vec3 uBlossomInk;
    uniform vec3 uMistInk;
    uniform vec3 uPaperInk;
    uniform vec3 uPointer;
    uniform vec2 uFit;
    uniform float uLifeTime;
    uniform vec4 uGrowthBounds[__GROWTH_COUNT__];
    uniform vec4 uGrowthTiles[__GROWTH_COUNT__];
    uniform float uGrowthProgress[__GROWTH_COUNT__];
    varying vec2 vUv;
    ${Z}

    ${U}
    ${H}
    float islandGrowthAt(vec2 sourceUv) {
      float density = 0.0;
      // Each nearby element unfolds in full; cursor distance never clips its pixels.
      for (int i = 0; i < __GROWTH_COUNT__; i++) {
        if (uGrowthProgress[i] <= 0.0) continue;
        vec4 bounds = uGrowthBounds[i];
        vec2 localUv = (sourceUv - bounds.xy) / bounds.zw;
        if (localUv.x < 0.0 || localUv.x > 1.0 || localUv.y < 0.0 || localUv.y > 1.0) continue;
        vec4 tile = uGrowthTiles[i];
        vec2 growth = texture2D(uGrowthMap, tile.xy + localUv * tile.zw).rg;
        density = max(density, growth.r * smoothstep(growth.g, growth.g + 0.15, uGrowthProgress[i]));
      }
      return density;
    }
    #ifdef TYPE_ISLAND
      float islandBrightness(vec2 sourceUv, float coverage) {
        float texel = 1.0 / 256.0;
        float depth = texture2D(uDepth, sourceUv).r;
        float dx = (texture2D(uDepth, sourceUv + vec2(texel, 0.0)).r - texture2D(uDepth, sourceUv - vec2(texel, 0.0)).r) / (2.0 * texel);
        float dy = (texture2D(uDepth, sourceUv + vec2(0.0, texel)).r - texture2D(uDepth, sourceUv - vec2(0.0, texel)).r) / (2.0 * texel);
        vec3 normal = normalize(vec3(-dx * 0.4, dy * 0.4, 1.0));
        vec3 lightDirection = normalize(vec3(-0.65 + uIslandTilt.x, 0.75 + uIslandTilt.y, 0.85));
        float diffuse = max(0.0, dot(normal, lightDirection));
        float light = clamp(0.13 + diffuse * 0.72 + depth * 0.16, 0.0, 1.0);
        return pow(max(0.01, coverage * light), 0.6);
      }
    #endif
    float segmentDistance(vec2 p, vec2 a, vec2 b) {
      vec2 line = b - a;
      return length(p - a - line * clamp(dot(p - a, line) / dot(line, line), 0.0, 1.0));
    }
    vec3 gardenColor(vec2 p, float density, float growthCoverage) {
      // Source-aligned material regions recolor the monochrome drawing without changing its raster.
      float leafVariation = 0.5 + 0.5 * sin(p.x * 43.0 + p.y * 19.0) * sin(p.y * 37.0);
      vec3 leaves = mix(uLeafLightInk, uLeafDarkInk, clamp(density * 0.7 + leafVariation * 0.3, 0.0, 1.0));
      vec3 wood = mix(uWoodInk, uPathInk, (1.0 - density) * 0.28);
      float soilEdge = 0.545 - 0.14 * pow((p.x - 0.5) * 2.0, 2.0);
      vec3 base = mix(leaves, wood, smoothstep(soilEdge - 0.006, soilEdge + 0.006, p.y));

      // Follow the winding path from the back of the garden to its front edge.
      float path = segmentDistance(p, vec2(0.33, 0.251), vec2(0.414, 0.260)) / 0.007;
      path = min(path, segmentDistance(p, vec2(0.414, 0.260), vec2(0.473, 0.281)) / 0.008);
      path = min(path, segmentDistance(p, vec2(0.473, 0.281), vec2(0.453, 0.312)) / 0.009);
      path = min(path, segmentDistance(p, vec2(0.453, 0.312), vec2(0.427, 0.346)) / 0.013);
      path = min(path, segmentDistance(p, vec2(0.427, 0.346), vec2(0.451, 0.373)) / 0.015);
      path = min(path, segmentDistance(p, vec2(0.451, 0.373), vec2(0.508, 0.407)) / 0.016);
      path = min(path, segmentDistance(p, vec2(0.508, 0.407), vec2(0.574, 0.447)) / 0.017);
      path = min(path, segmentDistance(p, vec2(0.574, 0.447), vec2(0.646, 0.475)) / 0.017);
      base = mix(base, uPathInk, 1.0 - smoothstep(0.65, 1.0, path));

      float trunk = segmentDistance(p, vec2(0.544, 0.192), vec2(0.547, 0.260)) / 0.005;
      trunk = min(trunk, segmentDistance(p, vec2(0.545, 0.229), vec2(0.508, 0.192)) / 0.004);
      trunk = min(trunk, segmentDistance(p, vec2(0.546, 0.220), vec2(0.581, 0.189)) / 0.004);
      trunk = min(trunk, segmentDistance(p, vec2(0.211, 0.309), vec2(0.199, 0.372)) / 0.005);
      trunk = min(trunk, segmentDistance(p, vec2(0.852, 0.278), vec2(0.855, 0.328)) / 0.004);
      trunk = min(trunk, segmentDistance(p, vec2(0.401, 0.185), vec2(0.406, 0.224)) / 0.003);
      base = mix(base, wood, 1.0 - smoothstep(0.65, 1.0, trunk));

      float flowers = min(length((p - vec2(0.308, 0.336)) / vec2(0.033, 0.026)),
        length((p - vec2(0.396, 0.416)) / vec2(0.055, 0.027)));
      float blossom = (1.0 - smoothstep(0.55, 1.0, flowers)) * (1.0 - smoothstep(0.3, 0.72, density));
      base = mix(base, uBlossomInk, blossom);
      // New plants stay green even when they grow over a path; new roots are woody.
      return mix(base, mix(leaves, wood, step(0.52, p.y)), growthCoverage);
    }
    void main() {
      vec2 sampleUv = vUv;
      #ifdef TYPE_ISLAND
        // The same text grid spans the background and the object, at a fixed screen scale.
        float cellHeight = uTypeCellHeight;
        vec2 cellSize = vec2(cellHeight * 0.6, cellHeight);
        vec2 typePixel = vUv * uResolution;
        vec2 typeCell = floor(typePixel / cellSize);
        sampleUv = (typeCell + 0.5) * cellSize / uResolution;
      #endif
      vec2 gardenUv = project(sampleUv);
      float density = tone(gardenUv);
      vec2 sourceUv = vec2(gardenUv.x, 1.0 - gardenUv.y);
      float growthDensity = islandGrowthAt(sourceUv);
      vec2 hoverCenter = uPointer.xy * 0.5 + 0.5;
      float hoverDistance = length((vUv - hoverCenter) * uFit);
      float reveal = (1.0 - smoothstep(0.045, 0.18, hoverDistance)) * uPointer.z;
      #ifdef TYPE_ISLAND
        // The relief changes text brightness; the field itself stays continuous through the island.
        float brightness = islandBrightness(sourceUv, max(density, growthDensity));
        float seed = fract(sin(dot(typeCell, vec2(127.1, 311.7))) * 43758.5453);
        float rowOffset = floor(fract(sin(typeCell.y * 12.9898 + 0.5) * 43758.5453) * uGlyphCount);
        float glyphIndex = mod(typeCell.x + rowOffset, uGlyphCount);

        // Occasional character substitutions make the text breathe without drifting its rows.
        float twinkle = step(0.985, sin(uTypeTime * 0.18 + seed * 6.2831853) * 0.5 + 0.5);
        float alternate = floor(fract(sin(seed * 171.3 + floor(uTypeTime * 2.5) * 1.7) * 43758.5453) * uGlyphCount);
        glyphIndex = mix(glyphIndex, alternate, twinkle);

        #ifndef DITHER_REVEAL
        // A delayed, stippled hole follows the cursor across the entire scene.
        float pointerDistance = length((sampleUv - hoverCenter) * uResolution);
        float proximity = (1.0 - smoothstep(0.0, uResolution.x * 0.175, pointerDistance)) * uPointer.z;
        float dissolve = step(seed, proximity * 2.5) * step(0.001, proximity);
        brightness *= (1.0 - proximity) * (1.0 - dissolve);

        float ripple = 0.0;
        for (int i = 0; i < 8; i++) {
          vec3 wave = uTypeRipples[i];
          if (wave.z < 0.0 || wave.z >= 1.8) continue;
          float progress = wave.z / 1.8;
          float radius = smoothstep(0.0, 1.0, progress) * uResolution.x * 0.8;
          float distanceToWave = abs(length((sampleUv - wave.xy) * uResolution) - radius);
          float band = 1.0 - smoothstep(0.0, uResolution.x * 0.2125, distanceToWave);
          float envelope = smoothstep(0.0, 0.22, progress) * (1.0 - smoothstep(0.78, 1.0, progress));
          ripple = max(ripple, band * envelope);
        }
        float pulse = step(seed, ripple * 0.5) * step(0.001, ripple);
        float scrambled = floor(fract(sin(seed * 71.3 + floor(uTypeTime * 24.0)) * 43758.5453) * uGlyphCount);
        glyphIndex = mix(glyphIndex, scrambled, pulse);
        brightness = mix(brightness, 1.0, pulse);
        #endif
        vec2 glyphUv = fract(typePixel / cellSize);
        float glyph = texture2D(uGlyphs, vec2((glyphIndex + glyphUv.x) / uGlyphCount, glyphUv.y)).a;
        float coverage = glyph * brightness;
        #ifdef DITHER_REVEAL
          // Sample the dither at individual pixels, independently of the coarser text cells.
          vec2 ditherUv = project(vUv);
          vec2 ditherSource = vec2(ditherUv.x, 1.0 - ditherUv.y);
          float sourceCoverage = max(tone(ditherUv), islandGrowthAt(ditherSource));
          float ditherBrightness = islandBrightness(ditherSource, sourceCoverage);
          // Match the text's average ink area so revealing it does not flash the whole circle.
          float ditherCoverage = step(bayer8(gl_FragCoord.xy), ditherBrightness * 0.5) * 0.36;
          #ifdef ENGRAVED_ISLAND
            // The light scene keeps its paper clear and uses shaded gray ink for the object.
            ditherCoverage = step(bayer8(gl_FragCoord.xy), min(sourceCoverage * (1.25 - ditherBrightness * 0.4), 0.95)) * 0.9;
          #endif
          float revealChance = texture2D(uRevealTrail, (typeCell + 0.5) / uRevealTrailSize).r;
          // One stable threshold per character: select whole cells, never fade their opacity.
          coverage = seed < revealChance ? coverage : ditherCoverage;
        #endif
        #ifdef ENGRAVED_ISLAND
          gl_FragColor = vec4(uInk, coverage);
        #else
          gl_FragColor = vec4(uPaperInk, coverage);
        #endif
        #include <colorspace_fragment>
      #else
        float raster = bayer8(gl_FragCoord.xy);
        float growthCoverage = step(raster, min(growthDensity, 0.97));
        float islandCoverage = max(step(raster, min(density, 0.97)), growthCoverage);
        vec3 naturalInk = gardenColor(sourceUv, max(density, growthDensity), growthCoverage);
        vec3 islandInk = mix(uInk, naturalInk, reveal);
        vec4 backdrop = cloudBackdrop((vUv - 0.5) * uFit + 0.5);

      // Mask the complete sky using the garden's current scale and parallax.
      if (all(greaterThanEqual(sourceUv, vec2(0.0))) && all(lessThanEqual(sourceUv, vec2(1.0)))) {
        backdrop *= step(0.5, texture2D(uExterior, sourceUv).r);
      }
      float backdropCoverage = backdrop.a;
      vec3 backdropInk = backdrop.rgb;
      float coverage = islandCoverage + backdropCoverage * (1.0 - islandCoverage);
      if (coverage < 0.005) discard;
      vec3 ink = (islandInk * islandCoverage + backdropInk * (1.0 - islandCoverage)) / coverage;
      gl_FragColor = vec4(ink, coverage);
      #include <colorspace_fragment>
      #endif
    }
  `,k=(y,i=0,t=1)=>Math.min(t,Math.max(i,y)),L=y=>{const i=k(y);return i*i*(3-2*i)},B="FAST TO LAUNCH. EASY TO RUN. BUILT TO GROW. WEBSITE DEVELOPMENT. ",ie=.035,se=.084,re=0,ae=2,oe=.9;function N(y,i,t,e,a,s,n,u,c=.7){const{columns:d,rows:v,pixels:p,strengths:r,paintedAt:o}=y,l=a.x-s.x,w=a.y-s.y,h=l*l+w*w;let f=!1,g=!1;for(let x=0;x<v;x++)for(let m=0;m<d;m++){const T=x*d+m;let M=r[T]*(1-L((i-o[T]-ae)/oe));if(u){const P=(m+.5)*t*.6-s.x,S=(x+.5)*t-s.y,R=h>0?k((P*l+S*w)/h):0,I=Math.hypot(P-l*R,S-w*R),C=(1-L((I/e-c)/(1-c)))*n;C>0&&C>=M&&(M=C,r[T]=C,o[T]=i)}const b=Math.round(M*255);b>0&&(g=!0),p[T]!==b&&(p[T]=b,f=!0)}return{changed:f,active:g}}function W(y,i=B){const t=Array.from(i),e=document.createElement("canvas");e.width=t.length*24,e.height=40;const a=e.getContext("2d");if(!a)throw new Error("Garden letter rendering is unavailable.");a.font="28px monospace",a.fillStyle="#ffffff",a.textAlign="center",a.textBaseline="middle",t.forEach((n,u)=>a.fillText(n,u*24+12,21));const s=new y.CanvasTexture(e);return s.minFilter=s.magFilter=y.LinearFilter,s.generateMipmaps=!1,s}function ne(y,i,t){const a=new Uint8Array(65536),s=[[.21,.28,.12,.09,.25],[.3,.2,.035,.13,.24],[.4,.18,.05,.045,.22],[.55,.17,.11,.085,.31],[.68,.24,.05,.065,.19],[.78,.28,.035,.12,.24],[.87,.29,.07,.055,.22],[.11,.4,.075,.07,.23],[.82,.42,.085,.065,.26],[.43,.42,.1,.05,.12]];for(let n=0;n<256;n++)for(let u=0;u<256;u++){const c=(u+.5)/256,d=(n+.5)/256;let v=0;for(const[g,x,m,T,M]of s)v=Math.max(v,Math.exp(-(((c-g)/m)**2+((d-x)/T)**2)*1.7)*M);const p=.18+L((d-.16)/.4)*.29+v,r=Math.max(.03,.47*(1-(d-.5)/.5)),l=.14+Math.sqrt(Math.max(0,1-((c-.51)/r)**2))*.48*(1-L((d-.7)/.3)*.75),w=.545-.14*((c-.5)*2)**2,h=L((d-w+.015)/.03);let f=0;for(const[g,x]of[[-4,0],[4,0],[0,-4],[0,4]]){const m=Math.floor(k(c+g/i)*(i-1)),T=Math.floor(k(d+x/t)*(t-1));f+=y[T*i+m]/1020}a[n*256+u]=Math.round(k(p*(1-h)+l*h+f*.035)*255)}return{pixels:a,grid:256}}function le(y,i){const a=document.createElement("canvas");a.width=384,a.height=288;const s=a.getContext("2d",{willReadFrequently:!0});if(!s)throw new Error("Flower tone decoding is unavailable.");const n=i.crop;s.fillStyle="#fafafa",s.fillRect(0,0,384,288),s.imageSmoothingEnabled=!0,s.imageSmoothingQuality="high";const u=Math.min(384*.9/n[2],288*.87/n[3]),c=n[2]*u,d=n[3]*u;s.drawImage(y,...n,(384-c)/2,(288-d)/2,c,d);const v=s.getImageData(0,0,384,288).data,p=385,r=new Float32Array(p*289);for(let l=0;l<288;l++){let w=0;for(let h=0;h<384;h++){const f=(l*384+h)*4,g=v[f]*.2126+v[f+1]*.7152+v[f+2]*.0722;w+=k((238-g)/225),r[(l+1)*p+h+1]=r[l*p+h+1]+w}}const o=new Uint8Array(384*288);for(let l=0;l<288;l++)for(let w=0;w<384;w++){const h=Math.max(0,w-3),f=Math.min(384,w+4),g=Math.max(0,l-3),x=Math.min(288,l+4),m=(r[x*p+f]-r[g*p+f]-r[x*p+h]+r[g*p+h])/((f-h)*(x-g)),T=Math.pow(k((m-.002)*3.1,0,.87),.9);o[l*384+w]=Math.round(T*255)}return{pixels:o,width:384,height:288}}function he(y){const e=document.createElement("canvas");e.width=1024,e.height=1024;const a=e.getContext("2d",{willReadFrequently:!0});if(!a)throw new Error("Garden tone decoding is unavailable.");a.drawImage(y,0,0,1024,1024);const s=a.getImageData(0,0,1024,1024).data,n=new Float32Array(1024*1024);for(let c=0;c<n.length;c++)n[c]=k((245-s[c*4])/196);const u=new Uint8Array(1024*1024);for(let c=0;c<1024;c++)for(let d=0;d<1024;d++){let v=0,p=0;for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++){const l=d+o,w=c+r;l>=0&&l<1024&&w>=0&&w<1024&&(v+=n[w*1024+l],p++)}u[c*1024+d]=Math.round(k((v/p-.008)*1.08)*255)}return{pixels:u,width:1024,height:1024}}function ce(y,i,t){const e=[],a=(h,f,g,x,m)=>{const T=Math.floor(h*i)-1,M=Math.floor(f*t)-1,b=Math.ceil((h+g)*i)-T+1,P=Math.ceil((f+x)*t)-M+1,S={bounds:[T/i,M/t,b/i,P/t],tile:[0,0,0,0],anchor:m,progress:0,target:0};e.push({element:S,pixels:new Uint8Array(b*P*2),x:T,y:M,width:b,height:P})},s=(h,f,g,x)=>{const m=e[e.length-1];if(h-=m.x,f-=m.y,h<0||f<0||h>=m.width||f>=m.height)return;const T=(f*m.width+h)*2,M=Math.round(k(g)*255);M<=m.pixels[T]||(m.pixels[T]=M,m.pixels[T+1]=Math.round(k(x)*255))},n=(h,f,g,x,m,T,M)=>{const b=Math.ceil(Math.hypot((f[0]-h[0])*i,(f[1]-h[1])*t)*2);for(let P=0;P<=b;P++){const S=P/b,R=(h[0]+(f[0]-h[0])*S+Math.sin(S*Math.PI)*g+Math.sin(S*Math.PI*3)*g*.16)*i,I=(h[1]+(f[1]-h[1])*S)*t,C=Math.max(.65,x*(1-S*.78));for(let E=Math.floor(I-C);E<=Math.ceil(I+C);E++)for(let D=Math.floor(R-C);D<=Math.ceil(R+C);D++){const A=Math.hypot(D-R,E-I)/C;if(A>=1)continue;const F=(.56+(1-A)*.38)*L((1-A)*3);s(D,E,F,m+S*T)}if(M&&(P===Math.floor(b*.36)||P===Math.floor(b*.65))){const E=P<b*.5?-1:1,D=[R/i,I/t];n(D,[D[0]+E*.035,D[1]+.038],E*.008,C*.68,m+S*T,.19,!1)}}};[[[.23,.535],[.315,.638],-.017],[[.345,.53],[.455,.673],.024],[[.47,.538],[.56,.688],-.022],[[.605,.538],[.7,.632],.02],[[.748,.525],[.687,.693],-.025],[[.835,.526],[.769,.651],.014],[[.329,.637],[.43,.775],-.018],[[.443,.676],[.504,.836],.018],[[.633,.657],[.567,.83],-.022],[[.69,.703],[.62,.827],.012],[[.484,.788],[.51,.93],-.02],[[.593,.78],[.557,.91],.022],[[.219,.599],[.25,.702],-.014],[[.793,.606],[.77,.721],.016]].forEach(([h,f,g],x)=>{const m=Math.abs(g)*1.2+.05;a(Math.min(h[0],f[0])-m,h[1]-.01,Math.abs(f[0]-h[0])+m*2,f[1]-h[1]+.07,[(h[0]+f[0])/2+g,(h[1]+f[1])/2]),n(h,f,g,3.8-x%3*.5,.025,.64,!0)});const c=[{x:.359,y:.145,width:.078,height:.107},{x:.288,y:.088,width:.039,height:.228},{x:.274,y:.312,width:.073,height:.078}];[{x:.346,y:.307,width:.047,height:.059,species:0},{x:.438,y:.286,width:.018,height:.075,species:1},{x:.591,y:.29,width:.04,height:.044,species:2},{x:.645,y:.306,width:.052,height:.058,species:0},{x:.718,y:.333,width:.02,height:.082,species:1},{x:.61,y:.363,width:.041,height:.043,species:2},{x:.664,y:.359,width:.047,height:.056,species:0},{x:.709,y:.395,width:.052,height:.052,species:2},{x:.757,y:.448,width:.055,height:.071,species:0},{x:.254,y:.387,width:.024,height:.092,species:1},{x:.333,y:.426,width:.045,height:.049,species:2},{x:.429,y:.414,width:.049,height:.06,species:0},{x:.552,y:.45,width:.05,height:.054,species:2},{x:.628,y:.475,width:.046,height:.05,species:2},{x:.37,y:.464,width:.022,height:.083,species:1},{x:.3,y:.341,width:.047,height:.068,species:0},{x:.386,y:.337,width:.043,height:.049,species:2},{x:.497,y:.298,width:.02,height:.085,species:1},{x:.552,y:.308,width:.048,height:.061,species:0},{x:.775,y:.366,width:.043,height:.056,species:0},{x:.81,y:.405,width:.021,height:.082,species:1},{x:.687,y:.44,width:.051,height:.063,species:0},{x:.478,y:.464,width:.048,height:.049,species:2},{x:.295,y:.453,width:.045,height:.061,species:0},{x:.198,y:.399,width:.041,height:.052,species:2},{x:.858,y:.431,width:.044,height:.06,species:0},{x:.565,y:.388,width:.023,height:.079,species:1}].forEach((h,f)=>{const g=c[h.species],x=h.width*1.35,m=h.height*1.6;a(h.x-x/2,h.y-m,x,m,[h.x,h.y-m*.45]);const T=Math.round((h.x-x/2)*i),M=Math.round((h.y-m)*t),b=Math.round(x*i),P=Math.round(m*t);for(let S=0;S<P;S++)for(let R=0;R<b;R++){const I=(R+.5)/b,C=(S+.5)/P,E=1-L((Math.hypot((I-.5)*2,(C-.5)*1.65)-.76)/.24),D=Math.floor((g.x+(f%2?1-I:I)*g.width)*i),A=Math.floor((g.y+C*g.height)*t),F=Math.min(.97,y[A*i+D]/255*1.12)*E,q=Math.sin((R+f*53)*127.1+(S+f*29)*311.7)*43758.5453,Y=.015+(q-Math.floor(q))*.74;s(T+R,M+S,F,Y)}});const v=Math.ceil((Math.max(...e.map(h=>Math.max(h.width,h.height)))+2)/16)*16,p=8,r=Math.ceil(e.length/p),o=p*v,l=r*v,w=new Uint8Array(o*l*2);return e.forEach((h,f)=>{const g=f%p*v+1,x=Math.floor(f/p)*v+1;h.element.tile=[g/o,x/l,h.width/o,h.height/l];for(let m=0;m<h.height;m++)w.set(h.pixels.subarray(m*h.width*2,(m+1)*h.width*2),((x+m)*o+g)*2)}),{pixels:w,width:o,height:l,elements:e.map(h=>h.element)}}function de(y,i,t){const a=new Uint8Array(36864),s=new Float32Array(36864),n=new Uint16Array(36864);for(let r=0;r<t;r++)for(let o=0;o<i;o++){const l=Math.floor(r/t*192)*192+Math.floor(o/i*192);s[l]+=y[r*i+o],n[l]++}for(let r=0;r<a.length;r++)a[r]=s[r]/Math.max(1,n[r])>14?1:0;const u=r=>{const o=r%192,l=Math.floor(r/192);return[o>0?r-1:-1,o<191?r+1:-1,l>0?r-192:-1,l<191?r+192:-1].filter(w=>w>=0)},c=new Uint8Array(36864),d=[];for(let r=0;r<36864;r++){const o=r%192,l=Math.floor(r/192);!a[r]&&(o===0||l===0||o===191||l===191)&&(c[r]=1,d.push(r))}for(let r=0;r<d.length;r++)for(const o of u(d[r]))!a[o]&&!c[o]&&(c[o]=1,d.push(o));const v=[{x:.28,y:.16,width:.34,height:.021,slope:-.03,phase:.4},{x:.73,y:.25,width:.29,height:.017,slope:.02,phase:2.1},{x:.24,y:.66,width:.35,height:.025,slope:-.05,phase:1.2},{x:.77,y:.61,width:.32,height:.02,slope:.035,phase:3.7},{x:.35,y:.85,width:.31,height:.015,slope:.018,phase:2.8},{x:.74,y:.81,width:.3,height:.018,slope:-.04,phase:5.1},{x:.54,y:.09,width:.3,height:.008,slope:.015,phase:1.9}],p=new Uint8Array(36864*4);for(let r=0;r<36864;r++){const o=(r%192+.5)/192,l=(Math.floor(r/192)+.5)/192,w=.5+.5*Math.sin(o*13+l*7)*Math.sin(l*17-o*4),h=.035+w*.015,f=.42+w*.08;let g=0,x=0;for(const M of v){const b=(o-M.x)/M.width;if(Math.abs(b)>=1)continue;const P=Math.pow(1-b*b,.65),S=M.y+(o-M.x)*M.slope+Math.sin(b*3.2+M.phase)*.008+Math.sin(b*9+M.phase)*.002,R=M.height*1.4*P*(.78+Math.sin(b*5+M.phase)*.22),I=Math.abs(l-S)/Math.max(.001,R),C=1-L((I-.3)/.7),E=.72+Math.cos((l-S)*950+M.phase)*.28,D=C*P*E;D<=0||(g=Math.max(g,.075+D*.34),x=Math.max(x,.5+D*.32))}const m=Math.min(o,l,1-o,1-l),T=L(m/.07);p[r*4]=Math.round(x*255),p[r*4+1]=Math.round(g*T*255),p[r*4+2]=Math.round(f*255),p[r*4+3]=Math.round(h*T*255)}return{pixels:p,exterior:c.map(r=>r*255),grid:192}}const ue=`
    uniform vec2 uSize;
    uniform float uLavaTime;
    uniform vec3 uPointer;
    uniform vec4 uPlusAnchors[4];
    uniform float uPlusAnchorCount;
    uniform vec3 uPlusInk;
    uniform vec3 uPlusAccent;
    varying vec2 vUv;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float noise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
    }
    void main() {
      vec2 px = vUv * uSize;
      float cell = 15.0;
      vec2 id = floor(px / cell);
      vec2 local = abs(px - (id + 0.5) * cell);
      float cross = (local.x < 0.5 && local.y < 2.01) || (local.y < 0.5 && local.x < 2.01) ? 1.0 : 0.0;
      if (cross < 0.5) { gl_FragColor = vec4(0.0); return; }
      vec2 center = (id + 0.5) * cell;
      vec2 uvCenter = center / uSize;
      float field = 0.0;
      for (int i = 0; i < 4; i++) {
        if (float(i) >= uPlusAnchorCount) break;
        vec4 anchor = uPlusAnchors[i];
        vec2 delta = (uvCenter - vec2(anchor.x, 1.0 - anchor.y)) * vec2(uSize.x / uSize.y, 1.0);
        field = max(field, anchor.w * (1.0 - smoothstep(anchor.z * 0.25, anchor.z, length(delta))));
      }
      float drift = noise(id * 0.32 + vec2(uLavaTime * 0.12, -uLavaTime * 0.08));
      float seed = hash(id);
      float lit = field * smoothstep(0.5, 0.86, drift * 0.65 + seed * 0.35 + field * 0.25);
      lit *= 0.45 + 0.55 * (0.5 + 0.5 * sin(uLavaTime * 1.1 + seed * 6.2832));
      float near = (1.0 - smoothstep(20.0, 150.0, length(center - uPointer.xy * uSize))) * uPointer.z;
      float hover = near * smoothstep(0.3, 0.6, seed * 0.6 + drift * 0.4);
      float alpha = clamp(max(lit * 0.75, hover), 0.0, 1.0);
      vec3 color = mix(uPlusInk, uPlusAccent, clamp(hover * 1.4, 0.0, 1.0));
      gl_FragColor = vec4(color * alpha, alpha);
    }
  `,pe=`
    uniform vec3 uStripPrimary;
    uniform vec3 uStripAccent;
    uniform vec3 uStripHighlight;
    uniform float uStripThreeColors;
    uniform float uStripLayout;
    uniform float uStripRows;
    uniform float uStripMotion;
    uniform float uStripPhase;
    varying vec2 vUv;
    ${U}

    vec3 stripColor(float tone) {
      if (uStripThreeColors < 0.5) return mix(uStripPrimary, uStripAccent, tone);
      vec3 color = mix(uStripPrimary, uStripAccent, smoothstep(0.0, 0.6, tone));
      return mix(color, uStripHighlight, smoothstep(0.5, 1.0, tone));
    }

    void main() {
      vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
      // Geometry changes below the raster; every layout shares the same 1px dither.
      float bandPosition = uv.y;
      if (uStripLayout > 3.5 && uStripLayout < 4.5) bandPosition += uv.x * 0.48;
      if (uStripLayout > 4.5 && uStripLayout < 5.5) bandPosition += abs(uv.x - 0.5) * 0.8;
      if (uStripLayout > 5.5) bandPosition = length(vec2((uv.x - 0.5) * 1.2, uv.y + 0.2));
      float band = bandPosition * uStripRows;
      float row = floor(band);
      float localY = fract(band);
      float x = vUv.x;
      float phase = uStripPhase * 6.28318530718;
      // Move the color field and geometry underneath a stationary pixel raster.
      if (uStripMotion > 1.5 && uStripMotion < 2.5) {
        x = fract(x - sin(phase + row * 0.55) * 0.25);
      }
      vec3 ink = vec3(0.0);

      if (uStripLayout < 0.5 || uStripLayout > 3.5) {
        // Alternate folds: each hard cut resets a broad diagonal shadow.
        float direction = mod(row, 2.0);
        float across = mix(x, 1.0 - x, direction);
        if (uStripMotion > 0.5 && uStripMotion < 1.5) {
          across = clamp(across + sin(phase + row * 0.7) * 0.24, 0.0, 1.0);
        }
        // On shaped pleats the highlight crosses each fold rather than only its length.
        if (uStripLayout > 3.5) {
          float travel = sin(phase + row * 0.48) * 0.16;
          float hue = clamp(localY * 0.78 + across * 0.22 + travel, 0.0, 1.0);
          float ridge = pow(sin(localY * 3.14159265), 0.75);
          ink = stripColor(hue) * (0.07 + 0.93 * ridge) * (0.72 + 0.28 * across);
        } else {
          vec3 color = stripColor(smoothstep(0.12, 0.88, across));
          float shadow = smoothstep(0.0, 0.85, across) * smoothstep(0.08, 0.96, localY);
          ink = color * (1.0 - shadow);
        }
      } else if (uStripLayout < 1.5) {
        // Quarter-width cuts keep the same modular rhythm as the pitch-deck reference.
        float stepRow = mod(row, 6.0);
        float start = (stepRow == 1.0 || stepRow == 3.0 || stepRow == 5.0) ? 0.25 : 0.0;
        float end = (stepRow == 0.0 || stepRow == 2.0 || stepRow == 5.0) ? 0.75 : 1.0;
        float gap = stepRow == 1.0 && x >= 0.5 && x < 0.75 ? 0.0 : 1.0;
        float mask = step(start, x) * (1.0 - step(end, x)) * gap;
        float across = fract(x + mod(row * 3.0, 5.0) * 0.25);
        vec3 color = stripColor(smoothstep(0.24, 0.92, across));
        float light = smoothstep(0.0, 0.48, across);
        ink = color * light * mask;
      } else if (uStripLayout < 2.5) {
        // Offset longer ribbons, leaving complete black gaps between their ends.
        float offset = mod(row, 4.0) * 0.25;
        float across = fract(x + offset);
        float mask = 1.0 - step(0.75, across);
        float reverse = mod(row, 2.0);
        float hue = mix(across / 0.75, 1.0 - across / 0.75, reverse);
        vec3 color = stripColor(smoothstep(0.0, 1.0, hue));
        float light = smoothstep(0.0, 0.38, across) * (1.0 - localY * 0.18);
        ink = color * light * mask;
      } else {
        // Unequal vertical panels reproduce the narrow-to-wide rhythm of the reference.
        float column = pow(uv.x, 0.76) * uStripRows;
        row = floor(column);
        float across = fract(column);
        float travel = sin(phase + row * 0.8) * 0.12;
        float hue = clamp(across + travel + sin(uv.y * 2.2 + phase) * 0.08, 0.0, 1.0);
        float light = smoothstep(0.015, 0.45 + travel, across);
        float mask = 1.0 - step(0.955, across);
        ink = stripColor(smoothstep(0.12, 0.96, hue)) * light * mask;
      }

      if (uStripMotion > 2.5) {
        ink *= 0.7 + 0.3 * cos(phase - x * 4.0 + row * 0.65);
      }
      gl_FragColor = vec4(ink, 1.0);
      #include <colorspace_fragment>
      // Quantize display-space tones with fixed one-CSS-pixel Bayer samples.
      // Screen-space sampling keeps the grain size unchanged on resize and retina.
      float threshold = bayer8(gl_FragCoord.xy);
      gl_FragColor.rgb = floor(clamp(gl_FragColor.rgb, 0.0, 1.0) * 7.0 + threshold) / 7.0;
    }
  `;class ve extends HTMLElement{static observedAttributes=["data-gradient-look"];look={density:1,inkStrength:1,organic:0,spread:1};renderer;scene;camera;mesh;events=new AbortController;graphicsEvents;resizeObserver;intersectionObserver;motion=matchMedia("(prefers-reduced-motion: reduce)");scaleY=0;opacity=0;centerReveal=1;frame=0;visible=!1;starting=!1;contextLost=!1;glyphTexture;revealTrailTexture;revealTrail;previousRevealPointer;finePointer=matchMedia("(hover: hover) and (pointer: fine)");pointer={x:.5,y:.5,strength:0};targetPointer={x:.5,y:.5,strength:0};trailTime=0;meshTime=0;lavaBlobs=[];lavaBalanceSamples=new Float32Array(240);lavaBalanceReady=!1;trailActive=!1;lastDraw=0;stripTime=0;stripPeriod=12;attributeChangedCallback(){try{const i=JSON.parse(this.dataset.gradientLook||"{}");this.look={density:k(i.density??1,.1,4),inkStrength:k(i.inkStrength??1),organic:k(i.organic??0),spread:k(i.spread??1,.5,1.5)},this.requestDraw()}catch{}}connectedCallback(){this.events=new AbortController;const{signal:i}=this.events;this.querySelector(".strip-motion-control")?.addEventListener("click",()=>{const t=this.dataset.userPaused!=="true";this.dataset.userPaused=String(t),this.querySelector("[data-strip-control-label]").textContent=t?"Resume animation":"Pause animation",this.lastDraw=0,this.requestDraw()},{signal:i}),this.motion.matches&&this.setReveal(1,1),this.motion.addEventListener("change",()=>{this.motion.matches&&(this.setReveal(1,1),this.clearMeshInteraction()),this.requestDraw()},{signal:i}),document.addEventListener("visibilitychange",()=>{this.lastDraw=0,document.hidden?this.releaseMeshPointer():this.requestDraw()},{signal:i}),(this.dataset.gradientMode==="mesh"||this.dataset.gradientMode==="plus")&&(this.parentElement?.addEventListener("pointermove",this.onMeshPointerMove,{signal:i}),this.parentElement?.addEventListener("pointerleave",this.releaseMeshPointer,{signal:i}),this.parentElement?.addEventListener("pointercancel",this.releaseMeshPointer,{signal:i}),window.addEventListener("blur",this.releaseMeshPointer,{signal:i}),this.finePointer.addEventListener("change",()=>{this.finePointer.matches||this.clearMeshInteraction(),this.requestDraw()},{signal:i})),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(this),this.intersectionObserver=new IntersectionObserver(([t])=>{if(this.visible=t.isIntersecting,this.lastDraw=0,!this.visible&&(this.releaseMeshPointer(),this.dataset.gradientMode==="strips"&&this.renderer)){cancelAnimationFrame(this.frame),this.frame=0,this.disposeGraphics();const e=this.querySelector("canvas");e?.replaceWith(e.cloneNode(!1)),this.starting=!1,this.contextLost=!1,this.dataset.state="loading"}this.visible&&(this.initialize(),this.requestDraw())},{rootMargin:this.dataset.gradientMode==="mesh"||this.dataset.stripAnimated==="true"?"0px":"200px"}),this.intersectionObserver.observe(this)}setReveal(i,t,e=1){this.scaleY=this.motion.matches?1:Math.max(0,i),this.opacity=this.motion.matches?1:k(t),this.centerReveal=this.motion.matches?1:k(e),this.requestDraw()}onMeshPointerMove=i=>{if(i.pointerType==="touch"||this.motion.matches||!this.finePointer.matches||this.dataset.interactive==="false")return;const t=this.getBoundingClientRect();if(!t.width||!t.height)return;const e=k((i.clientX-t.left)/t.width),a=k(1-(i.clientY-t.top)/t.height);this.targetPointer.strength||(this.pointer.x=e,this.pointer.y=a,this.previousRevealPointer=void 0),this.targetPointer={x:e,y:a,strength:1},this.requestDraw()};releaseMeshPointer=()=>{this.targetPointer.strength=0,this.previousRevealPointer=void 0,this.requestDraw()};clearMeshInteraction(){this.pointer.strength=this.targetPointer.strength=0,this.trailActive=!1,this.previousRevealPointer=void 0,this.revealTrail?.pixels.fill(0),this.revealTrail?.strengths.fill(0),this.revealTrail?.paintedAt.fill(0),this.revealTrailTexture&&(this.revealTrailTexture.needsUpdate=!0)}updateLava(i){if(!this.mesh)return;const t=i/1e3,e=this.meshTime,a=1-Math.exp(-t*.38);this.lavaBlobs.forEach((s,n)=>{const u=Math.sin(e*.27+s.phase)*.022+Math.sin(e*.113+s.phase*1.7)*.012,c=Math.sin(e*.19+s.phase*1.3)*.025+Math.cos(e*.073+s.phase)*.014;s.vx+=(u-s.vx)*a,s.vy+=(c-s.vy)*a,s.spin+=(Math.sin(e*.17+s.phase)*.075-s.spin)*a,s.vx=k(s.vx,-.24,.24),s.vy=k(s.vy,-.24,.24),s.spin=k(s.spin,-.6,.6),s.x+=s.vx*t,s.y+=s.vy*t;for(const[o,l]of[["x","vx"],["y","vy"]])s[o]<-.18&&(s[o]=-.18,s[l]=Math.abs(s[l])*.65),s[o]>1.18&&(s[o]=1.18,s[l]=-Math.abs(s[l])*.65);s.angle+=s.spin*t;const d=Math.min(.3,Math.hypot(s.vx,s.vy)*1.4),v=s.rx*(1+Math.sin(e*.31+s.phase)*.17+d),p=s.ry*(1+Math.sin(e*.237+s.phase*1.4)*.19-d*.5),r=s.strength*(1+Math.sin(e*.163+s.phase)*.1);this.mesh.material.uniforms.uLavaBlobs.value[n].set(s.x,s.y,v,p),this.mesh.material.uniforms.uLavaShapes.value[n].set(r,Math.cos(s.angle),Math.sin(s.angle),0)}),this.balanceLava(i)}balanceLava(i){if(!this.mesh||!this.lavaBlobs.length)return;const t=this.mesh.material.uniforms,e=t.uLavaBlobs.value,a=t.uLavaShapes.value,{scale:s,offset:n}=$(e,a,this.meshTime,this.look.spread,this.lavaBalanceSamples),u=this.lavaBalanceReady?1-Math.exp(-i/1200):1,c=t.uLavaBalance.value;c.x+=(s-c.x)*u,c.y+=(n-c.y)*u,this.lavaBalanceReady=!0}async initialize(){if(this.starting||this.renderer)return;this.starting=!0;const{signal:i}=this.events;try{const t=await G(()=>import("./three.module.BBUFTByH.js?dpl=dpl_AfqEcNpFnMW2RJ6CfsLMw7vWFZfM").then(l=>l.d4),[]);if(i.aborted)return;if(this.dataset.gradientMode==="strips"&&!this.visible){this.starting=!1;return}const e=this.querySelector("canvas"),a=this.dataset.gradientMode==="plus";this.renderer=new t.WebGLRenderer({canvas:e,antialias:!1,depth:!1,stencil:!1,alpha:a,powerPreference:"low-power"}),a&&this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(1),this.scene=new t.Scene,this.camera=new t.Camera;const s=getComputedStyle(this),n=l=>new t.Color(s.getPropertyValue(l).trim()),u=this.dataset.gradientMode==="mesh",c=this.dataset.mesh?JSON.parse(this.dataset.mesh):{},d=c.palette??J.development,v=c.text?.trim()?c.text:B,p=this.dataset.gradientMode==="strips"?JSON.parse(this.dataset.strips||"{}"):void 0;this.stripPeriod=Math.max(1,p?.period??12);const r=l=>l.startsWith("var(")?n(l.slice(4,-1)):new t.Color(l);u&&(this.lavaBlobs=X(),this.glyphTexture=W(t,v),this.revealTrailTexture=new t.DataTexture(new Uint8Array(1),1,1,t.RedFormat),this.revealTrailTexture.minFilter=this.revealTrailTexture.magFilter=t.NearestFilter,this.revealTrailTexture.generateMipmaps=!1,this.revealTrailTexture.needsUpdate=!0);const o=new t.ShaderMaterial({vertexShader:V,fragmentShader:a?ue:p?pe:j,depthTest:!1,depthWrite:!1,defines:u?{MESH_GRADIENT:1}:{},uniforms:{...p?{uStripPrimary:{value:r(p.palette[0])},uStripAccent:{value:r(p.palette[1])},uStripHighlight:{value:r(p.palette[2]??p.palette[1])},uStripThreeColors:{value:p.palette[2]?1:0},uStripLayout:{value:["folded","staggered","woven","columns","diagonal","chevron","arc"].indexOf(p.layout)},uStripRows:{value:p.rows},uStripMotion:{value:p.motion?["flow","slide","wave"].indexOf(p.motion)+1:0},uStripPhase:{value:0}}:{},...a?(()=>{const l=(JSON.parse(this.dataset.plus||"{}").anchors??[]).slice(0,4);return{uPointer:{value:new t.Vector3(.5,.5,0)},uPlusAnchors:{value:[0,1,2,3].map(w=>{const[h=0,f=0,g=0,x=0]=l[w]??[];return new t.Vector4(h,f,g,x)})},uPlusAnchorCount:{value:l.length},uPlusInk:{value:n("--color-light-700")},uPlusAccent:{value:n("--color-brand-300")}}})():{},uSize:{value:new t.Vector2(1,1)},uScaleY:{value:this.scaleY},uOpacity:{value:this.opacity},uCenterReveal:{value:this.centerReveal},uRadiusX:{value:.6463},uDensity:{value:this.look.density},uInkStrength:{value:this.look.inkStrength},uOrganic:{value:this.look.organic},uSpread:{value:this.look.spread},uPaper:{value:u?r(d[0]):n("--color-light-950")},uTextColor:{value:r(c.textColor??d[0])},uTextColorOverride:{value:c.textColor?1:0},uBlue:{value:u?r(d[1]):n("--color-brand-600")},uOrange:{value:u?r(d[2]):n("--color-accent-500")},uPurple:{value:u?r(d[3]):n("--color-brand-400")},uLavaTime:{value:0},uLavaBalance:{value:new t.Vector2(1,0)},uLavaBlobs:{value:this.lavaBlobs.map(l=>new t.Vector4(l.x,l.y,l.rx,l.ry))},uLavaShapes:{value:this.lavaBlobs.map(l=>new t.Vector4(l.strength,1,0,0))},uGlyphs:{value:this.glyphTexture??null},uGlyphCount:{value:Array.from(v).length},uTypeCellHeight:{value:14},uRevealTrail:{value:this.revealTrailTexture??null},uRevealTrailSize:{value:new t.Vector2(1,1)}}});this.mesh=new t.Mesh(new t.PlaneGeometry(2,2),o),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),u&&this.balanceLava(0),this.graphicsEvents=new AbortController,e.addEventListener("webglcontextlost",l=>{l.preventDefault(),this.contextLost=!0,this.dataset.state="fallback"},{signal:this.graphicsEvents.signal}),e.addEventListener("webglcontextrestored",()=>{this.contextLost=!1,this.requestDraw()},{signal:this.graphicsEvents.signal}),this.resize()}catch(t){if(i.aborted)return;this.disposeGraphics(),this.dataset.state="fallback",console.warn("[ShaderBox] The CSS gradient is being used.",t)}}resize(){if(!this.renderer||!this.mesh)return;const i=this.clientWidth,t=this.clientHeight;if(!i||!t)return;const e=Math.max(1,Number(this.dataset.pixelSize)||1);if(this.renderer.setSize(Math.max(1,Math.round(i/e)),Math.max(1,Math.round(t/e)),!1),this.mesh.material.uniforms.uSize.value.set(i,t),this.mesh.material.uniforms.uRadiusX.value=parseFloat(getComputedStyle(this).getPropertyValue("--shader-radius-x"))/100,this.revealTrailTexture){const a=window.innerWidth<992?11:14,s=Math.ceil(i/(a*.6)),n=Math.ceil(t/a);if(this.mesh.material.uniforms.uTypeCellHeight.value=a,this.revealTrail?.columns!==s||this.revealTrail.rows!==n){const u=s*n,c=new Uint8Array(u);this.revealTrail={columns:s,rows:n,pixels:c,strengths:new Float32Array(u),paintedAt:new Float64Array(u)},this.revealTrailTexture.dispose(),this.revealTrailTexture.image={data:c,width:s,height:n},this.revealTrailTexture.needsUpdate=!0,this.mesh.material.uniforms.uRevealTrailSize.value.set(s,n)}this.previousRevealPointer=void 0}this.requestDraw()}requestDraw=()=>{this.frame||!this.visible||document.hidden||this.contextLost||!this.renderer||(this.frame=requestAnimationFrame(i=>{if(this.frame=0,!this.visible||document.hidden||this.contextLost||!this.mesh)return;const t=this.dataset.gradientMode==="plus",e=(this.dataset.gradientMode==="mesh"||t)&&!this.motion.matches&&this.dataset.interactive!=="false",a=this.dataset.stripAnimated==="true"&&!this.motion.matches&&this.dataset.userPaused!=="true",n=1e3/(this.targetPointer.strength>0||this.pointer.strength>0||this.trailActive||a?60:30);if((e||a)&&this.lastDraw&&i-this.lastDraw<n-.5){this.requestDraw();return}const u=this.lastDraw?Math.min(i-this.lastDraw,50):1e3/60;this.lastDraw=i,e&&(this.meshTime+=u/1e3),a&&(this.stripTime=(this.stripTime+u/1e3)%this.stripPeriod),this.mesh.material.uniforms.uStripPhase&&(this.mesh.material.uniforms.uStripPhase.value=this.motion.matches?0:this.stripTime/this.stripPeriod),this.mesh.material.uniforms.uLavaTime.value=this.meshTime;let c=!1;if(this.revealTrail&&this.revealTrailTexture){const d=(v,p)=>Math.abs(v-p)<1e-4?p:v+(p-v)*(1-Math.exp(-u/160));if(this.pointer.x=d(this.pointer.x,this.targetPointer.x),this.pointer.y=d(this.pointer.y,this.targetPointer.y),this.pointer.strength=d(this.pointer.strength,this.targetPointer.strength),!this.motion.matches){this.trailTime+=u/1e3;const v=this.mesh.material.uniforms.uSize.value,p={x:this.pointer.x*v.x,y:this.pointer.y*v.y},r=this.targetPointer.strength>0;if(r||this.trailActive){const o=N(this.revealTrail,this.trailTime,this.mesh.material.uniforms.uTypeCellHeight.value,v.x*se,p,this.previousRevealPointer??p,this.pointer.strength,r,re);o.changed&&(this.revealTrailTexture.needsUpdate=!0),this.trailActive=o.active}this.previousRevealPointer=r?p:void 0,c=this.trailActive||r||this.pointer.strength>0}}if(t&&this.mesh.material.uniforms.uPointer){const d=(v,p,r)=>v+(p-v)*(1-Math.exp(-u/r));this.pointer.x=d(this.pointer.x,this.targetPointer.x,90),this.pointer.y=d(this.pointer.y,this.targetPointer.y,90),this.pointer.strength=d(this.pointer.strength,this.targetPointer.strength,this.targetPointer.strength?160:220),this.pointer.strength<.002&&!this.targetPointer.strength&&(this.pointer.strength=0),this.mesh.material.uniforms.uPointer.value.set(this.pointer.x,this.pointer.y,this.pointer.strength),c=this.pointer.strength>0}e&&!t&&this.updateLava(u),this.mesh.material.uniforms.uScaleY.value=this.scaleY,this.mesh.material.uniforms.uOpacity.value=this.opacity,this.mesh.material.uniforms.uCenterReveal.value=this.centerReveal,this.mesh.material.uniforms.uDensity.value=this.look.density,this.mesh.material.uniforms.uInkStrength.value=this.look.inkStrength,this.mesh.material.uniforms.uOrganic.value=this.look.organic,this.mesh.material.uniforms.uSpread.value=this.look.spread,this.renderer.render(this.scene,this.camera),this.dataset.state="ready",c||e||a?this.requestDraw():this.lastDraw=0}))};disposeGraphics(){this.graphicsEvents?.abort(),this.glyphTexture?.dispose(),this.revealTrailTexture?.dispose(),this.glyphTexture=void 0,this.revealTrailTexture=void 0,this.revealTrail=void 0,this.previousRevealPointer=void 0,this.trailTime=0,this.meshTime=0,this.lavaBlobs=[],this.lavaBalanceReady=!1,this.trailActive=!1,this.mesh?.geometry.dispose(),this.mesh?.material.dispose(),this.renderer?.dispose(),this.renderer?.forceContextLoss(),this.mesh=void 0,this.renderer=void 0,this.scene=void 0,this.camera=void 0}disconnectedCallback(){cancelAnimationFrame(this.frame),this.frame=0,this.events.abort(),this.resizeObserver?.disconnect(),this.intersectionObserver?.disconnect(),this.disposeGraphics(),this.starting=!1,this.contextLost=!1}}async function fe(y,i,t,e){const[a,{SVGLoader:s}]=await Promise.all([fetch(i,{signal:t}),G(()=>import("./SVGLoader.DQ4Wh9hE.js?dpl=dpl_AfqEcNpFnMW2RJ6CfsLMw7vWFZfM"),[])]);if(!a.ok)throw new Error("SVG background could not be loaded.");const n=new s().parse(await a.text());t.throwIfAborted();const[u,c,d,v]=n.xml.getAttribute("viewBox").trim().split(/[\s,]+/).map(Number),p=[],r=[];for(const h of n.paths)for(const f of h.subPaths){const g=f.getPoints(1),x=Math.min(...g.map(b=>b.x)),m=Math.max(...g.map(b=>b.x)),T=Math.min(...g.map(b=>b.y)),M=Math.max(...g.map(b=>b.y));if(!(m<=x||M<=T))for(const[b,P]of[[-2.18,-3.63],[2.18,-3.63],[-2.18,3.63],[2.18,3.63]])p.push(((x+m)/2-u+b)/d,1-((T+M)/2-c+P)/v,(m-x)*.55,(M-T)*.55),r.push(h.color.r,h.color.g,h.color.b)}const o=new y.InstancedBufferGeometry;o.setIndex([0,1,2,2,3,0]),o.setAttribute("position",new y.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),o.setAttribute("aLayout",new y.InstancedBufferAttribute(new Float32Array(p),4)),o.setAttribute("aInk",new y.InstancedBufferAttribute(new Float32Array(r),3)),o.instanceCount=p.length/4;const l=new y.ShaderMaterial({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uResolution:e.uResolution,uLifeTime:e.uLifeTime,uSourceSize:{value:new y.Vector2(d,v)}},vertexShader:`
        attribute vec4 aLayout;
        attribute vec3 aInk;
        uniform vec2 uResolution;
        uniform float uLifeTime;
        uniform vec2 uSourceSize;
        varying vec2 vCross;
        varying vec3 vInk;
        void main() {
          float phase = uLifeTime * 6.28318530718 / 28.0;
          vec2 band = vec2(aLayout.y * 8.0, aLayout.x * 6.0);
          vec2 drift = vec2(sin(phase + band.x) - sin(band.x), sin(phase + band.y) - sin(band.y)) * vec2(4.0, 3.0);
          float scale = max(uResolution.x / uSourceSize.x, uResolution.y / uSourceSize.y) * 0.8;
          // Move the lower-left anchor a quarter-section left and down from center.
          vec2 center = aLayout.xy * uSourceSize * scale - uResolution * 0.25;
          vec2 offset = position.xy * aLayout.zw * scale + drift;
          gl_Position = vec4((center + offset) / uResolution * 2.0, 0.0, 1.0);
          vCross = position.xy;
          vInk = aInk;
        }
      `,fragmentShader:`
        varying vec2 vCross;
        varying vec3 vInk;
        void main() {
          vec2 p = abs(vCross);
          float edge = min(max(p.x - 0.105, p.y - 0.5), max(p.x - 0.5, p.y - 0.096));
          float aa = max(fwidth(edge), 0.001);
          float coverage = 1.0 - smoothstep(-aa, aa, edge);
          if (coverage < 0.005) discard;
          gl_FragColor = vec4(vInk, coverage * 0.82);
          #include <colorspace_fragment>
        }
      `}),w=new y.Mesh(o,l);return w.frustumCulled=!1,w}class me extends HTMLElement{renderer;scene;camera;mesh;texture;haloTexture;exteriorTexture;growthTexture;glyphTexture;depthTexture;revealTrailTexture;revealTrail;previousRevealPointer;islandRelief;svgField;growthElements=[];growthProgress=new Float32Array(0);islandTones;island=!1;sky=!1;finePointer=matchMedia("(hover: hover) and (pointer: fine)");flower;events=new AbortController;resizeObserver;intersectionObserver;motion=matchMedia("(prefers-reduced-motion: reduce)");rect;frame=0;lastDraw=0;entry=0;lifeTime=0;typeTime=0;typeRippleIndex=0;visible=!1;starting=!1;contextLost=!1;userPaused=!1;visibility=1;targetVisibility=1;pointer={x:0,y:0,strength:0};targetPointer={x:0,y:0,strength:0};get spatialIsland(){return this.dataset.islandStyle==="type"||this.dataset.islandStyle==="reveal"||this.dataset.islandStyle==="engraved"}connectedCallback(){this.events=new AbortController,this.flower=JSON.parse(this.dataset.flower??"null"),this.island=this.dataset.variant==="island",this.sky=this.dataset.variant==="sky",(this.island||this.sky)&&(this.entry=1),this.dataset.reducedMotion=String(this.motion.matches);const i={signal:this.events.signal,passive:!0},t=this.spatialIsland&&this.dataset.islandLayout!=="panel"?this.closest("section")??this:this;t.addEventListener("pointerenter",e=>{!this.island||e.pointerType==="touch"||!this.finePointer.matches||this.onPointerMove(e)},i),t.addEventListener("pointermove",this.onPointerMove,i),t.addEventListener("pointerleave",this.releasePointer,i),t.addEventListener("pointercancel",this.releasePointer,i),this.dataset.islandStyle==="type"&&t.addEventListener("click",this.onTypeClick,i),this.querySelector(".dither-control")?.addEventListener("click",()=>{this.userPaused=!this.userPaused,this.dataset.userPaused=String(this.userPaused);const e=this.querySelector("button");e.setAttribute("aria-pressed",String(this.userPaused)),e.setAttribute("aria-label",this.userPaused?"Play animation":"Pause animation"),e.title=this.userPaused?"Play animation":"Pause animation",this.lastDraw=0,this.wake()},{signal:this.events.signal}),window.addEventListener("scroll",()=>{this.rect=void 0,this.releasePointer()},i),document.addEventListener("visibilitychange",()=>{document.hidden?this.stop():this.wake()},i),this.motion.addEventListener("change",()=>{this.dataset.reducedMotion=String(this.motion.matches),this.motion.matches&&(this.entry=1,this.pointer={x:0,y:0,strength:0},this.targetPointer={...this.pointer},this.growthElements.forEach(e=>{e.progress=0,e.target=0}),this.growthProgress.fill(0),this.clearRevealTrail(),this.mesh?.material.uniforms.uTypeRipples.value.forEach(e=>{e.z=2})),this.lastDraw=0,this.wake()},i),this.finePointer.addEventListener("change",this.releasePointer,i),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(this),this.intersectionObserver=new IntersectionObserver(([e])=>{this.visible=e.isIntersecting&&e.intersectionRatio>.02,this.targetVisibility=L((e.intersectionRatio-.03)/.67),this.visible?(this.initialize(),this.wake()):this.stop()},{threshold:Array.from({length:21},(e,a)=>a/20)}),this.intersectionObserver.observe(this)}async initialize(){if(this.starting||this.renderer)return;this.starting=!0;const i=this.events.signal;try{const t=this.sky?void 0:new Image;t&&(t.src=this.flower.source);const[e]=await Promise.all([G(()=>import("./three.module.BBUFTByH.js?dpl=dpl_AfqEcNpFnMW2RJ6CfsLMw7vWFZfM").then(o=>o.d4),[]),t?.decode()]);if(i.aborted)return;const{pixels:a,width:s,height:n}=this.sky?{pixels:new Uint8Array(1),width:1,height:1}:this.island?he(t):le(t,this.flower);this.texture=new e.DataTexture(a,s,n,e.RedFormat),this.texture.minFilter=this.texture.magFilter=e.LinearFilter,this.texture.generateMipmaps=!1,this.texture.needsUpdate=!0;const u=this.island||this.sky?de(a,s,n):void 0;if(u&&(this.haloTexture=new e.DataTexture(u.pixels,u.grid,u.grid,e.RGBAFormat),this.haloTexture.minFilter=this.haloTexture.magFilter=e.LinearFilter,this.haloTexture.generateMipmaps=!1,this.haloTexture.needsUpdate=!0,this.island&&(this.exteriorTexture=new e.DataTexture(u.exterior,u.grid,u.grid,e.RedFormat),this.exteriorTexture.minFilter=this.exteriorTexture.magFilter=e.LinearFilter,this.exteriorTexture.generateMipmaps=!1,this.exteriorTexture.needsUpdate=!0)),this.island){this.islandTones={pixels:a,width:s,height:n};const o=ce(a,s,n);this.growthElements=o.elements,this.growthProgress=new Float32Array(o.elements.length),this.growthTexture=new e.DataTexture(o.pixels,o.width,o.height,e.RGFormat),this.growthTexture.minFilter=this.growthTexture.magFilter=e.LinearFilter,this.growthTexture.generateMipmaps=!1,this.growthTexture.needsUpdate=!0}const c=this.querySelector("canvas");this.renderer=new e.WebGLRenderer({canvas:c,alpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"}),this.renderer.setPixelRatio(1),this.renderer.setClearColor(0,0),this.scene=new e.Scene,this.camera=new e.Camera;const d=getComputedStyle(this),v=this.dataset.islandStyle==="engraved",p=this.island&&this.spatialIsland;p&&(this.glyphTexture=W(e),this.islandRelief=ne(a,s,n),this.depthTexture=new e.DataTexture(this.islandRelief.pixels,this.islandRelief.grid,this.islandRelief.grid,e.RedFormat),this.depthTexture.minFilter=this.depthTexture.magFilter=e.LinearFilter,this.depthTexture.generateMipmaps=!1,this.depthTexture.needsUpdate=!0),(this.dataset.islandStyle==="reveal"||v)&&(this.revealTrailTexture=new e.DataTexture(new Uint8Array(1),1,1,e.RedFormat),this.revealTrailTexture.minFilter=this.revealTrailTexture.magFilter=e.NearestFilter,this.revealTrailTexture.generateMipmaps=!1,this.revealTrailTexture.needsUpdate=!0);const r=new e.ShaderMaterial({defines:p?{TYPE_ISLAND:1,...this.dataset.islandStyle==="reveal"||v?{DITHER_REVEAL:1}:{},...v?{ENGRAVED_ISLAND:1}:{}}:{},vertexShader:V,fragmentShader:this.sky?ee:this.island?te.replaceAll("__GROWTH_COUNT__",String(this.growthElements.length)):K,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTones:{value:this.texture},uGlyphs:{value:this.glyphTexture??null},uDepth:{value:this.depthTexture??null},uGlyphCount:{value:B.length},uIslandCenter:{value:new e.Vector2(.7,.5)},uIslandSize:{value:1},uIslandTilt:{value:new e.Vector2},uTypeTime:{value:0},uTypeCellHeight:{value:14},uTypeRipples:{value:Array.from({length:8},()=>new e.Vector3(0,0,2))},uRevealTrail:{value:this.revealTrailTexture??null},uRevealTrailSize:{value:new e.Vector2(1,1)},uInk:{value:new e.Color(d.getPropertyValue(v?"--color-dark-700":this.island?"--color-light-500":"--color-dark-800").trim()||(v?"#50515b":this.island?"#8c8e99":"#3d3e45"))},uLeafDarkInk:{value:new e.Color("#3d6548")},uLeafLightInk:{value:new e.Color("#86a45e")},uWoodInk:{value:new e.Color("#81634d")},uPathInk:{value:new e.Color("#c0a27b")},uBlossomInk:{value:new e.Color("#c997a2")},uHalo:{value:this.haloTexture??null},uExterior:{value:this.exteriorTexture??null},uGrowthMap:{value:this.growthTexture??null},uGrowthBounds:{value:this.growthElements.map(o=>new e.Vector4(...o.bounds))},uGrowthTiles:{value:this.growthElements.map(o=>new e.Vector4(...o.tile))},uGrowthProgress:{value:this.growthProgress},uMistInk:{value:new e.Color(d.getPropertyValue("--color-brand-300").trim()||"#b5befb")},uPaperInk:{value:new e.Color(d.getPropertyValue("--color-light-950").trim()||"#fafafa")},uResolution:{value:new e.Vector2(1,1)},uPointer:{value:new e.Vector3},uFit:{value:new e.Vector2(1,1)},uEntry:{value:0},uVisibility:{value:1},uLifeTime:{value:0},uLifeEnabled:{value:1}}});if(this.mesh=new e.Mesh(new e.PlaneGeometry(2,2),r),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),this.sky&&this.dataset.skySvg){const o=await fe(e,this.dataset.skySvg,i,r.uniforms);if(i.aborted){o.geometry.dispose(),o.material.dispose();return}this.svgField=o,this.scene.add(o),this.mesh.visible=!1}c.addEventListener("webglcontextlost",o=>{o.preventDefault(),this.contextLost=!0,this.stop(),this.dataset.state="fallback"},{signal:i}),c.addEventListener("webglcontextrestored",()=>{this.contextLost=!1,this.wake()},{signal:i}),this.resize()}catch(t){if(i.aborted)return;this.stop(),this.disposeGraphics(),this.dataset.state="fallback",console.warn("[ShaderBox] The static illustration is being used.",t)}}resize(){if(!this.renderer||!this.mesh)return;this.rect=this.getBoundingClientRect();const{width:i,height:t}=this.rect;if(!i||!t)return;const e=this.island||this.sky?Math.max(1,Math.round(i/Number(this.dataset.pixelSize))):Math.round(k(i/Number(this.dataset.pixelSize),140,320)),a=Math.max(1,Math.round(e*t/i));this.renderer.setSize(e,a,!1);const s=i/t/(this.island?1:4/3);this.mesh.material.uniforms.uFit.value.set(Math.max(1,s),Math.max(1,1/s)),this.mesh.material.uniforms.uResolution.value.set(e,a);const n=this.dataset.islandLayout==="panel",u=(n?window.innerWidth:e)<992?11:14;if(this.mesh.material.uniforms.uTypeCellHeight.value=u,this.spatialIsland){const c=i<992;this.mesh.material.uniforms.uIslandCenter.value.set(n||c?.5:.7,n?.5:c?.27:.5),this.mesh.material.uniforms.uIslandSize.value=n?Math.min(e*.94,a*.9):c?Math.min(e*.84,a*.38):Math.min(e*.5,a*.88)}if(this.revealTrailTexture){const c=Math.ceil(e/(u*.6)),d=Math.ceil(a/u);if(this.revealTrail?.columns!==c||this.revealTrail.rows!==d){const v=c*d,p=new Uint8Array(v);this.revealTrail={columns:c,rows:d,pixels:p,strengths:new Float32Array(v),paintedAt:new Float64Array(v)},this.revealTrailTexture.dispose(),this.revealTrailTexture.image={data:p,width:c,height:d},this.revealTrailTexture.needsUpdate=!0,this.mesh.material.uniforms.uRevealTrailSize.value.set(c,d)}this.previousRevealPointer=void 0}this.wake()}onPointerMove=i=>{if(i.pointerType==="touch"||this.dataset.interactive==="false")return;const t=this.rect??=this.getBoundingClientRect();this.island&&!this.finePointer.matches||this.motion.matches||this.userPaused||(this.targetPointer={x:k((i.clientX-t.left)/t.width*2-1,-1,1),y:k(1-(i.clientY-t.top)/t.height*2,-1,1),strength:1},this.wake())};releasePointer=()=>{this.targetPointer.strength=0,this.previousRevealPointer=void 0,this.wake()};clearRevealTrail(){this.previousRevealPointer=void 0,!(!this.revealTrail||!this.revealTrailTexture)&&(this.revealTrail.pixels.fill(0),this.revealTrail.strengths.fill(0),this.revealTrail.paintedAt.fill(0),this.revealTrailTexture.needsUpdate=!0)}updateRevealTrail(){if(!this.revealTrail||!this.revealTrailTexture||!this.mesh)return;const i=this.mesh.material.uniforms.uResolution.value,t=(this.dataset.islandLayout==="panel"?window.innerWidth:i.x)*ie,e=this.targetPointer.strength>0,a={x:(this.pointer.x*.5+.5)*i.x,y:(this.pointer.y*.5+.5)*i.y},s=N(this.revealTrail,this.typeTime,this.mesh.material.uniforms.uTypeCellHeight.value,t,a,this.previousRevealPointer??a,this.pointer.strength,e);this.previousRevealPointer=e?a:void 0,s.changed&&(this.revealTrailTexture.needsUpdate=!0)}onTypeClick=i=>{if(!this.mesh||this.motion.matches||this.userPaused||this.dataset.interactive==="false"||i.target instanceof Element&&i.target.closest("a, button, input, textarea, select"))return;const t=this.getBoundingClientRect();if(!t.width||!t.height)return;const e=this.mesh.material.uniforms.uTypeRipples.value;e[this.typeRippleIndex].set(k((i.clientX-t.left)/t.width),k(1-(i.clientY-t.top)/t.height),0),this.typeRippleIndex=(this.typeRippleIndex+1)%e.length,this.wake()};wake(){this.frame||!this.mesh||!this.visible||document.hidden||this.contextLost||(this.frame=requestAnimationFrame(this.draw))}draw=i=>{if(this.frame=0,!this.renderer||!this.mesh||!this.visible||document.hidden||this.contextLost)return;if(this.island||this.sky){this.drawIsland(i);return}const t=this.motion.matches,e=!t&&!this.userPaused,a=this.pointer.x!==this.targetPointer.x||this.pointer.y!==this.targetPointer.y||this.pointer.strength!==this.targetPointer.strength,s=this.entry<1||a||this.visibility!==this.targetVisibility,n=1e3/k(Number(this.dataset.frameRate),24,s?60:30);if(this.lastDraw&&i-this.lastDraw<n-.5){this.wake();return}const u=this.lastDraw?Math.min(i-this.lastDraw,50):1e3/60;this.lastDraw=i,t?this.entry=1:e&&(this.entry=Math.min(1,this.entry+u/1200)),e&&this.entry===1&&(this.lifeTime+=u/1e3);const c=1-Math.exp(-u/95),d=(r,o)=>Math.abs(r-o)<.001?o:r+(o-r)*c;e&&(this.pointer.x=d(this.pointer.x,this.targetPointer.x),this.pointer.y=d(this.pointer.y,this.targetPointer.y),this.pointer.strength=d(this.pointer.strength,this.targetPointer.strength)),this.visibility=t?1:d(this.visibility,this.targetVisibility);const v=this.mesh.material.uniforms;v.uEntry.value=this.entry,v.uVisibility.value=this.visibility,v.uLifeTime.value=this.lifeTime,v.uLifeEnabled.value=t?0:1,v.uPointer.value.set(this.pointer.x,this.pointer.y,t?0:this.pointer.strength),this.renderer.render(this.scene,this.camera);const p=t?"static":this.userPaused?"paused":this.entry<1?"entering":"living";this.dataset.state!==p&&(this.dataset.state=p),e||!t&&this.visibility!==this.targetVisibility?this.wake():this.lastDraw=0};updateIslandGrowth(i){const t=this.mesh.material.uniforms.uFit.value,e=this.pointer.x*1.35*this.pointer.strength,a=this.pointer.y*.35*this.pointer.strength;let s=this.targetPointer.x*.5*t.x/_,n=this.targetPointer.y*.5*t.y/_;s=s*(1+s*e*.12)+.5,n=n*(1+n*a*.12)+.5;const u=this.islandTones,c=Math.floor(k(s)*(u.width-1)),d=Math.floor(k(1-n)*(u.height-1)),v=L((u.pixels[d*u.width+c]/255-.02)/.63),p=L((n-.46)/.36)*.34+Math.exp(-Math.pow((n-.48)*6,2))*.48+v*.12;if(s-=e*p*.042,n=1-(n-a*p*.042),this.spatialIsland&&this.islandRelief){const r=this.mesh.material.uniforms,o=r.uIslandCenter.value,l=r.uIslandSize.value,w=r.uResolution.value,h=r.uIslandTilt.value,f=(this.targetPointer.x*.5+.5-o.x)*w.x/l+.5,g=(this.targetPointer.y*.5+.5-o.y)*w.y/l+.5;s=f,n=g;const{pixels:x,grid:m}=this.islandRelief;for(let T=0;T<4;T++){const M=Math.floor(k(s)*(m-1)),b=Math.floor(k(1-n)*(m-1)),P=x[b*m+M]/255-.35;s=f-h.x*P,n=g-h.y*P}n=1-n}this.growthElements.forEach((r,o)=>{const l=r.target?.145:.125;r.target=this.targetPointer.strength>0&&Math.hypot(s-r.anchor[0],n-r.anchor[1])<l?1:0;const w=i/(r.target>r.progress?800:900);r.progress+=k(r.target-r.progress,-w,w),this.growthProgress[o]=r.progress})}drawIsland(i){const t=this.pointer.x!==this.targetPointer.x||this.pointer.y!==this.targetPointer.y||this.pointer.strength!==this.targetPointer.strength||this.growthElements.some(d=>d.progress!==d.target)||this.dataset.islandStyle==="type"&&this.mesh.material.uniforms.uTypeRipples.value.some(d=>d.z<1.8),e=1e3/k(Number(this.dataset.frameRate),24,t?60:30);if(this.lastDraw&&i-this.lastDraw<e-.5){this.wake();return}const a=this.lastDraw?Math.min(i-this.lastDraw,50):1e3/60;this.lastDraw=i;const s=this.motion.matches,n=!s&&!this.userPaused,u=(d,v)=>Math.abs(d-v)<1e-4?v:d+(v-d)*(1-Math.exp(-a/160));if(n){this.pointer.x=u(this.pointer.x,this.targetPointer.x),this.pointer.y=u(this.pointer.y,this.targetPointer.y),this.pointer.strength=u(this.pointer.strength,this.targetPointer.strength),this.lifeTime=(this.lifeTime+a/1e3)%28,this.spatialIsland&&(this.typeTime+=a/1e3,this.mesh.material.uniforms.uTypeRipples.value.forEach(v=>{v.z=Math.min(2,v.z+a/1e3)}));const d=this.lifeTime*Math.PI*2/28;this.mesh.material.uniforms.uIslandTilt.value.set(this.pointer.x*this.pointer.strength*.17+Math.sin(d)*.035,this.pointer.y*this.pointer.strength*.08+Math.sin(d*2)*.012),this.island&&this.updateIslandGrowth(a),this.revealTrailTexture&&this.updateRevealTrail()}const c=this.mesh.material.uniforms;s&&c.uIslandTilt.value.set(0,0),c.uPointer.value.set(this.pointer.x,this.pointer.y,s?0:this.pointer.strength),c.uLifeTime.value=s?0:this.lifeTime,c.uTypeTime.value=s?0:this.typeTime,this.renderer.render(this.scene,this.camera),this.dataset.state=s?"static":this.userPaused?"paused":"living",this.dataset.effect=this.sky?"floating-dither-sky":this.dataset.islandStyle==="reveal"?"island-dither-text-reveal":this.dataset.islandStyle==="type"?"island-text-field":"floating-dither-clouds",n?this.wake():this.lastDraw=0}stop(){cancelAnimationFrame(this.frame),this.frame=0,this.lastDraw=0}disposeGraphics(){this.mesh?.geometry.dispose(),this.mesh?.material.dispose(),this.texture?.dispose(),this.svgField?.geometry.dispose(),this.svgField?.material.dispose(),this.svgField=void 0,this.haloTexture?.dispose(),this.exteriorTexture?.dispose(),this.growthTexture?.dispose(),this.glyphTexture?.dispose(),this.depthTexture?.dispose(),this.revealTrailTexture?.dispose(),this.renderer?.dispose(),this.renderer?.forceContextLoss(),this.renderer=void 0,this.mesh=void 0,this.texture=void 0,this.haloTexture=void 0,this.exteriorTexture=void 0,this.growthTexture=void 0,this.glyphTexture=void 0,this.depthTexture=void 0,this.revealTrailTexture=void 0,this.revealTrail=void 0,this.previousRevealPointer=void 0,this.islandRelief=void 0,this.typeTime=0,this.typeRippleIndex=0,this.growthElements=[],this.growthProgress=new Float32Array(0),this.islandTones=void 0,this.scene=void 0,this.camera=void 0}disconnectedCallback(){this.stop(),this.events.abort(),this.resizeObserver?.disconnect(),this.intersectionObserver?.disconnect(),this.disposeGraphics(),this.starting=!1,this.contextLost=!1}}const ge=customElements.get("shader-dither-flower");ge||customElements.define("shader-dither-flower",me);customElements.get("shader-dither-gradient")||customElements.define("shader-dither-gradient",ve);
