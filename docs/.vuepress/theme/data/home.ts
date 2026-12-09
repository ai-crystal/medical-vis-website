import { pages } from './navigation'

const docs = '/medical-vis'
const manual = `${docs}/Development_Manual`
const publicationRoot = `${docs}/Publications`

export interface Publication {
  id: string
  title: string
  authors: string
  venue: string
  badge: string
  year: number
  image: string
  href: string
}

export interface Capability {
  title: string
  description: string
  href: string
  icon: string[]
  tag: string
}

export interface Manual {
  title: string
  description: string
  href: string
  hrefZh?: string
  group: 'Start' | 'Workflows' | 'Development'
  icon: string[]
}

export interface PipelineStep {
  step: string
  title: string
  description: string
}

export const stats = [
  { value: '10', unit: '', label: 'Peer-reviewed publications', note: 'TVCG · CGF · TBME · Journal of Imaging' },
  { value: '99', unit: '', label: 'Volumes in the catalog', note: 'Micro-CT, fossils and reference scans' },
  { value: '16', unit: '', label: 'Gaussian models in the browser', note: 'WebGPU with WebGL2 fallback' },
  { value: '57.6', unit: 'GB', label: 'Compressed INFORAW collection', note: 'Self-describing voxel files' },
]

export const venues = ['IEEE TVCG', 'Computer Graphics Forum', 'Journal of Imaging', 'IEEE TBME', 'IEEE VR', 'IEEE ISMAR']

export const publications: Publication[] = [
  {
    id: 'PBDVR',
    title: 'Efficient Multi-Material Volume Rendering for Realistic Visualization with Complex Transfer Functions',
    authors: 'Chunxiao Xu, Xinran Xu, Jiatian Zhang, Yiheng Cao, Lingxiao Zhao',
    venue: 'Journal of Imaging 11(6), 193',
    badge: 'Journal of Imaging',
    year: 2025,
    image: '/images/publications/PBDVR_01.png',
    href: `${publicationRoot}/PBDVR.html`,
  },
  {
    id: 'NNFF',
    title: 'Real-time Neural Denoising for Volume Rendering Using Dual-Input Feature Fusion Network',
    authors: 'Chunxiao Xu, Xinran Xu, Jiatian Zhang, Y. Liu, Yiheng Cao, Lingxiao Zhao',
    venue: 'Computer Graphics Forum, e70276',
    badge: 'Computer Graphics Forum',
    year: 2025,
    image: '/images/publications/NNFF_01.png',
    href: `${publicationRoot}/NNFF.html`,
  },
  {
    id: 'RTR-DVR',
    title: 'Real-time Realistic Volume Rendering of Consistently High Quality with Dynamic Illumination',
    authors: 'Chunxiao Xu, H. Cheng, Z. Chen, J. Wang, Y. Chen, Lingxiao Zhao',
    venue: 'IEEE Transactions on Visualization and Computer Graphics',
    badge: 'IEEE TVCG',
    year: 2024,
    image: '/images/publications/RTR-DVR_01.png',
    href: `${publicationRoot}/RTR-DVR.html`,
  },
  {
    id: 'SWKP',
    title: 'Real-Time Volume-Rendering Image Denoising Based on Spatiotemporal Weighted Kernel Prediction',
    authors: 'Xinran Xu, Chunxiao Xu, Lingxiao Zhao',
    venue: 'Journal of Imaging 11(4), 126',
    badge: 'Journal of Imaging',
    year: 2025,
    image: '/images/publications/SWKP_01.png',
    href: `${publicationRoot}/SWKP.html`,
  },
  {
    id: 'SegR3D',
    title: 'SegR3D: A Multi-Target 3D Visualization System for Realistic Volume Rendering of Meningiomas',
    authors: 'Jiatian Zhang, Chunxiao Xu, Xinran Xu, Y. Zhao, Lingxiao Zhao',
    venue: 'Journal of Imaging 11(7), 216',
    badge: 'Journal of Imaging',
    year: 2025,
    image: '/images/publications/SegR3D_01.png',
    href: `${publicationRoot}/SegR3D.html`,
  },
  {
    id: 'BDFM',
    title: 'BDFM: Brain Diseases Foundation Model for Segmentation and Classification Tasks',
    authors: 'Jiatian Zhang, Chunxiao Xu, Han Zhong, Yiheng Cao, Lingxiao Zhao',
    venue: 'IEEE Transactions on Biomedical Engineering',
    badge: 'IEEE TBME',
    year: 2025,
    image: '/images/publications/BDFM_01.png',
    href: `${publicationRoot}/BDFM.html`,
  },
  {
    id: 'MR-DVR',
    title: 'A Mixed Reality Framework for Interactive Realistic Volume Rendering with Dynamic Environment Illumination',
    authors: 'H. Cheng, Chunxiao Xu (co-first), Z. Chen, J. Wang, Y. Chen, Lingxiao Zhao',
    venue: 'IEEE VR Workshops 2023',
    badge: 'IEEE VR',
    year: 2023,
    image: '/images/publications/MR-DVR_01.png',
    href: `${publicationRoot}/MR-DVR.html`,
  },
  {
    id: 'MR-Relighting',
    title: 'Realistic Volume Rendering with Environment-Synced Illumination in Mixed Reality',
    authors: 'H. Cheng, Chunxiao Xu (co-first), X. Chen, Z. Chen, J. Wang, Lingxiao Zhao',
    venue: 'IEEE ISMAR Adjunct 2023',
    badge: 'IEEE ISMAR',
    year: 2023,
    image: '/images/publications/MR-Relighting_01.png',
    href: `${publicationRoot}/MR-Relighting.html`,
  },
  {
    id: 'Illumin-Estim',
    title: 'Fast and Accurate Illumination Estimation Using LDR Panoramic Images for Realistic Rendering',
    authors: 'H. Cheng, Chunxiao Xu, J. Wang, Z. Chen, Lingxiao Zhao',
    venue: 'IEEE Transactions on Visualization and Computer Graphics 29(12)',
    badge: 'IEEE TVCG',
    year: 2022,
    image: '/images/publications/Illumin-Estim_01.png',
    href: `${publicationRoot}/Illumin-Estim.html`,
  },
  {
    id: 'FEF-Stitching',
    title: 'Quad-fisheye Image Stitching for Monoscopic Panorama Reconstruction',
    authors: 'H. Cheng, Chunxiao Xu, J. Wang, Lingxiao Zhao',
    venue: 'Computer Graphics Forum 41(6)',
    badge: 'Computer Graphics Forum',
    year: 2022,
    image: '/images/publications/FEF-Stitching_01.png',
    href: `${publicationRoot}/FEF-Stitching.html`,
  },
]

