// Animate the first entry only. Without this script every section remains visible.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      target.classList.add('in-view');
      observer.unobserve(target);
    }
  }, {threshold: 0.08});
  document.querySelectorAll('.section h2, .rows article, .statement, #faq details, .join, footer strong')
    .forEach(element => observer.observe(element));
}
