/**
 * Counts a set of numbers up to their targets once, on demand.
 * Starts partway there so the motion reads as a figure settling, not loading.
 */
export function useCountUp<K extends string>(targets: Record<K, number>) {
  const keys = Object.keys(targets) as K[]
  const values = reactive({ ...targets }) as Record<K, number>

  let frames: number[] = []

  function settle() {
    for (const key of keys) {
      values[key] = targets[key]
    }
  }

  function run(duration = 1400) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      settle()
      return
    }

    for (const key of keys) {
      const target = targets[key]
      const from = Math.round(target * 0.72)
      const began = performance.now()
      values[key] = from

      const step = (now: number) => {
        const progress = Math.min(1, (now - began) / duration)
        const eased = 1 - (1 - progress) ** 4
        values[key] = from + (target - from) * eased

        if (progress < 1) {
          frames.push(requestAnimationFrame(step))
        } else {
          values[key] = target
        }
      }

      frames.push(requestAnimationFrame(step))
    }
  }

  onBeforeUnmount(() => {
    for (const frame of frames) {
      cancelAnimationFrame(frame)
    }
    frames = []
  })

  return { values, run }
}
