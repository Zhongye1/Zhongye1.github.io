<script setup lang="ts">
import '@unocss/reset/tailwind.css'
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<style>
/*
  换页只动 opacity + transform：两者都能走合成层，不触发布局与重绘。
  之前用的 `filter: blur()` 会把整页重新栅格化，文章越长、代码块/图片越多，
  切换越容易掉帧；位移 6px 足够表达「换了一页」，观感差别很小。
*/
.page-enter-active,
.page-leave-active {
  transition:
    opacity 0.22s ease,
    transform 0.22s ease;
}

.page-enter-from,
.page-leave-to {
  opacity: 0;
  transform: translate3d(0, 6px, 0);
}

@media (prefers-reduced-motion: reduce) {
  .page-enter-active,
  .page-leave-active {
    transition: none;
  }
}
</style>
