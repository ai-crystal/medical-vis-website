/**
 * @see https://theme-plume.vuejs.press/config/navigation/ 查看文档了解配置详情
 *
 * Navbar 配置文件，它在 `.vuepress/plume.config.ts` 中被导入。
 */

import { defineNavbarConfig } from 'vuepress-theme-plume'

const manual = '/medical-vis/Development_Manual'

export default defineNavbarConfig([
  { text: 'Home', link: '/' },
  {
    text: 'Crystal',
    items: [
      { text: 'About Crystal · 关于 Crystal', link: '/medical-vis/Crystal_Presentations/About_Crystal.md' },
      { text: 'Project overview', link: '/medical-vis/Crystal_Presentations/Crystal_introduction.md' },
      { text: '3D Gaussian splatting demo', link: '/#gaussian-viewer' },
    ]
  },
  {
    text: 'Research',
    items: [
      { text: 'Photo-Realistic Rendering Gallery', link: '/medical-vis/Research_Field/Realistic_Rendering.md' },
      { text: 'Neural Rendering', link: '/medical-vis/Research_Field/Neural_Rendering.md' },
      { text: 'Image Analysis', link: '/medical-vis/Research_Field/Image_Analysis.md' },
      { text: 'Geometry processing', link: '/medical-vis/Research_Field/Geometry_Process.md' },
    //  { text: 'Generative AI', link: '/medical-vis/Research_Field/Generative_AI.md' },
    //  { text: 'Large Scale Data', link: '/medical-vis/Research_Field/Large_Scale_Data.md' },
    //  { text: 'Mixed Reality', link: '/medical-vis/Research_Field/Mixed_Reality.md' },
    //  { text: 'Games Engine', link: '/medical-vis/Research_Field/Games_Engine.md' },
    //  { text: 'Data Analysis', link: '/medical-vis/Research_Field/Data_Analysis.md' },
    ]
  },
  { text: 'Datasets', link: '/medical-vis/Development_Manual/Datasets.md' },
  {
    text: 'Documentation',
    items: [
      { text: 'Overview', link: `${manual}/Documentation.md` },
      {
        text: 'Get started',
        items: [
          { text: 'Quick Start and Controls', link: `${manual}/Software_Operation.md` },
          { text: 'Volumes and Scenes', link: `${manual}/Volumes_and_Scenes.md` },
        ],
      },
      {
        text: 'Workflows',
        items: [
          { text: 'Transfer Function Handbook', link: `${manual}/Transfer_Function_Handbook.md` },
          { text: 'Photo-Realistic Rendering', link: `${manual}/Realistic_Rendering.md` },
          { text: 'Mapping and Segmentation', link: `${manual}/Mapping_and_Segmentation.md` },
          { text: '3D Gaussian Splatting', link: `${manual}/Gaussian_Workflow.md` },
          { text: 'Foreground Radiance Fields', link: `${manual}/Radiance_Fields.md` },
        ],
      },
      {
        text: 'Development',
        items: [
          { text: 'Architecture and Code Structure', link: `${manual}/Code_Structure.md` },
          { text: 'Build and Test Crystal', link: `${manual}/Build_Crystal_Project.md` },
        ],
      },
    ],
  },
  {
    text: 'Publications',
    items: [
      { text: 'PBDVR', link: '/medical-vis/Publications/PBDVR.md' },
      { text: 'RTR-DVR', link: '/medical-vis/Publications/RTR-DVR.md' },
      { text: 'NNFF', link: '/medical-vis/Publications/NNFF.md' },
      { text: 'FEF-Stitching', link: '/medical-vis/Publications/FEF-Stitching.md' },
      { text: 'SWKP', link: '/medical-vis/Publications/SWKP.md' },
      { text: 'SegR3D', link: '/medical-vis/Publications/SegR3D.md' },
      { text: 'MR-DVR', link: '/medical-vis/Publications/MR-DVR.md' },
      { text: 'MR-Relighting', link: '/medical-vis/Publications/MR-Relighting.md' },
      { text: 'Illumin-Estim', link: '/medical-vis/Publications/Illumin-Estim.md' },
      { text: 'BDFM', link: '/medical-vis/Publications/BDFM.md' },
    ]
  },
  { text: 'Demos', link: '/medical-vis/Crystal_Presentations/3dgs_demo.md' },
  {
    text: 'Team',
    items: [
      { text: 'All members · 项目团队', link: '/medical-vis/Team_Profile/README.md' },
      { text: 'Chunxiao Xu (PhD)', link: '/medical-vis/Team_Profile/Chunxiao_Xu.md' },
      { text: 'Di Zhang', link: '/medical-vis/Team_Profile/Di_Zhang.html' },
      { text: 'Jiatian Zhang (PhD)', link: '/medical-vis/Team_Profile/Jiatian_Zhang.md' },
      { text: 'Wei Hu (MD)', link: '/medical-vis/Team_Profile/Wei_Hu.md' },
      { text: 'Yiheng Cao (PhD)', link: '/medical-vis/Team_Profile/Yiheng_Cao.md' },
    ]
  },
])
