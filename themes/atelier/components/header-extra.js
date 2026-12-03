import { toggleAtelierDarkMode } from './theme-toggle.js';

/**
 * Header toolbar widget (`header-extra`):
 * - Mobile quick mailbox switcher pill (opens Bottom Sheet, zero sidebar!)
 * - Clean 1-click Light/Dark radial View Transition button
 */
export function createAtelierHeaderExtra(sdk, AtelierIcon) {
  const { h, defineComponent, computed } = sdk.vue;

  return defineComponent({
    name: 'AtelierHeaderExtra',
    setup() {
      const isDark = computed(() => Boolean(sdk.stores.ui.dark));

      const showMobileAccountPill = computed(() => {
        void sdk.stores.user.user?.permKeys?.length;
        const routeName = sdk.router.currentRoute.value?.meta?.name || '';
        const isMailRoute = routeName === 'email' || routeName === 'send';
        return (
          isMailRoute &&
          sdk.stores.setting.settings?.manyEmail === 0 &&
          sdk.utils.hasPerm('account:query')
        );
      });

      const currentAccountLabel = computed(() => {
        const email =
          sdk.stores.account.currentAccount?.email ||
          sdk.stores.user.user?.email ||
          '';
        if (!email) return sdk.i18n.t('account');
        const prefix = email.split('@')[0];
        return prefix.length > 10 ? `${prefix.slice(0, 9)}…` : prefix;
      });

      function toggleAccountSheet() {
        sdk.stores.ui.accountShow = !sdk.stores.ui.accountShow;
      }

      return () =>
        h('div', { class: 'at-header-extra' }, [
          showMobileAccountPill.value
            ? h(
                'button',
                {
                  type: 'button',
                  class: [
                    'at-header-account-pill',
                    { 'is-open': Boolean(sdk.stores.ui.accountShow) }
                  ],
                  title: sdk.stores.account.currentAccount?.email || sdk.i18n.t('account'),
                  'aria-label': sdk.i18n.t('account'),
                  onClick: toggleAccountSheet
                },
                [
                  h(AtelierIcon, { name: 'at-sign', size: 14 }),
                  h('span', { class: 'at-header-account-name' }, currentAccountLabel.value),
                  h(AtelierIcon, { name: 'chevron-down', size: 13 })
                ]
              )
            : null,
          h(
            'button',
            {
              type: 'button',
              class: 'at-header-icon-btn at-header-theme-btn',
              title: isDark.value ? sdk.i18n.t('lightTheme') : sdk.i18n.t('darkTheme'),
              'aria-label': isDark.value ? sdk.i18n.t('lightTheme') : sdk.i18n.t('darkTheme'),
              onClick: (e) => toggleAtelierDarkMode(sdk, e)
            },
            [h(AtelierIcon, { name: isDark.value ? 'sun' : 'moon', size: 17 })]
          )
        ]);
    }
  });
}
