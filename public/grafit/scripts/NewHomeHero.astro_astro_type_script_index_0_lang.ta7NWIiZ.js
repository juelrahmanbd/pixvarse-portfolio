import{b as De}from"./shader-gradient.CE1njlZ9.js?dpl=dpl_AfqEcNpFnMW2RJ6CfsLMw7vWFZfM";const I=1440,ne=3200/1575,pe=I/ne,le=[.5,.53],_e={center:le,scale:1,lean:0,mirror:1,mode:"native"},Me=[.48,.39],Ue={name:"Fan",spur:!0,hill:!0,mass:{x:-.07,y:0,scale:1},pillars:[{center:[.235,.62],spreadFrom:[.237,.635],scale:.85,lean:-.33,mirror:1,mode:"behind",shape:[[.1517,.518],[.2142,.4968],[.2917,.5842],[.3335,1.07],[.1994,1.074]],rimEdge:4,touchAt:[.177,.628],pillAt:[.191,.4968]},{..._e,spreadFrom:[.5,.592],touchAt:[.455,.419],pillAt:[.502,.306]},{center:[.85,.43],scale:.9,lean:.45,mirror:-1,mode:"behind",clip:!1,shape:[[.7641,.2952],[.8335,.2585],[.904,.2858],[.8544,.7474],[.7931,.4473]],rimEdge:2,facets:[[.7641,.2952],[.8468,.3302],[.904,.2858],[.8345,.6]],spreadFrom:[.807,.51],touchAt:[.875,.3245],pillAt:[.835,.2585]}],line:{startY:553,startSlope:-.08,endY:60,endSlope:-.7}},j=96,Oe=[[.4088,.4444],[.4531,.3841],[.55,.306],[.5953,.4413],[.5828,.5079],[.5672,.6095],[.5625,.6984],[.5969,.8127],[.575,.8063],[.5438,.7365],[.5094,.6603],[.4781,.6095],[.4406,.5524]],be=([a,m],e)=>{let d=!1;for(let n=0,f=e.length-1;n<e.length;f=n++){const[t,l]=e[n],[u,o]=e[f];l>m!=o>m&&a<(u-t)*(m-l)/(o-l)+t&&(d=!d)}return d},K=[[.133,1],[.1447,.962],[.165,.853],[.193,.754],[.217,.698],[.245,.599],[.266,.55],[.29,.5],[.315,.472],[.346,.454],[.37,.468],[.401,.486],[.4088,.4444],[.4531,.3841],[.5,.336],[.533,.294],[.55,.297],[.583,.345],[.6,.308],[.633,.24],[.667,.198],[.7,.178],[.717,.181],[.75,.232],[.783,.345],[.795,.5],[.8,1]],$e=[.55,.306],qe=1160,ke=760,Se=.62,Ne=a=>Se+(1-Se)*Math.min(Math.max((a-ke)/(qe-ke),0),1),Ce=.35,ve=30,Ae=-110,Te=I+110,q=220,Le=0,He=.05,Be=1.3,ze=.3,Xe=.4,We=3.6,Ge=5,xe={delay:.35,duration:6,reach:.56},Ye=30;function ye(a,m,e,d){const n=(t,l,u)=>3*t*u*(1-u)**2+3*l*u*u*(1-u)+u**3,f=(t,l,u)=>3*t*(1-u)**2+6*(l-t)*u*(1-u)+3*(1-l)*u*u;return t=>{if(t<=0||t>=1)return Math.min(Math.max(t,0),1);let l=t;for(let u=0;u<8;u++){const o=f(a,e,l);if(Math.abs(o)<1e-6)break;l-=(n(a,e,l)-t)/o}return n(m,d,Math.min(Math.max(l,0),1))}}const Ve=ye(.25,.1,.75,.9),je=ye(.215,.61,.355,1),Ee=([a,m],e)=>[((a-.5)*e.scale+.5+e.x)*I,((m-.5)*e.scale+.5+e.y)*pe],Fe=([a,m],e)=>[(a/I-.5-e.x)/e.scale+.5,(m/pe-.5-e.y)/e.scale+.5],Pe=([a,m],e)=>{const d=(a-le[0])*ne*e.mirror,n=m-le[1],f=Math.cos(e.lean),t=Math.sin(e.lean);return[e.center[0]+(f*d+t*n)*e.scale/ne,e.center[1]+(-t*d+f*n)*e.scale]},Re=([a,m],e)=>{const d=(a-e.center[0])*ne/e.scale,n=(m-e.center[1])/e.scale,f=Math.cos(e.lean),t=Math.sin(e.lean);return[le[0]+(f*d-t*n)*e.mirror/ne,le[1]+t*d+f*n]};function Ke(a,m,e){const d=a.length,n=[],f=[];for(let o=0;o<d-1;o++)n[o]=a[o+1][0]-a[o][0],f[o]=(a[o+1][1]-a[o][1])/n[o];const t=[m];for(let o=1;o<d-1;o++)t[o]=f[o-1]*f[o]<=0?0:3*(n[o-1]+n[o])/((2*n[o]+n[o-1])/f[o-1]+(n[o]+2*n[o-1])/f[o]);t[d-1]=e;for(let o=0;o<d-1;o++){if(f[o]===0){t[o]=t[o+1]=0;continue}const S=t[o]/f[o],A=t[o+1]/f[o],F=Math.hypot(S,A);F>3&&(t[o]=3/F*S*f[o],t[o+1]=3/F*A*f[o])}const l=o=>o.toFixed(1);let u=`M${l(a[0][0])} ${l(a[0][1])}`;for(let o=0;o<d-1;o++){const[S,A]=a[o],[F,T]=a[o+1];u+=`C${l(S+n[o]/3)} ${l(A+t[o]*n[o]/3)} ${l(F-n[o]/3)} ${l(T-t[o+1]*n[o]/3)} ${l(F)} ${l(T)}`}return u}const Je=`
  attribute vec2 aPosition;
  void main() { gl_Position = vec4(aPosition, 0.0, 1.0); }
`,Qe=`
  precision highp float;
  uniform sampler2D uImage;
  uniform vec2 uResolution;
  uniform float uLevels;
  uniform float uGain;
  uniform float uBlackPoint;
  uniform float uTime;
  uniform float uStill;
  uniform float uCell;           // pixel cell size in canvas pixels (1 = final)
  uniform float uLoad;           // intro: 0 = nothing loaded .. 1 = every pixel in
  uniform float uScatter;        // intro: randomness of each pixel's turn
  uniform vec2 uFrame;           // frame size in px (1440 x 709); line coordinates are in it
  uniform vec2 uLine[${j}];  // pixel line: points evenly spaced along the path, frame px
  uniform float uLineDrawn;      // pixel line: how far it has drawn, in points (0 = not started; < 0 = off)
  uniform vec3 uLineHead;        // pixel line: tip position (xy) and brightness (z)
  uniform vec3 uSpread;          // per crystal: how far its diamond has spread into the rock (image heights)
  uniform vec2 uSpreadFrom[3];   // per crystal: where the spread grows from (render UV)
  uniform vec2 uLineFade;        // pixel line: x where it has faded in, x where it starts fading out
  uniform vec4 uMass;            // x shift, y shift, scale
  uniform vec4 uPillarPlace[3];  // centre x, centre y, scale, lean
  uniform vec4 uPillarLook[3];   // mirror, progress 0..1, seed, mode (0 native, 1 behind)
  uniform vec4 uPillarTouch[3];  // where the line touched it, on the original crystal (xy); z = clip by skyline; w = uses uShape
  uniform vec2 uShapeA[5];       // first hand-drawn outline in render UV (see Pillar.shape)
  uniform vec2 uShapeB[5];       // second hand-drawn outline
  uniform vec2 uShapeRim;        // per outline: which edge gets the glass rim besides the top
  uniform vec2 uFacet[4];        // facets of one shaped pillar: left, front, right corner, end of front edge (render UV)
  uniform float uFacetSlot;      // which outline (1 or 2) has the facets; 0 = none
  uniform float uSpur;
  uniform float uHill;           // 1 = draw the small graphite hill in front of the right crystal           // 1 = draw the rock spur in front of the right crystal
  uniform vec2 uSky[${K.length}];
  ${De}

  const int SKY_POINTS = ${K.length};
  const int OUTLINE_POINTS = 13;
  // Crystal outline in image UV (y down), clockwise from its left corner.
  vec2 outline(int i) {
    if (i == 0) return vec2(0.4088, 0.4444);
    if (i == 1) return vec2(0.4531, 0.3841);
    if (i == 2) return vec2(0.55, 0.306);
    if (i == 3) return vec2(0.5953, 0.4413);
    if (i == 4) return vec2(0.5828, 0.5079);
    if (i == 5) return vec2(0.5672, 0.6095);
    if (i == 6) return vec2(0.5625, 0.6984);
    if (i == 7) return vec2(0.5969, 0.8127);
    if (i == 8) return vec2(0.575, 0.8063);
    if (i == 9) return vec2(0.5438, 0.7365);
    if (i == 10) return vec2(0.5094, 0.6603);
    if (i == 11) return vec2(0.4781, 0.6095);
    return vec2(0.4406, 0.5524);
  }
  // The block's long axis: from its lower tip to its top face.
  const vec2 AXIS_FROM = vec2(0.592, 0.80);
  const vec2 AXIS_TO = vec2(0.475, 0.33);

  float gAspect;
  float gPhase; // slow idle clock, radians

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) { return 0.5 * noise(p) + 0.3 * noise(p * 2.3 + 4.0) + 0.2 * noise(p * 5.1 + 9.0); }
  vec3 render(vec2 uv) { return max(texture2D(uImage, uv).rgb - uBlackPoint, 0.0) / (1.0 - uBlackPoint); }
  float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }

  // Signed distance to the crystal outline, in units of image height (negative inside).
  float outlineDistance(vec2 uv) {
    vec2 p = uv * vec2(gAspect, 1.0);
    float d = 10.0;
    float side = 1.0;
    vec2 prev = outline(OUTLINE_POINTS - 1) * vec2(gAspect, 1.0);
    for (int i = 0; i < OUTLINE_POINTS; i++) {
      vec2 cur = outline(i) * vec2(gAspect, 1.0);
      vec2 e = prev - cur;
      vec2 w = p - cur;
      vec2 b = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
      d = min(d, dot(b, b));
      bool c1 = p.y >= cur.y, c2 = p.y < prev.y, c3 = e.x * w.y > e.y * w.x;
      if ((c1 && c2 && c3) || (!c1 && !c2 && !c3)) side = -side;
      prev = cur;
    }
    return side * sqrt(d);
  }

  // Top edge of the mass at x (render UV). Outside the mass it is the bottom of the image.
  float skyline(float x) {
    float y = 1.0;
    for (int i = 0; i < SKY_POINTS - 1; i++) {
      vec2 a = uSky[i];
      vec2 b = uSky[i + 1];
      if (x >= a.x && x < b.x) y = mix(a.y, b.y, (x - a.x) / (b.x - a.x));
    }
    return y;
  }

  // Rock spur in front of the right crystal: its right edge as drawn in review (render UV, top to bottom).
  // Between the peak's own edge and this line the rock is filled with the peak's texture mirrored at its edge.
  float spurX(float y) {
    if (y < 0.5328) return mix(0.7931, 0.8238, (y - 0.4473) / 0.0855);
    if (y < 0.6679) return mix(0.8238, 0.8519, (y - 0.5328) / 0.1351);
    if (y < 0.7616) return mix(0.8519, 0.8634, (y - 0.6679) / 0.0937);
    return 0.8634 + (y - 0.7616) * 0.107;
  }

  // Fake graphite: real rock texture lifted from the mound in the same render, so tone, grain and light match
  // the mass around it, shaped by the crystal's own broad light and dark so the block still reads as a volume.
  vec3 graphiteAt(vec2 uv) {
    float shade = 0.0;
    for (int i = 0; i < 8; i++) {
      float angle = float(i) * 0.785;
      shade += luma(render(uv + vec2(cos(angle) / gAspect, sin(angle)) * 0.035));
    }
    shade = min(shade / 8.0, 0.45);
    vec2 rockUv = vec2(0.33, 0.74) + (uv - vec2(0.5, 0.53)) * 0.5;
    return render(rockUv) * (0.55 + 2.2 * shade);
  }

  float segmentDistance(vec2 p, vec2 a, vec2 b) {
    vec2 e = b - a;
    vec2 w = p - a;
    return length(w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0));
  }

  // Hand-drawn outline points: outline 1 = uShapeA, 2 = uShapeB (constant indices only, as WebGL 1 requires).
  vec2 shapePoint(float which, int i) {
    if (i == 0) return which > 1.5 ? uShapeB[0] : uShapeA[0];
    if (i == 1) return which > 1.5 ? uShapeB[1] : uShapeA[1];
    if (i == 2) return which > 1.5 ? uShapeB[2] : uShapeA[2];
    if (i == 3) return which > 1.5 ? uShapeB[3] : uShapeA[3];
    return which > 1.5 ? uShapeB[4] : uShapeA[4];
  }

  // Signed distance to a hand-drawn outline, in units of image height (negative inside).
  float shapeDistance(vec2 uv, float which) {
    vec2 p = uv * vec2(gAspect, 1.0);
    float d = 10.0;
    float side = 1.0;
    vec2 prev = shapePoint(which, 4) * vec2(gAspect, 1.0);
    for (int i = 0; i < 5; i++) {
      vec2 cur = shapePoint(which, i) * vec2(gAspect, 1.0);
      vec2 e = prev - cur;
      vec2 w = p - cur;
      vec2 b = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
      d = min(d, dot(b, b));
      bool c1 = p.y >= cur.y, c2 = p.y < prev.y, c3 = e.x * w.y > e.y * w.x;
      if ((c1 && c2 && c3) || (!c1 && !c2 && !c3)) side = -side;
      prev = cur;
    }
    return side * sqrt(d);
  }

  // One crystal, sampled at src (a position on the original crystal). rgb = colour, a = coverage.
  // progress: 0 graphite .. 1 polished. touch: where the line met it; the change spreads out from there.
  // shaped: use the hand-drawn outline at frame position "at" (render UV) instead of the crystal's own outline.
  vec4 pillar(vec2 src, float progress, float seed, vec2 touch, float behind, float shaped, vec2 at) {
    float distance = outlineDistance(src);
    vec2 texel = src;
    float shape;
    float rim = 0.0; // shaped only: thin highlight along the visible edges
    float facetLight = 1.0; // faceted shape only: light of the facet this point is on
    float facetLine = 0.0;  // faceted shape only: highlight along the facet edges
    float grown = 1.0;      // faceted shape only: 0 where it is still graphite at its root, 1 where it is crystal
    float faceted = 0.0;    // 1 on the faceted shape

    if (shaped > 0.5) {
      float edge = 0.7 / uResolution.y; // about one dither cell: sharp, but not jagged
      shape = smoothstep(edge, -edge, shapeDistance(at, shaped));
      if (shape <= 0.0) return vec4(0.0);
      vec2 p = at * vec2(gAspect, 1.0);
      vec2 k = vec2(gAspect, 1.0);
      float rimWidth = 2.2 / uResolution.y;
      // The top facets and one open side catch the light; edges against the rock stay plain.
      float rimIndex = shaped > 1.5 ? uShapeRim.y : uShapeRim.x;
      float side = 10.0;
      for (int i = 0; i < 5; i++) {
        if (abs(float(i) - rimIndex) < 0.5) side = segmentDistance(p, shapePoint(shaped, i) * k, shapePoint(shaped, i == 4 ? 0 : i + 1) * k);
      }
      float top = min(segmentDistance(p, shapePoint(shaped, 0) * k, shapePoint(shaped, 1) * k),
        segmentDistance(p, shapePoint(shaped, 1) * k, shapePoint(shaped, 2) * k));
      rim = max(exp(-pow(side / rimWidth, 2.0)), exp(-pow(top / rimWidth, 2.0)) * 0.8);

      // Where the outline reaches past the traced crystal, take the colour from just inside the crystal's outline
      // instead of the rock behind it, so the whole shape reads as glass.
      if (distance > -0.012) {
        float e = 0.002;
        vec2 gradient = vec2(outlineDistance(src + vec2(e, 0.0)) - distance, outlineDistance(src + vec2(0.0, e)) - distance) / e;
        vec2 normal = normalize(vec2(gradient.x / gAspect, gradient.y));
        texel = src - normal * (distance * 1.5 + 0.022) / vec2(gAspect, 1.0);
      }

      // Facets in perspective: a top face seen from above, and a front split into a shaded left and a lit right
      // facet. Each refracts a different part of the crystal, so the light breaks at the edges like cut stone.
      if (uFacetSlot > 0.5 && abs(shaped - uFacetSlot) < 0.5) {
        vec2 fl = uFacet[0], ff = uFacet[1], fr = uFacet[2], fe = uFacet[3];
        float frontY = at.x < ff.x
          ? mix(fl.y, ff.y, clamp((at.x - fl.x) / (ff.x - fl.x), 0.0, 1.0))
          : mix(ff.y, fr.y, clamp((at.x - ff.x) / (fr.x - ff.x), 0.0, 1.0));
        float table = smoothstep(-edge, edge, frontY - at.y);
        vec2 down = (fe - ff) * k;
        vec2 rel = (at - ff) * k;
        float leftFacet = (1.0 - table) * smoothstep(-edge, edge, down.x * rel.y - down.y * rel.x);
        // The top face takes a brighter, flatter part of the stone and lightens toward its back edge.
        float depthOnTable = clamp((frontY - at.y) / 0.045, 0.0, 1.0);
        texel += table * vec2(0.01, 0.03) + leftFacet * vec2(-0.015, 0.012);
        facetLight = mix(mix(1.0, 0.74, leftFacet), mix(1.05, 1.3, depthOnTable), table);
        float along = clamp(dot(rel, down) / dot(down, down), 0.0, 1.0);
        float edges = min(min(segmentDistance(p, fl * k, ff * k), segmentDistance(p, ff * k, fr * k)),
          segmentDistance(p, ff * k, fe * k) + along * rimWidth * 0.8); // the front edge thins out as it runs down
        facetLine = exp(-pow(edges / (rimWidth * 0.85), 2.0));

        // Grown out of the graphite: along its lower edge against the rock (outline points 3 to 4) the crystal is
        // still graphite, in a ragged band that reaches higher in places, so there is no straight cut.
        vec2 rootA = shapePoint(shaped, 3) * k, rootB = shapePoint(shaped, 4) * k;
        float fromRoot = segmentDistance(p, rootA, rootB);
        float ragged = (fbm(at * vec2(gAspect, 1.0) * 16.0) - 0.5) * 0.06 + (noise(at * vec2(gAspect, 1.0) * 70.0) - 0.5) * 0.012;
        grown = smoothstep(0.012, 0.055, fromRoot + ragged);
        faceted = 1.0;
      }
    } else {
      // As graphite the block covers a few pixels past the traced outline, hiding the crystal's bright rim.
      float loose = smoothstep(0.014, 0.004, distance);
      if (loose <= 0.0) return vec4(0.0);
      shape = loose;
    }

    vec2 grain = src * vec2(gAspect, 1.0) + seed;
    vec2 axis = (AXIS_TO - AXIS_FROM) * vec2(gAspect, 1.0);
    float along = dot((src - AXIS_FROM) * vec2(gAspect, 1.0), axis) / dot(axis, axis);

    // How long ago the change reached this point: distance from the touch, with a soft wandering edge.
    // The wander fades out at the touch itself, so the change always starts exactly where and when the line arrives.
    float reach = length((src - touch) * vec2(gAspect, 1.0));
    float lead = reach * 1.55 + (fbm(grain * 4.0) - 0.5) * 0.22 * smoothstep(0.0, 0.12, reach);
    float since = progress * 1.75 - lead;
    float cracked = smoothstep(0.0, 0.18, since);   // graphite -> raw crystal
    float polished = smoothstep(0.2, 0.75, since);  // raw -> polished

    vec3 finalColor = render(texel);
    // Raw crystal: the render through a smooth, slowly shifting refraction.
    vec2 warp = (vec2(noise(grain * 14.0 + uTime * 0.15), noise(grain * 14.0 + 7.0)) - 0.5) * vec2(0.03 / gAspect, 0.03);
    vec3 raw = render(texel + warp) * 1.2 + 0.08 * noise(grain * 9.0 + uTime * 0.5) * vec3(0.7, 0.65, 1.0);

    // As graphite, the faceted crystal stands against the big peak's dark side, where the usual graphite (sampled
    // from the shaded lower rock) all but vanished. It takes the big peak's lit face instead, dimmed and greyed to
    // the same quiet stone as the other two crystals before they turn.
    vec3 litStone = render(vec2(0.6 + (at.x - 0.764) * 0.65, 0.22 + (at.y - 0.26) * 0.78));
    vec3 graphite = faceted > 0.5 ? mix(vec3(luma(litStone)), litStone, 0.35) * 0.5 : graphiteAt(texel);
    vec3 color = mix(graphite, mix(raw, finalColor, polished), cracked);
    // Soft glow travelling with the front.
    float front = (since - 0.07) / 0.08;
    color += exp(-front * front) * vec3(0.5, 0.45, 0.75) * 0.55 * step(0.001, progress);
    // A slow band of light crossing the finished crystal.
    float sweep = (dot(src * vec2(gAspect, 1.0), vec2(0.8, 0.6)) - mix(0.7, 1.55, fract(gPhase / 3.1416 + seed * 0.37))) / 0.035;
    color += exp(-sweep * sweep) * polished * 0.5 * (finalColor + 0.04);

    // Facets read as graphite too until the change reaches them.
    // Facets shade the stone as graphite too (its form reads before it turns), and the glass once it has.
    color *= mix(mix(1.0, facetLight, faceted), facetLight, cracked);
    if (shaped > 0.5) {
      color += (rim + facetLine * 1.1) * polished * vec3(0.62, 0.58, 0.9);
      // At the root the crystal stays graphite, dimmed like the rock around it, with a faint glint at the transition.
      vec3 root = graphite * 0.7;
      float seam = exp(-pow((grown - 0.5) / 0.22, 2.0)) * polished;
      return vec4(mix(root, color, grown) + seam * 0.12 * vec3(0.6, 0.56, 0.9), shape);
    }
    // Copies behind the mass dissolve toward their lower tip, so they rise out of the dark instead of ending in a point.
    float tight = smoothstep(0.006, -0.006, distance);
    float tail = mix(1.0, smoothstep(0.04, 0.34, along), behind);
    return vec4(color, mix(shape, tight, cracked) * tail);
  }

  // The crystal re-used at another place: frame position -> position on the original crystal.
  vec2 copySource(vec2 uv, vec2 center, float scale, float lean, float mirror) {
    vec2 v = (uv - center) * vec2(gAspect, 1.0) / scale;
    float c = cos(lean), s = sin(lean);
    v = vec2(c * v.x - s * v.y, s * v.x + c * v.y);
    v.x *= mirror;
    return vec2(0.5, 0.53) + v / vec2(gAspect, 1.0);
  }

  vec3 crystallizeRock(vec3 rock, vec2 uv, vec2 rockUv, float depth, float shadowFace) {
    // The two ridges in the source render separate faces that reflect the crystal at different angles.
    bool leftHill = uv.x < 0.55;
    vec2 summit = leftHill ? vec2(0.331, 0.454) : vec2(0.703, 0.178);
    vec2 local = (uv - summit) * vec2(gAspect, 1.0);
    float ridge = local.x + local.y * (leftHill ? 0.46 : 0.42);
    vec2 plane = vec2(ridge, local.y + local.x * (ridge < 0.0 ? 0.58 : -0.37));
    if (ridge > 0.0) plane.x *= -0.75;

    // Project a broad patch of the native diamond into the rock. Mirroring keeps the sampling continuous.
    vec2 folded = abs(fract(plane * vec2(1.5, 1.25) + vec2(0.42, 0.26)) * 2.0 - 1.0);
    vec3 reflection = render(mix(vec2(0.453, 0.399), vec2(0.548, 0.538), folded));
    float light = luma(rock);
    float faceLight = smoothstep(0.015, 0.38, light);
    vec3 glass = mix(vec3(0.10, 0.085, 0.17), vec3(0.39, 0.38, 0.55), faceLight)
      + reflection * mix(0.64, 1.5, faceLight) + rock * 0.35;
    // The big peak's lit face caught so much reflection it burned out to white; it takes less light.
    if (!leftHill && ridge < 0.0) glass *= 0.6;

    // Keep the unlit backdrop and deep fissures. Dust marks only the advancing edge of the solid material.
    float exposure = smoothstep(0.012, 0.075, max(light, luma(texture2D(uImage, rockUv).rgb)));
    if (shadowFace > 0.0) {
      // Small ridges in the photographed face catch light as the stone crystallizes.
      vec2 across = vec2(2.0, -1.0) / uResolution;
      float grain = luma(texture2D(uImage, rockUv).rgb);
      float recess = luma(texture2D(uImage, rockUv + across).rgb);
      float chipped = smoothstep(0.002, 0.035, grain - recess);
      float facet = smoothstep(0.15, 0.68, noise(rockUv * vec2(gAspect, 1.0) * 37.0));
      float relief = smoothstep(0.003, 0.038, grain);
      vec3 mineral = rock * (0.32 + relief * 0.80)
        + relief * vec3(0.035, 0.031, 0.055)
        + chipped * (0.45 + 0.55 * facet) * (vec3(0.25, 0.25, 0.32) + 0.34 * reflection);
      glass = mix(glass, mineral, shadowFace);
      exposure = mix(exposure, 1.0, shadowFace);
    }
    float polished = smoothstep(0.015, 0.095, depth + faceLight * 0.018);
    float fleck = smoothstep(0.60, 0.86, noise(uv * vec2(gAspect, 1.0) * 145.0));
    float edge = smoothstep(0.0, 0.024, depth) * (1.0 - polished);
    return mix(rock, glass, polished * exposure) + vec3(0.52, 0.49, 0.69) * fleck * edge * exposure;
  }

  // Small graphite hill in front of the right crystal's lower half, as drawn in review (render UV, y down).
  // Its top edge, left to right; outside it, 2.0 (no hill).
  float hillTop(float x) {
    if (x < 0.78 || x > 1.0) return 2.0;
    if (x < 0.8034) return mix(0.76, 0.678, (x - 0.78) / 0.0234);
    if (x < 0.828) return mix(0.678, 0.6232, (x - 0.8034) / 0.0246);
    if (x < 0.8574) return mix(0.6232, 0.5832, (x - 0.828) / 0.0294);
    if (x < 0.8819) return mix(0.5832, 0.5582, (x - 0.8574) / 0.0245);
    if (x < 0.8942) return mix(0.5582, 0.548, (x - 0.8819) / 0.0123);
    if (x < 0.9114) return mix(0.548, 0.568, (x - 0.8942) / 0.0172);
    if (x < 0.9408) return mix(0.568, 0.643, (x - 0.9114) / 0.0294);
    if (x < 0.9654) return mix(0.643, 0.743, (x - 0.9408) / 0.0246);
    if (x < 0.985) return mix(0.743, 0.818, (x - 0.9654) / 0.0196);
    return mix(0.818, 0.9, (x - 0.985) / 0.015);
  }
  // The hill's ridge: from its summit straight down, leaning slightly left.
  float hillRidge(float y) { return mix(0.8942, 0.881, clamp((y - 0.548) / 0.325, 0.0, 1.0)); }

  // The hill, lit like the rest of the mass: light from the upper left, so its left face is lit and its right face
  // in shade. Both faces are sampled from the big peak around its own summit and ridge, which carry exactly that
  // light, scaled down so the smaller hill keeps the same grain. rgb = colour, a = coverage.
  // Set by hill(): where its colour was sampled from, and how much of it is in shade (for crystallizeRock).
  vec2 gHillSrc;
  float gHillShade;

  vec4 hill(vec2 at) {
    // The review sketch was only a rough guide: the hill is drawn 1.3x larger (grown from its foot) and its
    // silhouette, ridge and faces are broken up so it reads as weathered stone rather than a traced outline.
    vec2 q = vec2(0.89, 0.93) + (at - vec2(0.89, 0.93)) / 1.3;
    float top = hillTop(q.x);
    if (top > 1.5) return vec4(0.0);
    // Ragged skyline: broad lumps, sharp chips, a lower shoulder on the left slope and a notch on the right.
    top += (fbm(vec2(q.x * 38.0, 1.7)) - 0.5) * 0.05
      + (abs(noise(vec2(q.x * 120.0, 4.2)) - 0.5) - 0.25) * 0.022
      - 0.024 * exp(-pow((q.x - 0.843) / 0.011, 2.0))
      + 0.018 * exp(-pow((q.x - 0.923) / 0.007, 2.0));
    float edge = 0.7 / uResolution.y;
    float cover = smoothstep(-edge, edge, q.y - top);
    if (cover <= 0.0) return vec4(0.0);
    // The ridge between the lit and the shaded face wanders as it runs down.
    float ridge = hillRidge(q.y) + (fbm(vec2(3.3, q.y * 28.0)) - 0.5) * 0.024;
    float across = q.x - ridge;   // < 0 lit face, > 0 shaded face
    float down = q.y - 0.548;
    float scale = 1.45;
    // The big peak's crease runs down-left from its summit (0.705, 0.178) at about -0.17 x per unit of y.
    // The lit face is wide at the hill's foot; it is compressed across so it stays on the peak's rock.
    vec2 src = vec2(0.705 - down * scale * 0.17 + across * scale * (across < 0.0 ? 0.6 : 1.0), 0.178 + down * scale);
    // Far out on the lit face that would reach the native crystal's glass; fold back onto the peak's rock instead.
    if (src.x < 0.615) src.x = 0.615 + (0.615 - src.x) * 0.6;
    // The hill stands to the lower right of the big peak, so with light from the upper left it sits in the peak's
    // shadow: same material as the peak's shaded face (faint relief recovered from the photograph, broken seams).
    // Only its upper part rises out of that shadow, and only there does the left face take direct light.
    // Shadow is sampled from the peak's own shaded face (mirrored across its crease), where the photograph's
    // relief is sparse and broken, so both read as the same stone.
    vec2 shadeSrc = vec2(0.705 - down * scale * 0.17 + abs(across) * scale + 0.012, src.y);
    float grain = luma(texture2D(uImage, shadeSrc).rgb);
    vec2 seamUv = vec2(shadeSrc.x * gAspect - shadeSrc.y * 0.34, shadeSrc.y);
    float bounce = 0.20 * smoothstep(0.002, 0.035, grain) * (1.0 - 0.48 * smoothstep(0.54, 0.78, noise(seamUv * vec2(83.0, 16.0))));
    vec3 shade = render(shadeSrc) + bounce * vec3(0.87, 0.9, 1.0);
    float lit = smoothstep(0.002, -0.004, across);
    float sun = smoothstep(0.665, 0.56, q.y);
    vec3 rock = mix(shade, render(src), lit * sun);
    gHillSrc = mix(shadeSrc, src, lit * sun);
    gHillShade = 1.0 - lit * sun;
    // A second facet on the lit side, turned further from the light, so it takes less of it. Its edge is broken.
    float facetEdge = -0.032 - down * 0.14 + (fbm(vec2(7.1, q.y * 22.0)) - 0.5) * 0.026;
    float turned = smoothstep(facetEdge + 0.002, facetEdge - 0.002, across) * lit;
    rock *= 1.0 - turned * 0.32;
    // Skylight catches the top edge of the lit slope; the ridge and the facet edge get a thin highlight near the top.
    float px = 1.0 / (1.3 * uResolution.y);
    float rim = exp(-pow((q.y - top) / (2.2 * px), 2.0)) * lit * sun;
    float crest = exp(-pow(across / (1.6 * px), 2.0)) * smoothstep(0.14, 0.0, down);
    float fold = exp(-pow((across - facetEdge) / (1.4 * px), 2.0)) * lit * sun * smoothstep(0.16, 0.02, down);
    rock += (rim * 0.45 + crest * 0.25 + fold * 0.18) * vec3(0.72, 0.7, 0.92);
    return vec4(rock, cover);
  }

  void main() {
    gAspect = uResolution.x / uResolution.y;
    gPhase = uTime * 0.4488; // one full cycle every 14 s
    float motion = 1.0 - uStill;
    // Everything is sampled once per cell, so a larger uCell renders the whole scene in bigger blocks.
    vec2 cellIndex = floor(gl_FragCoord.xy / uCell);
    vec2 fragment = (cellIndex + 0.5) * uCell;
    vec2 uv = vec2(fragment.x, uResolution.y - fragment.y) / uResolution;

    // Frame -> render, then a very slight drift and breath of the whole mass.
    vec2 base = (uv - 0.5 - uMass.xy) / uMass.z + 0.5;
    base = (base - 0.5) / (1.0 + 0.012 * sin(gPhase + 0.7) * motion) + 0.5
      + vec2(sin(gPhase) * 0.003, sin(gPhase * 2.0 + 1.0) * 0.0025) * motion;

    vec2 inImage = step(vec2(0.0), base) * step(base, vec2(1.0));
    // Opaque wherever the mass is (below its skyline) and wherever a crystal is; transparent elsewhere, so the line
    // drawn underneath this canvas shows only in the open dark and passes behind the rock and the glass.
    float solid = inImage.x * inImage.y * step(skyline(base.x), base.y);
    // Even the unlit parts of the hill block the pixel trail behind it.
    bool blocksTrail = solid > 0.5;
    vec3 color = render(base) * inImage.x * inImage.y;
    // Left of the main crystal the skyline also takes in the render's empty dark backdrop, which hid the line there.
    // Only rock with some light within a small radius counts as solid on that side; the big shaded faces further
    // right stay solid so the line still passes behind them.
    if (solid > 0.5 && base.x < 0.41) {
      float near = luma(color);
      for (int k = 0; k < 8; k++) {
        float a = float(k) * 0.7854;
        near = max(near, luma(render(base + vec2(cos(a) / gAspect, sin(a)) * 0.005)));
      }
      // Measured after the fade toward the bottom of the hero, so the faded lower slope lets the line through too.
      solid = step(0.05, near * mix(1.0, 0.1, smoothstep(0.56, 0.96, uv.y)));
      // The skyline runs a hair above the lit ridge here. Only in that very thin band do unlit cells let the trail
      // through, so it leaves the rock right at its edge. Everywhere else the hill hides it, dark or faded parts
      // included (judged on the unfaded rock, so the faded lower slope is no window onto the line).
      blocksTrail = near > 0.03 || base.y - skyline(base.x) > 0.008;
    }

    vec2 rockUv = base;
    float shadowFace = 0.0;
    // Spur (Fan): rock from the peak's right side out to the drawn edge, below the right crystal's lower corner.
    if (uSpur > 0.5 && base.y > 0.4473 && base.x > 0.72 && base.x < spurX(base.y)) {
      // The peak's right side is in deep shade here (it read as an empty gap), so from x 0.72 out to the drawn edge
      // the rock takes texture from the peak's lit face, dimmed, and catches a thin ridge of light along the edge.
      if (uLineDrawn < 0.0) {
        rockUv.x = 0.655 + (base.x - 0.72) * 0.9;
        color = max(color, render(rockUv) * 0.75);
      }
      float ridge = spurX(base.y) - base.x;
      color += vec3(0.55, 0.56, 0.62) * exp(-pow(ridge / 0.006, 2.0)) * 0.35;
      solid = 1.0;
    }

    if (uSpur > 0.5 && uLineDrawn >= 0.0 && solid > 0.5) {
      // Follow the crease from the summit down the shaded face. Compress its native texture into the
      // extended spur continuously, so there is no cut to a second texture in the middle of the face.
      float crease = max(0.62, 0.705 - (base.y - 0.178) * 0.17);
      // Keep the same material down to the foot; only its illumination fades into the background.
      shadowFace = smoothstep(crease, crease + 0.015, base.x);
      if (shadowFace > 0.0) {
        float extension = smoothstep(0.40, 0.76, base.y);
        rockUv.x -= max(base.x - crease, 0.0) * extension * 0.36;
        // Recover the ridges from the source photograph before its black point crushes the shadow detail.
        float grain = luma(texture2D(uImage, rockUv).rgb);
        float bounce = 0.20 * smoothstep(0.002, 0.035, grain);
        // Broken, slanted seams stay fixed to the shaded rock as it drifts.
        vec2 seamUv = vec2(rockUv.x * gAspect - rockUv.y * 0.34, rockUv.y);
        float fracture = noise(seamUv * vec2(83.0, 16.0));
        bounce *= 1.0 - 0.48 * smoothstep(0.54, 0.78, fracture);
        color += shadowFace * bounce * (1.0 - smoothstep(0.76, 0.89, base.y)) * vec3(0.87, 0.90, 1.0);
      }
    }

    if (solid > 0.5 && (uSpread.x + uSpread.y + uSpread.z) > 0.0) {
      vec2 surface = base * vec2(gAspect, 1.0);
      float wander = (fbm(surface * 6.0) - 0.5) * 0.12;
      float depth = -10.0;
      float nearestFront = 10.0;
      for (int i = 0; i < 3; i++) {
        float reach = uSpread[i];
        if (reach <= 0.0) continue;
        float d = length((base - uSpreadFrom[i]) * vec2(gAspect, 1.0)) + wander;
        depth = max(depth, reach - d);
        nearestFront = min(nearestFront, abs(reach - d));
      }
      float g = clamp(luma(color) * 2.2, 0.0, 1.0);
      if (uLineDrawn >= 0.0) {
        if (depth > 0.0) {
          // Toward the bottom of the hero the rock fades into the dark; the crystallized glass fades back to the
          // plain rock there, so the spread leaves no stray lit pixels in that faded foot.
          color = mix(crystallizeRock(color, base, rockUv, depth, shadowFace), color, smoothstep(0.55, 0.75, uv.y));
        }
      } else {
        float inside = smoothstep(0.0, 0.03, depth);
        float front = exp(-pow(nearestFront / 0.012, 2.0));
        // Shaded rock stays deep and dark; only lit facets pick up the lilac, so the glass keeps the rock's form.
        // The glass starts from the rock's own color, so the near-black backdrop around the mass stays black and the
        // spread never reaches past the rock's silhouette.
        vec3 glass = mix(color, vec3(0.52, 0.47, 0.92), smoothstep(0.12, 0.62, g));
        glass = mix(glass, vec3(0.97, 0.95, 1.0), smoothstep(0.55, 1.0, g));
        float streak = sin(base.x * 90.0 + base.y * 55.0 + uTime * 0.4 + fbm(base * 30.0) * 4.0);
        glass += (vec3(1.0, 0.45, 0.2) * smoothstep(0.92, 1.0, streak) * 0.35 + vec3(0.35, 0.45, 1.0) * smoothstep(0.92, 1.0, -streak) * 0.3) * g;
        inside *= smoothstep(0.03, 0.1, g);
        color = mix(color, glass, inside) + front * smoothstep(0.03, 0.1, g) * (0.12 + 0.45 * g) * vec3(0.7, 0.65, 1.0);
      }
    }

    // The rock sinks into the dark toward the bottom of the hero, under the copy; the crystals keep their light.
    color *= mix(1.0, 0.1, smoothstep(0.56, 0.96, uv.y));
    // In that faded foot, dim leftovers would dither into lone stray pixels; they drop to the background instead.
    color *= mix(1.0, smoothstep(0.025, 0.06, luma(color)), smoothstep(0.58, 0.7, uv.y));

    for (int i = 0; i < 3; i++) {
      vec4 place = uPillarPlace[i];
      vec4 look = uPillarLook[i];
      float behind = look.w;
      // Copies bob and sway a little on their own; the native crystal only moves with the mass.
      vec2 bob = vec2(0.0, sin(gPhase + look.z) * 0.004) * motion * behind;
      float sway = sin(gPhase + look.z * 1.7) * 0.015 * motion * behind;
      vec4 crystal = pillar(copySource(base, place.xy + bob, place.z, place.w + sway, look.x), look.y, look.z, uPillarTouch[i].xy, behind,
        uPillarTouch[i].w, base - bob);
      // The hill can hide the foot of a pillar, but the trail is behind both.
      blocksTrail = blocksTrail || crystal.a >= 0.5;
      if (uPillarTouch[i].z > 0.5 && crystal.a > 0.0) crystal.a *= smoothstep(0.0, 0.012, skyline(base.x) - base.y);
      color = mix(color, crystal.rgb, crystal.a);
      solid = max(solid, step(0.5, crystal.a));
    }

    // The small hill stands in front of the right crystal, fading into the dark toward the bottom like the mass.
    if (uHill > 0.5) {
      vec4 mound = hill(base);
      if (mound.a > 0.0) {
        vec3 rock = mound.rgb;
        // The diamond spreads into the hill too, the same way it spreads through the rest of the rock.
        if (uLineDrawn >= 0.0 && (uSpread.x + uSpread.y + uSpread.z) > 0.0) {
          float wander = (fbm(base * vec2(gAspect, 1.0) * 6.0) - 0.5) * 0.12;
          float depth = -10.0;
          for (int i = 0; i < 3; i++) {
            float reach = uSpread[i];
            if (reach <= 0.0) continue;
            depth = max(depth, reach - (length((base - uSpreadFrom[i]) * vec2(gAspect, 1.0)) + wander));
          }
          if (depth > 0.0) {
            rock = mix(crystallizeRock(rock, base, gHillSrc, depth, gHillShade), rock, smoothstep(0.55, 0.75, uv.y));
          }
        }
        rock *= mix(1.0, 0.1, smoothstep(0.56, 0.96, uv.y));
        rock *= mix(1.0, smoothstep(0.025, 0.06, luma(rock)), smoothstep(0.58, 0.7, uv.y));
        color = mix(color, rock, mound.a);
        solid = max(solid, step(0.5, mound.a));
        blocksTrail = blocksTrail || mound.a >= 0.5;
      }
    }


    color = clamp(color * uGain, 0.0, 1.0);
    // Black cells take the hero's own background (dark-950), so the opaque mass has no visible box.
    vec3 cell = max(floor(color * uLevels + bayer8(cellIndex)) / uLevels, vec3(0.090, 0.090, 0.098));

    // Intro: each pixel switches on once the wave passes its turn: lower pixels first, with per-pixel jitter.
    // The few pixels that have just switched on flash slightly brighter, so the front reads as loading.
    // Height is measured over the visible mass only (frame y 0.78 = where the rock has faded out, 0.16 = the highest
    // peak), so the whole duration is spent on pixels you can see.
    float height = clamp((0.78 - uv.y) / 0.62, 0.0, 1.0);
    float turn = height * (1.0 - uScatter) + hash(cellIndex + 0.5) * uScatter;
    float shown = step(turn, uLoad * 1.0001);
    float fresh = shown * (1.0 - smoothstep(0.0, 0.05, uLoad - turn)) * step(uLoad, 0.999);
    // Only lit pixels flash: the near-black backdrop of the mass must stay invisible against the hero.
    cell = min(cell + fresh * 0.22 * smoothstep(0.12, 0.3, max(cell.r, max(cell.g, cell.b))), vec3(1.0));
    solid *= shown;

    // Pixel line: drawn only where the mass and crystals are not (so it passes behind them), quantized with the
    // same Bayer matrix and levels as the rock, so its core and its glow both read as dithered pixels.
    vec4 lineOut = vec4(0.0);
    if (uLineDrawn > 0.0 && !blocksTrail && solid < 0.5) {
      vec2 p = uv * uFrame;
      float d = 1e5;
      for (int i = 0; i < ${j} - 1; i++) {
        float fi = float(i);
        if (fi >= uLineDrawn) break;
        vec2 a = uLine[i];
        vec2 b = mix(a, uLine[i + 1], clamp(uLineDrawn - fi, 0.0, 1.0));
        d = min(d, segmentDistance(p, a, b));
      }
      float headDistance = length(p - uLineHead.xy);
      // Tight glow: a thin dither fringe hugging the core rather than a wide cloud of dots.
      float intensity = max(1.0 - smoothstep(1.2, 2.8, d), exp(-d / 5.0) * 0.32)
        + (exp(-headDistance / 7.0) * 1.0 + exp(-headDistance / 16.0) * 0.18) * uLineHead.z;
      intensity *= smoothstep(uLineFade.x - 220.0, uLineFade.x, p.x) * (1.0 - smoothstep(uLineFade.y, uLineFade.y + 220.0, p.x));
      // Colour flows along the line, left to right, forever: the SVG gradient's colours (lilac, orange, cobalt,
      // pale cobalt) as a seamless loop that slides right one frame width every ~8 s.
      float t = fract(p.x / uFrame.x - uTime * 0.12);
      vec3 lilac = vec3(0.71, 0.745, 0.984);
      vec3 orange = vec3(0.96, 0.34, 0.11);
      vec3 cobalt = vec3(0.27, 0.36, 0.96);
      vec3 pale = vec3(0.56, 0.62, 0.98);
      vec3 hue = t < 0.25 ? mix(lilac, orange, t / 0.25)
        : t < 0.5 ? mix(orange, cobalt, (t - 0.25) / 0.25)
        : t < 0.75 ? mix(cobalt, pale, (t - 0.5) / 0.25)
        : mix(pale, lilac, (t - 0.75) / 0.25);
      hue = mix(hue, vec3(1.0), clamp(exp(-headDistance / 6.0) * uLineHead.z, 0.0, 1.0)); // white-hot tip
      float q = clamp(floor(clamp(intensity, 0.0, 1.0) * uLevels + bayer8(cellIndex)) / uLevels, 0.0, 1.0);
      lineOut = vec4(hue * q, q);
    }
    gl_FragColor = solid > 0.5 ? vec4(cell * solid, solid) : lineOut; // premultiplied alpha
  }
`;function Ze(a,m){const e=a.getContext("webgl",{antialias:!1,alpha:!0,premultipliedAlpha:!0});if(!e)return null;const d=Number(a.dataset.cssWidth)||I;a.width=Math.round(d/(Number(a.dataset.pixelSize)||1)),a.height=Math.round(a.width*m.naturalHeight/m.naturalWidth),a.style.imageRendering="pixelated",e.viewport(0,0,a.width,a.height);const n=e.createProgram();for(const[b,y]of[[e.VERTEX_SHADER,Je],[e.FRAGMENT_SHADER,Qe]]){const k=e.createShader(b);e.shaderSource(k,y),e.compileShader(k),e.getShaderParameter(k,e.COMPILE_STATUS)||console.error("[hero story]",e.getShaderInfoLog(k)),e.attachShader(n,k)}if(e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS))return null;e.useProgram(n),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);const f=e.getAttribLocation(n,"aPosition");e.enableVertexAttribArray(f),e.vertexAttribPointer(f,2,e.FLOAT,!1,0,0),e.bindTexture(e.TEXTURE_2D,e.createTexture()),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texImage2D(e.TEXTURE_2D,0,e.RGB,e.RGB,e.UNSIGNED_BYTE,m);const t=b=>e.getUniformLocation(n,b);e.uniform2f(t("uResolution"),a.width,a.height),e.uniform1f(t("uLevels"),Number(a.dataset.levels)||4),e.uniform1f(t("uGain"),Number(a.dataset.gain)||1),e.uniform1f(t("uBlackPoint"),Number(a.dataset.blackPoint)||0),e.uniform2fv(t("uSky[0]"),new Float32Array(K.flat()));const l=t("uTime"),u=t("uStill"),o=t("uCell"),S=t("uLoad");e.uniform2f(t("uFrame"),I,pe);const A=t("uLine[0]"),F=t("uLineDrawn"),T=t("uLineHead"),N=t("uLineFade"),X=t("uSpread"),C=t("uSpreadFrom[0]");e.uniform1f(t("uScatter"),ze);const D=t("uMass"),ce=t("uPillarPlace[0]"),_=t("uPillarLook[0]"),H=t("uPillarTouch[0]"),J=t("uShapeA[0]"),he=t("uShapeB[0]"),de=t("uShapeRim"),U=t("uSpur"),Q=t("uHill"),Z=t("uFacet[0]"),W=t("uFacetSlot");return(b,y,k,G,ee,me=1,ge=1,P,te=[0,0,0])=>{const ae=[],oe=[],se=[],B=y.pillars.map((x,L)=>x.shape?y.pillars.slice(0,L+1).filter(re=>re.shape).length:0);y.pillars.forEach((x,L)=>{ae.push(x.center[0],x.center[1],x.scale,x.lean),oe.push(x.mirror,G[L],1+L*2.6,x.mode==="behind"?1:0),se.push(k[L][0],k[L][1],x.mode==="behind"&&x.clip!==!1?1:0,B[L])}),e.uniform1f(l,b),e.uniform1f(u,ee?1:0),e.uniform1f(o,ge),e.uniform1f(S,me),e.uniform1f(F,P?P.drawn:-1),e.uniform3f(X,te[0],te[1],te[2]),e.uniform2fv(C,new Float32Array(y.pillars.flatMap(x=>x.spreadFrom??x.center))),P&&(e.uniform2fv(A,P.points),e.uniform3f(T,P.head[0],P.head[1],P.headAlpha),e.uniform2f(N,P.fadeIn,P.fadeOut)),e.uniform4f(D,y.mass.x,y.mass.y,y.mass.scale,0),e.uniform4fv(ce,new Float32Array(ae)),e.uniform4fv(_,new Float32Array(oe)),e.uniform4fv(H,new Float32Array(se));const O=y.pillars.filter(x=>x.shape);O[0]?.shape&&e.uniform2fv(J,new Float32Array(O[0].shape.flat())),O[1]?.shape&&e.uniform2fv(he,new Float32Array(O[1].shape.flat())),e.uniform2f(de,O[0]?.rimEdge??4,O[1]?.rimEdge??4),e.uniform1f(U,y.spur?1:0),e.uniform1f(Q,y.hill?1:0);const Y=y.pillars.findIndex(x=>x.shape&&x.facets);e.uniform1f(W,Y<0?0:B[Y]),Y>=0&&e.uniform2fv(Z,new Float32Array(y.pillars[Y].facets.flat())),e.drawArrays(e.TRIANGLE_STRIP,0,4)}}function et(a){const m=a.querySelector("[data-render-dither]"),e=a.querySelector("[data-render-image]"),d=[...a.querySelectorAll("[data-hero-line]")],n=a.querySelector("[data-hero-head]"),f=[...a.querySelectorAll("[data-hero-dot]")],t=[...a.querySelectorAll("[data-hero-pill]")],l=[...a.querySelectorAll("[data-hero-stem]")];let u=1;const o=(s,r,c)=>{const h=s.querySelector("[data-hero-outline]");if(!h)return;const R=s.offsetWidth,g=s.offsetHeight;h.setAttribute("width",String(R)),h.setAttribute("height",String(g));const w=(g-1)/2,i=.5+w,p=R-.5-w,E=Math.min(Math.max(r*R,i),p),[z,M]=c?[.5,g-.5]:[g-.5,.5],$=c?[0,1]:[1,0],v=V=>V.toFixed(2),ie=[`M${v(E)} ${v(z)}H${v(i)}A${v(w)} ${v(w)} 0 0 ${$[0]} ${v(i)} ${v(M)}H${v(E)}`,`M${v(E)} ${v(z)}H${v(p)}A${v(w)} ${v(w)} 0 0 ${$[1]} ${v(p)} ${v(M)}H${v(E)}`];h.querySelectorAll("[data-half]").forEach((V,Ie)=>V.setAttribute("d",ie[Ie]))},S=a.querySelector("filter"),A=a.querySelector("[data-hero-fade]"),F=a.querySelector("[data-hero-vectors]");if(!m||!n||d.length===0)return;const T=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let N=null;const X=Ue;let C=[],D=[],ce=[],_=0,H=0,J=0,he=[],de=performance.now(),U=[null,null,null],Q=0,Z=!0,W=0,b=null,y=Ae,k=Te,G=q;const ee=()=>{const{pillars:s,mass:r,line:c}=X;u=Math.min(Ne(window.innerHeight),window.innerWidth<992?Math.max(window.innerWidth/1100,.34):1),a.style.setProperty("--scene-scale",String(u)),a.style.setProperty("--pill-scale",String(1/u)),D=s.map(i=>Ee(i.touchAt??Pe(i.touch??Me,i),r)),ce=s.map((i,p)=>Re(Fe(D[p],r),i)),C=s.map((i,p)=>p).sort((i,p)=>D[i][0]-D[p][0]);const h=c.points??[[Ae,c.startY],...C.map(i=>D[i]),[Te,c.endY]],R=Ke(h,c.startSlope,c.endSlope);y=h[0][0],k=h[h.length-1][0],G=h[h.length-1][1]<0?0:q,d.forEach(i=>i.setAttribute("d",R));const g=d[d.length-1];_=g.getTotalLength();const w=(a.clientWidth-I)/2;if(H=0,J=_,A){A.setAttribute("x1",String(y)),A.setAttribute("x2",String(k+1));const i=k+1-y;A.querySelector("[data-fade-in]")?.setAttribute("offset",String(q/i)),A.querySelector("[data-fade-out]")?.setAttribute("offset",String(1-Math.max(G,1)/i))}he=D.map(([i,p])=>{let E=H,z=1/0;for(let M=H;M<=J;M+=1){const $=g.getPointAtLength(M),v=($.x-i)**2+($.y-p)**2;v<z&&(z=v,E=M)}return E}),d.forEach(i=>i.style.strokeDasharray=`${_} ${_}`),b=new Float32Array(j*2);for(let i=0;i<j;i++){const p=g.getPointAtLength(_*i/(j-1));b[i*2]=p.x,b[i*2+1]=p.y}d.forEach(i=>i.style.visibility=b?"hidden":""),S&&(S.setAttribute("x",String(-w-120)),S.setAttribute("y","-160"),S.setAttribute("width",String(a.clientWidth+240)),S.setAttribute("height",String(a.clientHeight+320))),C.forEach((i,p)=>{const E=s[i],[z,M]=D[i];f[p].style.left=`${z}px`,f[p].style.top=`${M}px`;const[$,v]=Ee(E.pillAt??Pe($e,E),r),ie=(E.pill??"above")==="below";t[p].style.left=`${$}px`,t[p].style.top=`${v}px`;const V=(E.pillShift??.5)*100;t[p].style.transform=`translate(-${V}%, ${ie?`${ve}px`:`calc(-100% - ${ve}px)`})`,o(t[p],V/100,ie),l[p].style.left=`${$}px`,l[p].style.top=`${v}px`,l[p].style.setProperty("--pill-gap",`${ve/u}px`),l[p].toggleAttribute("data-below",ie)})},me=s=>{const r=c=>{const h=Math.min(Math.max(c,0),1);return h*h*(3-2*h)};return r((s-y)/q)*(G?r((k-s)/G):1)},ge=s=>{const r=c=>{const h=Math.min(Math.max(c,0),1);return h*h*(3-2*h)};return r((s+Le)/q)*r((I-s)/q)},P=(s,r)=>{d.forEach(h=>h.style.strokeDashoffset=String(_-s));const c=d[d.length-1].getPointAtLength(s);n.style.transform=`translate(${c.x}px, ${c.y}px)`,n.style.opacity=String(r&&!b?me(c.x):0)},te=ye(.25,.46,.45,.94),ae=s=>T?1:te(Math.min(Math.max((s-He)/Be,0),1)),oe=s=>{const r=(s-de)/1e3,c=T?1:Math.min(Math.max((r-Xe)/We,0),1),h=H+(J-H)*Ve(c);P(h,c>0&&c<1),C.forEach((g,w)=>{U[g]===null&&h>=he[g]&&(U[g]=T?-1/0:r);const i=U[g];i!==null&&!t[w].hasAttribute("data-on")&&(T||r>=i+Ce)&&(t[w].toggleAttribute("data-on",!0),l[w].toggleAttribute("data-on",!0))});const R=U.map(g=>g===null?0:je(Math.min((r-g)/Ge,1)));if(N&&s-Q>=1e3/Ye){Q=s;let g;if(b){const i=d[d.length-1].getPointAtLength(h);g={points:b,drawn:c>0?h/_*(j-1):0,head:[i.x,i.y],headAlpha:c>0&&c<1?ge(i.x):0,fadeIn:q-Le,fadeOut:I-q}}const w=U.map(i=>{if(i===null||T)return 0;const p=Math.min(Math.max((r-i-xe.delay)/xe.duration,0),1);return xe.reach*(1-(1-p)**2)});N(r,X,ce,R,T,ae(r),1,g,w)}return c<1||R.some(g=>g<1)||ae(r)<1||t.some(g=>!g.hasAttribute("data-on"))},se=s=>{W=0,!(!oe(s)&&(T||!N)||!Z||document.hidden)&&(W=requestAnimationFrame(se))},B=()=>{Q=0,oe(performance.now()),W||(W=requestAnimationFrame(se))},O=()=>{U=[null,null,null],[...f,...t,...l].forEach(s=>{s.style.transition="none",s.removeAttribute("data-on")}),ee(),a.offsetWidth,[...f,...t,...l].forEach(s=>s.style.transition=""),delete a.dataset.intro,a.offsetWidth,a.dataset.intro="play",de=performance.now(),a.dataset.story="playing",B()},Y=s=>{for(let r=0;r<K.length-1;r++){const[c,h]=K[r],[R,g]=K[r+1];if(s>=c&&s<R)return h+(g-h)*(s-c)/(R-c)}return 1},x=s=>X.pillars.findIndex(r=>r.mode==="behind"&&r.clip!==!1&&s[1]>=Y(s[0])?!1:r.shape?be(s,r.shape):be(Re(s,r),Oe));let L=-1,re=-1;const fe=()=>{t.forEach((s,r)=>{const c=s.hasAttribute("data-on")&&(re===r||L===C[r]);s.toggleAttribute("data-active",c),l[r]?.toggleAttribute("data-active",c)})};window.matchMedia("(hover: hover) and (pointer: fine)").matches&&(a.addEventListener("pointermove",s=>{if(!F)return;const r=F.getBoundingClientRect(),c=[(s.clientX-r.left)*(I/r.width),(s.clientY-r.top)*(pe/r.height)],h=x(Fe(c,X.mass));h!==L&&(L=h,fe())},{passive:!0}),a.addEventListener("pointerleave",()=>{L=-1,fe()}),t.forEach((s,r)=>{s.addEventListener("pointerenter",()=>{re=r,fe()}),s.addEventListener("pointerleave",()=>{re=-1,fe()})})),new IntersectionObserver(([s])=>{Z=s.isIntersecting,Z&&B()}).observe(a),document.addEventListener("visibilitychange",()=>!document.hidden&&B()),window.addEventListener("resize",()=>{ee(),B()}),document.fonts?.ready.then(()=>ee());const ue=new Image,we=()=>O();ue.onload=()=>{N=Ze(m,ue),N||(m.hidden=!0,e?.classList.remove("hidden")),we()},ue.onerror=()=>{m.hidden=!0,e?.classList.remove("hidden"),we()},ue.src=m.dataset.src}document.querySelectorAll("[data-hero]").forEach(et);
