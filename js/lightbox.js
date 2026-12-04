// Click a gallery photo to view it large. Arrow keys / buttons to browse, Esc to close.
(() => {
  const links = [...document.querySelectorAll('.gallery a')];
  if (!links.length) return;

  const box = document.createElement('div');
  box.className = 'lightbox';
  box.hidden = true;
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Bildansicht');
  box.innerHTML =
    '<button class="lb-close" type="button" aria-label="Schließen">&times;</button>' +
    '<button class="lb-prev" type="button" aria-label="Vorheriges Bild">&lsaquo;</button>' +
    '<img alt="">' +
    '<button class="lb-next" type="button" aria-label="Nächstes Bild">&rsaquo;</button>' +
    '<p class="lb-count" aria-live="polite"></p>';
  document.body.append(box);

  const img = box.querySelector('img');
  const count = box.querySelector('.lb-count');
  const closeBtn = box.querySelector('.lb-close');
  let index = 0;
  let lastFocus = null;

  if (links.length < 2) {
    box.querySelectorAll('.lb-prev, .lb-next').forEach((b) => (b.hidden = true));
  }

  const show = (n) => {
    index = (n + links.length) % links.length;
    img.src = links[index].href;
    img.alt = links[index].querySelector('img').alt;
    count.textContent = links.length > 1 ? `${index + 1} / ${links.length}` : '';
  };

  const open = (n) => {
    lastFocus = document.activeElement;
    show(n);
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const close = () => {
    box.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  };

  links.forEach((a, n) =>
    a.addEventListener('click', (e) => {
      e.preventDefault();
      open(n);
    })
  );

  box.addEventListener('click', (e) => {
    if (e.target === box || e.target === img) close();
  });
  closeBtn.addEventListener('click', close);
  box.querySelector('.lb-prev').addEventListener('click', () => show(index - 1));
  box.querySelector('.lb-next').addEventListener('click', () => show(index + 1));

  // swipe left / right on touch screens
  let startX = 0;
  let startY = 0;
  box.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    },
    { passive: true }
  );
  box.addEventListener('touchend', (e) => {
    if (e.changedTouches.length !== 1 || links.length < 2) return;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      show(index + (dx < 0 ? 1 : -1));
    }
  });

  document.addEventListener('keydown', (e) => {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(index - 1);
    else if (e.key === 'ArrowRight') show(index + 1);
    else if (e.key === 'Tab') {
      // keep focus inside the dialog
      const f = [...box.querySelectorAll('button:not([hidden])')];
      const i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
})();
