(() => {
  const compact = matchMedia('(max-width: 960px)');
  const buttons = document.querySelectorAll('.rail-toggle');
  const key = button => 'review.rail.' + (compact.matches ? 'small.' : 'large.') + button.getAttribute('aria-controls');

  function show(button, open) {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    panel.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    button.title = (open ? '收起' : '展开') + button.textContent;
    button.setAttribute('aria-label', button.title);
  }

  function restore() {
    for (const button of buttons) {
      let open = !compact.matches;
      try {
        const saved = localStorage.getItem(key(button));
        if (saved !== null) open = saved === 'true';
      } catch { /* Local file previews may disable storage. */ }
      show(button, open);
    }
    window.dispatchEvent(new Event('resize'));
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') !== 'true';
      show(button, open);
      try { localStorage.setItem(key(button), String(open)); } catch { /* In-page use still works. */ }
      window.dispatchEvent(new Event('resize'));
    });
  }
  compact.addEventListener('change', restore);
  window.addEventListener('pageshow', e => { if (e.persisted) restore(); });
  restore();
})();

// Wait for the evidence and chart scripts before following a section link.
document.addEventListener('DOMContentLoaded', () => {
  const items = [...document.querySelectorAll('#contents a')].map(link => {
    const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    return {link, target};
  }).filter(item => item.target);
  function reveal(target) {
    if (!target.dataset.listId) return;
    const list = document.getElementById(target.dataset.listId);
    if (list) list.open = true;
  }
  for (const {link,target} of items) link.addEventListener('click', () => reveal(target));
  function follow() {
    const item = items.find(({link}) => link.hash === location.hash);
    if (item) {
      reveal(item.target);
      item.target.scrollIntoView({block:'start'});
    }
  }
  follow();
  window.addEventListener('hashchange', follow);
  let scheduled = false;
  function mark() {
    scheduled = false;
    const active = items.filter(({target}) => target.getBoundingClientRect().top <= 100).at(-1) || items[0];
    for (const item of items) {
      if (item === active) item.link.setAttribute('aria-current','location');
      else item.link.removeAttribute('aria-current');
    }
  }
  function refresh() {
    if (!scheduled) requestAnimationFrame(mark);
    scheduled = true;
  }
  window.addEventListener('scroll',refresh,{passive:true});
  window.addEventListener('resize',refresh);
  document.addEventListener('toggle',refresh,true);
  refresh();
});
