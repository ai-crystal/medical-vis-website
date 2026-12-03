---
title: Architecture and Code Structure
navbar: true
aside: true
---

# Architecture and Code Structure

Crystal has a shared C++/CUDA rendering engine, an application layer for scene and render operations, and independent Qt, command-line, Python and plugin entry points. Follow the execution routes below to see which module owns a configuration, buffer or operation.

[Documentation](./Documentation.md) · [Build and test](./Build_Crystal_Project.md) · [Module reference](#module-reference)

## Module architecture

![Execution and ownership diagram showing Qt, CLI and Python above scene I/O, application services and plugin jobs, with a shared scene and rendering engine underneath.](/images/Development_Manual/current/module-architecture.svg)

The arrows show calls and data flow across the main boundaries. Desktop **Help → Architecture** also includes an include-dependency view generated from the local build's source tree.

| Entry point | Execution route | Where the result goes |
| --- | --- | --- |
| Desktop rendering | `CrystalGUI` → worker / `SceneEditService` → shared Scene and Visualizer | The worker publishes an owned frame to the viewport |
| Headless or Python | `CrystalCmd` or `PystalBinding` → `CrystalApplication::Renderer` / `SceneEditService` → shared Scene and Visualizer | The caller obtains an image, exported scene or data product |
| Plugin job | Desktop plugin workspace, CLI or Python → `RenderJob` → `CrystalPlugins` host and adapter → shared engine for built-in plugins | Each job copies its result through the render ABI |
| Offline data preparation | `Support/PyScripts` and native Volume/Preprocess services | An INFORAW asset, mesh or derived label volume that a later scene can open |

Scene families and renderer IDs are separate settings. `Scene_crystal` assembles a conventional rendering scene. `Scene_largescale` owns the large-scale scene family. The Visualizer dispatches through `RendererRegistry`. Use `CrystalCmd --list-renderers` to inspect the algorithms available in a particular build.

## Runtime lifecycle

![Frame workflow from scene configuration and volume preparation through a device view, renderer, Film and output.](/images/Development_Manual/current/frame-lifecycle.svg)

1. **Decode a scene or construct a session.** `SceneCodec` reads the XML or JSON scene when the build includes SceneIO. GUI, CLI and Python also expose ways to initialize a session from resources. `ScenePreset` retains editable declarations such as camera, intensity window, rendering mode and the mapping document. Its separate `VolumeDatasetSession` holds resolved volume metadata, active state and statistics.
2. **Resolve the resources.** `VolumeSceneLoader` resolves volume paths and builds the plan for the shared grid. The scene prepares volume textures, acceleration, lights, geometry, Film, and compiled optical lookups for the requested renderer. Asset resolution follows the owning scene or the Demo resource root.
3. **Publish changes at a safe point.** The GUI queues requests for its render worker. The synchronous Renderer API applies edits between calls. Camera and renderer/mapping changes share `SceneEditService` validation. Film, scatter slots and the compiled mapping are prepared as one renderer candidate; failed preparation retains the previous active configuration, Film and mapping revision. Dataset replacement likewise publishes only after preparation succeeds. Host owners keep resources alive while CPU readers or CUDA kernels use their views.
4. **Trace and accumulate.** Camera builds rays, Visualizer traverses volume or mesh data, DataMapper provides the optical sample, and the integrator evaluates lighting and updates Film. When camera, lights, mapping or volume changes the rendered result, the corresponding requests invalidate accumulation. Acceleration structures have their own revision checks.
5. **Read back or present.** Film holds accumulated channels, dimensions and sample count. Output adapters use these to return arrays, export images or deliver completed frames. The Qt worker publishes an owned `QImage`. The OpenGL widget uploads that image and presents it independently of the CUDA renderer.

| State | Owner | Common boundary error |
| --- | --- | --- |
| Scene document and editable settings | `ScenePreset` and scene codecs | Changing how an asset is resolved when the program starts in another directory |
| Resolved volume metadata, active load state and statistics | `ScenePreset::volumeSession` | Serializing runtime statistics as user configuration, or changing active geometry while only preparing a candidate |
| Host allocations, texture handles and Film | Scene and its resource-owning subsystems | Releasing resources while a render or consumer still uses them |
| CUDA launch data | Non-owning device views assembled from the active scene | Copying a host-only RAII owner into a CUDA view |
| Published GUI frame | Rendering worker and display widget | Borrowing Film memory that can be reallocated on resize |

### Volume data from file to sample

`DataDim` describes the common source grid. An INFORAW file can initialize missing dimensions and spacing. Source-axis spacing and the scene orientation feed the processed grid via the shared permutation, flip and resize plan. An attached or replacement mask must remain aligned with Intensity in the processed grid. Continuous intensity supports linear or monotone cubic reconstruction. Label channels use label-preserving nearest sampling or label voting where supported.

Trace discrepancies in order **file values → source grid → oriented/processed grid → intensity normalization → sampling**. This isolates errors caused by conversion, spacing, interpolation or a changed intensity window. The current volume path uses INFORAW, with legacy RAW/INFO/ZIPRAW import handled by the loading and migration services. DICOM preparation runs in Python and produces an INFORAW asset. [Volumes and scenes](./Volumes_and_Scenes.md) · [INFORAW format](https://github.com/ai-crystal/CrystalVis/blob/main/Support/Docs/inforaw-format.md).

### DataMapper, materials and integration

| Stage | Owner | Reads and produces |
| --- | --- | --- |
| Bind inputs | DataMapper and Volume | Resolves intensity, gradient magnitude, registered labels and available spatial features |
| Classify and map | `MappingDocument`, CLTF/DPTF and `MappingView` | Converts features into continuous appearance or a material identity with optical parameters |
| Validate and compile | `MappingCompatibility`, `MappingCompiler`, `DataMapperManager` | Checks renderer/mode/backend and resource requirements, builds host-owned tables and views, publishes a revision |
| Evaluate optics | Material/MaterialModel | Evaluates reflection or transport from material parameters |
| Integrate | Visualizer | Owns ray events, visibility, light sampling, path throughput and Film writes |

The XML/JSON scene stores mapping declarations, including advanced materials when enabled. Compiled lookup arrays and textures belong to the live scene. The renderer reads an optical sample through the view. A successful mapping update invalidates dependent majorants and accumulation. A failed candidate leaves the prior mapping revision available. [DataMapper implementation contract](https://github.com/ai-crystal/CrystalVis/blob/main/Support/Docs/datamapper-implementation-contract.md) · [Material and transport contract](https://github.com/ai-crystal/CrystalVis/blob/main/Support/Docs/volume-material-contract.md).

#### Renderer compatibility

| Mapping contract | Renderers and conditions |
| --- | --- |
| Legacy optical attributes | The compiled adapter supports RayCasting, NullScattering, CUDA IsoSurface and CUDA NPR, subject to the renderer's optical controls. Legacy channel availability and optical model requirements are checked independently. |
| LocalMedium and MaterialBoundary | RayCasting / Normal on CPU or CUDA. Boundary reflection needs a scalar interval or exact-label classifier with definite interfaces. Measured reflection uses this boundary contract. |
| StylizedDisplay and style images | NonPhotorealisticRenderer (NPR / NRR) on CUDA. View-dependent style lookup uses the shading context. |
| SurfaceVolume | SurfaceVolumePathTracing / Normal on CPU or CUDA. A two-endpoint scalar classifier links to a single nonemissive GGX dielectric host. A co-registered mask can supply colored absorption where the scene configures it. |

VPT and mesh/volume paths have their own sampling and shading requirements. The advanced boundary and style modes are validated separately. Photon mapping has no implemented mapping contract. Consult `MappingCompatibility.cpp` and the compiled renderer registry before extending a mode. [Transfer functions and segmentation](./Mapping_and_Segmentation.md) · [Transfer function handbook](./Transfer_Function_Handbook.md).

## Module reference

CrystalCore collects native foreground hits through the shared primary observation plane. CrystalNeural owns the spatial and view-conditioned networks, support grid and checkpoint. The standalone viewer queries the model and integrates opacity for display and shadow projection. [Capture and playback](./Radiance_Fields.md).


### Application and interfaces

#### CrystalCore

`Renderer` owns a synchronous rendering session. It shares camera and renderer/mapping edit validation and publication with the GUI through `SceneEditService`; scheduling and notifications stay with their entry points. Its public entry points cover scene loading, camera and lights, volume controls, mapping, frame accumulation and result access. `SceneCodec` and its geometry and mapping adapters translate between XML/JSON and presets. `VolumeSceneLoader`, `SceneStore` and `VolumeMigrationService` own loading coordination, scene publication and managed-asset cleanup. `RenderJob` manages plugin execution. Application, volume, scene-I/O and job targets have separate dependency boundaries. [Source](https://github.com/ai-crystal/CrystalVis/tree/main/src/CrystalCore).

#### CrystalGUI

Qt Widgets owns the launcher, workspaces, viewport and tool dialogs. Parameter editors update presets or submit requests through the render state boundary. The rendering worker owns iteration, publication and teardown. `DisplayWidget` owns Qt/OpenGL presentation. Theme, language and reusable setting controls are maintained in the GUI utility layer. Start in `DataMapper`, `Volume`, `Rendering` or `Display` when tracing a control into a frame. [Source](https://github.com/ai-crystal/CrystalVis/tree/main/src/CrystalGUI).

#### CrystalCmd

The CLI enumerates registered renderers, opens scenes and runs built-in or plugin rendering. No arguments or `--help` prints usage; unknown commands return exit code 2. Development contracts run in the separate `CrystalCommandContractTests` target, not the product executable. Build options determine whether XML/JSON SceneIO and plugin adapters are available. The CLI delegates rendering to shared application services and has no Qt Widgets dependency. [Source](https://github.com/ai-crystal/CrystalVis/tree/main/src/CrystalCmd) · [Headless examples](./Build_Crystal_Project.md#run-without-the-gui).

#### PystalBinding and pycrystal

The binding adapts Python arguments, errors and NumPy memory to the shared `Renderer`. `pycrystal_core` is the compiled ABI-specific extension, and `Support/PyScripts/pycrystal` is the Python package. Volume buffers use contiguous `[z][y][x]` arrays and spatial settings use XYZ. Apply mutations between frames and use the returned owned array across calls. [Binding source](https://github.com/ai-crystal/CrystalVis/tree/main/src/PystalBinding) · [Python API](https://github.com/ai-crystal/CrystalVis/blob/main/Support/Docs/python-api.md).

#### CrystalPlugins

`ImagePluginAPI.h` and `RenderPluginAPI.h` define versioned C ABIs. The host owns module lifetime and validates loadable interfaces. Built-in renderer modules adapt the same engine via `CrystalVolumePluginRuntime`. An instance stays inside the module that created it, including destruction. [Source](https://github.com/ai-crystal/CrystalVis/tree/main/src/CrystalPlugins) · [Plugin lifecycle](#render-plugin-lifecycle).

### Rendering engine

The following paths are relative to `src/CrystalAlgorithm`.

#### Scene

`ScenePreset` aggregates configuration. `Scene_crystal` and `Scene_largescale` own instantiated resources and apply changes. `SceneKernelState` projects the needed runtime views for CPU or CUDA execution. Look here for ownership, preparation order and resource invalidation, including what changes after a new volume or transfer function. [Source](https://github.com/ai-crystal/CrystalVis/tree/main/src/CrystalAlgorithm/Scene).

#### Volume

Owns typed volume buffers, INFORAW decoding and asset access, source/processed grid transforms, intensity domains and channel texture views. This module also provides reconstruction, empty-space acceleration and the data-side mask/erase, mesh voxelization and specimen operations. `MedicalVolumeView` and `VolumeChannelView` expose only what sampling needs. [Source](https://github.com/ai-crystal/CrystalVis/tree/main/src/CrystalAlgorithm/Volume) · [Volume lifecycle](https://github.com/ai-crystal/CrystalVis/blob/main/Support/Docs/volume-dataset-implementation.md).

#### DataMapper

Owns channel-based CLTF/DPTF, declarative advanced mapping, CPU validation and compiled lookup resources. It manages exact-label rules, classifiers, spatial and style appearance inputs, renderer admission, and candidate publication. `MappingView` evaluates a sample for the integrator. Keep GUI drafting, classification, optical evaluation and path integration within their respective modules. [Source](https://github.com/ai-crystal/CrystalVis/tree/main/src/CrystalAlgorithm/DataMapper).

#### Material

Owns optical parameter types and stateless reflection and volume-scattering math used by rendering, alongside surface materials and textures for mesh transport. Material definitions are scene configuration. Runtime shading consumes the evaluated parameters. [Source](https://github.com/ai-crystal/CrystalVis/tree/main/src/CrystalAlgorithm/Material).

#### Light

Owns point, directional and rectangular area lights, panoramic HDR environment maps, coordinate transforms and sampling. Environment background and illumination have separate modes. The integrator uses the light sample and then checks visibility and volume transmittance. [Source](https://github.com/ai-crystal/CrystalVis/tree/main/src/CrystalAlgorithm/Light).

#### Camera and Film

Camera generates rays from raster or screen positions and applies projection, pose and lens settings. Film owns resolution, sample accumulation, optional G-buffers and image conversion. The viewport presents a completed frame separately. [Source](https://github.com/ai-crystal/CrystalVis/tree/main/src/CrystalAlgorithm/Camera).

#### Shape

Owns mesh and geometric primitives, ray intersections and BVH construction/traversal. It supplies hit data to mesh and mixed volume/mesh renderers. Surface extraction, smoothing and simplification have separate preparation entry points. [Source](https://github.com/ai-crystal/CrystalVis/tree/main/src/CrystalAlgorithm/Shape).

#### Visualizer

`RendererRegistry` describes stable renderer IDs, scene families and entry points. Visualizer owns dispatch and ray integration. Individual modules implement sampling, shading and output for ray casting, NS, iso-surface, NPR and path-tracing families. Shared volume reconstruction is supplied by Volume and the sampling helpers. The renderer chooses its allowed modes and validates optical compatibility before accepting a mapping. [Source](https://github.com/ai-crystal/CrystalVis/tree/main/src/CrystalAlgorithm/Visualizer).

#### Utility

Defines CPU/CUDA math, spatial transformations, random sampling, spectra, spherical harmonics and memory helpers. These types sit below scene and renderer code. Keep reusable numerical and resource primitives here without introducing a dependency on GUI or application state. [Source](https://github.com/ai-crystal/CrystalVis/tree/main/src/CrystalAlgorithm/Utility).

### Preparation, output and 3DGS

#### Preprocess

Contains surface extraction and preparation such as the volume-to-mesh path. Surface processing and mesh-to-volume operations have execution entry points in the native geometry and volume modules. GUI processing tools submit work and handle file dialogs and progress. [Source](https://github.com/ai-crystal/CrystalVis/tree/main/src/CrystalAlgorithm/Preprocess) · [Geometry processing guide](https://github.com/ai-crystal/CrystalVis/blob/main/Support/Docs/geometry-processing.md).

#### Postprocess

Applies filters to accumulated results and auxiliary buffers. Filtering policy belongs to the render/output pipeline. Camera and Film retain responsibility for raw accumulation and result dimensions. [Source](https://github.com/ai-crystal/CrystalVis/tree/main/src/CrystalAlgorithm/Postprocess).

#### DeepLearning

Owns 3D Gaussian capture and reconstruction helpers, multi-view data generation and Gaussian viewing support. The renderer supplies primary observations and completed frame data for capture. Viewer geometry, camera and OpenGL display run through a separate path from volume integration. Training scripts live in `Support/GS3D`. The website hosts a viewer for published models. [Source](https://github.com/ai-crystal/CrystalVis/tree/main/src/CrystalAlgorithm/DeepLearning) · [Gaussian workflow](./Gaussian_Workflow.md).

### Assets, tools and tests

| Path | Responsibility |
| --- | --- |
| `Resources` | Demo scenes, referenced volume/HDR assets, UI translations, QSS and icons. A saved scene embeds its rendering settings and refers to external binary resources. |
| `Support/PyScripts` | Python facade, offline volume preparation and validation/documentation tools |
| `Support/GS3D` | Gaussian training project tooling and local training workflows |
| `Support/Tests` | Format, resource ownership, CPU/CUDA numerical, application, plugin and native GUI checks |
| `Support/Docs` | The architecture manifest, module change log and subsystem contracts used by desktop Help |

## Rendering coordinates

Track spaces in the order **source voxel indices → processed voxel indices → volume-local coordinates → visualization/world coordinates → camera and raster coordinates**. Position in volume space uses physical voxel spacing. The visualization-space origin centers on the volume and defines the placement of the analytic lights. The camera produces rays along its local negative Z direction, with positive Y up. Film raster indices are image positions, while exports can have an additional coordinate convention.

Begin a misalignment investigation with the processed resolution and spacing of all attached channels. For a projection issue, inspect the camera and raster transforms, then compare the Film image with the viewport aspect/zoom and presentation. The [historical coordinate notes](./Architecture_Historical_Notes.md) retain the original diagrams and derivation.

## Render plugin lifecycle

![Plugin job sequence showing a scene request, an exclusive instance, scene opening, progressive frames, RGBA8 copy and cleanup.](/images/Development_Manual/current/plugin-lifecycle.svg)

The shared job service validates the ABI, creates an exclusive instance, opens a scene, advances frames and copies the result. Cancellation is checked at frame boundaries. The dynamic library is released after all its instances have been destroyed. Host memory is borrowed only for a call carrying a documented size and stride. Status codes and a caller-owned error buffer carry failures across the C boundary.

The render ABI covers scene opening and progressive frame output. Interactive edits to the camera, masks and other live settings go through the desktop or Renderer APIs. Native plugins run in the host process.

## Session, ownership and publication contracts

Rendering notifications belong to a scene identity. Opening a different scene clears dirty flags, queued requests and edit overlays. Restarting the worker for the same scene retains edit recovery state. A delayed old-window teardown cannot clear a newer scene. Floating range controls preserve fractional values through their getters and interaction helpers.

Volume storage, histogram and acceleration owners explicitly prohibit copying. Device views remain copyable borrowed values; replacing data still prepares candidates and swaps only at a safe commit point. Do not put an owning host object into a device snapshot.

`RendererCatalog.inc` is the common source for stable renderer values, names, IDs, availability and observation capabilities. The native registry, Python enum, plugin publication targets and engine Help read it. Unimplemented IDs remain recognizable for compatibility, but only the seven available renderers are published as plugins. Upgrade deployment archives identifiable retired bundled modules under `Crystal-Build/Build/retired-renderers`.

渲染通知按场景身份隔离：切换场景清理旧请求，同场景重启保留编辑恢复状态。资源 owner 禁止浅拷贝，CUDA view 保留借用和可复制语义。渲染器清单统一 C++、Python、插件发布与帮助中的能力说明；未实现 ID 保留兼容性，但不作为可用插件分发。正式 CLI 的帮助和错误退出码独立于开发测试入口。

## Configuration, runtime views and shared rendering steps

`MedicalVolumeDataPreset` is persistent configuration: source declarations, target scalar formats, dimensions, orientation and processing choices. `VolumeDatasetSession` contains resolved inputs, active geometry, pending changes and statistics. Low-level loaders accept both explicitly, and preparing new metadata does not erase the active geometry. Scene XML/JSON keeps its existing field names and does not serialize runtime histogram ownership. [Volume loading and replacement](./Volumes_and_Scenes.md#source-grid-and-processed-grid).

`FilmTypes.h`, `FilmView.h` and `SceneKernelState.h` expose borrowed kernel data separately from the main host owners. Film conversion accepts only a film view and exposure. `PrimaryRayPrelude.h` shares the legacy RC/ISO main-ray sequence and the NPR/VMPT separate-background sequence through an explicit policy, preserving light intersection, clipping and random-number consumption. NS, MPT and SVPT retain their different transport sequences. Some transitive headers still contain host adapters; this does not claim a fully owner-free include graph or a rendering speedup.

Algorithm translation units are registered in `Support/CMake/AlgorithmSources.cmake`; configuration rejects unregistered additions. Public include paths expose required interfaces while optional dependency paths stay private. The main algorithm target remains one library. [Build and test matrix](./Build_Crystal_Project.md).

体数据声明与运行会话分开：配置保留源、目标类型及处理参数，VolumeDatasetSession 保存解析结果、活动几何、待提交状态和统计。相机与渲染器/映射编辑共用 SceneEditService；候选 Film、散射存储和映射准备成功后一起发布。借用内核视图与主要主机 owner 分开，共享主射线步骤保留各路径的随机数和光线顺序，未改变算法或声称性能提升。

## Keep architecture and behavior in sync

Use the smallest relevant tests first, then verify through an actual entry point. A scene round trip exercises I/O, CPU/CUDA component tests cover numerical and storage behavior, and a native GUI capture checks presentation separately from the Film buffer.

| Change | Start with |
| --- | --- |
| Scene loading, file migration or asset ownership | `scene-codec`, `inforaw-format`, `volume-migration`, `volume-scene-loader` |
| Volume representation or sampling | `volume-storage`, `volume-storage-gpu`, and the relevant `volume-reconstruction` tests |
| Mapping and optical behavior | `datamapper`, `datamapper-gpu`, `mapping-domain`, and applicable transport/integration tests |
| GUI session, Film or display | `gui-state-lifecycle`, `gui-film-resolution`, and native scene/presentation cases for the changed path |
| API and plugins | `python-renderer-controls`, `plugin_contract`, `render_plugin_contract` |

Update `Support/Docs/architecture.json`, the relevant detailed guide, and `Support/Docs/refactoring-module-changes.md` when an implementation changes a module boundary or contract. Run the architecture validator and rebuild the GUI Help resources. Keep build products and test fixtures in the sibling Crystal-Build workspace. [Focused regression commands](./Build_Crystal_Project.md#run-focused-regressions) · [Architecture manifest](https://github.com/ai-crystal/CrystalVis/blob/main/Support/Docs/architecture.json).

## Original technical reference

Chunxiao Xu's earlier notes on projection, coordinates and volume loading are preserved separately. Use the current sections above for implementation and storage contracts. [Historical notes](./Architecture_Historical_Notes.md).
