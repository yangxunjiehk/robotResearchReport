// Shared Navigation Component - Mobile menu only
// Desktop nav is rendered as static HTML in each page for zero-flash loading.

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

function getCurrentPageId() {
  const path = window.location.pathname;
  if (path === '/' || path === '/index.html') return 'home';
  const match = path.match(/\/pages\/(\w+)\.html/);
  return match ? match[1] : 'home';
}

export function createMobileMenu() {
  const currentPageId = getCurrentPageId();

  const mobileLinksHtml = NAV_LINKS.map(link => {
    const isActive = link.id === currentPageId;
    return `<a href="${link.href}" class="block px-6 py-3 text-base font-medium ${isActive ? 'text-primary bg-primary/10' : 'text-slate-300 hover:text-white hover:bg-white/5'} transition-colors">${link.label}</a>`;
  }).join('\n');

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

  document.body.appendChild(overlay);
  document.body.appendChild(mobileMenu);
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
