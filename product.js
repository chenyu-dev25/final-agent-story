(() => {
  if (!document.documentElement.hasAttribute('data-article')) return;
  const byId = id => document.getElementById(id);
  const viewer = byId('faViewer');
  const viewport = byId('faViewport');
  const large = viewport.querySelector('img');
  const all = [...document.querySelectorAll('.faScreen')];
  const scale = byId('faScale');
  let index = 0, zoomed = false;

  // Keep the delivery demo in its original chapter in presentation mode.
  const delivery = document.querySelector('#result > .copy');
  delivery.id = 'fa-demo-result';
  delivery.hidden = true;
  document.querySelector('#fa-result figcaption').before(delivery);

  for (const gallery of document.querySelectorAll('.faGallery')) {
    const tabs = [...gallery.querySelectorAll('[data-screen]')];
    const caption = gallery.querySelector('.faCaption');
    const label = gallery.querySelector('.faLabel');
    const expand = gallery.querySelector('.faExpand');
    expand.onclick = () => gallery.querySelector('.faScreen:not([hidden])').click();
    const pick = selected => {
      for (const tab of tabs) {
        const panel = byId(tab.getAttribute('aria-controls'));
        const active = selected === tab;
        tab.setAttribute('aria-pressed', String(active));
        panel.hidden = !active;
        if (!active) continue;
        const demo = tab.dataset.screen === 'demo';
        expand.hidden = demo;
        if (!demo) {
          const image = panel.querySelector('img');
          if (!image.hasAttribute('src')) image.src = image.dataset.src;
        }
        label.textContent = demo ? '交互演示 · 示例数据' : 'FA 桌面端 · 示例数据';
        caption.textContent = (demo ? tab : panel).dataset.caption;
      }
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => pick(tab));
      tab.addEventListener('keydown', event => {
        if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
        event.preventDefault();
        const next = tabs[(i + tabs.length + (event.key === 'ArrowRight' ? 1 : -1)) % tabs.length];
        next.focus();
        pick(next);
      });
    });
  }

  // Start on the relevant panel on small screens. The full image is always scrollable.
  const focus = {
    inbox:[.64,.46,560], context:[.65,.39,590], file:[.79,.32,535],
    board:[.34,.30,488], summary:[.5,.38,530], handoff:[.37,.74,430],
    'tiers-fixed':[.54,.55,600], router:[.46,.39,505],
    result:[.48,.42,480], stream:[.48,.56,510], prompts:[.60,.48,540],
    memory:[.54,.53,595], 'automations-draft':[.55,.49,600], runtime:[.56,.44,600],
    accept:[.57,.47,600]
  };
  function size(fx, fy) {
    const img = all[index].querySelector('img');
    const w = Number(img.getAttribute('width')), h = Number(img.getAttribute('height'));
    const fit = Math.min(viewport.clientWidth / w, viewport.clientHeight / h, 1);
    const [x,y,region] = focus[all[index].id.slice('fa-screen-'.length)] || [.54,.38,520];
    const initial = viewport.clientWidth < 700 && fx == null;
    const detail = initial ? Math.min(.5, Math.max(.32, viewport.clientWidth / (2 * region))) :
                              Math.min(1, Math.max(.5, fit * 1.65));
    const ratio = zoomed ? detail : fit;
    fx ??= x;
    fy ??= y;
    large.width = Math.floor(w * ratio);
    large.height = Math.floor(h * ratio);
    scale.textContent = zoomed ? '看全图' : '放大';
    viewport.classList.toggle('zoomed', zoomed);
    viewport.scrollLeft = fx * large.width - viewport.clientWidth / 2;
    viewport.scrollTop = fy * large.height - viewport.clientHeight / 2;
  }
  function show(n) {
    index = (n + all.length) % all.length;
    const btn = all[index], image = btn.querySelector('img');
    byId('faViewerTitle').textContent = 'FA · ' + btn.dataset.title;
    byId('faViewerNote').textContent = btn.dataset.caption;
    byId('faCounter').textContent = (index + 1) + ' / ' + all.length;
    large.src = image.getAttribute('src') || image.dataset.src;
    large.alt = image.alt;
    if (!viewer.open) viewer.showModal();
    zoomed = viewport.clientWidth < 700;
    size();
  }
  all.forEach((button,i) => button.addEventListener('click', () => show(i)));
  byId('faPrev').onclick = () => show(index - 1);
  byId('faNext').onclick = () => show(index + 1);
  byId('faClose').onclick = () => viewer.close();
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(index + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const rect = viewer.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
  });
  scale.onclick = () => { zoomed = !zoomed; size(.54,.38); };
  large.onclick = event => {
    const {left,top,width,height} = large.getBoundingClientRect();
    zoomed = !zoomed;
    size((event.clientX - left)/width, (event.clientY - top)/height);
  };
  window.addEventListener('resize', () => { if (viewer.open) size(); });
})();
