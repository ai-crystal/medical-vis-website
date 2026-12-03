---
title: Crystal Documentation
navbar: true
aside: true
---

# Crystal Documentation

Choose a guide based on what you want to do in Crystal.

## Get started

Open the bundled Engine-KM example and confirm that the image and sample counter update. Then open your own scene or import a volume. [Quick start and desktop controls](./Software_Operation.md#example-1-render-engine-km).

Choose a public asset and check its source information. [Datasets](./Datasets.md).

## Work with data and images

- **Volumes and scenes.** Import a scan, keep its spacing and orientation, attach a mask, and save a scene that you can reopen. [Volume and scene guide](./Volumes_and_Scenes.md).
- **Transfer function handbook.** Follow illustrated exercises for wax, jade, insect amber and Christmas tree CT. Compare the effect of changes to opacity, reflectance, roughness and lighting. [English](./Transfer_Function_Handbook.md) · [简体中文](./Transfer_Function_Handbook_ZH.md).
- **Photo-realistic rendering.** Recreate the enamel and bone response of dental CT with controlled material and lighting comparisons. [English guide](./Realistic_Rendering.md) · [简体中文](./Realistic_Rendering_ZH.md).
- **Transfer functions and segmentation.** Choose an intensity mapping or a label overlay, edit an existing mask, and preview a volume deletion. [Mapping and segmentation](./Mapping_and_Segmentation.md).
- **3D Gaussian splatting.** Capture observations, prepare a training project, or open a finished model. [3DGS workflow](./Gaussian_Workflow.md) · [Web viewer](/#gaussian-viewer).
- **Foreground radiance fields.** Learn a compact 3D model while a native renderer runs, then inspect its bounds and projected shadow. [English guide](./Radiance_Fields.md) · [中文制作教程](./Radiance_Fields_ZH.md).

**中文速查**　初次使用从 [Engine-KM 示例](./Software_Operation.md#example-1-render-engine-km) 开始。导入和保存数据看[体数据与场景](./Volumes_and_Scenes.md)，学习如何调出不同材质效果看[转换函数操作手册](./Transfer_Function_Handbook_ZH.md)，牙齿半透明质感的分步练习与光照对照见[真实感渲染案例](./Realistic_Rendering_ZH.md#dental-ct)。

## Develop and extend

- **Build and test.** Set up the C++/CUDA, Qt and optional Python build, run an example from the CLI, and select the relevant regressions. [Build Crystal](./Build_Crystal_Project.md).
- **Architecture and code structure.** Follow a scene from file to Film, check how renderers accept optical mappings, and find each module's responsibilities and source directory. [Architecture](./Code_Structure.md) · [Module reference](./Code_Structure.md#module-reference).
- **Python API.** Open a scene or upload an array, adjust camera, lighting and transfer function, then accumulate and export frames. [Python examples](./Build_Crystal_Project.md#render-a-synthetic-array-with-python) · [API reference](https://github.com/ai-crystal/CrystalVis/blob/main/Support/Docs/python-api.md).

## Choose an entry point

![Workflow diagram showing how scene, volume and Gaussian assets enter the Crystal desktop application, Python or the public web viewer.](/images/Development_Manual/current/operator-routes.svg)

A scene resumes its saved rendering setup, an INFORAW file provides a voxel grid, and a Gaussian model opens in a Gaussian viewer. For rendering internals see the [frame lifecycle](./Code_Structure.md#runtime-lifecycle).

The desktop **Help** menu opens the architecture reference shipped with the installed Crystal build.
