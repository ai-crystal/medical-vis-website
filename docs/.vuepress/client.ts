import { defineClientConfig } from 'vuepress/client'
import Swiper from 'vuepress-theme-plume/features/Swiper.vue'
import HandbookLanguage from './theme/components/HandbookLanguage.vue'
import CrystalHome from './theme/components/CrystalHome.vue'
import InsectAmberGallery from './theme/components/InsectAmberGallery.vue'
import CrystalAbout from './theme/components/CrystalAbout.vue'
import CrystalTeam from './theme/components/CrystalTeam.vue'
import DatasetCatalog from './theme/components/DatasetCatalog.vue'
import DatasetResources from './theme/components/DatasetResources.vue'
import ProfileHeader from './theme/components/ProfileHeader.vue'
import ChunxiaoDemoVideos from './theme/components/ChunxiaoDemoVideos.vue'
import GaussianViewer from './theme/components/GaussianViewer.vue'
import { useRenderingGuideRedirect } from './theme/data/renderingGuideRedirect'
import './theme/styles/custom.css'

export default defineClientConfig({
  setup: useRenderingGuideRedirect,
  enhance({ app }) {
    app.component('Swiper', Swiper)
    app.component('HandbookLanguage', HandbookLanguage)
    app.component('CrystalHome', CrystalHome)
    app.component('InsectAmberGallery', InsectAmberGallery)
    app.component('CrystalAbout', CrystalAbout)
    app.component('CrystalTeam', CrystalTeam)
    app.component('DatasetCatalog', DatasetCatalog)
    app.component('DatasetResources', DatasetResources)
    app.component('ProfileHeader', ProfileHeader)
    app.component('ChunxiaoDemoVideos', ChunxiaoDemoVideos)
    app.component('GaussianViewer', GaussianViewer)
  },
})
