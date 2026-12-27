/* 答对和过关的奖励特效：星星、彩带、连击。无依赖，尊重「减少动态效果」设置。 */
window.Cheer = (function () {
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const COLORS = ['#ff7a59', '#ffd23f', '#3ec6a8', '#5aa9ff', '#ff8fc0'];
  let layer;

  function stage() {
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 'cheer-layer';
      layer.setAttribute('aria-hidden', 'true');
      document.body.appendChild(layer);
    }
    return layer;
  }

  function burst(target, options) {
    if (reduced || !target) return;
    const { count = 12, spread = 'up', distance = 90, shapes = ['star'] } = options || {};
    const origin = target.getBoundingClientRect();
    const host = stage();
    const cx = origin.left + origin.width / 2;
    const cy = origin.top + origin.height / 2;
    const frag = document.createDocumentFragment();
    const live = [];
    for (let i = 0; i < count; i++) {
      const el = document.createElement('i');
      const shape = shapes[i % shapes.length];
      el.className = 'cheer ' + shape;
      el.style.background = COLORS[i % COLORS.length];
      el.textContent = shape === 'star' ? '★' : '';
      const angle = (spread === 'burst' ? Math.random() * 360 : -90 + (Math.random() - 0.5) * 110) * Math.PI / 180;
      const d = distance * (0.55 + Math.random() * 0.45);
      const dx = Math.cos(angle) * d;
      const dy = Math.sin(angle) * d;
      el.style.left = cx + 'px';
      el.style.top = cy + 'px';
      el.style.setProperty('--dx', dx.toFixed(1) + 'px');
      el.style.setProperty('--dy', dy.toFixed(1) + 'px');
      el.style.setProperty('--rot', (Math.random() * 540 - 270).toFixed(0) + 'deg');
      el.style.animationDelay = (i % 6) * 18 + 'ms';
      frag.appendChild(el);
      live.push(el);
    }
    host.appendChild(frag);
    setTimeout(() => live.forEach(el => el.remove()), 1300);
  }

  function stars(target, count) { burst(target, { count: count || 10, distance: 80 }); }

  function streamers(target) {
    burst(target, { count: 26, spread: 'burst', distance: 240, shapes: ['ribbon', 'star', 'dot'] });
  }

  function rain() {
    if (reduced) return;
    const host = stage();
    const frag = document.createDocumentFragment();
    const live = [];
    for (let i = 0; i < 60; i++) {
      const el = document.createElement('i');
      const shape = i % 3 === 0 ? 'star' : i % 3 === 1 ? 'ribbon' : 'dot';
      el.className = 'cheer fall ' + shape;
      el.style.background = COLORS[i % COLORS.length];
      el.style.left = Math.random() * 100 + '%';
      el.style.animationDelay = Math.random() * 900 + 'ms';
      el.style.animationDuration = 1500 + Math.random() * 900 + 'ms';
      el.style.setProperty('--rot', (Math.random() * 720 - 360).toFixed(0) + 'deg');
      el.textContent = shape === 'star' ? '★' : '';
      frag.appendChild(el);
      live.push(el);
    }
    host.appendChild(frag);
    setTimeout(() => live.forEach(el => el.remove()), 3200);
  }

  return { stars, streamers, rain };
})();
