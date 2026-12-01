---
title: Photo-Realistic Rendering
tags:
  - 
PageLayout: 'custom' 
navbar: true
aside: false
---

## Photorealistic Rendering

<CardGrid cols="3">
<ArtPlayer src="/videos/Research_Field/Realistic_Rendering/RR-Fossil-1.mp4" fullscreen height="200px" />
<ArtPlayer src="/videos/Research_Field/Realistic_Rendering/RR-Manix-1.mp4" fullscreen height="200px" />
<ArtPlayer src="/videos/Research_Field/Realistic_Rendering/RR-Dog-1.mp4" fullscreen height="200px" />
</CardGrid>


## Recreate pearly enamel from dental CT <span id="dental-ct" class="handbook-anchor" data-handbook-peer="dental-ct"></span>

<HandbookLanguage language="en" peer-page="/medical-vis/Research_Field/Realistic_Rendering_ZH.html" />

<img src="/images/Research_Field/Realistic_Rendering/dental/dental-best-enamel.webp" alt="Photo-realistic close-up of volume-rendered dental CT with soft crown highlights and fine bone sheen" width="1024" height="872" loading="lazy" decoding="async" />

Crystal CUDA NullScattering, 1024 × 1024 at 2048 samples per pixel. [Download the final close-up scene](/downloads/realistic-rendering/tooth-ns-historical-enamel.xml).

Start with the controlled tests to learn which setting moves the highlight, opens the gaps or changes the brightness inside the tooth. Then follow the close-up recipe in step 3.

In this exercise you will give the jawbone a fine sheen and let the highlights follow the curved crowns and lower incisal edges. All five renders use the same 771 × 435 × 296 scan. The last two share a close-to-frontal view, lighting, interpolation and 2048 SPP. Only the intensity window and CLTF change between those two.

<img src="/images/Research_Field/Realistic_Rendering/dental/dental-ns-comparison-en.webp" alt="Five dental CT renders with matching close-ups. The final pair shares a camera and lighting, with the original and enamel transfer functions side by side." width="1560" height="632" loading="lazy" decoding="async" />

[Open the finished close-up at native pixel size](/images/Research_Field/Realistic_Rendering/dental/dental-ns-enamel-detail.webp).

Download the [starting scene with the original curve](/downloads/realistic-rendering/tooth-ns-cltf-baseline.xml) and the [finished enamel scene](/downloads/realistic-rendering/tooth-ns-pearly-enamel.xml). Place both beside your copy of `tooth_771x435x296_int16.inforaw`. The XML files contain the settings. The scan is separate, and `PaperMillE2000.hdr` comes from the Crystal Demo resources.

### 1. Set the source window and opacity curve <span id="dental-transfer-function" class="handbook-anchor" data-handbook-peer="dental-transfer-function"></span>

Make a copy of the **finished enamel scene** beside the scan, name it **tooth-ns-work.xml**, and open the copy in Crystal. The original curve above provides a comparison. The exercises below start from the finished scene so you can change one control, see what it does, and return to the same starting point. Use **Save Scene** when you want to keep an edit in your copy.

1. In **Visualizer Settings**, use GPU **NullScattering → JitterRayMarching** with **RayMarching Jittering** on and **Max Scattering** at **3**. Use **0.11** for the benchmark step, **0.079** for sampling and **0.11** for shadows. Keep **MonotoneCubic** intensity interpolation and **Max Gradient Mag** at **5600** in **Volume Settings**. Compare the same front view at **1024 × 1024** and **2048 SPP**. The Film sample counter restarts when an edit changes the render.
2. In **Volume Settings**, turn off **Automatic intensity range**, enter **−1100** as the **Intensity minimum** and **2600** as the **Intensity maximum**, then click **Apply volume settings**. Once the histogram updates, keep the window fixed. A source value of **1120** now maps to **0.600** on the horizontal axis because the curve uses `(source value + 1100) / 3700`, clamped to 0–1. Raising the window maximum moves unsaturated high-intensity tissue to the left on the graph, so a saved curve will act on different tissue.
3. In **Data Mapper → Transfer functions**, choose **Intensity only**, **CLTF (linear)** and **KroesScattering**. Leave global **Density Scale** at **0.92** while you isolate individual bands.

