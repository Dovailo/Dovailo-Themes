// Wise UI — Standalone Dovailo 3B Dynamic ESM Theme (v1.1.0)
// Full visual, palette, motion, and WiseIcon SVG parity with Dovailo wise_ui branch.

const ACCENT_PRESETS = {
  blue: { light: '#2563EB', dark: '#3B82F6', darkText: '#60A5FA' },
  indigo: { light: '#4F46E5', dark: '#6366F1', darkText: '#818CF8' },
  purple: { light: '#7C3AED', dark: '#9333EA', darkText: '#C084FC' },
  rose: { light: '#E11D48', dark: '#F43F5E', darkText: '#FB7185' },
  orange: { light: '#EA580C', dark: '#F97316', darkText: '#FB923C' },
  amber: { light: '#D97706', dark: '#F59E0B', darkText: '#FBBF24' },
  emerald: { light: '#059669', dark: '#10B981', darkText: '#34D399' },
  teal: { light: '#0D9488', dark: '#14B8A6', darkText: '#2DD4BF' }
};

const WISE_PROPS = [
  '--accent-on-primary',
  '--accent-pale',
  '--accent-pale-hover',
  '--accent-deep',
  '--accent-hover',
  '--wise-canvas',
  '--wise-canvas-soft',
  '--wise-canvas-muted',
  '--wise-canvas-hover',
  '--wise-surface-elevated',
  '--wise-ink',
  '--wise-body',
  '--wise-mute',
  '--el-bg-color',
  '--el-bg-color-page'
];

const MAIL_ROUTES = new Set(['email', 'content', 'send', 'draft', 'star', 'trash', 'all-email']);

// Complete WiseIcon 24x24 stroke SVG paths ported 1:1 from origin/wise_ui
const WISE_ICONS = {
  compose: '<path d="M12 20h9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  inbox: '<path d="M3 13h5.2a1 1 0 0 1 .9.55l.8 1.6a1 1 0 0 0 .9.55h2.4a1 1 0 0 0 .9-.55l.8-1.6a1 1 0 0 1 .9-.55H21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="3" y="4" width="18" height="16" rx="4" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  sent: '<path d="M21 3 10 14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 3 14.5 21 10 14 3 9.5 21 3Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  drafts: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 3v5h5M9 13h6M9 17h4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  star: '<path d="m12 3.2 2.68 5.43 6 .87-4.34 4.23 1.02 5.97L12 16.88l-5.36 2.82 1.02-5.97L3.32 9.5l6-.87L12 3.2Z" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
  'star-filled': '<path d="m12 3.2 2.68 5.43 6 .87-4.34 4.23 1.02 5.97L12 16.88l-5.36 2.82 1.02-5.97L3.32 9.5l6-.87L12 3.2Z" fill="#F59E0B" stroke="#D97706" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
  trash: '<path d="M4 6h16M9 6V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V6m2.5 0-.8 13.1A2 2 0 0 1 14.7 21H9.3a2 2 0 0 1-2-1.9L6.5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 11v5M14 11v5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  settings: '<circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  analytics: '<path d="M4 19h16M7 15v-4M12 15V6M17 15v-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  users: '<circle cx="9.5" cy="8" r="3.5" stroke="currentColor" stroke-width="2"/><path d="M3 19.5c0-3 2.9-5 6.5-5s6.5 2 6.5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M16.5 5.5a3 3 0 0 1 0 5.5M18 14.8c2 .6 3.5 2.1 3.5 4.7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  'all-mail': '<rect x="3" y="5" width="18" height="14" rx="3.5" stroke="currentColor" stroke-width="2"/><path d="m4.5 7 7.5 5.5L19.5 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  roles: '<path d="M12 3 4.5 6.2v5.3c0 5.1 3.2 8.7 7.5 10 4.3-1.3 7.5-4.9 7.5-10V6.2L12 3Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="m9.2 12.2 2 2 3.8-4.2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  manage: '<path d="M12 3 4.5 6.2v5.3c0 5.1 3.2 8.7 7.5 10 4.3-1.3 7.5-4.9 7.5-10V6.2L12 3Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="m9.2 12.2 2 2 3.8-4.2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  'invite-key': '<circle cx="8.5" cy="14.5" r="4" stroke="currentColor" stroke-width="2"/><path d="m11.5 11.5 8-8M16.5 6.5l2.5 2.5M14 9l2 2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  'sys-settings': '<path d="M4 7h10M18 7h2M4 17h4M12 17h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="7" r="2.2" stroke="currentColor" stroke-width="2"/><circle cx="10" cy="17" r="2.2" stroke="currentColor" stroke-width="2"/>',
  sidebar: '<rect x="3" y="4" width="18" height="16" rx="3.5" stroke="currentColor" stroke-width="2"/><path d="M9 4v16" stroke="currentColor" stroke-width="2"/>',
  'hamburger-dual': '<g class="wise-hamburger-desktop"><rect x="3" y="4" width="18" height="16" rx="3.5" stroke="currentColor" stroke-width="2"/><path d="M9 4v16" stroke="currentColor" stroke-width="2"/></g><g class="wise-hamburger-mobile"><path d="M4 7h16M4 12h16M4 17h11" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></g>',
  search: '<circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="2"/><path d="m16 16 4.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  plus: '<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.34-5.66L20 8.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 4v4.5h-4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2.5" stroke="currentColor" stroke-width="2"/><path d="M15 9V6.5A2.5 2.5 0 0 0 12.5 4h-6A2.5 2.5 0 0 0 4 6.5v6A2.5 2.5 0 0 0 6.5 15H9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  more: '<circle cx="6" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="18" cy="12" r="1.6" fill="currentColor"/>',
  'mail-single': '<rect x="3" y="5" width="18" height="14" rx="3.5" stroke="currentColor" stroke-width="2"/><path d="m4.5 7 7.5 5.2L19.5 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  'mail-all': '<path d="M12 3 3 7.5 12 12l9-4.5L12 3Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  accounts: '<rect x="3" y="4" width="18" height="16" rx="3.5" stroke="currentColor" stroke-width="2"/><path d="M9.5 4v16M6 8.5h1M6 12h1M6 15.5h1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  restore: '<path d="M9 14 4 9l5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  reply: '<path d="M9 17 4 12l5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 18v-2a4 4 0 0 0-4-4H4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  forward: '<path d="m15 17 5-5-5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 18v-2a4 4 0 0 1 4-4h12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  'mail-read': '<path d="M21 10.5V17a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-6.5a2 2 0 0 1 .95-1.7l7-4.3a2 2 0 0 1 2.1 0l7 4.3A2 2 0 0 1 21 10.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="m3.5 9.8 8.5 5.2 8.5-5.2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5.5l-3 13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  download: '<path d="M12 4v11m0 0-4-4m4 4 4-4M4 17.5V19a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-1.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  close: '<path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  'sort-desc': '<path d="M4 7h11M4 12h7M4 17h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M17 6v12m0 0-3-3m3 3 3-3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  'sort-asc': '<path d="M4 7h4M4 12h7M4 17h11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M17 18V6m0 0-3 3m3-3 3 3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  broom: '<path d="M19 4 11 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M9.5 10.5 13.5 14.5c-1.8 2.8-5.2 4.5-8.5 5 1-3.2 2.2-6.5 4.5-9Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  camera: '<path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.6l1.2-1.7A1.5 1.5 0 0 1 10.5 3.6h3a1.5 1.5 0 0 1 1.2.7L15.9 6h1.6A2.5 2.5 0 0 1 20 8.5v8a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5v-8Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="12.5" r="3.1" stroke="currentColor" stroke-width="2"/>',
  edit: '<path d="M15.5 4.5 19.5 8.5 9 19H5v-4L15.5 4.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'
};

