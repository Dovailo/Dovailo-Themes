// Wise UI — Standalone Dovailo 3B Dynamic ESM Theme
// Extracted from Dovailo wise_ui branch with zero host-side coupling.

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
  '--wise-mute'
];

const MAIL_ROUTES = new Set(['email', 'content', 'send', 'draft', 'star', 'trash']);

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
    document.getElementById('theme-color-meta')?.setAttribute('content', canvas);
  }
}

export default function defineWiseTheme(ctx) {
  const { watch, nextTick } = ctx.vue;

  return {
    setup() {
      const rootEl = document.documentElement;
      rootEl.setAttribute('data-ui-theme', 'wise');
      rootEl.setAttribute('data-theme-mobile-drawer', 'true');

      let animTimer = null;
      let titleEl = null;

      const syncRouteDecorations = () => {
        const route = ctx.router.currentRoute.value;
        const routeName = String(route?.meta?.name || route?.name || '');
        const isMail = MAIL_ROUTES.has(routeName);

        // Hide header compose button on non-mail pages in Wise desktop shell
        const writerBox = document.querySelector('.layout-header .writer-box');
        if (writerBox) {
          writerBox.classList.toggle('wise-hide-compose', !isMail);
        }

        // Sync portrait mobile large page title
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
          if (h1) h1.textContent = ctx.i18n.t(titleKey);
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
        // Force reflow to restart animation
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
          syncRouteDecorations();
          triggerViewEnterAnim();
        },
        { immediate: true }
      );

      return () => {
        stopPaletteWatch();
        stopRouteWatch();
        if (animTimer) {
          clearTimeout(animTimer);
          animTimer = null;
        }
        if (titleEl && titleEl.isConnected) {
          titleEl.remove();
        }
        titleEl = null;

        document.querySelectorAll('.wise-hide-compose').forEach((el) => {
          el.classList.remove('wise-hide-compose');
        });
        document.querySelectorAll('.wise-view-entering').forEach((el) => {
          el.classList.remove('wise-view-entering');
        });

        rootEl.removeAttribute('data-ui-theme');
        rootEl.removeAttribute('data-theme-mobile-drawer');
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
