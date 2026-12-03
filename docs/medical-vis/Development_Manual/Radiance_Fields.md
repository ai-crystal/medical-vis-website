---
title: Foreground Neural Radiance Fields
lang: en-US
description: Capture a foreground radiance field while rendering and inspect it under a different light.
navbar: true
aside: true
---

# Foreground neural radiance fields

<HandbookLanguage language="en" peer-page="/medical-vis/Development_Manual/Radiance_Fields_ZH.html" />

This jade bunny came from the native SVPT scene. Open its saved field to try the lighting and shadow controls, then use the steps below to make your own.

![The Crystal desktop viewer showing the jade field with relighting and a ground shadow](/images/Development_Manual/radiance-fields/viewer.png)

Download a field (675,141 bytes each) · [SVPT jade](/downloads/radiance-fields/jade.crnf) · [RC Manix](/downloads/radiance-fields/manix-rc.crnf) · [NS Manix](/downloads/radiance-fields/manix-ns.crnf)

## Capture a model while rendering <span id="field-capture" class="handbook-anchor" data-handbook-peer="field-capture"></span>

1. Open the bundled **RC / Manix-EA** scene in a build with `CRYSTAL_ENABLE_NEURAL_RENDERING=ON`. Frame the whole head, then set the transfer function and lighting to the appearance you want to keep. Look for a clear air–tissue boundary. An opaque low-intensity band will teach the field the outline of the scan box.
2. In the render window, open **Data generation → DeepLearning Data → Foreground radiance field** and select **Learn while rendering**. The foreground observation counter should increase as native frames finish. If it stays at zero, bring visible tissue into the frame and check the opacity curve. Viewing an empty region supplies no object color.
3. Orbit slowly around the head. Stop at the sides and back and include views from above and below. The counter measures accepted samples, including repeats. A large count from one stationary camera still leaves the back of the skull undersampled.
4. Pause by clearing the checkbox. Use **Refine field** to spend another 128 optimizer steps on observations already collected. If the ear disappears on rotation, turn learning back on and show that side to the renderer. Extra steps at a fixed pose cannot supply the missing geometry. Save a version before editing the material or original lights.
5. Choose **Save field…** and give the model a fresh `.crnf` filename. A bundled Demo suggests the application's `Save` directory. The file contains the field domain, source exposure, occupied-cell mask and neural weights. It can be opened on its own. The in-memory sample history and optimizer state last for the current capture session.

![The live SVPT insect-amber session has recorded 1,883 foreground observations.](/images/Development_Manual/radiance-fields/capture-en.png)

The live SVPT insect-amber session has recorded 1,883 foreground observations.

## Inspect geometry, lighting and shadows <span id="field-viewer" class="handbook-anchor" data-handbook-peer="field-viewer"></span>

Recording a camera trajectory or replaying a training project temporarily pauses field capture. Return to normal rendering to continue learning.

Open **View → Neural radiance field viewer** on the Crystal home screen or drop a `.crnf` onto the home window. Left-drag to orbit, right-drag to pan, and scroll to zoom. **Reset view** fits the domain again. Start with the original appearance and **Exposure (EV)** at zero. Inspect the silhouette from the sides as well as the front.

Enable **Show field bounds** to see how much of the capture domain the subject occupies. For a thin missing structure, orbit to the relevant surface in the source scene and collect more hits. The grid has 96 cells per axis. Sufficiently small structures and features sharing one cell can remain unresolved.

Select **Relight foreground**, then change **Light azimuth** while holding **Light elevation** steady. Watch a curved part of the skull: the new diffuse contribution follows its learned normal. Toggle the control off to inspect the captured lighting again. Move **Exposure (EV)** separately to compare the same lighting at different brightness levels. Specular highlights and illumination already present in the captured radiance remain visible. To reproduce a physically different light rig, change the native lights and capture a new field.

Select **Ground and projected shadow**. At a low elevation the shadow stretches away from the light. Increase elevation to draw it closer under the subject. Projection integrates the field's opacity toward the light from points on the viewer's ground plane. The plane, orbit guides and display background are created during playback.