#### A. Open the tooth gaps with opacity <span id="dental-opacity" class="handbook-anchor" data-handbook-peer="dental-opacity"></span>

Left-click the dot near **0.450** on the **Opacity curve**. Check its **Normalized intensity** under **Node Properties** so you know you selected the right dot. Enter **0.22** in **Opacity** and press Enter. Once the image settles, look along the lower edge of the upper incisors and then at the side of the jaw. The stronger low-intensity band makes the soft tissue around the edge of the opening more visible. Restore **0.06**. The opening reads as a cleaner dark gap while the gum line still has color.

<img src="/images/Research_Field/Realistic_Rendering/dental/dental-step-opacity.webp" alt="Dental CT at opacity 0.22 and 0.06 for node 0.450. The higher value shows more soft tissue around the teeth." width="784" height="330" loading="lazy" decoding="async" />

Left has opacity **0.22** at node **0.450**. Right restores **0.06**. Both use the same camera and lighting.

Start a fresh curve with the low end clear through **0.390**. Raise the transition only as far as you need to see the gum line. If faint material fills the gaps, lower **Opacity** near **0.450** in steps of **0.02**. If the gums disappear, raise the node near **0.523** by about **0.03** and check again. The horizontal coordinate selects the intensity band and opacity changes how much of it appears. **Density Scale** affects all visible bands and is useful once their relative visibility is right.

To add a transition point, choose **Interpolate** under **New node colors**, then left-click an empty part of the plot near the curve. Use **Normalized intensity** and **Opacity** to place it precisely. The click sets opacity from its height on the plot. Right-click an interior dot to delete it. The first and last nodes stay in place.

#### B. Give the bone a fine sheen <span id="dental-bone-sheen" class="handbook-anchor" data-handbook-peer="dental-bone-sheen"></span>

With opacity set, click **Diffuse** on the **0.600** or **0.680** node. Judge the color on the bone above the two front teeth, away from its brightest reflection. Lighten it with all three channels together if the bone looks too dark. If it looks overly red, bring green and blue slightly closer to red. The finished scene uses a warm bone color at **0.600–0.680** and a less saturated color from **0.752** upward. Those ranges are intensity bands in this scan. Part of a dense bone surface can share the brighter tooth settings.

Next test reflection strength. Select **0.600** and click **Specular**. Enter a neutral RGB color with **20** in each channel in the 0–255 color dialog. At **0.680**, enter **31** in each channel. These approximate **0.08** and **0.12** in the XML. The bone should keep its color but lose its fine highlights. Restore both to **106** and **156** per channel, respectively, and look at the bone just above the inner edges of the upper incisors. Keep **Roughness** near **0.56** and **0.46** at these two points. If the bone looks as shiny as the crowns, lower the middle-band specular color by about **13** per channel, around **0.05** on the XML scale, and reassess.

<img src="/images/Research_Field/Realistic_Rendering/dental/dental-step-bone.webp" alt="Bone above the upper incisors with weaker mid-intensity specular reflection on the left and the finished fine sheen on the right." width="784" height="330" loading="lazy" decoding="async" />

Left weakens **Specular** at **0.600** and **0.680**. Right restores the bone sheen. The color table below gives the XML values. The GUI color picker uses 0–255, so multiply a table value by 255 and round.

#### C. Tighten the crown highlights <span id="dental-crown-gloss" class="handbook-anchor" data-handbook-peer="dental-crown-gloss"></span>

At **0.752**, **0.860** and **1.000**, set **Roughness** to **0.56**. The reflection spreads out over the crowns and the small bright marks on the lower cutting edges become less distinct. Restore the three values to **0.28**, **0.22** and **0.24**. On each front tooth, look for a bright reflection with a gradual falloff into a visible shaded side.

