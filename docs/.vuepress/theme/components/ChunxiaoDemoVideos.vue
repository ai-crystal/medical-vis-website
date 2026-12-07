<script setup lang="ts">
import { withBase } from 'vuepress/client'

defineProps<{ language: 'zh' | 'en' }>()

const mediaOwner = 'Team_Profile/CHUNXIAO_XU'
const groups = [
  {
    title: { zh: '真实感体绘制', en: 'Volume rendering' },
    files: ['Photorealistic-1', 'Photorealistic-2', 'Photorealistic-3'],
  },
  {
    title: { zh: '三维高斯泼溅', en: '3D Gaussian splatting' },
    files: ['3DGS-1b', '3DGS-1c', '3DGS-1d'],
  },
]
</script>

<template>
  <div class="profile-demo-videos">
    <template v-for="group in groups" :key="group.title.en">
      <figure v-for="(file, index) in group.files" :key="file">
        <video
          :src="withBase('/videos/' + mediaOwner + '/' + file + '.mp4')"
          :poster="withBase('/images/' + mediaOwner + '/Demo_Videos/' + file + '.jpg')"
          :aria-labelledby="'demo-video-title-' + file"
          controls playsinline preload="none"
        ></video>
        <figcaption :id="'demo-video-title-' + file">{{ group.title[language] }} {{ index + 1 }}</figcaption>
      </figure>
    </template>
  </div>
</template>

<style scoped>
.profile-demo-videos {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
.profile-demo-videos figure {
  overflow: hidden;
  margin: 0;
  border: 1px solid var(--cr-line);
  border-radius: 12px;
  background: var(--cr-card);
}
.profile-demo-videos video {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  object-fit: contain;
  background: #0b101a;
}
.profile-demo-videos figcaption {
  margin: 0;
  padding: 8px 12px;
  color: var(--cr-ink);
  font-size: .875rem;
}
@media (max-width: 959px) {
  .profile-demo-videos { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 620px) {
  .profile-demo-videos { grid-template-columns: minmax(0, 1fr); }
}
</style>
