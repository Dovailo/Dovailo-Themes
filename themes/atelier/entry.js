import { createAtelierIconComponent } from './icons.js';
import { startAtelierIconSync } from './icon-sync.js';
import { syncAtelierMetaThemeColor } from './components/theme-toggle.js';
import { createAtelierAside } from './components/aside.js';
import { createAtelierMobileSubnav, createAtelierMobileTabbar } from './components/mobile-nav.js';
import { createAtelierHeaderExtra } from './components/header-extra.js';
import { startAtelierWriteSender } from './components/write-sender.js';
import {
  createAtelierUserMobileControls,
  createAtelierUserMobileList,
  createAtelierRoleMobileControls,
  createAtelierRoleMobileList
} from './components/mobile-admin.js';

export default function defineAtelierTheme(sdk) {
  const { watch } = sdk.vue;
  const AtelierIcon = createAtelierIconComponent(sdk.vue);

  const AtelierAside = createAtelierAside(sdk, AtelierIcon);
  const AtelierMobileSubnav = createAtelierMobileSubnav(sdk, AtelierIcon);
  const AtelierMobileTabbar = createAtelierMobileTabbar(sdk, AtelierIcon);
  const AtelierHeaderExtra = createAtelierHeaderExtra(sdk, AtelierIcon);
  const AtelierUserMobileControls = createAtelierUserMobileControls(sdk, AtelierIcon);
  const AtelierUserMobileList = createAtelierUserMobileList(sdk, AtelierIcon);
  const AtelierRoleMobileControls = createAtelierRoleMobileControls(sdk, AtelierIcon);
  const AtelierRoleMobileList = createAtelierRoleMobileList(sdk, AtelierIcon);

  return {
    setup() {
      const root = document.documentElement;
      root.classList.add('atelier-ready');

      const syncAsideAttr = (shown) => {
        const next = shown ? 'open' : 'closed';
        if (root.dataset.atAside !== next) {
          root.dataset.atAside = next;
        }
      };

      const syncRouteAttrs = () => {
        const route = sdk.router.currentRoute.value;
        const name = route?.meta?.name || route?.name || '';
        const hasSubnav = (
          name === 'email' || name === 'send' || name === 'draft' || name === 'trash' ||
          name === 'analysis' || name === 'user' || name === 'all-email' ||
          name === 'role' || name === 'reg-key' || name === 'sys-setting'
        ) ? 'true' : 'false';
        if (root.dataset.atSubnav !== hasSubnav) {
          root.dataset.atSubnav = hasSubnav;
        }
      };

      const stopDarkWatch = watch(
        () => Boolean(sdk.stores.ui.dark),
        (isDark) => {
          syncAtelierMetaThemeColor(isDark);
        },
        { immediate: true }
      );

      // Zero sidebar drawer on mobile & compact tablet (<= 1024px)
      const enforceNoMobileDrawer = () => {
        if (window.innerWidth <= 1024 && sdk.stores.ui.asideShow) {
          sdk.stores.ui.asideShow = false;
        }
        syncAsideAttr(Boolean(sdk.stores.ui.asideShow));
      };

      const stopAsideWatch = watch(
        () => sdk.stores.ui.asideShow,
        (shown) => {
          if (shown && window.innerWidth <= 1024) {
            sdk.stores.ui.asideShow = false;
            syncAsideAttr(false);
            return;
          }
          syncAsideAttr(Boolean(shown));
        },
        { immediate: true }
      );

      const stopRouteWatch = watch(
        () => sdk.router.currentRoute.value?.name,
        syncRouteAttrs,
        { immediate: true }
      );

      // Auto-dismiss mobile account Bottom Sheet right after selecting a mailbox
      const stopAccountWatch = watch(
        () => sdk.stores.account.currentAccountId,
        () => {
          if (window.innerWidth <= 767 && sdk.stores.ui.accountShow) {
            sdk.stores.ui.accountShow = false;
          }
        }
      );

      window.addEventListener('resize', enforceNoMobileDrawer, { passive: true });
      enforceNoMobileDrawer();

      const stopIconSync = startAtelierIconSync();
      const stopWriteSender = startAtelierWriteSender(sdk);

      return () => {
        stopIconSync();
        stopWriteSender();
        stopDarkWatch();
        stopAsideWatch();
        stopRouteWatch();
        stopAccountWatch();
        window.removeEventListener('resize', enforceNoMobileDrawer);
        root.classList.remove('atelier-ready');
        delete root.dataset.atAside;
        delete root.dataset.atSubnav;

        const meta = document.getElementById('theme-color-meta');
        if (meta) {
          meta.setAttribute('content', sdk.stores.ui.dark ? '#141414' : '#FFFFFF');
        }
      };
    },

    views: {
      aside: AtelierAside,
      'mobile-subnav': AtelierMobileSubnav,
      'mobile-tabbar': AtelierMobileTabbar,
      'user-mobile-controls': AtelierUserMobileControls,
      'user-mobile-list': AtelierUserMobileList,
      'role-mobile-controls': AtelierRoleMobileControls,
      'role-mobile-list': AtelierRoleMobileList
    },

    widgets: {
      'header-extra': AtelierHeaderExtra
    }
  };
}