<img src="/images/Research_Field/Realistic_Rendering/dental/dental-step-roughness.webp" alt="The same teeth with broader reflections at crown roughness 0.56 and tighter highlights at the finished settings." width="784" height="330" loading="lazy" decoding="async" />

Left sets the three high-intensity roughness values to **0.56**. Right restores the finished values. If a reflection is in the right place but too bright, lower **Specular**. If it covers too much of the tooth, lower **Roughness** in steps of **0.03** and check that the curved face still has a soft transition. The area light also contributes to the size of the reflection.

#### D. Check the transition into the tooth <span id="dental-scattering" class="handbook-anchor" data-handbook-peer="dental-scattering"></span>

Keep the curve and lights fixed. Switch **Max Scattering** from **3** to **1** and compare the shaded sides of the crowns after the image accumulates. Restore **3** to recover some of the brightness in those darker areas. **KroesScattering** weights surface-like reflection more at stronger gradients and volume scattering more at weaker gradients. The gradual opacity rise gives light a chance to reach into the boundary. Start here if the crowns look like opaque plaster despite having small sharp highlights.

<img src="/images/Research_Field/Realistic_Rendering/dental/dental-step-scattering.webp" alt="One scattering event compared with three. Additional scattering lifts the shaded sides while tooth gaps remain visible." width="784" height="330" loading="lazy" decoding="async" />

Left allows **1** scattering event. Right allows up to **3**. Use this comparison to distinguish the darker volume response from the concentrated reflection on the crown surface.

### 2. Shape the highlights with light <span id="dental-lighting" class="handbook-anchor" data-handbook-peer="dental-lighting"></span>

1. Start with the saved camera and exposure **0.34**. The XML includes a **15.5°** vertical field of view, lens radius **0.12** and focal distance **46**, plus an X-axis flip that follows the orientation of the historic illustration. Keep the camera still so changes in reflection come from the lights.
2. In **Environment Light Settings**, use the Demo **PaperMillE2000.hdr** for illumination with scale **1.31** and rotation **X 8°, Y 28°**. Turn off **Using Map Background** and leave a constant dark background (RGB **0.0192, 0.016, 0.0136**, scale **1**). The HDR remains enabled for illumination.
3. Under **Light Settings → Vis Quad Area Light**, select **Quad Area Light[1]**. Turn **Use Light** on and **Show Light** off. For the key, first move **longitude**, keeping its size and **Scale** fixed. Compare **315°** with **287°** and follow the reflection across the front teeth. Then move in **5°** increments near the position you prefer. Use **latitude** to refine the height of the reflection and check that the lower incisal edges still catch the light.
4. Adjust the key's **Size-X** and **Size-Y** if the highlights are broad even at the desired position. Then adjust **Scale** in steps of about **0.3**. If the crowns turn flat white, back off the key until you can see a darker side on each tooth. Select **Quad Area Light[2]** and adjust its **Scale** in steps of about **0.1** to lift the shadows around the gums. Keep the darker spaces between teeth visible. Refine camera exposure only after the balance between the two lights is established.

<img src="/images/Research_Field/Realistic_Rendering/dental/dental-step-key.webp" alt="The upper and lower incisors with key light longitude 315 degrees and 287 degrees. The reflections move even though the transfer function does not change." width="784" height="330" loading="lazy" decoding="async" />

Left moves the key to **315°**. Right returns it to **287°**. Compare the bone above the upper incisors, their curved fronts and the lower incisal edges.

### 3. Bring the close-up closer to the historical render <span id="dental-historical-match" class="handbook-anchor" data-handbook-peer="dental-historical-match"></span>

The startup illustration shows a soft light-to-dark rolloff on the upper incisors, a warm layer at the gum line and small glints on the lower cutting edges. Turning up **Specular** in the earlier scene raised the jaw highlights as well and left the body of each tooth looking opaque. The scattering test above gave a better direction. Make the high-intensity tooth band less opaque, keep the middle bone band present, and light the curved crowns with a narrow source.

