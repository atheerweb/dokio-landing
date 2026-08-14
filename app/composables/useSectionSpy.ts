/**
 * Observes landing sections and keeps `activeSection` in sync for nav highlights.
 */
export function useSectionSpy() {
  const { navItems, activeSection } = useNav()

  let sectionObserver: IntersectionObserver | undefined

  onMounted(() => {
    sectionObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          activeSection.value = entry.target.id
        }
      }
    }, {
      rootMargin: '-45% 0px -50% 0px'
    })

    for (const item of navItems.value) {
      const el = document.getElementById(item.id)

      if (el) {
        sectionObserver.observe(el)
      }
    }
  })

  onBeforeUnmount(() => {
    sectionObserver?.disconnect()
  })
}
