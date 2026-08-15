export function useNav() {
  const { t } = useI18n()

  const navItems = computed(() => [
    { id: 'features', label: t('nav.features') },
    { id: 'showcase', label: t('nav.showcase') },
    { id: 'how', label: t('nav.how') },
    { id: 'audience', label: t('nav.audience') }
  ])

  const activeSection = useState('dokio-active-section', () => '')
  const menuOpen = useState('dokio-menu-open', () => false)

  function goToSection(id: string) {
    menuOpen.value = false
    if (navItems.value.some(item => item.id === id)) {
      activeSection.value = id
    }

    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return {
    navItems,
    activeSection,
    menuOpen,
    goToSection
  }
}