export const capabilities: Capability[] = [
  {
    title: 'Physically based volume rendering',
    description: 'Volumetric path tracing, Monte Carlo light transport and real-time denoising turn voxel intensities into materials that respond to light.',
    href: pages.rendering,
    tag: 'Rendering',
    icon: ['M12 3 3 8l9 5 9-5-9-5Z', 'M3 12l9 5 9-5', 'M3 16l9 5 9-5'],
  },
  {
    title: 'Transfer functions and materials',
    description: 'Opacity, reflectance and roughness per intensity range, with a handbook of worked exercises for wax, jade and amber.',
    href: pages.transferFunctionHandbook,
    tag: 'Materials',
    icon: [
      'M12 3a9 9 0 1 0 0 18 2.5 2.5 0 0 0 2.5-2.5c0-.6-.2-1.2-.6-1.6-.4-.4-.6-1-.6-1.6A2.5 2.5 0 0 1 15.8 13H17a4 4 0 0 0 4-4c0-3.9-4-6-9-6Z',
      'M7.5 10.5h.01', 'M10.5 7.5h.01', 'M14 7.5h.01',
    ],
  },
  {
    title: 'Segmentation and label mapping',
    description: 'Mask channels and discrete labels give every structure its own material, visibility and editing tools.',
    href: `${manual}/Mapping_and_Segmentation.html`,
    tag: 'Analysis',
    icon: ['M4 8V6a2 2 0 0 1 2-2h2', 'M16 4h2a2 2 0 0 1 2 2v2', 'M20 16v2a2 2 0 0 1-2 2h-2', 'M8 20H6a2 2 0 0 1-2-2v-2', 'M4 12h16'],
  },
  {
    title: '3D Gaussian splatting',
    description: 'Prepare training projects, reconstruct scenes and inspect finished models in the desktop application or in the browser.',
    href: `${manual}/Gaussian_Workflow.html`,
    tag: 'Neural',
    icon: [
      'M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
      'M6 6m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
      'M18 7m-1.5 0a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0',
      'M7 18m-1.5 0a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0',
      'M17 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
    ],
  },
  {
    title: 'Foreground radiance fields',
    description: 'Learn a compact 3D model while the native renderer runs, then inspect its bounds, shadow and held-out views.',
    href: `${manual}/Radiance_Fields.html`,
    tag: 'Neural',
    icon: [
      'M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0',
      'M12 3v2', 'M12 19v2', 'M3 12h2', 'M19 12h2',
      'M4.2 4.2l1.4 1.4', 'M18.4 18.4l1.4 1.4', 'M4.2 19.8l1.4-1.4', 'M18.4 5.6l1.4-1.4',
    ],
  },
  {
    title: 'Desktop, Python and web',
    description: 'A CUDA desktop application, a scriptable Python API and a WebGPU viewer all open the same scenes and volumes.',
    href: `${manual}/Build_Crystal_Project.html`,
    tag: 'Platform',
    icon: ['M8 8 4 12l4 4', 'M16 8l4 4-4 4', 'M13.5 6l-3 12'],
  },
]

