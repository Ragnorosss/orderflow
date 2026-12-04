import { animate, inView } from 'motion';

export function setupLandingMotion(root: HTMLElement): () => void {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    return () => undefined;
  }

  const elements = root.querySelectorAll<HTMLElement>('[data-reveal]');

  const cleanups: (() => void)[] = [];
  const animations: { stop: () => void }[] = [];

  elements.forEach((element) => {
    const stopObserving = inView(
      element,
      () => {
        const animation = animate(
          element,
          {
            opacity: [0, 1],
            transform: ['translateY(22px)', 'translateY(0px)'],
          },
          {
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
          },
        );

        animations.push(animation);
      },
      {
        amount: 0.12,
      },
    );

    cleanups.push(stopObserving);
  });

  return () => {
    cleanups.forEach((cleanup) => cleanup());
    animations.forEach((animation) => animation.stop());
  };
}
