<script lang="ts" setup>
import { useEventListener } from '@vueuse/core'
import { useSiteSearch } from '@/composables/useSiteSearch'
import FootBar from './components/FootBar.vue'
import SideBarLeft from './components/SideBarLeft.vue'
import SideBarRight from './components/SideBarRight.vue'

const { opened, toggleSearch } = useSiteSearch()

// ⌘K / Ctrl+K：对齐上游 `defineShortcuts({ meta_k })` 的语义 —— 焦点在输入框里也生效，
// 所以要拦下浏览器默认行为（Chrome 的 ⌘K 会去聚焦地址栏）。
// 只在这里注册一次：放到 composable 里会让每个调用方都挂一个监听。
useEventListener(
  window,
  'keydown',
  (event: KeyboardEvent) => {
    if (event.key.toLowerCase() !== 'k' || !(event.metaKey || event.ctrlKey)) return

    event.preventDefault()
    toggleSearch()
  },
  { passive: false },
)
</script>

<template>
  <div class="container flex min-h-screen flex-col">
    <div
      class="mx-auto flex w-full max-w-90vw flex-1 flex-col gap-8 px-6 py-8 lg:flex-row lg:gap-10 lg:px-8"
    >
      <SideBarLeft class="lg:w-300px lg:shrink-0" />

      <div class="flex min-w-0 flex-1 flex-col gap-8">
        <main class="min-w-0 flex-1">
          <slot />
        </main>
        <FootBar />
      </div>

      <SideBarRight class="lg:w-300px lg:shrink-0" />
    </div>

    <!--
      首次打开后才挂载：`useSearchCollection` 会在挂载时建 FTS 索引，
      挂载一次就常驻（关掉只是隐藏），既不重复建索引，也免得从不搜索的访客白付这份开销。
      Lazy 前缀让搜索面板（连同它的 FTS/sqlite 依赖）单独成块，首屏不下载。
    -->
    <LazySearchPalette v-if="opened" />
    <!--
      预览器同样只在需要时才值得留在首屏包里；拆成异步块，hydration 后再取。
      包一层 ClientOnly：它本来就没有 SSR 产物（只有打开时的弹层），
      放进来还能避开异步组件在服务端渲染时的那次占位/hydration 对齐。
    -->
    <ClientOnly>
      <LazyContentLightbox />
    </ClientOnly>
  </div>
</template>