function hexToRgb(hex) {
  const clean = String(hex || '').replace('#', '').trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16)
  ];
}

function rgbToHex(r, g, b) {
  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
  return '#' + [clamp(r), clamp(g), clamp(b)]
    .map((v) => v.toString(16).padStart(2, '0'))
    .join('');
}

function mixHex(hexA, hexB, weightB) {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  if (!a || !b) return hexA;
  const wA = 1 - weightB;
  return rgbToHex(
    a[0] * wA + b[0] * weightB,
    a[1] * wA + b[1] * weightB,
    a[2] * wA + b[2] * weightB
  );
}

function getRelativeLuminance(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  const [r, g, b] = rgb.map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function resolvePrimary(accentValue, isDark) {
  const key = String(accentValue || 'blue').trim();
  const preset = ACCENT_PRESETS[key];
  if (preset) {
    return {
      primary: isDark ? preset.dark : preset.light,
      darkText: preset.darkText
    };
  }
  if (/^#[0-9a-fA-F]{6}$/.test(key)) {
    const hex = key.toUpperCase();
    return {
      primary: isDark ? mixHex(hex, '#FFFFFF', 0.14) : hex,
      darkText: mixHex(hex, '#FFFFFF', 0.34)
    };
  }
  return {
    primary: isDark ? ACCENT_PRESETS.blue.dark : ACCENT_PRESETS.blue.light,
    darkText: ACCENT_PRESETS.blue.darkText
  };
}

function applyWisePalette(accentValue, isDark) {
  const root = document.documentElement.style;
  const { primary, darkText } = resolvePrimary(accentValue, isDark);
  const rgb = hexToRgb(primary) || [37, 99, 235];
  const onPrimary = getRelativeLuminance(primary) > 0.42 ? '#0E0F0C' : '#FFFFFF';

  root.setProperty('--accent-on-primary', onPrimary);

  if (isDark) {
    root.setProperty('--accent-pale', `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.16)`);
    root.setProperty('--accent-pale-hover', `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.24)`);
    root.setProperty('--accent-deep', darkText);
    root.setProperty('--accent-hover', mixHex(primary, '#FFFFFF', 0.12));
    root.setProperty('--wise-canvas', mixHex('#111112', primary, 0.022));
    root.setProperty('--wise-canvas-soft', mixHex('#1B1B1D', primary, 0.03));
    root.setProperty('--wise-canvas-muted', mixHex('#242527', primary, 0.038));
    root.setProperty('--wise-canvas-hover', mixHex('#2E2F32', primary, 0.048));
    root.setProperty('--wise-surface-elevated', mixHex('#1C1D1F', primary, 0.03));
    root.setProperty('--wise-ink', mixHex('#F3F4F5', primary, 0.018));
    root.setProperty('--wise-body', mixHex('#C2C4C6', primary, 0.02));
    root.setProperty('--wise-mute', mixHex('#8A8C8F', primary, 0.02));
  } else {
    root.setProperty('--accent-pale', mixHex(primary, '#FFFFFF', 0.88));
    root.setProperty('--accent-pale-hover', mixHex(primary, '#FFFFFF', 0.80));
    root.setProperty('--accent-deep', mixHex(primary, '#0E0F0C', 0.36));
    root.setProperty('--accent-hover', mixHex(primary, '#0E0F0C', 0.10));
    root.setProperty('--wise-canvas', '#FFFFFF');
    root.setProperty('--wise-canvas-soft', mixHex('#F3F3F3', primary, 0.025));
    root.setProperty('--wise-canvas-muted', mixHex('#EAEAEA', primary, 0.035));
    root.setProperty('--wise-canvas-hover', mixHex('#E1E1E1', primary, 0.045));
    root.setProperty('--wise-surface-elevated', '#FFFFFF');
    root.setProperty('--wise-ink', mixHex('#0E0F0F', primary, 0.025));
    root.setProperty('--wise-body', mixHex('#454647', primary, 0.02));
    root.setProperty('--wise-mute', mixHex('#6E7072', primary, 0.02));
  }

  const canvas = root.getPropertyValue('--wise-canvas').trim();
  if (canvas) {
    root.setProperty('--el-bg-color', canvas);
    root.setProperty('--el-bg-color-page', canvas);
    document.getElementById('theme-color-meta')?.setAttribute('content', canvas);
  }
}

export default function defineWiseTheme(ctx) {
  const { h, defineComponent, ref, reactive, computed, watch, nextTick, onMounted, onBeforeUnmount } = ctx.vue;

  const TABBAR_MAIL_ROUTES = new Set(['email', 'send', 'draft', 'star', 'trash']);
  const MANAGE_NAV_ITEMS = [
    { name: 'analysis', perm: 'analysis:query' },
    { name: 'user', perm: 'user:query' },
    { name: 'all-email', perm: 'all-email:query' },
    { name: 'role', perm: 'role:query' },
    { name: 'reg-key', perm: 'reg-key:query' },
    { name: 'sys-setting', perm: 'setting:query' }
  ];
  const TABBAR_MANAGE_ROUTES = new Set(MANAGE_NAV_ITEMS.map((item) => item.name));

  // Empty replacement for mobile-subnav in Wise mobile layout (folders & admin live in hamburger drawer)
  const WiseMobileSubnavEmpty = defineComponent({
    name: 'WiseMobileSubnavEmpty',
    inheritAttrs: false,
    props: {
      sdk: { type: Object, default: null },
      fallback: { type: [Object, Function], default: null }
    },
    setup() {
      return () => null;
    }
  });

  // Authentic Wise 3-tab flat floating pill mobile tabbar (Mail / Manage / Settings)
  const WiseMobileTabbar = defineComponent({
    name: 'WiseMobileTabbar',
    inheritAttrs: false,
    props: {
      sdk: { type: Object, default: null },
      fallback: { type: [Object, Function], default: null }
    },
    setup() {
      const dockRef = ref(null);
      const isPressing = ref(false);
      const tabRefs = new Map();
      const lastMailRoute = ref('email');
      const lastManageRoute = ref('');
      const pillStyle = reactive({ left: 0, width: 0, visible: false });
      let resizeObserver = null;

      const permittedManageItems = computed(() => {
        void ctx.stores.user?.user?.permKeys?.length;
        return MANAGE_NAV_ITEMS.filter((item) => ctx.utils.hasPerm(item.perm));
      });

      const canManage = computed(() => permittedManageItems.value.length > 0);

      const getTabLabel = (tab) => {
        if (tab.name === 'email') {
          return ctx.i18n.locale === 'zh' ? '邮件' : 'Mail';
        }
        return ctx.i18n.t(tab.labelKey);
      };

      const visibleTabs = computed(() => {
        const tabs = [
          { name: 'email', labelKey: 'tabMail', wiseIcon: 'inbox' }
        ];
        if (canManage.value) {
          tabs.push({ name: 'manage', labelKey: 'manage', wiseIcon: 'manage' });
        }
        tabs.push({ name: 'setting', labelKey: 'tabSettings', wiseIcon: 'settings' });
        return tabs;
      });

      const routeMetaName = computed(() => {
        const r = ctx.router.currentRoute.value;
        return String(r?.meta?.name || r?.name || '');
      });

      const showTabbar = computed(() => routeMetaName.value !== 'content');

      const activeTabName = computed(() => {
        const current = routeMetaName.value;
        if (TABBAR_MANAGE_ROUTES.has(current)) return 'manage';
        if (TABBAR_MAIL_ROUTES.has(current)) return 'email';
        return current;
      });

      const setTabRef = (name, el) => {
        if (el) tabRefs.set(name, el);
        else tabRefs.delete(name);
      };

      const updatePill = () => {
        const dockEl = dockRef.value;
        const activeEl = tabRefs.get(activeTabName.value);
        if (!dockEl || !activeEl) {
          if (pillStyle.visible) pillStyle.visible = false;
          return;
        }
        const nextLeft = activeEl.offsetLeft;
        const nextWidth = activeEl.offsetWidth;
        const nextVisible = nextWidth > 0;
        if (pillStyle.left !== nextLeft) pillStyle.left = nextLeft;
        if (pillStyle.width !== nextWidth) pillStyle.width = nextWidth;
        if (pillStyle.visible !== nextVisible) pillStyle.visible = nextVisible;
      };

      const scheduleUpdatePill = () => {
        nextTick(() => {
          if (resizeObserver && dockRef.value) {
            resizeObserver.disconnect();
            resizeObserver.observe(dockRef.value);
          }
          updatePill();
          requestAnimationFrame(updatePill);
        });
      };

      watch(routeMetaName, (name) => {
        if (TABBAR_MANAGE_ROUTES.has(name)) {
          lastManageRoute.value = name;
        }
        if (TABBAR_MAIL_ROUTES.has(name)) {
          lastMailRoute.value = name;
        }
      }, { immediate: true });

      watch(
        () => [activeTabName.value, visibleTabs.value.length, showTabbar.value, ctx.i18n.locale],
        () => scheduleUpdatePill(),
        { immediate: true }
      );

      const handleResize = () => updatePill();

      onMounted(() => {
        scheduleUpdatePill();
        window.addEventListener('resize', handleResize);
        if (typeof ResizeObserver !== 'undefined' && dockRef.value) {
          resizeObserver = new ResizeObserver(() => updatePill());
          resizeObserver.observe(dockRef.value);
        }
      });

      onBeforeUnmount(() => {
        window.removeEventListener('resize', handleResize);
        if (resizeObserver) {
          resizeObserver.disconnect();
          resizeObserver = null;
        }
      });

      const go = (name) => {
        ctx.stores.ui.asideShow = false;
        ctx.stores.ui.accountShow = false;
        const currentName = ctx.router.currentRoute.value?.name;

        if (name === 'manage') {
          const allowed = permittedManageItems.value;
          if (!allowed.length) return;
          const saved = lastManageRoute.value;
          const target = saved && allowed.some((item) => item.name === saved)
            ? saved
            : allowed[0].name;
          if (currentName !== target) {
            ctx.router.push({ name: target }).catch(() => {});
          }
          return;
        }

        if (name === 'email') {
          const saved = lastMailRoute.value;
          const canSend = ctx.utils.hasPerm('email:send');
          const target = (saved && TABBAR_MAIL_ROUTES.has(saved) && ((saved !== 'send' && saved !== 'draft') || canSend))
            ? saved
            : 'email';
          if (currentName !== target) {
            ctx.router.push({ name: target }).catch(() => {});
          }
          return;
        }

        if (currentName !== name) {
          ctx.router.push({ name }).catch(() => {});
        }
      };

      return () => {
        if (!showTabbar.value) return null;
        const isDark = Boolean(ctx.stores.ui.dark);
        const unreadTotal = Number(ctx.stores.unread?.total || 0);

        return h(
          'div',
          {
            class: ['mobile-tabbar-layer', 'wise-mobile-tabbar-host', { 'is-dark': isDark }]
          },
          [
            h('div', { class: 'mobile-tabbar-scrim', 'aria-hidden': 'true' }),
            h(
              'nav',
              {
                ref: dockRef,
                class: ['mobile-tabbar', { 'is-pressing': isPressing.value }],
                'aria-label': 'Primary navigation',
                onPointerdown: () => { isPressing.value = true; },
                onPointerup: () => { isPressing.value = false; },
                onPointercancel: () => { isPressing.value = false; },
                onPointerleave: () => { isPressing.value = false; }
              },
              [
                h('div', {
                  class: 'liquid-active-pill',
                  'aria-hidden': 'true',
                  style: {
                    display: pillStyle.visible ? 'block' : 'none',
                    width: `${pillStyle.width}px`,
                    transform: `translate3d(${pillStyle.left}px, 0, 0)`
                  }
                }),
                ...visibleTabs.value.map((tab) =>
                  h(
                    'button',
                    {
                      key: tab.name,
                      ref: (el) => setTabRef(tab.name, el),
                      type: 'button',
                      class: ['tab-item', { active: activeTabName.value === tab.name }],
                      onClick: () => go(tab.name)
                    },
                    [
                      h('span', { class: 'tab-icon-wrap' }, [
                        h('svg', {
                          class: 'wise-icon',
                          width: 20,
                          height: 20,
                          viewBox: '0 0 24 24',
                          fill: 'none',
                          'aria-hidden': 'true',
                          'data-wise-icon': tab.wiseIcon,
                          innerHTML: WISE_ICONS[tab.wiseIcon]
                        }),
                        tab.name === 'email' && unreadTotal > 0
                          ? h('span', { class: 'tab-badge' }, unreadTotal > 99 ? '99+' : String(unreadTotal))
                          : null
                      ]),
                      h('span', { class: 'tab-label' }, getTabLabel(tab))
                    ]
                  )
                )
              ]
            )
          ]
        );
      };
    }
  });

  // Authentic Wise Portrait Mobile User List Controls (filter pills + Add pill + search/sort row)
  const WiseMobileUserControls = defineComponent({
    name: 'WiseMobileUserControls',
    inheritAttrs: false,
    props: {
      sdk: { type: Object, default: null },
      fallback: { type: [Object, Function], default: null },
      params: { type: Object, required: true },
      onSearch: { type: Function, default: null },
      onOpenAdd: { type: Function, default: null },
      onChangeTimeSort: { type: Function, default: null }
    },
    setup(props) {
      const ElInput = ctx.components?.ElInput;
      const makeIcon = (name, size) => h('svg', {
        class: 'wise-icon',
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        'aria-hidden': 'true',
        'data-wise-icon': name,
        innerHTML: WISE_ICONS[name] || ''
      });

      const filters = [
        { value: -1, key: 'all' },
        { value: 0, key: 'active' },
        { value: 1, key: 'banned' },
        { value: -2, key: 'deleted' }
      ];

      return () => {
        const p = props.params || {};
        const sortIcon = p.timeSort === 1 ? 'sort-desc' : 'sort-asc';

        const searchInput = ElInput
          ? h(ElInput, {
              modelValue: p.email,
              'onUpdate:modelValue': (val) => { p.email = val; },
              class: 'wise-mobile-search-input',
              placeholder: ctx.i18n.t('searchByEmail'),
              clearable: true,
              onKeyup: (e) => {
                if (e?.key === 'Enter') props.onSearch?.();
              }
            })
          : h('input', {
              value: p.email || '',
              class: 'wise-mobile-search-input wise-mobile-native-input',
              placeholder: ctx.i18n.t('searchByEmail'),
              onInput: (e) => { p.email = e.target.value; },
              onKeyup: (e) => {
                if (e?.key === 'Enter') props.onSearch?.();
              }
            });

        return h('div', { class: 'wise-mobile-only wise-mobile-user-controls' }, [
          h('div', { class: 'wise-filter-row' }, [
            h(
              'div',
              { class: 'wise-filter-pills' },
              filters.map((item) =>
                h(
                  'button',
                  {
                    key: item.value,
                    type: 'button',
                    class: ['wise-filter-pill', { active: p.status === item.value }],
                    onClick: () => {
                      p.status = item.value;
                      props.onSearch?.();
                    }
                  },
                  ctx.i18n.t(item.key)
                )
              )
            ),
            h(
              'button',
              {
                type: 'button',
                class: 'wise-add-pill',
                onClick: () => props.onOpenAdd?.()
              },
              [makeIcon('plus', 15), h('span', null, ctx.i18n.t('add'))]
            )
          ]),
          h('div', { class: 'wise-search-row' }, [
            searchInput,
            h(
              'button',
              {
                type: 'button',
                class: 'wise-circle-tool',
                'aria-label': ctx.i18n.t('search'),
                onClick: () => props.onSearch?.()
              },
              [makeIcon('search', 16)]
            ),
            h(
              'button',
              {
                type: 'button',
                class: 'wise-circle-tool',
                'aria-label': 'Sort',
                onClick: () => props.onChangeTimeSort?.()
              },
              [makeIcon(sortIcon, 16)]
            )
          ])
        ]);
      };
    }
  });

  // Authentic Wise Portrait Mobile Open User List (avatar + email + role/received meta + more menu)
  const WiseMobileUserList = defineComponent({
    name: 'WiseMobileUserList',
    inheritAttrs: false,
    props: {
      sdk: { type: Object, default: null },
      fallback: { type: [Object, Function], default: null },
      users: { type: Array, default: () => [] },
      currentUserType: { type: Number, default: -1 },
      toRoleName: { type: Function, default: null },
      setStatusName: { type: Function, default: null },
      onOpenSetPwd: { type: Function, default: null },
      onOpenSetType: { type: Function, default: null },
      onSetStatus: { type: Function, default: null },
      onRestore: { type: Function, default: null },
      onOpenAccountList: { type: Function, default: null },
      onOpenDetails: { type: Function, default: null }
    },
    setup(props) {
      const ElDropdown = ctx.components?.ElDropdown;
      const ElDropdownMenu = ctx.components?.ElDropdownMenu;
      const ElDropdownItem = ctx.components?.ElDropdownItem;

      const moreIcon = () => h('svg', {
        class: 'wise-icon',
        width: 17,
        height: 17,
        viewBox: '0 0 24 24',
        fill: 'none',
        'aria-hidden': 'true',
        'data-wise-icon': 'more',
        innerHTML: WISE_ICONS.more
      });

      return () => {
        const list = Array.isArray(props.users) ? props.users : [];
        return h(
          'div',
          { class: 'wise-mobile-only wise-mobile-list' },
          list.map((row) => {
            const initial = String(row?.email || 'U').charAt(0).toUpperCase();
            const roleLabel = props.toRoleName?.(row.type) || row?.role?.name || 'Member';
            const recvCount = Number.isFinite(Number(row?.receiveEmailCount)) ? Number(row.receiveEmailCount) : 0;
            const canAct = !(row.type === 0 && props.currentUserType !== 0);

            const metaNodes = [
              h('span', null, roleLabel),
              h('span', null, '·'),
              h('span', null, `${ctx.i18n.t('tabReceived')} ${recvCount}`)
            ];
            if (row.isDel === 1) {
              metaNodes.push(h('span', { class: 'wise-mini-pill is-muted' }, ctx.i18n.t('deleted')));
            } else if (row.status === 1) {
              metaNodes.push(h('span', { class: 'wise-mini-pill is-danger' }, ctx.i18n.t('banned')));
            }

            let actionNode = null;
            if (canAct && ElDropdown && ElDropdownMenu && ElDropdownItem) {
              const menuItems = [
                h(ElDropdownItem, { onClick: () => props.onOpenSetPwd?.(row) }, () => ctx.i18n.t('chgPwd')),
                h(ElDropdownItem, { onClick: () => props.onOpenSetType?.(row) }, () => ctx.i18n.t('perm'))
              ];
              if (row.type !== 0) {
                if (row.isDel !== 1) {
                  menuItems.push(
                    h(ElDropdownItem, { onClick: () => props.onSetStatus?.(row) }, () => props.setStatusName?.(row) || '')
                  );
                } else {
                  menuItems.push(
                    h(ElDropdownItem, { onClick: () => props.onRestore?.(row) }, () => ctx.i18n.t('restore'))
                  );
                }
              }
              menuItems.push(
                h(ElDropdownItem, { onClick: () => props.onOpenAccountList?.(row.userId) }, () => ctx.i18n.t('account')),
                h(ElDropdownItem, { onClick: () => props.onOpenDetails?.(row) }, () => ctx.i18n.t('details'))
              );

              actionNode = h(
                ElDropdown,
                { trigger: 'click', placement: 'bottom-end' },
                {
                  default: () => h(
                    'button',
                    {
                      type: 'button',
                      class: 'wise-circle-tool',
                      'aria-label': ctx.i18n.t('action')
                    },
                    [moreIcon()]
                  ),
                  dropdown: () => h(ElDropdownMenu, null, () => menuItems)
                }
              );
            }

            return h(
              'div',
              {
                key: row.userId ?? row.email,
                class: 'wise-mobile-row',
                onClick: () => props.onOpenDetails?.(row)
              },
              [
                h('div', { class: 'wise-mobile-avatar' }, initial),
                h('div', { class: 'wise-mobile-row-body' }, [
                  h('div', { class: 'wise-mobile-row-title' }, row.email),
                  h('div', { class: 'wise-mobile-row-meta' }, metaNodes)
                ]),
                h(
                  'div',
                  {
                    class: 'wise-mobile-row-action',
                    onClick: (e) => e.stopPropagation()
                  },
                  actionNode ? [actionNode] : []
                )
              ]
            );
          })
        );
      };
    }
  });

  // Authentic Wise Portrait Mobile Role Controls (+ Add pill)
  const WiseMobileRoleControls = defineComponent({
    name: 'WiseMobileRoleControls',
    inheritAttrs: false,
    props: {
      sdk: { type: Object, default: null },
      fallback: { type: [Object, Function], default: null },
      onOpenAddRole: { type: Function, default: null }
    },
    setup(props) {
      const plusIcon = () => h('svg', {
        class: 'wise-icon',
        width: 15,
        height: 15,
        viewBox: '0 0 24 24',
        fill: 'none',
        'aria-hidden': 'true',
        'data-wise-icon': 'plus',
        innerHTML: WISE_ICONS.plus
      });

      return () => h('div', { class: 'wise-mobile-only wise-mobile-role-controls' }, [
        h(
          'button',
          {
            type: 'button',
            class: 'wise-add-pill',
            onClick: () => props.onOpenAddRole?.()
          },
          [plusIcon(), h('span', null, ctx.i18n.t('add'))]
        )
      ]);
    }
  });

  // Authentic Wise Portrait Mobile Open Role List (shield ring + role name/default pill + description + more menu)
  const WiseMobileRoleList = defineComponent({
    name: 'WiseMobileRoleList',
    inheritAttrs: false,
    props: {
      sdk: { type: Object, default: null },
      fallback: { type: [Object, Function], default: null },
      roles: { type: Array, default: () => [] },
      onOpenRoleSet: { type: Function, default: null },
      onSetDef: { type: Function, default: null },
      onDelRole: { type: Function, default: null }
    },
    setup(props) {
      const ElDropdown = ctx.components?.ElDropdown;
      const ElDropdownMenu = ctx.components?.ElDropdownMenu;
      const ElDropdownItem = ctx.components?.ElDropdownItem;

      const makeIcon = (name, size) => h('svg', {
        class: 'wise-icon',
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        'aria-hidden': 'true',
        'data-wise-icon': name,
        innerHTML: WISE_ICONS[name] || ''
      });

      return () => {
        const list = Array.isArray(props.roles) ? props.roles : [];
        return h(
          'div',
          { class: 'wise-mobile-only wise-mobile-list' },
          list.map((row) => {
            const titleChildren = [h('span', null, row.name)];
            if (row.isDefault) {
              titleChildren.push(h('span', { class: 'wise-mini-pill is-accent' }, ctx.i18n.t('default')));
            }

            const actionNode = (ElDropdown && ElDropdownMenu && ElDropdownItem)
              ? h(
                  ElDropdown,
                  { trigger: 'click', placement: 'bottom-end' },
                  {
                    default: () => h(
                      'button',
                      {
                        type: 'button',
                        class: 'wise-circle-tool',
                        'aria-label': ctx.i18n.t('action')
                      },
                      [makeIcon('more', 17)]
                    ),
                    dropdown: () => h(ElDropdownMenu, null, () => [
                      h(ElDropdownItem, { onClick: () => props.onOpenRoleSet?.(row) }, () => ctx.i18n.t('change')),
                      h(ElDropdownItem, { onClick: () => props.onSetDef?.(row) }, () => ctx.i18n.t('default')),
                      h(ElDropdownItem, { onClick: () => props.onDelRole?.(row) }, () => ctx.i18n.t('delete'))
                    ])
                  }
                )
              : null;

            return h(
              'div',
              {
                key: row.roleId ?? row.name,
                class: 'wise-mobile-row',
                onClick: () => props.onOpenRoleSet?.(row)
              },
              [
                h('div', { class: 'wise-mobile-icon-ring' }, [makeIcon('roles', 19)]),
                h('div', { class: 'wise-mobile-row-body' }, [
                  h('div', { class: 'wise-mobile-row-title' }, titleChildren),
                  h('div', { class: 'wise-mobile-row-meta' }, row.description || `#${row.sort}`)
                ]),
                h(
                  'div',
                  {
                    class: 'wise-mobile-row-action',
                    onClick: (e) => e.stopPropagation()
                  },
                  actionNode ? [actionNode] : []
                )
              ]
            );
          })
        );
      };
    }
  });

  return {
    views: {
      'mobile-subnav': WiseMobileSubnavEmpty,
      'mobile-tabbar': WiseMobileTabbar,
      'user-mobile-controls': WiseMobileUserControls,
      'user-mobile-list': WiseMobileUserList,
      'role-mobile-controls': WiseMobileRoleControls,
      'role-mobile-list': WiseMobileRoleList
    },
    setup() {
      const rootEl = document.documentElement;
      rootEl.setAttribute('data-ui-theme', 'wise');
      rootEl.setAttribute('data-theme-mobile-drawer', 'true');

      // Load Inter webfont (weights 400..900) purely on the frontend, matching origin/wise_ui
      const injectedFontLinks = [];
      const addHeadLink = (attrs) => {
        const selector = attrs.href ? `link[rel="${attrs.rel}"][href="${attrs.href}"]` : '';
        if (selector && document.head.querySelector(selector)) return;
        const link = document.createElement('link');
        link.setAttribute('data-wise-font', '1');
        for (const [k, v] of Object.entries(attrs)) {
          if (v === true) link.setAttribute(k, '');
          else if (v !== false && v != null) link.setAttribute(k, String(v));
        }
        document.head.appendChild(link);
        injectedFontLinks.push(link);
      };
      addHeadLink({ rel: 'preconnect', href: 'https://fonts.googleapis.com' });
      addHeadLink({ rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: true });
      addHeadLink({
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap'
      });

      // Track every DOM mutation so cleanup() restores everything 100% cleanly
      const patchedSvgs = new Map();
      const addedClasses = new Map();

      let animTimer = null;
      let syncRaf = null;
      let observer = null;
      let titleEl = null;
      let isSyncing = false;

      const addTrackedClass = (el, ...classes) => {
        if (!el) return;
        let set = addedClasses.get(el);
        if (!set) {
          set = new Set();
          addedClasses.set(el, set);
        }
        for (const cls of classes) {
          if (!el.classList.contains(cls)) {
            el.classList.add(cls);
            set.add(cls);
          }
        }
      };

      const removeTrackedClass = (el, cls) => {
        if (!el) return;
        el.classList.remove(cls);
        const set = addedClasses.get(el);
        if (set) set.delete(cls);
      };

      const applyWiseSvg = (svg, iconName, size, extraClasses = []) => {
        if (!svg || svg.tagName?.toLowerCase() !== 'svg') return;
        const markup = WISE_ICONS[iconName];
        if (!markup) return;

        if (!patchedSvgs.has(svg)) {
          patchedSvgs.set(svg, {
            viewBox: svg.getAttribute('viewBox'),
            width: svg.getAttribute('width'),
            height: svg.getAttribute('height'),
            fill: svg.getAttribute('fill'),
            color: svg.getAttribute('color'),
            style: svg.getAttribute('style'),
            innerHTML: svg.innerHTML
          });
        }

        const alreadySame =
          svg.getAttribute('data-wise-icon') === iconName &&
          svg.getAttribute('data-wise-size') === String(size || '');

        if (!alreadySame) {
          svg.setAttribute('viewBox', '0 0 24 24');
          svg.setAttribute('fill', 'none');
          if (size) {
            svg.setAttribute('width', String(size));
            svg.setAttribute('height', String(size));
          }
          // Remove hardcoded Iconify colors (e.g. #fccb1a, #23c4f1, #909399)
          if (svg.hasAttribute('color')) {
            svg.removeAttribute('color');
          }
          if (svg.style && svg.style.color) {
            svg.style.color = '';
          }
          svg.innerHTML = markup;
          svg.setAttribute('data-wise-icon', iconName);
          svg.setAttribute('data-wise-size', String(size || ''));
        }

        addTrackedClass(svg, 'wise-icon', ...extraClasses);
      };

      const getOrigSvgSignature = (svg) => {
        const saved = patchedSvgs.get(svg);
        const rawHtml = saved ? saved.innerHTML : svg.innerHTML;
        const rawColor = saved ? (saved.color || '') : (svg.getAttribute('color') || '');
        const rawStyle = saved ? (saved.style || '') : (svg.getAttribute('style') || '');
        return { rawHtml, rawColor, rawStyle };
      };

      const isFilledStarSvg = (svg) => {
        const { rawHtml } = getOrigSvgSignature(svg);
        return /linearGradient|radialGradient|<stop|#ffb|#ffc|#f59e0b/i.test(rawHtml);
      };

      const isAllReceiveSvg = (svg) => {
        const { rawHtml, rawColor, rawStyle } = getOrigSvgSignature(svg);
        const combined = `${rawColor} ${rawStyle} ${rawHtml}`.toLowerCase();
        // flat-color-icons:folder uses #ffa000 / #ffca28 or color #23c4f1
        if (combined.includes('#23c4f1') || combined.includes('35, 196, 241') || combined.includes('#ffa000') || combined.includes('#ffca28')) {
          return true;
        }
        // eva:email-fill uses #fccb1a
        if (combined.includes('#fccb1a') || combined.includes('252, 203, 26')) {
          return false;
        }
        return false;
      };

      let cachedLabelLocale = null;
      let cachedMenuLabelMap = null;

      const buildMenuLabelMap = () => {
        const locale = ctx.i18n.locale;
        if (cachedMenuLabelMap && cachedLabelLocale === locale) {
          return cachedMenuLabelMap;
        }
        const map = new Map();
        const pairs = [
          ['inbox', 'inbox'],
          ['sent', 'sent'],
          ['drafts', 'drafts'],
          ['starred', 'star'],
          ['trash', 'trash'],
          ['settings', 'settings'],
          ['analytics', 'analytics'],
          ['allUsers', 'users'],
          ['allMail', 'all-mail'],
          ['permissions', 'roles'],
          ['inviteCode', 'invite-key'],
          ['SystemSettings', 'sys-settings'],
          ['tabStarred', 'star'],
          ['tabSettings', 'settings'],
          ['manage', 'manage']
        ];
        for (const [key, icon] of pairs) {
          if (typeof ctx.i18n.te === 'function' && !ctx.i18n.te(key)) continue;
          const text = String(ctx.i18n.t(key) || '').trim();
          if (text) map.set(text, icon);
        }
        map.set('邮件', 'inbox');
        map.set('Mail', 'inbox');
        cachedLabelLocale = locale;
        cachedMenuLabelMap = map;
        return map;
      };

      const syncAllIconsAndShell = () => {
        if (isSyncing) return;
        isSyncing = true;
        try {
          const labelToIcon = buildMenuLabelMap();

          // 1. Header Hamburger (.header-btn > div wrapping svg.hamburger)
          document.querySelectorAll('.layout-header .header-btn svg.hamburger').forEach((svg) => {
            const wrap = svg.parentElement;
            if (wrap) {
              addTrackedClass(wrap, 'hamburger-wrap');
            }
            applyWiseSvg(svg, 'hamburger-dual', 20);
          });

          // 2. Header Compose button, Search icons, Avatar chevron
          document.querySelectorAll('.layout-header .writer-box .writer svg').forEach((svg) => {
            applyWiseSvg(svg, 'compose', 19);
          });
          document.querySelectorAll('.email-search .search-placeholder > svg, .all-email-search .search-placeholder > svg').forEach((svg) => {
            applyWiseSvg(svg, 'search', 18);
          });
          document.querySelectorAll('.email-search .search-trigger-btn svg, .all-email-search .search-trigger-btn svg').forEach((svg) => {
            applyWiseSvg(svg, 'search', 19);
          });
          document.querySelectorAll('.layout-header .toolbar .avatar .setting-icon').forEach((svg) => {
            applyWiseSvg(svg, 'chevron-down', 15, ['wise-chevron']);
          });

          // 3. Aside Compose button & 12 Menu items
          document.querySelectorAll('.el-aside .compose-bar > svg').forEach((svg) => {
            applyWiseSvg(svg, 'compose', 19);
          });
          document.querySelectorAll('.el-aside .el-menu-item').forEach((item) => {
            const nameEl = item.querySelector('.menu-name');
            const svg = item.querySelector(':scope > svg');
            if (!nameEl || !svg) return;
            const iconName = labelToIcon.get(nameEl.textContent.trim());
            if (iconName) {
              const size = ['sent', 'drafts', 'trash'].includes(iconName) ? 19 : 20;
              applyWiseSvg(svg, iconName, size);
            }
          });

          // 4. Account Rail: head-opt (add + refresh circular buttons)
          document.querySelectorAll('.account-box .head-opt svg.icon.add').forEach((svg) => {
            applyWiseSvg(svg, 'plus', 36, ['wise-svg-circle-btn', 'wise-circle-36-18']);
          });
          document.querySelectorAll('.account-box .head-opt svg.icon.refresh').forEach((svg) => {
            applyWiseSvg(svg, 'refresh', 36, ['wise-svg-circle-btn', 'wise-circle-36-17']);
          });

          // 5. Account Rail: el-card.item / item-choose (receive chip + copy + more)
          document.querySelectorAll('.account-box .item .send-email .opt-icon-wrap').forEach((wrap) => {
            const svg = wrap.querySelector('svg');
            if (!svg) return;
            // Re-check only on fresh unpatched SVG (Vue v-if/v-else recreates <svg> on toggle)
            let isAll;
            if (svg.hasAttribute('data-wise-all')) {
              isAll = svg.getAttribute('data-wise-all') === '1';
            } else {
              isAll = isAllReceiveSvg(svg);
              svg.setAttribute('data-wise-all', isAll ? '1' : '0');
            }
            addTrackedClass(wrap, 'wise-receive-chip');
            if (isAll) {
              addTrackedClass(wrap, 'is-all');
            } else {
              removeTrackedClass(wrap, 'is-all');
            }
            applyWiseSvg(svg, isAll ? 'mail-all' : 'mail-single', 15);
          });

          document.querySelectorAll('.account-box .item .settings').forEach((settingsEl) => {
            const wraps = settingsEl.querySelectorAll('.opt-icon-wrap');
            if (wraps[0]) {
              const copySvg = wraps[0].querySelector('svg');
              if (copySvg) applyWiseSvg(copySvg, 'copy', 16);
            }
            if (wraps[1]) {
              const moreSvg = wraps[1].querySelector('svg');
              if (moreSvg) applyWiseSvg(moreSvg, 'more', 17);
            }
          });

          // 6. Email Scroll toolbar & stars
          document.querySelectorAll('.email-container .header-left svg.reload').forEach((svg) => {
            applyWiseSvg(svg, 'refresh', 18);
          });
          document.querySelectorAll('.email-container .header-left .icon-trigger').forEach((trigger) => {
            const svg = trigger.querySelector('svg');
            if (!svg) return;
            if (svg.classList.contains('delete')) {
              applyWiseSvg(svg, 'trash', 18);
            } else {
              applyWiseSvg(svg, 'restore', 18);
            }
          });
          document.querySelectorAll('.email-container .header-left > svg.delete').forEach((svg) => {
            applyWiseSvg(svg, 'mail-read', 19);
          });
          document.querySelectorAll('.email-container .header-right svg.more-icon').forEach((svg) => {
            applyWiseSvg(svg, 'accounts', 19);
          });
          document.querySelectorAll('.email-container .pc-star svg').forEach((svg) => {
            const filled = svg.hasAttribute('data-wise-star-filled')
              ? svg.getAttribute('data-wise-star-filled') === '1'
              : isFilledStarSvg(svg);
            svg.setAttribute('data-wise-star-filled', filled ? '1' : '0');
            applyWiseSvg(svg, filled ? 'star-filled' : 'star', 18);
          });
          document.querySelectorAll('.email-container .email-row .user-info span:last-child svg').forEach((svg) => {
            if (svg.closest('.pc-star')) return;
            applyWiseSvg(svg, 'star-filled', 16);
          });

          // 7. Trash banner icon
          document.querySelectorAll('.trash-banner svg.trash-banner-icon').forEach((svg) => {
            applyWiseSvg(svg, 'trash', 30, ['wise-trash-badge-svg']);
          });

          // 8. Email Content Detail header actions
          document.querySelectorAll('.box > .header-actions .back-btn svg').forEach((svg) => {
            applyWiseSvg(svg, 'back', 20);
          });
          document.querySelectorAll('.box > .header-actions .header-actions-group .action-btn').forEach((btn) => {
            const svg = btn.querySelector('svg');
            if (!svg) return;
            if (btn.classList.contains('star')) {
              const filled = svg.hasAttribute('data-wise-star-filled')
                ? svg.getAttribute('data-wise-star-filled') === '1'
                : isFilledStarSvg(svg);
              svg.setAttribute('data-wise-star-filled', filled ? '1' : '0');
              applyWiseSvg(svg, filled ? 'star-filled' : 'star', 19);
              return;
            }
            const { rawHtml } = getOrigSvgSignature(svg);
            const h = rawHtml.toLowerCase();
            // Identify each button cleanly from its original Iconify path signature
            if (h.includes('m7.63 5.28') || h.includes('4.28') && h.includes('undo') || btn.getAttribute('aria-label')?.includes('restore')) {
              applyWiseSvg(svg, 'restore', 19);
            }
          });
          // Positional/semantic fallback for content detail buttons (based on fixed template order)
          const contentGroup = document.querySelector('.box > .header-actions .header-actions-group');
          if (contentGroup) {
            const btns = Array.from(contentGroup.querySelectorAll('.action-btn'));
            for (const btn of btns) {
              const svg = btn.querySelector('svg');
              if (!svg || btn.classList.contains('star')) continue;
              const { rawHtml } = getOrigSvgSignature(svg);
              const w = patchedSvgs.get(svg)?.width || svg.getAttribute('width') || '';
              if (w === '16') {
                applyWiseSvg(svg, 'trash', 18);
              } else if (w === '19') {
                applyWiseSvg(svg, 'reply', 19);
              } else if (rawHtml.includes('M6 19L19 6') || rawHtml.includes('6 19') || rawHtml.includes('m6 19')) {
                applyWiseSvg(svg, 'forward', 19);
              } else if (rawHtml.includes('10.22') || rawHtml.includes('13.64') || rawHtml.includes('12.91')) {
                applyWiseSvg(svg, 'code', 19);
              } else if (rawHtml.includes('m6.5 10.5') || rawHtml.includes('10.5l4 4') || rawHtml.includes('M5 17.5')) {
                applyWiseSvg(svg, 'download', 19);
              } else if (rawHtml.includes('5.354') || rawHtml.includes('undo') || rawHtml.includes('3.25')) {
                applyWiseSvg(svg, 'restore', 19);
              }
            }
            // Guarantee last 2 buttons in content header are code & download if unpatched
            if (btns.length >= 2) {
              const lastSvg = btns[btns.length - 1]?.querySelector('svg');
              const prevSvg = btns[btns.length - 2]?.querySelector('svg');
              if (lastSvg && !lastSvg.hasAttribute('data-wise-icon')) applyWiseSvg(lastSvg, 'download', 19);
              if (prevSvg && !prevSvg.hasAttribute('data-wise-icon')) applyWiseSvg(prevSvg, 'code', 19);
            }
          }

          // 9. Admin pages header-actions (Role, Reg-key, User) & cards
          document.querySelectorAll('.perm-box > .header-actions > svg.icon').forEach((svg, idx) => {
            if (idx === 0) {
              applyWiseSvg(svg, 'plus', 38, ['wise-svg-circle-btn', 'wise-circle-38-18', 'wise-first-accent-btn']);
            } else {
              applyWiseSvg(svg, 'refresh', 38, ['wise-svg-circle-btn', 'wise-circle-38-18']);
            }
          });

          // Invite Keys (.reg-key): [plus, search, refresh, broom] + card dropdown setting gear -> more
          document.querySelectorAll('.reg-key > .header-actions > svg.icon').forEach((svg, idx) => {
            if (idx === 0) {
              applyWiseSvg(svg, 'plus', 38, ['wise-svg-circle-btn', 'wise-circle-38-18', 'wise-first-accent-btn']);
            } else if (idx === 1) {
              applyWiseSvg(svg, 'search', 38, ['wise-svg-circle-btn', 'wise-circle-38-18']);
            } else if (idx === 2) {
              applyWiseSvg(svg, 'refresh', 38, ['wise-svg-circle-btn', 'wise-circle-38-18']);
            } else if (idx === 3) {
              applyWiseSvg(svg, 'broom', 38, ['wise-svg-circle-btn', 'wise-circle-38-18']);
            }
          });
          document.querySelectorAll('.reg-key .code-item .setting-trigger svg').forEach((svg) => {
            applyWiseSvg(svg, 'more', 18);
          });

          // User list (.user-box): [plus, search, sort-desc|sort-asc, refresh, trash]
          document.querySelectorAll('.user-box > .header-actions > svg.icon').forEach((svg, idx) => {
            if (idx === 0) {
              applyWiseSvg(svg, 'plus', 38, ['wise-svg-circle-btn', 'wise-circle-38-18', 'wise-first-accent-btn']);
            } else if (idx === 1) {
              applyWiseSvg(svg, 'search', 38, ['wise-svg-circle-btn', 'wise-circle-38-18']);
            } else if (idx === 2) {
              const { rawHtml } = getOrigSvgSignature(svg);
              const isAsc = rawHtml.includes('V6.916') || rawHtml.includes('17.4 8.4');
              applyWiseSvg(svg, isAsc ? 'sort-asc' : 'sort-desc', 38, ['wise-svg-circle-btn', 'wise-circle-38-18']);
            } else if (idx === 3) {
              applyWiseSvg(svg, 'refresh', 38, ['wise-svg-circle-btn', 'wise-circle-38-18']);
            } else if (idx === 4) {
              applyWiseSvg(svg, 'trash', 38, ['wise-svg-circle-btn', 'wise-circle-38-18']);
            }
          });

          // Compose modal (.send:not(.email-row) .write-box) header icons
          document.querySelectorAll('.send:not(.email-row) .write-box .title .title-text svg').forEach((svg) => {
            applyWiseSvg(svg, 'compose', 18);
          });
          document.querySelectorAll('.send:not(.email-row) .write-box .title > div:last-child').forEach((closeWrap) => {
            const svg = closeWrap.querySelector('svg');
            if (!svg) return;
            addTrackedClass(closeWrap, 'wise-close-btn');
            applyWiseSvg(svg, 'close', 16);
          });

          // Analytics KPI card icons (inbox, sent, all-mail, users)
          const kpiIcons = ['inbox', 'sent', 'all-mail', 'users'];
          document.querySelectorAll('.analysis .number-item .count-icon svg').forEach((svg, idx) => {
            const name = kpiIcons[idx];
            if (name) applyWiseSvg(svg, name, 22);
          });

          // Personal settings avatar camera & inline edit pencil
          document.querySelectorAll('.settings-page .setting-avatar .avatar-hover-mask svg').forEach((svg) => {
            applyWiseSvg(svg, 'camera', 18);
          });
          document.querySelectorAll('.settings-page .inline-edit-btn svg').forEach((svg) => {
            applyWiseSvg(svg, 'edit', 14);
          });

          // 10. Mobile bottom tabbar icons & first-paint mobile page title sync
          document.querySelectorAll('.mobile-tabbar-dock .tab-item').forEach((tab) => {
            const label = tab.querySelector('.tab-label')?.textContent?.trim();
            const svg = tab.querySelector('.tab-icon-wrap svg');
            if (!label || !svg) return;
            const iconName = labelToIcon.get(label);
            if (iconName) {
              applyWiseSvg(svg, iconName, 21);
            }
          });

          syncRouteDecorations();
        } finally {
          if (observer) observer.takeRecords();
          isSyncing = false;
        }
      };

      const scheduleIconSync = () => {
        if (syncRaf) return;
        syncRaf = requestAnimationFrame(() => {
          syncRaf = null;
          syncAllIconsAndShell();
        });
      };

      const syncRouteDecorations = () => {
        const route = ctx.router.currentRoute.value;
        const routeName = String(route?.meta?.name || route?.name || '');
        const isMail = MAIL_ROUTES.has(routeName);

        const writerBox = document.querySelector('.layout-header .writer-box');
        if (writerBox) {
          writerBox.classList.toggle('wise-hide-compose', !isMail);
        }

        const titleKey = route?.meta?.title;
        const showTitle = Boolean(titleKey) && !['setting', 'content', 'login'].includes(routeName);
        const layoutMain = document.querySelector('.layout-main');

        if (showTitle && layoutMain) {
          if (!titleEl) {
            titleEl = document.createElement('div');
            titleEl.className = 'wise-mobile-page-title';
            titleEl.setAttribute('data-wise-injected', '1');
            titleEl.appendChild(document.createElement('h1'));
          }
          const h1 = titleEl.querySelector('h1');
          const nextTitle = (typeof ctx.i18n.te === 'function' && !ctx.i18n.te(titleKey))
            ? String(titleKey)
            : String(ctx.i18n.t(titleKey));
          if (h1 && h1.textContent !== nextTitle) {
            h1.textContent = nextTitle;
          }
          if (!titleEl.isConnected) {
            const subnav = layoutMain.querySelector('.mobile-subnav');
            const header = layoutMain.querySelector('.layout-header');
            const anchor = subnav || header;
            if (anchor && anchor.nextSibling) {
              layoutMain.insertBefore(titleEl, anchor.nextSibling);
            } else {
              layoutMain.appendChild(titleEl);
            }
          }
        } else if (titleEl && titleEl.isConnected) {
          titleEl.remove();
        }
      };

      const triggerViewEnterAnim = () => {
        const mainView = document.querySelector('.main-view');
        if (!mainView) return;
        mainView.classList.remove('wise-view-entering');
        void mainView.offsetWidth;
        mainView.classList.add('wise-view-entering');
        if (animTimer) clearTimeout(animTimer);
        animTimer = setTimeout(() => {
          mainView.classList.remove('wise-view-entering');
          animTimer = null;
        }, 320);
      };

      const stopPaletteWatch = watch(
        () => [ctx.stores.ui.accentColor, ctx.stores.ui.dark],
        ([accent, isDark]) => {
          applyWisePalette(accent, Boolean(isDark));
        },
        { immediate: true }
      );

      const stopRouteWatch = watch(
        () => [ctx.router.currentRoute.value?.fullPath, ctx.i18n.locale],
        async () => {
          await nextTick();
          syncAllIconsAndShell();
          triggerViewEnterAnim();
        },
        { immediate: true }
      );

      // Observe dynamic DOM updates (account switches, email virtual list scroll, drawer/modals)
      const appRoot = document.getElementById('app') || document.body;
      observer = new MutationObserver(() => {
        if (!isSyncing) scheduleIconSync();
      });
      observer.observe(appRoot, { childList: true, subtree: true });
      scheduleIconSync();

      return () => {
        stopPaletteWatch();
        stopRouteWatch();
        if (observer) {
          observer.disconnect();
          observer = null;
        }
        if (syncRaf) {
          cancelAnimationFrame(syncRaf);
          syncRaf = null;
        }
        if (animTimer) {
          clearTimeout(animTimer);
          animTimer = null;
        }
        if (titleEl && titleEl.isConnected) {
          titleEl.remove();
        }
        titleEl = null;

        // Restore all patched SVGs back to original Iconify markup
        for (const [svg, orig] of patchedSvgs.entries()) {
          if (!svg) continue;
          if (orig.viewBox !== null) svg.setAttribute('viewBox', orig.viewBox);
          else svg.removeAttribute('viewBox');
          if (orig.width !== null) svg.setAttribute('width', orig.width);
          else svg.removeAttribute('width');
          if (orig.height !== null) svg.setAttribute('height', orig.height);
          else svg.removeAttribute('height');
          if (orig.fill !== null) svg.setAttribute('fill', orig.fill);
          else svg.removeAttribute('fill');
          if (orig.color !== null) svg.setAttribute('color', orig.color);
          if (orig.style !== null) svg.setAttribute('style', orig.style);
          else svg.removeAttribute('style');
          svg.innerHTML = orig.innerHTML;
          svg.removeAttribute('data-wise-icon');
          svg.removeAttribute('data-wise-size');
          svg.removeAttribute('data-wise-all');
          svg.removeAttribute('data-wise-star-filled');
        }
        patchedSvgs.clear();

        // Remove all injected classes
        for (const [el, clsSet] of addedClasses.entries()) {
          for (const cls of clsSet) {
            el.classList.remove(cls);
          }
        }
        addedClasses.clear();

        document.querySelectorAll('.wise-hide-compose').forEach((el) => {
          el.classList.remove('wise-hide-compose');
        });
        document.querySelectorAll('.wise-view-entering').forEach((el) => {
          el.classList.remove('wise-view-entering');
        });

        rootEl.removeAttribute('data-ui-theme');
        rootEl.removeAttribute('data-theme-mobile-drawer');
        for (const link of injectedFontLinks) {
          link.remove();
        }
        injectedFontLinks.length = 0;
        for (const prop of WISE_PROPS) {
          rootEl.style.removeProperty(prop);
        }

        const isDark = Boolean(ctx.stores.ui.dark);
        document.getElementById('theme-color-meta')?.setAttribute(
          'content',
          isDark ? '#141414' : '#FFFFFF'
        );
      };
    }
  };
}
