// Phones: the header slides away while scrolling down and returns when scrolling up.
(() => {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const phone = window.matchMedia('(max-width: 700px)');
  let lastY = window.scrollY;
  let ticking = false;

  const update = () => {
    const y = window.scrollY;
    const goingDown = y > lastY;
    const farEnough = Math.abs(y - lastY) > 6;
    if (!phone.matches || y < 80) {
      header.classList.remove('is-hidden');
    } else if (farEnough) {
      header.classList.toggle('is-hidden', goingDown);
    }
    if (farEnough || y < 80) lastY = y;
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );

  // show the header again when someone tabs into it
  header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
})();
