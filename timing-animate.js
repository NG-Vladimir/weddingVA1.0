document.addEventListener('DOMContentLoaded', function() {
  const timingItems = document.querySelectorAll('.timing-item');
  if ('IntersectionObserver' in window) {
    let observer = new IntersectionObserver((entries, obs) => {
      let delay = 0;
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);
          delay += 180;
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 });
    timingItems.forEach(item => observer.observe(item));
  } else {
    timingItems.forEach(item => item.classList.add('visible'));
  }
});