1. Start from the finished scene and keep the **−1100 to 2600** window. At **0.752**, **0.860** and **1.000**, reduce **Opacity** to **0.342**, **0.427** and **0.60**. The brighter tissue remains visible while more light reaches the transition below its outer edge. Keep bone opacity at **0.405** and **0.49** for the **0.600** and **0.680** nodes. Set **Max Scattering** to **4** and **Max Gradient Mag** to **6950** to leave more contribution from scattering at weaker gradients.
2. Keep the bone highlights broad. In the matched scene the same two middle nodes use neutral **Specular** values of **0.49** and **0.68** and roughness **0.48** and **0.39**. At the three crown nodes use **0.25 / 0.21 / 0.25** for roughness. The middle crown node at **0.860** uses **0.91** specular. This preserves small glints on the cutting edges while the brighter crown fades into its shaded side.
3. Adjust the lights with the tighter camera in the downloaded scene. The **4.1 × 10.6** key at **283° / 80°** and scale **7.7** produces the vertical crown reflection. The broad front fill at **237° / 84°**, scale **0.80**, keeps the shadow side readable. A warm rear-side light uses **122° / 68°**, distance **28**, **9 × 8**, scale **4.5**, RGB **1, 0.94, 0.86**. Lower the HDR illumination scale to **0.97** and use exposure **0.27**. Check the tooth edges and dark gaps before adjusting overall brightness.
4. Finish by checking the shape of the bite. The scene uses **5.15°** vertical field of view and volume angles **X −26°, Y 2°**. Moving the view changes the visible gap and which faces the lights reach. The lens radius of **0.23** and focus distance of **48** slightly soften surfaces away from the focus plane.

<img src="/images/Research_Field/Realistic_Rendering/dental/dental-historical-match.webp" alt="The historical dental crop beside the new Crystal render, comparing the shape of the bite, warm gum line and pearly tooth highlights." width="784" height="330" loading="lazy" decoding="async" />

Left shows the dental detail from the historical Crystal startup illustration. Right shows the closest render from this study. The original render settings for the illustration are unavailable. The new render keeps finer CT texture and the location and width of individual highlights still differ.

Download the [historical-enamel close-up XML](/downloads/realistic-rendering/tooth-ns-historical-enamel.xml), put it beside the same INFORAW file, and open it in Crystal. All of the lighting and curve settings are in the scene.

#### Settings in the finished enamel scene <span id="dental-settings-reference" class="handbook-anchor" data-handbook-peer="dental-settings-reference"></span>

Use these values to check your saved scene after you have tuned the image. Every comparison above uses **1024 × 1024**, **2048 SPP** and the same crop of the original pixels.

| Normalized intensity | Opacity | Diffuse RGB | Specular strength | Roughness |
|---:|---:|---|---:|---:|
| 0.000 | 0.00 | 0.120, 0.060, 0.045 | 0.025 | 0.92 |
| 0.390 | 0.00 | 0.220, 0.090, 0.075 | 0.025 | 0.92 |
| 0.450 | 0.06 | 0.305, 0.158, 0.135 | 0.035 | 0.91 |
| 0.523 | 0.29 | 0.367, 0.232, 0.190 | 0.070 | 0.83 |
| 0.600 | 0.42 | 0.390, 0.301, 0.230 | 0.4148 | 0.56 |
| 0.680 | 0.55 | 0.483, 0.434, 0.352 | 0.610 | 0.46 |
| 0.752 | 0.66 | 0.564, 0.553, 0.483 | 0.610 | 0.28 |
| 0.860 | 0.80 | 0.623, 0.619, 0.546 | 0.890 | 0.22 |
| 1.000 | 0.93 | 0.681, 0.677, 0.603 | 0.720 | 0.24 |

| Area light | Longitude / latitude | Distance | Width × height | Scale | RGB |
|---|---|---:|---|---:|---|
| Key | 287° / 76° | 24 | 5.3 × 10 | 6.2 | 1.00, 0.995, 0.955 |
| Fill | 237° / 84° | 24 | 14 × 12 | 1.05 | 1.00, 0.98, 0.92 |

