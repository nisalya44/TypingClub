// Browser-only controls for the self-contained, double-click homepage export.
(() => {
  const thumbnails = [...document.querySelectorAll('.preview-thumbnail')];
  const viewer = document.querySelector('.viewer-backdrop');
  const image = viewer?.querySelector('.viewer-image');
  const caption = viewer?.querySelector('figcaption');
  const closeButton = viewer?.querySelector('.viewer-close');
  if (!viewer || !image || !caption || !closeButton) return;
  let selected = 0;
  let lastFocus;
  const display = (index) => {
    selected = (index + thumbnails.length) % thumbnails.length;
    const thumbnail = thumbnails[selected];
    const source = thumbnail?.querySelector('img');
    if (!source) return;
    const title = thumbnail.getAttribute('aria-label').replace(/^View /, '').replace(/ preview$/, '');
    image.src = source.src;
    image.alt = title;
    caption.textContent = `${selected + 1} / ${thumbnails.length} — ${title}`;
    viewer.setAttribute('aria-label', `${title} image viewer`);
    viewer.hidden = false;
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    viewer.hidden = true;
    document.body.style.overflow = '';
    lastFocus?.focus();
  };
  thumbnails.forEach((button, index) => button.addEventListener('click', () => {
    lastFocus = button;
    display(index);
    closeButton.focus();
  }));
  closeButton.addEventListener('click', close);
  viewer.querySelector('.viewer-previous')?.addEventListener('click', () => display(selected - 1));
  viewer.querySelector('.viewer-next')?.addEventListener('click', () => display(selected + 1));
  viewer.addEventListener('mousedown', (event) => { if (event.target === viewer) close(); });
  document.addEventListener('keydown', (event) => {
    if (viewer.hidden) return;
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowRight') display(selected + 1);
    if (event.key === 'ArrowLeft') display(selected - 1);
    if (event.key === 'Tab') {
      const controls = [...viewer.querySelectorAll('button')];
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    }
  });
  const menu = document.querySelector('.mobile-menu-button');
  menu?.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    document.querySelector('.header-nav')?.classList.toggle('header-nav-open', open);
    document.querySelector('.header-account')?.classList.toggle('header-account-open', open);
  });
})();