| Captured appearance | Show field bounds |
| --- | --- |
| ![Source appearance](/images/Development_Manual/radiance-fields/captured.png) | ![Bounds](/images/Development_Manual/radiance-fields/bounds.png) |

| Directional light and shadow | Orbit to another viewpoint |
| --- | --- |
| ![Light and shadow](/images/Development_Manual/radiance-fields/relight.png) | ![Orbited camera](/images/Development_Manual/radiance-fields/orbit.png) |

## Reproduce the bundled example <span id="field-orbit" class="handbook-anchor" data-handbook-peer="field-orbit"></span>

Run from the Release directory. Use a fresh destination outside Resources. The four numbers select camera views, square native film edge, optimizer steps per view and final refinement steps.

```powershell
.\CrystalCmd.exe --radiance-field Resources/Examples-Demo/RC/Manix-EA-Scene.xml manix.crnf 144 192 16 1000
```

This command distributes views over a sphere and trains through the same foreground session as the desktop. Increasing view count improves coverage. Increasing optimizer steps helps fit the observed colors and normals. The observation plane samples at most 192 positions along the longer film dimension. Increasing the film size beyond this value changes the sampling stride.

For the bundled NS skull, use `NS/Manix-KM-Scene.xml` in place of `RC/Manix-EA-Scene.xml`. For translucent jade, use `SVPT/Jade-Bunny-SVPT-Scene.xml`. Keep the `Resources/Examples-Demo/` prefix and choose a different output filename for each. To compare a material or a light rig, save separate captures under distinct filenames.

## What is learned <span id="field-method" class="handbook-anchor" data-handbook-peer="field-method"></span>

Each native observation pairs a 3D position and direction to the camera with linear foreground radiance, a normal and coverage. Direct views of the background, the SVPT display ground and visible light geometry contribute no foreground color. Environment illumination reflected by the subject contributes to its appearance. A 3D multiresolution hash encoding supplies spatial features to two small networks. One predicts opacity and normals from position. The other also takes the view direction, encoded with spherical harmonics, and predicts color. The occupied-cell mask keeps unseen empty cells transparent during field evaluation.

Crystal trains from measurements made inside its own renderer. Deterministic ray casting associates composited coverage with a representative position. At sampled volume collisions that carry a local extinction coefficient, the trainer converts extinction to opacity over the field's reference length. It averages nearby foreground observations in linear light before compressing HDR values. Coarse neighborhoods stabilize sparsely observed directions and finer neighborhoods retain local variation.

The result approximates the appearance and support of the observed object. A single projected observation cannot recover the original tissue extinction profile, dielectric interfaces or the complete transport of light through an amber inclusion. The separate `.nfield` workflow learns RGB images over a small camera orbit, including their original composition. The multiresolution encoding follows [Müller et al., Instant Neural Graphics Primitives](https://nvlabs.github.io/instant-ngp/).

## Check a held-out view <span id="field-validation" class="handbook-anchor" data-handbook-peer="field-validation"></span>

All three downloadable fields used the 144-view recipe above. Two additional cameras at yaw/pitch 19.25°/7.75° and −161.5°/2.25° were compared with native foreground observations rendered at 192 × 192 and 96 SPP. Each pair below follows that camera order. Silhouette IoU measures overlap at 0.5 coverage, with 1 meaning full agreement. RGB error is the mean absolute 0–1 display-color error over native foreground pixels composited over black. Smaller values mean closer agreement.

| Scene | Silhouette IoU | Foreground RGB error |
| --- | --- | --- |
| RC Manix | 0.873 / 0.886 | 0.057 / 0.053 |
| NS Manix | 0.950 / 0.905 | 0.118 / 0.109 |
| SVPT jade | 0.950 / 0.943 | 0.174 / 0.178 |

| Native NS foreground | Radiance field at the same pose |
| --- | --- |
| ![Native foreground sample](/images/Development_Manual/radiance-fields/native-ns.png) | ![Reconstructed foreground](/images/Development_Manual/radiance-fields/field-ns.png) |

The field softens fine structures near the supports and eye sockets. The jade outline agrees closely with the native reference, while its translucent interior has a larger appearance error. Orbit to the opposite side to check the silhouette and use the native renderer to inspect detailed anatomy.
