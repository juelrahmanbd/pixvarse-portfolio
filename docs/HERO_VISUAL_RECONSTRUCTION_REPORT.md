# Hero Visual Reconstruction Report (`HeroCrystalCanvas` & `HeroSection`)

## 1. Initial Problem Diagnosis

Comparing earlier recreation builds (`cycle2-hero-1440.png`, `cycle3-hero-1440.png`) against live `https://www.grafit.agency/` (`ref-home-hero-clean-1440.png`, `ref-home-hero-clean-390.png`) exposed four structural defects:

1. **Wrong Canvas Proportions:** An overly wide hero canvas caused the silhouette to stretch beyond the reference `1084×533` composition (`max-w-[1100px]`).
2. **Reversed Camera Orientation (`cross(up, fw)` Bug):** The GLSL raymarcher computed `rt = cross(vec3(0, 1, 0), fw)`, producing `-X` as screen-right and horizontally mirror-flipping the mountain peaks and crystal clusters relative to the reference.
3. **Chunky Slope Lighting & Dark Hollow Shards:** Back-left rim lighting turned left slopes pale grey while embedded crystals appeared as dark outline hexagons rather than glowing translucent quartz prisms.
4. **Mobile/Tablet Eyebrow Overlap & Bright Curve Streak:** At `390px` and `768px`, the mountain base pixels collided behind `GROWTH DESIGN AND DEVELOPMENT FOR B2B TECH`.

---

## 2. WebGL2 + Ordered Bayer Dither Architecture

Implemented in [`HeroCrystalCanvas.tsx`](file:///D:/Grafit-Local-Recreation/src/components/home/HeroCrystalCanvas.tsx) and integrated in [`HeroSection.tsx`](file:///D:/Grafit-Local-Recreation/src/components/home/HeroSection.tsx):

- **Resolution & Styling:** `480×236` fixed internal buffer with `imageRendering: "pixelated"`, inside a centered `max-w-[1100px]` stage.
- **3D SDF Raymarching (`72` steps):**
  - Multi-peak asymmetric obsidian heightfield (`mountainHeight`) combining `pLeft`, `pLowMid`, `pSaddle`, `pMain` (dominant summit peak right-of-center), `pTwinR`, `pFarR`, fractal `ridgeNoise`, and wind-carved diagonal gullies.
  - Corrected right-handed camera basis (`rt = normalize(cross(fw, vec3(0, 1, 0)))`, `up = cross(rt, fw)`).
  - Dual faceted `sdShard` diamond prisms embedded at the left shoulder (`x = -0.66`) and central saddle (`x = -0.08`, tilted `-0.46 rad`).
- **Optical & Surface Shading:**
  - Deep obsidian basalt rock (`vec3(0.065, 0.068, 0.076)`) with crisp silver-white (`vec3(0.90, 0.92, 0.98)`) wind-swept ridge striations and subtle outer pixel-dust scatter.
  - Quartz diamond crystal shader combining bright icy-white core luminance, internal facet modulation, violet/ice-cyan/coral-peach spectral dispersion, and sharp specular bevel edges.
  - **`4×4` Bayer Ordered Dithering (`levels = 4.0`):** Crisp stippled pixel quantization matching the reference retro-modern mineral aesthetic.
- **Responsive Stage & Reduced Motion:**
  - `HeroSection.tsx` separates canvas height across breakpoints (`h-[245px] sm:h-[340px] lg:h-[530px]`) paired with `pt-[265px] sm:pt-[345px] lg:pt-[385px]` spacer padding.
  - Stops RAF animation and freezes `u_time = 0` when `prefers-reduced-motion: reduce` is enabled; falls back cleanly to Canvas 2D if WebGL2 context creation fails.

---

## 3. Visual & Verification Results

- **Desktop (`1440×900`, `cycle4-hero-1440.png`):** Mountain orientation, central saddle crystal glow, `Websites` / `Growth & CRO` / `Ads & landings` cycling pills, `72px` typography, and 6-column client grid match reference alignment with zero hover-badge overlap.
- **Tablet (`768×1024`, `cycle4-hero-768.png`) & Mobile (`390×844`, `cycle4-hero-390.png`):** Mountain silhouette clears `GROWTH DESIGN AND DEVELOPMENT FOR B2B TECH` completely with crisp readability and `0px` horizontal overflow.
- **Automated Verification (`npx.cmd playwright test --reporter=list`):** `4 passed (1.1m)` using Chrome with SwiftShader WebGL2 (`--use-gl=angle --use-angle=swiftshader`).

---

## 4. Remaining Known Differences

- **Procedural vs. Pre-authored Reference Mesh:** Our WebGL2 SDF heightfield + Bayer dither shader procedurally reconstructs the mountain and twin crystal clusters rather than loading Grafit's proprietary Webflow/3D mesh data.
- **Hovered Agenus Tooltip Card:** On live `grafit.agency`, hovering certain client cells renders a miniature company preview popover; locally, client grid hover displays the category badge (`CASE STUDY ↗`, `PROJECT ↗`, `MILESTONE ↗`, `CLIENT ↗`) cleanly replacing the logo.
