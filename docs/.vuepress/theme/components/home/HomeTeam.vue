<script setup lang="ts">
import { withBase } from 'vuepress/client'
import { cvPath, members, pages, type MemberId } from '../../data/navigation'

const roster = Object.entries(members) as [MemberId, (typeof members)[MemberId]][]
</script>

<template>
  <section id="team" class="crystal-section home-team" aria-labelledby="team-title">
    <header class="crystal-section-head">
      <p class="crystal-kicker">Team</p>
      <div class="crystal-head-row">
        <h2 id="team-title">Researchers, engineers and clinicians</h2>
        <a class="crystal-text-link" :href="withBase(pages.team)">Meet the team <span aria-hidden="true">↗</span></a>
      </div>
      <p>
        Rendering research, medical image analysis, software engineering and clinical evaluation work side by
        side on the same platform.
      </p>
    </header>

    <div class="team-grid">
      <article v-for="[id, member] in roster" :key="id" class="member-card crystal-reveal">
        <img
          :class="{ 'crystal-portrait-di': id === 'Di_Zhang' }" :src="withBase(member.photo)" alt=""
          width="104" height="104" loading="lazy" decoding="async"
        />
        <h3>{{ member.en }}<span v-if="member.degree">, {{ member.degree }}</span></h3>
        <p class="member-zh" lang="zh-CN">{{ member.zh }}</p>
        <p class="member-role">{{ member.role }}</p>
        <p v-if="member.doctorate" class="member-degree">{{ member.doctorate.en }}</p>
        <p class="member-links">
          <a :href="withBase(cvPath(id, 'en'))" hreflang="en">English CV</a>
          <a :href="withBase(cvPath(id, 'zh'))" hreflang="zh-CN" lang="zh-CN">中文简历</a>
        </p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.home-team { scroll-margin-top: 84px; }
.team-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 14px;
}
.member-card {
  display: grid;
  justify-items: center;
  gap: 6px;
  padding: clamp(16px, 2vw, 22px) 14px;
  border: 1px solid var(--cr-line);
  border-radius: 16px;
  background: var(--cr-card);
  text-align: center;
  transition: border-color .25s ease, transform .25s ease;
}
.member-card:hover { border-color: var(--cr-line-strong); transform: translateY(-3px); }
.member-card img {
  width: 96px;
  height: 96px;
  margin-bottom: 8px;
  border-radius: 18px;
  object-fit: cover;
  object-position: center 38%;
  background: var(--cr-bg-3);
  box-shadow: 0 0 0 1px var(--cr-line), 0 12px 28px -14px color-mix(in srgb, var(--cr-accent) 60%, transparent);
}
.member-card img.crystal-portrait-di { object-position: center 14%; object-view-box: inset(12% 27% 51% 34%); }
.member-card img[src$="/yiheng-cao.jpg"] { object-position: center 22%; }
.member-card h3 { font-size: 1rem; line-height: 1.3; }
.member-card h3 span { color: var(--cr-accent); font-weight: 600; }
.member-zh { color: var(--cr-muted); font-size: .86rem; }
.member-role { margin-top: 2px; color: var(--cr-muted); font-size: .82rem; line-height: 1.45; }
.member-degree {
  padding: 3px 9px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--cr-accent) 12%, transparent);
  color: var(--cr-accent);
  font-size: .72rem;
  font-weight: 650;
}
.member-links { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px 12px; margin-top: 6px; }
.member-links a { color: var(--cr-accent); font-size: .8rem; font-weight: 650; }
.member-links a:hover { text-decoration: underline; }

@media (max-width: 1080px) {
  .team-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (max-width: 700px) {
  .team-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 430px) {
  .team-grid { grid-template-columns: minmax(0, 1fr); }
}
</style>
