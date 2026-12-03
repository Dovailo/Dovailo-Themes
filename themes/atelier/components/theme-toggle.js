export const ATELIER_THEME_COLORS = {
  light: '#F2F3F6',
  dark: '#0F1116'
};

export function syncAtelierMetaThemeColor(isDark) {
  if (typeof document === 'undefined') return;
  const meta = document.getElementById('theme-color-meta');
  if (meta) {
    meta.setAttribute('content', isDark ? ATELIER_THEME_COLORS.dark : ATELIER_THEME_COLORS.light);
  }
}

export function toggleAtelierDarkMode(sdk, event) {
  const uiStore = sdk.stores.ui;
  const nextIsDark = !uiStore.dark;
  const root = document.documentElement;

  const apply = () => {
    uiStore.themeMode = nextIsDark ? 'dark' : 'light';
    uiStore.dark = nextIsDark;
    root.classList.toggle('dark', nextIsDark);
    syncAtelierMetaThemeColor(nextIsDark);
  };

  if (
    typeof document === 'undefined' ||
    !document.startViewTransition ||
    window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
  ) {
    apply();
    return;
  }

  const rect = event?.currentTarget?.getBoundingClientRect?.();
  const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
  const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  root.setAttribute('data-theme-to', nextIsDark ? 'dark' : 'light');
  root.style.setProperty('--vt-x', `${x}px`);
  root.style.setProperty('--vt-y', `${y}px`);
  root.style.setProperty('--vt-end-radius', `${endRadius + 10}px`);

  try {
    const vt = document.startViewTransition(apply);
    vt.finished.finally(() => {
      root.removeAttribute('data-theme-to');
    });
  } catch {
    root.removeAttribute('data-theme-to');
    apply();
  }
}

export const MANAGE_ROUTES = [
  { name: 'analysis', labelKey: 'analytics', icon: 'analytics', perm: 'analysis:query' },
  { name: 'user', labelKey: 'allUsers', icon: 'users', perm: 'user:query' },
  { name: 'all-email', labelKey: 'allMail', icon: 'all-mail', perm: 'all-email:query' },
  { name: 'role', labelKey: 'permissions', icon: 'role', perm: 'role:query' },
  { name: 'reg-key', labelKey: 'inviteCode', icon: 'key', perm: 'reg-key:query' },
  { name: 'sys-setting', labelKey: 'SystemSettings', icon: 'sys-setting', perm: 'setting:query' }
];

export const MANAGE_ROUTE_SET = new Set(MANAGE_ROUTES.map(i => i.name));
export const MAIL_SUB_ROUTE_SET = new Set(['email', 'send', 'draft', 'trash']);

export function getPermittedManageRoutes(sdk) {
  void sdk.stores.user.user?.permKeys?.length;
  return MANAGE_ROUTES.filter(item => sdk.utils.hasPerm(item.perm));
}
