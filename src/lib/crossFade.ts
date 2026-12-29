export const crossFade = (apply: () => void): void => {
  if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    apply();
    return;
  }
  document.startViewTransition(apply);
};
