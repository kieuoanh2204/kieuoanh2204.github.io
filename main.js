(() => {
  'use strict';
  const valid = ['vi', 'en'];
  let saved;
  try { saved = localStorage.getItem('portfolio-lang'); } catch {}
  let language = [new URLSearchParams(location.search).get('lang'), saved, 'vi'].find(value => valid.includes(value));
  function translate() {
    document.documentElement.lang = language;
    document.querySelectorAll('[data-vi][data-en]:not(meta)').forEach(el => { el.textContent = el.dataset[language]; });
    document.querySelectorAll('[data-label-vi]').forEach(el => el.setAttribute('aria-label', el.dataset[language === 'vi' ? 'labelVi' : 'labelEn']));
    document.querySelectorAll('[data-alt-vi]').forEach(el => { el.alt = el.dataset[language === 'vi' ? 'altVi' : 'altEn']; });
    document.querySelectorAll('[data-title-vi]').forEach(el => { el.title = el.dataset[language === 'vi' ? 'titleVi' : 'titleEn']; });
    document.querySelectorAll('[data-language]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.language === language)));
    const description = document.querySelector('meta[name=description]');
    if (description?.dataset[language]) description.content = description.dataset[language];
    document.querySelectorAll('a[data-local]').forEach(link => {
      const url = new URL(link.getAttribute('href'), location.href);
      url.searchParams.set('lang', language);
      link.href = url.pathname + url.search + url.hash;
    });
    if (toggle) toggle.setAttribute('aria-label', menuLabel(toggle.getAttribute('aria-expanded') === 'true'));
  }
  document.querySelectorAll('[data-language]').forEach(button => button.addEventListener('click', () => {
    language = button.dataset.language;
    try { localStorage.setItem('portfolio-lang', language); } catch {}
    const url = new URL(location.href); url.searchParams.set('lang', language); history.replaceState(null, '', url);
    translate();
  }));
  const legacy = document.getElementById('lang');
  legacy?.addEventListener('click', () => { language = language === 'vi' ? 'en' : 'vi'; translate(); legacy.textContent = language === 'vi' ? 'EN' : 'VI'; });
  const toggle = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.navigation-links');
  function menuLabel(open) { return language === 'vi' ? (open ? 'Đóng menu' : 'Mở menu') : (open ? 'Close menu' : 'Open menu'); }
  function closeMenu() {
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.setAttribute('aria-label', menuLabel(false));
    navigation?.classList.remove('is-open');
  }
  translate();
  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', menuLabel(open));
    navigation?.classList.toggle('is-open', open);
  });
  navigation?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') { closeMenu(); toggle.focus(); }
  });
  document.addEventListener('click', event => { if (!event.target.closest('.site-nav')) closeMenu(); });
  window.matchMedia('(min-width: 541px)').addEventListener('change', event => { if (event.matches) closeMenu(); });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll('.navigation-links a').forEach(link => {
        if (new URL(link.href).hash === '#' + entry.target.id) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
      });
    }), { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
    document.querySelectorAll('main > section[id]').forEach(section => observer.observe(section));
  }
  const dialog = document.querySelector('#image-dialog');
  let imageTrigger;
  document.querySelectorAll('[data-zoom]').forEach(button => button.addEventListener('click', () => {
    if (!dialog?.showModal) return;
    imageTrigger = button; const original = button.querySelector('img'); const preview = dialog.querySelector('img');
    preview.src = original.src; preview.alt = original.alt; dialog.showModal();
  }));
  dialog?.querySelector('button').addEventListener('click', () => dialog.close());
  dialog?.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog?.addEventListener('close', () => imageTrigger?.focus());
  document.querySelectorAll('.demo-preview').forEach(details => details.addEventListener('toggle', () => {
    const frame = details.querySelector('iframe'); if (details.open && !frame.getAttribute('src')) frame.src = frame.dataset.src;
  }));
})();
