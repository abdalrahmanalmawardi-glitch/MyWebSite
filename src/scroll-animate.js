// Simple IntersectionObserver to add `.at--visible` when elements enter viewport.
const selector = '.at';

// Exported init function — caller should run this after React has rendered the DOM.
export function initObserver() {
  const rootEl = document.querySelector('.Father') || null;
  const options = { root: rootEl, rootMargin: '0px 0px -8% 0px', threshold: 0.12 };

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('at--visible');
        io.unobserve(entry.target);
      }
    });
  }, options);

  document.querySelectorAll(selector).forEach(el => {
    if (!el.classList.contains('at--visible')) {
      io.observe(el);
    }
  });
  // return the observer in case caller wants to keep reference
  return io;
}

// Useful for quick dev — uncomment to auto-run if not using manual init.
// if (document.readyState !== 'loading') initObserver();
