/**
 * `v-reveal` fades an element up when it scrolls into view.
 * Pass a number to stagger it: `v-reveal="120"` delays by 120ms.
 *
 * Directive hooks below run only on the client, so the observer is never
 * constructed during SSR. Elements carry the `reveal` class from their
 * template, which keeps them hidden in the server-rendered HTML.
 */
export default defineNuxtPlugin((nuxtApp) => {
  let observer: IntersectionObserver | undefined

  function getObserver() {
    if (!observer) {
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue
          }

          entry.target.classList.add('reveal-visible')
          observer?.unobserve(entry.target)
        }
      }, {
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.1
      })
    }

    return observer
  }

  nuxtApp.vueApp.directive<HTMLElement, number | undefined>('reveal', {
    mounted(el, binding) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (reduced) {
        el.classList.add('reveal-visible')
        return
      }

      if (typeof binding.value === 'number') {
        el.style.setProperty('--reveal-delay', `${binding.value}ms`)
      }

      getObserver().observe(el)
    },

    unmounted(el) {
      observer?.unobserve(el)
    }
  })
})
