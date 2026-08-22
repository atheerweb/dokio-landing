/**
 * The header rides over the hero as plain type, then settles into a floating
 * translucent surface once the page moves — the same white-on-blue chrome the
 * app uses for its top bar.
 *
 * Inline padding is split between root and container so the nav sits on the
 * same optical column as `.wrap` (1.5rem, 2.5rem at lg) in both states, and
 * nothing shifts sideways when the surface appears.
 */
export function useHeaderScroll(threshold = 16) {
  const scrolled = ref(false)

  /**
   * Sticky lives in `:ui.root` so Nuxt UI's class merge cannot replace it.
   */
  const headerUi = computed(() => ({
    root: 'sticky top-0 z-50 border-0! bg-transparent py-0! px-3 pt-0 sm:pt-3',
    container: [
      'mx-auto! max-w-7xl! px-3! lg:px-7! h-16 lg:h-18 border',
      'transition-[background-color,border-color,box-shadow,border-radius] duration-300',
      scrolled.value
        ? 'rounded-2xl border-line bg-[rgb(255_255_255_/_0.72)] shadow-[var(--shadow-panel)] backdrop-blur-xl backdrop-saturate-150'
        : 'rounded-none border-transparent'
    ].join(' '),
    left: 'flex items-center lg:flex-1',
    center: 'hidden lg:flex',
    right: 'flex items-center justify-end gap-2 lg:flex-1',
    body: 'lg:hidden',
    toggle: 'lg:hidden text-ink'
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

  return { scrolled, headerUi }
}
