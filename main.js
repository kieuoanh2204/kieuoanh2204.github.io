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
    renderModelPanel();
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
  const tocLinks = [...document.querySelectorAll('.contents a[href^="#"]')];
  const articleSections = tocLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  if (tocLinks.length && articleSections.length) {
    let ticking = false;
    function updateActiveToc() {
      ticking = false;
      const offset = 150;
      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      let currentId = articleSections[0].id;
      if (nearBottom) {
        const last = articleSections[articleSections.length - 1];
        if (last.getBoundingClientRect().top < window.innerHeight) currentId = last.id;
      } else {
        for (const section of articleSections) {
          if (section.getBoundingClientRect().top <= offset) currentId = section.id;
        }
      }
      tocLinks.forEach(link => {
        const active = link.getAttribute('href') === '#' + currentId;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
    function scheduleTocUpdate() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateActiveToc);
    }
    window.addEventListener('scroll', scheduleTocUpdate, { passive: true });
    window.addEventListener('resize', scheduleTocUpdate, { passive: true });
    tocLinks.forEach(link => link.addEventListener('click', () => setTimeout(updateActiveToc, 50)));
    updateActiveToc();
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
    const frame = details.querySelector('iframe'); if (details.open && frame && !frame.getAttribute('src')) frame.src = frame.dataset.src;
  }));
  const modelPanel = document.querySelector('[data-model-panel]');
  let activeMetric = 'accuracy';
  let activeModel = 'Gradient Boosting';
  const metricOrder = ['accuracy', 'precision', 'recall', 'f1', 'roc'];
  const metricNames = {
    accuracy: 'Accuracy',
    precision: 'Precision',
    recall: 'Recall',
    f1: 'F1-score',
    roc: 'ROC-AUC'
  };
  const modelsData = [
    { name: 'Gradient Boosting', accuracy: 0.860725, precision: 0.837398, recall: 0.876181, f1: 0.856351, roc: 0.927749 },
    { name: 'Random Forest', accuracy: 0.856247, precision: 0.822397, recall: 0.888469, f1: 0.854157, roc: 0.920414 },
    { name: 'Logistic Regression', accuracy: 0.828034, precision: 0.817326, recall: 0.820416, f1: 0.818868, roc: 0.906192 },
    { name: 'Decision Tree', accuracy: 0.823108, precision: 0.790535, recall: 0.852552, f1: 0.820373, roc: 0.881550 }
  ];
  const metricMax = Object.fromEntries(metricOrder.map(k => [k, Math.max(...modelsData.map(m => m[k]))]));
  function formatPct(val) {
    const s = (val * 100).toFixed(2) + '%';
    return language === 'vi' ? s.replace('.', ',') : s;
  }
  function renderModelPanel() {
    if (!modelPanel) return;
    const current = modelsData.find(m => m.name === activeModel) || modelsData[0];
    const sorted = [...modelsData].sort((a, b) => b[activeMetric] - a[activeMetric]);
    const kpiWrap = modelPanel.querySelector('[data-model-kpis]');
    const barsWrap = modelPanel.querySelector('[data-model-bars]');
    const heading = modelPanel.querySelector('[data-metric-heading]');
    const selectedTitle = modelPanel.querySelector('[data-selected-model-title]');
    if (selectedTitle) {
      const badgeText = current.name === 'Gradient Boosting'
        ? (language === 'vi' ? ' · Tối ưu nhất' : ' · Best overall')
        : '';
      selectedTitle.innerHTML = `${current.name}${badgeText ? `<span class="best-pill">${badgeText.replace(' · ', '')}</span>` : ''}`;
    }
    if (kpiWrap) {
      kpiWrap.innerHTML = metricOrder.map(key => {
        const val = current[key];
        const pct = (val * 100).toFixed(2);
        const isTop = val === metricMax[key];
        const isActive = key === activeMetric;
        return `<button type="button" class="kpi-tile${isActive ? ' is-active' : ''}" data-pick-metric="${key}">` +
          `<div class="kpi-tile-head"><span>${metricNames[key]}</span>${isTop ? `<em class="kpi-top">${language === 'vi' ? 'Cao nhất' : 'Highest'}</em>` : ''}</div>` +
          `<strong>${formatPct(val)}</strong>` +
          `<span class="kpi-meter"><i style="width:${pct}%"></i></span>` +
          `</button>`;
      }).join('');
      kpiWrap.querySelectorAll('[data-pick-metric]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeMetric = btn.dataset.pickMetric;
          renderModelPanel();
        });
      });
    }
    if (heading) {
      heading.textContent = (language === 'vi' ? 'Xếp hạng theo ' : 'Ranked by ') + metricNames[activeMetric];
    }
    if (barsWrap) {
      barsWrap.innerHTML = sorted.map((m, idx) => {
        const pct = (m[activeMetric] * 100).toFixed(2);
        const isSelected = m.name === activeModel;
        return `<button type="button" class="model-row model-row-btn${idx === 0 ? ' is-best' : ''}${isSelected ? ' is-selected' : ''}" data-pick-model="${m.name}">` +
          `<div class="model-row-label"><span>${idx + 1}. ${m.name}</span><span>${formatPct(m[activeMetric])}</span></div>` +
          `<div class="model-bar"><span style="--value:${pct}"></span></div>` +
          `</button>`;
      }).join('');
      barsWrap.querySelectorAll('[data-pick-model]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeModel = btn.dataset.pickModel;
          renderModelPanel();
        });
      });
    }
    modelPanel.querySelectorAll('[data-model-btn]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.modelBtn === activeModel));
    });
    modelPanel.querySelectorAll('[data-metric-btn]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.metricBtn === activeMetric));
    });
  }
  modelPanel?.querySelectorAll('[data-model-btn]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeModel = btn.dataset.modelBtn;
      renderModelPanel();
    });
  });
  modelPanel?.querySelectorAll('[data-metric-btn]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeMetric = btn.dataset.metricBtn;
      renderModelPanel();
    });
  });
  translate();
})();
