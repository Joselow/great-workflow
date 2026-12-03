<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const SHOW_AFTER = 280

const root = ref<HTMLElement | null>(null)
const visible = ref(false)

let scroller: HTMLElement | Window | null = null
let resizeObserver: ResizeObserver | null = null

const isWindow = (value: HTMLElement | Window): value is Window => value === window

const overflows = (el: HTMLElement) => el.scrollHeight > el.clientHeight + 8

const findScroller = (start: HTMLElement | null): HTMLElement | Window => {
  let node = start?.parentElement ?? null

  while (node && node !== document.documentElement) {
    const overflowY = getComputedStyle(node).overflowY
    const canScroll = overflowY === 'auto' || overflowY === 'scroll'
    if (canScroll && overflows(node)) return node
    node = node.parentElement
  }

  return window
}

const read = () => {
  if (!scroller) return

  if (isWindow(scroller)) {
    const canScroll = document.documentElement.scrollHeight > window.innerHeight + 8
    visible.value = canScroll && window.scrollY > SHOW_AFTER
    return
  }

  visible.value = overflows(scroller) && scroller.scrollTop > SHOW_AFTER
}

const unbind = () => {
  if (!scroller) return
  const target = isWindow(scroller) ? window : scroller
  target.removeEventListener('scroll', read)
  scroller = null
}

const sync = () => {
  const next = findScroller(root.value)
  if (next !== scroller) {
    unbind()
    scroller = next
    const target = isWindow(next) ? window : next
    target.addEventListener('scroll', read, { passive: true })
    if (!isWindow(next)) resizeObserver?.observe(next)
  }
  read()
}

const toTop = () => {
  if (!scroller) return

  if (isWindow(scroller)) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }

  scroller.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  resizeObserver = new ResizeObserver(() => sync())
  resizeObserver.observe(document.documentElement)
  if (root.value) resizeObserver.observe(root.value)
  sync()
})

onUnmounted(() => {
  resizeObserver?.disconnect()
  unbind()
})
</script>

<template>
  <span ref="root" class="hidden" aria-hidden="true" />
  <Teleport to="body">
    <button
      v-show="visible"
      type="button"
      class="fixed right-4 bottom-16 z-30 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-black/15 bg-white text-gray-800 shadow-sm transition-colors hover:border-gray-500 md:right-8 md:bottom-8 dark:border-white/20 dark:bg-zinc-900 dark:text-gray-100 dark:hover:border-white/40"
      aria-label="Volver arriba"
      @click="toTop"
    >
      <span class="material-symbols-outlined" style="font-size: 1.25rem;">arrow_upward</span>
    </button>
  </Teleport>
</template>
