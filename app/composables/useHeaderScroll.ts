/**
 * Tracks scroll frost for the sticky header chrome.
 */
export function useHeaderScroll(threshold = 24) {
  const scrolled = ref(false)

  /**
   * Sticky lives in `:ui.root` so Nuxt UI's class merge cannot replace it with
   * `relative`. Frost only after a short scroll so the hero stays clean.
   */
  const headerUi = computed(() => ({
    root: [
      'sticky top-0   z-50 transition-[background-color,backdrop-filter,border-color,box-shadow] duration-300 py-10!',
      scrolled.value
        ? 'bg-white/80 backdrop-blur-xl backdrop-saturate-150 border-b border-dokio-100 shadow-[0_8px_24px_-16px_rgb(15_27_51_/_0.18)]'
        : 'bg-transparent backdrop-blur-none border-b border-transparent shadow-none'
    ].join(' '),
    container: 'max-w-6xl',
    body: 'lg:hidden',
    left: 'lg:flex-1 flex items-center gap-1.5',
    right: 'flex items-center justify-end lg:flex-1 gap-1.5'
  }))

  function onScroll() {
    scrolled.value = window.scrollY > threshold
  }

  onMounted(() => {
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
  })

  return {
    scrolled,
    headerUi
  }
}
