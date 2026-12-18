export const fadeInUp = (delay = 0, reduced = false) =>
  reduced
    ? {}
    : {
        initial: { opacity: 0, y: 36 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: false, amount: 'some' },
        transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
      }

export const fadeSide = (fromX = -56, delay = 0, duration = 0.55, reduced = false) =>
  reduced
    ? {}
    : {
        initial: { opacity: 0, x: fromX },
        whileInView: { opacity: 1, x: 0 },
        viewport: { once: false, amount: 'some' },
        transition: { duration, delay, ease: [0.47, 0, 0.745, 0.715] },
      }
