import { store } from '../store.js';
import { toggleTheme, getTheme } from './theme.js';

const pageNames = {
  '/': '仪表盘',
  '/marketplace': '实验室市场',
  '/orders': '订单中心',
  '/messages': '消息中心',
  '/reagents': '虚拟试剂库',
  '/digital-twin': '数字孪生',
  '/wet-lab': '湿实验对接',
  '/analytics': '数据分析',
  '/simulation': 'AI 模拟实验',
  '/subscription': '订阅管理',
  '/history': '历史数据',
  '/admin': '运营仪表盘',
  '/admin/users': '用户管理',
  '/admin/labs': '实验室审核',
  '/admin/orders': '订单监控',
  '/admin/finance': '财务管理',
  '/admin/settings': '系统设置',
};

/* SVG icons */
const sunIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
const moonIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;

export function renderHeader() {
  const el = document.getElementById('header');
  const hash = window.location.hash.slice(1) || '/';
  const pageName = pageNames[hash] || '页面';
  const role = store.get('currentRole');
  const user = role === 'requester'
    ? { name: '李明', initials: '李' }
    : role === 'admin'
      ? { name: '管理员', initials: '管' }
      : { name: '张教授', initials: '张' };

  const isDark = getTheme() === 'dark';

  el.innerHTML = `
    <div class="header-left">
      <button class="header-hamburger" id="sidebar-toggle" title="菜单">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="3" y1="6" x2="21" y2="6"/>
          <line x1="3" y1="12" x2="21" y2="12"/>
          <line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>
      <h1 class="header-page-title">${pageName}</h1>
      <div class="header-breadcrumb">
        <span>BioHub</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
        <span>${pageName}</span>
      </div>
    </div>
    <div class="header-right">
      <div class="header-search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
        <input type="text" placeholder="搜索实验室、订单、试剂..." id="global-search">
      </div>
      <button class="theme-toggle-btn" id="theme-toggle" title="${isDark ? '切换亮色模式' : '切换暗色模式'}">
        ${isDark ? sunIcon : moonIcon}
      </button>
      <button class="header-icon-btn" title="通知">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>
        ${store.get('notifications') > 0 ? '<span class="notification-dot"></span>' : ''}
      </button>
      <button class="header-icon-btn header-hide-mobile" title="AI助手">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a8 8 0 018 8v4a8 8 0 01-16 0V10a8 8 0 018-8z"/><path d="M9 12h0"/><path d="M15 12h0"/><path d="M9 16c.5 1 1.5 2 3 2s2.5-1 3-2"/></svg>
      </button>
      <div class="header-avatar" title="${user.name}">${user.initials}</div>
    </div>
  `;

  // Hamburger menu toggle
  el.querySelector('#sidebar-toggle')?.addEventListener('click', () => {
    document.getElementById('sidebar')?.classList.toggle('open');
    document.getElementById('sidebar-overlay')?.classList.toggle('visible');
  });

  // Theme toggle
  el.querySelector('#theme-toggle')?.addEventListener('click', () => {
    const newTheme = toggleTheme();
    const btn = el.querySelector('#theme-toggle');
    btn.innerHTML = newTheme === 'dark' ? sunIcon : moonIcon;
    btn.title = newTheme === 'dark' ? '切换亮色模式' : '切换暗色模式';
    // Update store
    store.set('theme', newTheme);
  });
}