## Insects in amber

Crystal’s surface and volume path tracer renders each CT specimen inside a modeled resin body. Select an image to open its 1024 × 1024 render at 2048 samples per pixel.

<InsectAmberGallery />

## Special Effects of Volume

<Swiper :items="[
    '/images/Research_Field/Realistic_Rendering_01.png', 
    '/images/Research_Field/Realistic_Rendering_02.png', 
    '/images/Research_Field/Realistic_Rendering_03.png', 
    '/images/Research_Field/Realistic_Rendering_04.png', 
    ]" />
<ArtPlayer src="/videos/Research_Field/Realistic_Rendering/Special-1.mp4" fullscreen />

## Supporting hyper-realistic rendering of medical imaging scan data

Crystal supports volumetric ray-casting, gradient-based rendering, volumetric ambient occlusion and volumetric path tracing techniques.

<Swiper :items="[
    '/images/Research_Field/hyper_realistic_rendering/Image-01.png', 
    '/images/Research_Field/hyper_realistic_rendering/Image-02.png',
    '/images/Research_Field/hyper_realistic_rendering/Image-03.png',
    '/images/Research_Field/hyper_realistic_rendering/Image-04.png',
    '/images/Research_Field/hyper_realistic_rendering/Image-05.png',
    '/images/Research_Field/hyper_realistic_rendering/Image-06.png',
    ]" />

## Supporting 3D visualization of simulation data

Crystal supports the visualization of 3D technologies generated by physical simulation and modeling techniques.

<Swiper :items="[
    '/images/Research_Field/3D_visualization/Image-01.png', 
    '/images/Research_Field/3D_visualization/Image-02.png',
    '/images/Research_Field/3D_visualization/Image-03.png',
    '/images/Research_Field/3D_visualization/Image-04.png',
    '/images/Research_Field/3D_visualization/Image-05.png',
    '/images/Research_Field/3D_visualization/Image-06.png',
    ]" />

## Support surface model rendering with GPU (CUDA)/CPU

Crystal supports a variety of physically-based and custom materials, providing full support for path-tracing-based surface model rendering.

<Swiper :items="[
    '/images/Research_Field/surface_model_rendering/Image-01.png', 
    '/images/Research_Field/surface_model_rendering/Image-02.png',
    '/images/Research_Field/surface_model_rendering/Image-03.png',
    ]" />

## Support volume-surface hybrid rendering

<Swiper :items="[
    '/images/Research_Field/volume-surface_hybrid_rendering/Image-01.png', 
    '/images/Research_Field/volume-surface_hybrid_rendering/Image-02.png',
    '/images/Research_Field/volume-surface_hybrid_rendering/Image-03.png',
    '/images/Research_Field/volume-surface_hybrid_rendering/Image-04.png',
    '/images/Research_Field/volume-surface_hybrid_rendering/Image-05.png',
    '/images/Research_Field/volume-surface_hybrid_rendering/Image-06.png',
    ]" />

<CardGrid cols="3">
<ArtPlayer src="/videos/Research_Field/Realistic_Rendering/Photorealistic-1.mp4" fullscreen height="200px" />
<ArtPlayer src="/videos/Research_Field/Realistic_Rendering/Photorealistic-2.mp4" fullscreen height="200px" />
<ArtPlayer src="/videos/Research_Field/Realistic_Rendering/Photorealistic-3.mp4" fullscreen height="200px" />
</CardGrid>

<CardGrid cols="3">
<ArtPlayer src="/videos/Research_Field/Realistic_Rendering/RR-Bone-1.mp4" fullscreen height="200px" />
<ArtPlayer src="/videos/Research_Field/Realistic_Rendering/RR-Macco-1.mp4" fullscreen height="200px" />
<ArtPlayer src="/videos/Research_Field/Realistic_Rendering/Photorealistic-3.mp4" fullscreen height="200px" />
</CardGrid>


