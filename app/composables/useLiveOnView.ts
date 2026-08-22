import type { ComponentPublicInstance } from 'vue'

/**
 * Flips a flag the first time an element scrolls into view, so product panels
 * can play their choreography once instead of animating in the background.
 * Reduced-motion users get the finished state immediately.
 */
export function useLiveOnView(threshold = 0.3) {
  const target = ref<HTMLElement | ComponentPublicInstance | null>(null)
  const isLive = ref(false)

  let observer: IntersectionObserver | undefined

  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      isLive.value = true
      return
    }

    const raw = target.value
    const el = raw instanceof HTMLElement ? raw : raw?.$el as HTMLElement | undefined

    if (!el) {
      return
    }

    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          isLive.value = true
          observer?.disconnect()
          break
        }
      }
    }, { threshold })

    observer.observe(el)
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
  })

  return { target, isLive }
}
