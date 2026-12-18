'use strict';
/* Bộ định tuyến (#/trang/tham-số), khung giao diện và khởi động app. */
const App = (() => {
  const VERSION = '1.0.0'; // số phiên bản hiển thị (chỉ đổi khi phát hành chính thức)
  const BUILD = 2; // update.bat tự tăng mỗi lần cập nhật — dùng để báo có bản mới
  const { icon, esc, $ } = UI;
  const NAV = [
    {id:'home',label:'Hôm nay',ic:'home'},
    {id:'journey',label:'Lộ trình',ic:'target',sub:['day','jreading','jlisten','jquiz','jgrammar','jmilestone']},
    {id:'learn',label:'Học tập',ic:'book',sub:['cards','study','jstudy','words','kanji','grammar','connectors','relations','kaiwa','phrases','shadow','pron','exam','music','quiz','data','update','n1']},
    {id:'review',label:'Ôn tập',ic:'refresh',sub:['weekly','progress']},
    {id:'settings',label:'Cài đặt',ic:'gear',sub:['jsettings']}
  ];
  const SIDE = [['home','Hôm nay','home'],['journey','Lộ trình 180 ngày','target'],['cards','Flashcard','cards'],['review','Ôn tập & cuối tuần','refresh'],['learn','Kho học liệu','book'],['connectors','Từ nối · 接続表現','link'],['relations','Cặp từ & biểu đạt','phrase'],['kaiwa','Hội thoại','chat'],['shadow','Shadowing','mic'],['exam','Luyện thi','trophy'],['n1','N1 ứng dụng','sparkle'],['progress','Tiến độ','chart'],['settings','Cài đặt','gear']];
  let route = { name: 'home', args: [] };

  function parse() {
    let h; try { h = decodeURIComponent(location.hash.replace(/^#\/?/, '')); } catch { h = 'home'; }
    const [name, ...args] = h.split('/').filter(Boolean);
    return { name: Object.prototype.hasOwnProperty.call(Views, name) ? name : 'home', args };
  }
  const go = (path) => { location.hash = '#/' + path; };

  function stats() {
    const st = Store.streak(), d = Store.today(), goal = Store.settings.goal;
    return `<span class="stat flame ${st ? 'on' : ''}" title="Chuỗi ngày học">${icon('flame')}<b>${st}</b></span><span class="stat xp" title="XP hôm nay / mục tiêu">${UI.ring(d.xp / goal, 26, 4)}<b>${d.xp}</b><small>/${goal} XP</small></span>`;
  }
  function chrome() {
    const active = id => route.name === id || NAV.find(n => n.id === id)?.sub?.includes(route.name);
    $('#tabbar').innerHTML = NAV.map(n => `<a href="#/${n.id}" class="${active(n.id) ? 'active' : ''}" ${active(n.id) ? 'aria-current="page"' : ''}>${icon(n.ic)}<span>${n.label}</span></a>`).join('');
    $('#sidebar').innerHTML = `<a class="brand" href="#/home"><img class="logo-img" src="icons/logo-128.png" alt="" width="44" height="44"><span><b class="wordmark">Nihongo <i>Journey</i></b><small lang="ja">日本語 · 180日</small></span></a>
      <div class="side-stats">${stats()}</div>
      <nav>${SIDE.map(([id, l, ic]) => `<a href="#/${id}" class="${route.name === id ? 'active' : ''}">${icon(ic)}<span>${l}</span></a>`).join('')}</nav>
      <p class="side-foot">v${VERSION} · ${UI.fmt(DB.words.length)} thẻ · ${DB.grammar.length} ngữ pháp · ${DB.dialogs.length} hội thoại</p>`;
    const v = Views[route.name];
    const title = typeof v.title === 'function' ? v.title(route.args) : v.title;
    const back = v.back ? (typeof v.back === 'function' ? v.back(route.args) : v.back) : null;
    $('#topbar').innerHTML = `${back ? `<a class="icon-btn back" href="#/${back}" aria-label="Quay lại">${icon('back')}</a>` : '<img class="logo-img sm" src="icons/logo-128.png" alt="" width="34" height="34">'}${route.name === 'home' ? '<h1 class="brand-title"><b class="wordmark">Nihongo <i>Journey</i></b><small lang="ja">180 ngày chinh phục N2</small></h1>' : `<h1>${esc(title)}</h1>`}${route.name !== 'words' ? `<a class="icon-btn top-search" href="#/words" aria-label="Tra từ">${icon('search')}</a>` : ''}<div class="top-stats">${stats()}</div>`;
  }
  function refreshStats() { document.querySelectorAll('.top-stats, .side-stats').forEach(e => { e.innerHTML = stats(); }); }

  function render() {
    Views.music?.cleanup?.();
    Views.shadow?.cleanup?.();
    Views.shadow.cleanup = null;
    Speech.stop();
    $('#main').onkeydown = null;
    const prev = route; route = parse();
    const v = Views[route.name];
    document.body.dataset.view = route.name;
    chrome();
    const main = $('#main');
    main.className = 'view-' + route.name;
    main.innerHTML = '';
    v.render(main, route.args);
    if (prev.name !== route.name || prev.args.join() !== route.args.join()) { window.scrollTo(0, 0); }
    document.title = (typeof v.title === 'function' ? v.title(route.args) : v.title) + ' · Nihongo Pro Journey';
  }

  function applyTheme() {
    const t = Store.settings.theme; const dark = t === 'dark' || (t === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.documentElement.style.fontSize = (16 * (Store.settings.fontScale || 1)) + 'px';
  }
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);

  /* ---------- Cập nhật phiên bản ----------
     update.bat tăng số phiên bản trong version.json + sw.js rồi đẩy lên GitHub.
     App kiểm tra version.json khi mở, khi quay lại app và mỗi 30 phút → hiện thông báo “Có bản cập nhật”. */
  let reg = null, latest = null, waiting = null, wantReload = false;
  async function checkVersion() {
    try {
      const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' }); if (!r.ok) return;
      latest = await r.json();
      const newer = latest.build != null ? +latest.build > BUILD : (latest.version && latest.version !== VERSION);
      if (newer) {
        if (reg) {
          await reg.update().catch(() => { });
          // Nếu máy chủ/CDN vẫn trả sw.js cũ thì không có bản chờ → vẫn báo, bấm sẽ làm mới cứng.
          setTimeout(() => { if (!reg.installing) banner(); }, 4000);
        } else banner();
        return true;
      }
    } catch { /* offline */ }
    return false;
  }
  /* Chỉ chuyển sang worker đã cài đầy đủ; không xóa cache đang chạy. */
  async function hardRefresh() {
    try {
      const r = reg || await navigator.serviceWorker?.getRegistration('./');
      if (!r) { UI.toast('Không có Service Worker. Hãy mở lại ứng dụng khi có mạng.'); return false; }
      await r.update();
      const w = r.waiting;
      if (!w) { UI.toast('Bản mới chưa sẵn sàng. Hãy thử lại sau khi tải xong.'); return false; }
      wantReload = true; w.postMessage({ type: 'SKIP_WAITING' });
      return true;
    } catch { UI.toast('Không thể cập nhật. Bản hiện tại vẫn được giữ.'); return false; }
  }
  function banner() {
    if (document.querySelector('#upd')) return;
    const notes = (latest?.notes || []).slice(0, 3);
    const el = document.createElement('div'); el.id = 'upd'; el.className = 'upd'; el.setAttribute('role', 'status');
    el.innerHTML = `<div class="upd-txt"><b>🎉 Có bản cập nhật mới</b>${notes.length ? `<small>${notes.map(n => esc(n)).join(' · ')}</small>` : ''}</div><button class="btn sm" id="updGo">Cập nhật ngay</button><button class="icon-btn sm" id="updX" aria-label="Để sau">${icon('x')}</button>`;
    document.body.append(el);
    el.querySelector('#updX').onclick = () => el.remove();
    el.querySelector('#updGo').onclick = () => {
      el.querySelector('#updGo').disabled = true; el.querySelector('#updGo').textContent = 'Đang cập nhật…';
      hardRefresh().then(ok => { if (!ok && el.isConnected) { el.querySelector('#updGo').disabled = false; el.querySelector('#updGo').textContent = 'Thử lại'; } });
    };
  }
  function whatsNew() {
    const last = localStorage.getItem('journey-app-version');
    const cur = VERSION + '+' + BUILD;
    if (last && last !== cur) { try { localStorage.setItem('journey-autobak', JSON.stringify({ at: Date.now(), from: last, data: Store.exportAll() })); } catch { /* bộ nhớ đầy: bỏ qua */ } }
    localStorage.setItem('journey-app-version', cur);
    if (last && last !== cur) fetch('version.json', { cache: 'no-store' }).then(r => r.json()).then(v => UI.toast(`✅ Đã cập nhật bản mới${v.notes?.length ? ': ' + v.notes.slice(0, 2).join(' · ') : ''}`, 6000)).catch(() => UI.toast('✅ Đã cập nhật bản mới', 4000));
  }
  function boot() {
    Custom.load();
    { // 1.0.4: trọng tâm flashcard mặc định mới (N3, N2, Mẫu câu kaiwa, IT & tự động hóa) — chỉ đổi nếu người dùng chưa tự chọn
      const st = Store.settings, f = JSON.stringify(st.focus || null);
      if (!st.focusV2) { if ([null, ["N5","Mẫu câu kaiwa","IT & tự động hóa"], ["N5","Mẫu câu kaiwa","Đời sống"]].some(x => JSON.stringify(x) === f)) st.focus = [...Cards.DEFAULT_FOCUS]; st.focusV2 = true; Store.save(); }
    }
    applyTheme();
    window.addEventListener('hashchange', render);
    // iPhone: ẩn thanh tab khi bàn phím mở để không che ô nhập; dừng đọc khi chuyển app hoặc khóa màn hình.
    const typing = el => el?.matches?.('input:not([type=range]):not([type=checkbox]):not([type=radio]):not([type=file]),textarea');
    document.addEventListener('focusin', e => { if (typing(e.target)) document.body.classList.add('kb'); });
    document.addEventListener('focusout', e => { if (typing(e.target)) document.body.classList.remove('kb'); });
    try { navigator.storage?.persist?.(); } catch { /* xin trình duyệt giữ dữ liệu lâu dài (không bảo đảm trên iOS) */ }
    document.addEventListener('visibilitychange', () => { if (document.hidden) { Views.shadow?.cleanup?.(); Speech.stop(); } });
    if (!Store.s.onboarded && Object.keys(Store.s.srs).length) Store.s.onboarded = true;
    // Lần đầu mở app (chưa có tiến độ): màn hình chào Journey — tên, bạn đồng hành, ngày bắt đầu, giờ nhắc học.
    if (!Store.s.onboarded && Views.welcome && !location.hash.replace(/^#\/?/, '')) location.replace('#/welcome');
    render();
    JourneyReminder.start();
    JourneyAssess.start();
    whatsNew();
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(r => {
        reg = r;
        const onWaiting = w => { waiting = w; if (navigator.serviceWorker.controller) banner(); };
        if (r.waiting) onWaiting(r.waiting);
        r.addEventListener('updatefound', () => { const w = r.installing; w?.addEventListener('statechange', () => { if (w.state === 'installed') onWaiting(w); }); });
        checkVersion();
      }).catch(() => checkVersion());
      navigator.serviceWorker.addEventListener('controllerchange', () => { if (wantReload) location.reload(); });
    } else checkVersion();
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkVersion(); });
    setInterval(checkVersion, 30 * 60e3);
  }
  return { VERSION, BUILD, checkVersion, hardRefresh, go, render, refreshStats, applyTheme, boot, get route() { return route; } };
})();
document.addEventListener('DOMContentLoaded', App.boot);
