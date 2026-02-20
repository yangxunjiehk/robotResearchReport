// Shared Navigation Component
const NAV_LINKS = [
  { href: '/index.html', label: '首页', id: 'home' },
  { href: '/pages/chapter1.html', label: '市场概览', id: 'chapter1' },
  { href: '/pages/chapter2.html', label: '硬件供应链', id: 'chapter2' },
  { href: '/pages/chapter3.html', label: 'AI大模型', id: 'chapter3' },
  { href: '/pages/chapter4.html', label: '商业落地', id: 'chapter4' },
  { href: '/pages/chapter5.html', label: '资本市场', id: 'chapter5' },
  { href: '/pages/chapter6.html', label: '政策体系', id: 'chapter6' },
  { href: '/pages/dashboard.html', label: '数据看板', id: 'dashboard' },
];

export function getCurrentPageId() {
  const path = window.location.pathname;
  if (path === '/' || path === '/index.html') return 'home';
  const match = path.match(/\/pages\/(\w+)\.html/);
  return match ? match[1] : 'home';
}

export function createNav() {
  const currentPageId = getCurrentPageId();

  const navLinksHtml = NAV_LINKS.filter(l => l.id !== 'home').map(link => {
    const isActive = link.id === currentPageId;
    return `<a href="${link.href}" class="text-sm font-medium ${isActive ? 'nav-link-active text-primary' : 'text-slate-400 hover:text-primary'} transition-colors">${link.label}</a>`;
  }).join('\n');

  const mobileLinksHtml = NAV_LINKS.map(link => {
    const isActive = link.id === currentPageId;
    return `<a href="${link.href}" class="block px-6 py-3 text-base font-medium ${isActive ? 'text-primary bg-primary/10' : 'text-slate-300 hover:text-white hover:bg-white/5'} transition-colors">${link.label}</a>`;
  }).join('\n');

  const header = document.createElement('header');
  header.className = 'sticky top-0 z-50 w-full border-b border-white/5 bg-background-dark/80 backdrop-blur-md';
  header.innerHTML = `
    <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <a href="/index.html" class="flex items-center gap-3 hover:opacity-90 transition-opacity">
        <div class="size-9 bg-primary rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(13,89,242,0.4)]">
          <span class="material-symbols-outlined text-white text-xl">precision_manufacturing</span>
        </div>
        <span class="text-lg font-bold tracking-tight font-display bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
          具身智能研究院
        </span>
      </a>
      <nav class="hidden lg:flex items-center gap-7">
        ${navLinksHtml}
      </nav>
      <div class="flex items-center gap-3">
        <a href="/pages/dashboard.html" class="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-white text-sm font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
          <span class="material-symbols-outlined text-sm">bar_chart</span>
          数据看板
        </a>
        <button id="mobile-menu-btn" class="lg:hidden size-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
          <span class="material-symbols-outlined">menu</span>
        </button>
      </div>
    </div>
  `;

  // Mobile menu
  const overlay = document.createElement('div');
  overlay.className = 'mobile-menu-overlay';
  overlay.id = 'mobile-overlay';

  const mobileMenu = document.createElement('div');
  mobileMenu.className = 'mobile-menu';
  mobileMenu.id = 'mobile-menu';
  mobileMenu.innerHTML = `
    <div class="flex items-center justify-between p-6 border-b border-white/10">
      <span class="text-lg font-bold font-display text-white">导航菜单</span>
      <button id="mobile-menu-close" class="size-9 rounded-lg bg-white/5 flex items-center justify-center text-white hover:bg-white/10">
        <span class="material-symbols-outlined">close</span>
      </button>
    </div>
    <nav class="py-4">
      ${mobileLinksHtml}
    </nav>
  `;

  return { header, overlay, mobileMenu };
}

export function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const closeBtn = document.getElementById('mobile-menu-close');
  const overlay = document.getElementById('mobile-overlay');
  const menu = document.getElementById('mobile-menu');

  if (!btn || !menu) return;

  function openMenu() {
    menu.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    menu.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  btn.addEventListener('click', openMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  if (overlay) overlay.addEventListener('click', closeMenu);
}
