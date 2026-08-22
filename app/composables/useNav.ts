export function useNav() {
  const { t } = useI18n()

  const navItems = computed(() => [
    { id: 'journey', label: t('nav.journey') },
    { id: 'platform', label: t('nav.platform') },
    { id: 'egypt', label: t('nav.egypt') }
  ])

  const activeSection = useState('dokio-active-section', () => '')
  const menuOpen = useState('dokio-menu-open', () => false)

  function goToSection(id: string) {
    menuOpen.value = false

    if (navItems.value.some(item => item.id === id)) {
      activeSection.value = id
    }

    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return {
    navItems,
    activeSection,
    menuOpen,
    goToSection
  }
}
