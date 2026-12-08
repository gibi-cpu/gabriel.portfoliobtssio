const revealSelector = [
  'header.top',
  '.hero',
  'main > section',
  '.about-card',
  '.timeline-item',
  '.interest-list li',
  '.experience-skills li',
  '.card',
  '.item',
  '.watch-card',
  '.contact-links',
  '.contact-form',
  '.scroll',
  'footer',
].join(',');

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reducedMotion && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('has-reveal', 'page-enter');

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

  const observeRevealElements = root => {
    root.querySelectorAll(revealSelector).forEach((element, index) => {
      if (element.classList.contains('reveal')) return;
      element.classList.add('reveal');
      element.style.setProperty('--reveal-delay', `${Math.min(index, 4) * 70}ms`);
      revealObserver.observe(element);
    });
  };

  observeRevealElements(document);

  const contentObserver = new MutationObserver(records => {
    records.forEach(record => {
      record.addedNodes.forEach(node => {
        if (node instanceof Element) observeRevealElements(node.matches(revealSelector) ? node.parentElement ?? node : node);
      });
    });
  });
  contentObserver.observe(document.querySelector('main'), { childList: true, subtree: true });
}
