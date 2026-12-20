/**
 * Svelte action: adds the `is-in` class once the element scrolls into view.
 * Pair with `data-reveal` (see app.css). Optional `--d` inline style sets a stagger delay.
 *
 *   <div use:reveal data-reveal style="--d:.2s">…</div>
 */
export function reveal(
  node: HTMLElement,
  { threshold = 0.12, once = true }: { threshold?: number; once?: boolean } = {}
) {
  if (typeof IntersectionObserver === 'undefined') {
    node.classList.add('is-in');
    return {};
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          if (once) io.unobserve(entry.target);
        } else if (!once) {
          entry.target.classList.remove('is-in');
        }
      }
    },
    { threshold, rootMargin: '0px 0px -6% 0px' }
  );

  io.observe(node);

  return {
    destroy() {
      io.disconnect();
    }
  };
}