export const pipeline: PipelineStep[] = [
  { step: '01', title: 'Import', description: 'INFORAW volumes keep spacing, orientation and provenance.' },
  { step: '02', title: 'Segment', description: 'Mask channels and labels separate every structure.' },
  { step: '03', title: 'Map', description: 'Transfer functions assign material, colour and opacity.' },
  { step: '04', title: 'Render', description: 'Path tracing, denoising and dynamic lighting.' },
  { step: '05', title: 'Explore', description: 'Desktop, Python or the browser viewer.' },
]

export const manuals: Manual[] = [
  {
    title: 'Quick start and controls',
    description: 'Open the bundled example, learn the desktop controls and import your first volume.',
    href: `${manual}/Software_Operation.html`,
    group: 'Start',
    icon: ['M5 12h14', 'M13 6l6 6-6 6'],
  },
  {
    title: 'Volumes and scenes',
    description: 'Keep spacing and orientation, attach a mask and save a scene you can reopen.',
    href: `${manual}/Volumes_and_Scenes.html`,
    group: 'Start',
    icon: ['M12 7c4.4 0 8-1.1 8-2.5S16.4 2 12 2 4 3.1 4 4.5 7.6 7 12 7Z', 'M4 4.5v15C4 20.9 7.6 22 12 22s8-1.1 8-2.5v-15', 'M4 12c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5'],
  },
  {
    title: 'Transfer function handbook',
    description: 'Illustrated exercises for wax, jade, insect amber and Christmas tree CT.',
    href: pages.transferFunctionHandbook,
    hrefZh: `${manual}/Transfer_Function_Handbook_ZH.html`,
    group: 'Workflows',
    icon: ['M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2Z', 'M4 19a2 2 0 0 1 2-2h13', 'M8 7h7', 'M8 11h5'],
  },
  {
    title: 'Photo-realistic rendering',
    description: 'Recreate the enamel and bone response of dental CT with controlled material and lighting comparisons.',
    href: pages.renderingGuide,
    hrefZh: `${manual}/Realistic_Rendering_ZH.html`,
    group: 'Workflows',
    icon: ['M12 3v2', 'M12 19v2', 'M3 12h2', 'M19 12h2', 'M12 12m-5 0a5 5 0 1 0 10 0a5 5 0 1 0-10 0'],
  },
  {
    title: 'Mapping and segmentation',
    description: 'Intensity mapping, label overlays, mask editing and volume deletion previews.',
    href: `${manual}/Mapping_and_Segmentation.html`,
    group: 'Workflows',
    icon: ['M4 8V6a2 2 0 0 1 2-2h2', 'M16 4h2a2 2 0 0 1 2 2v2', 'M20 16v2a2 2 0 0 1-2 2h-2', 'M8 20H6a2 2 0 0 1-2-2v-2', 'M4 12h16'],
  },
  {
    title: '3D Gaussian splatting',
    description: 'Capture observations, prepare a training project or open a finished model.',
    href: `${manual}/Gaussian_Workflow.html`,
    group: 'Workflows',
    icon: [
      'M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
      'M6 6m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
      'M18 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
    ],
  },
  {
    title: 'Foreground radiance fields',
    description: 'Train a compact 3D model alongside the native renderer and inspect the result.',
    href: `${manual}/Radiance_Fields.html`,
    hrefZh: `${manual}/Radiance_Fields_ZH.html`,
    group: 'Workflows',
    icon: ['M12 3 3 8l9 5 9-5-9-5Z', 'M3 12l9 5 9-5', 'M3 16l9 5 9-5'],
  },
  {
    title: 'Architecture and code structure',
    description: 'Follow a scene from file to film and find each module’s responsibility and source directory.',
    href: `${manual}/Code_Structure.html`,
    group: 'Development',
    icon: ['M8 8 4 12l4 4', 'M16 8l4 4-4 4', 'M13.5 6l-3 12'],
  },
  {
    title: 'Build and test',
    description: 'Set up the C++/CUDA, Qt and Python builds, run CLI examples and select regressions.',
    href: `${manual}/Build_Crystal_Project.html`,
    group: 'Development',
    icon: ['M12 3 4 7v10l8 4 8-4V7l-8-4Z', 'M4 7l8 4 8-4', 'M12 11v10'],
  },
]

export const datasetGroups = [
  { key: 'plants', label: 'Plants', count: 33 },
  { key: 'insects', label: 'Insects', count: 25 },
  { key: 'animals', label: 'Other animals', count: 19 },
  { key: 'crustaceans', label: 'Crustaceans', count: 15 },
  { key: 'fossils', label: 'Fossils', count: 6 },
  { key: 'references', label: 'Reference scans', count: 1 },
]

export const datasetFacts = [
  { value: '99', label: 'INFORAW volumes' },
  { value: '57.6 GB', label: 'Compressed collection' },
  { value: '26', label: 'External medical repositories' },
  { value: '2026-11-23', label: 'Catalog snapshot' },
]
