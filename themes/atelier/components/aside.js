import { getPermittedManageRoutes } from './theme-toggle.js';

export function createAtelierAside(sdk, AtelierIcon) {
  const { h, defineComponent, computed, ref } = sdk.vue;

  return defineComponent({
    name: 'AtelierAside',
    setup() {
      const logoFailed = ref(false);

      const activeName = computed(() => {
        const route = sdk.router.currentRoute.value;
        const metaName = route?.meta?.name || route?.name || '';
        if (metaName === 'content') {
          const mailbox = route?.params?.mailbox;
          if (mailbox === 'sent') return 'send';
          if (mailbox === 'starred') return 'star';
          if (mailbox === 'trash') return 'trash';
          if (mailbox === 'all-mail') return 'all-email';
          return 'email';
        }
        return metaName;
      });

      const canSend = computed(() => {
        void sdk.stores.user.user?.permKeys?.length;
        return sdk.utils.hasPerm('email:send');
      });

      // Keep exact same item order as built-in Aside so /system-settings protectAdmin fallback causes zero layout shift
      const mailItems = computed(() => {
        const items = [
          {
            name: 'email',
            label: sdk.i18n.t('inbox'),
            icon: 'inbox',
            badge: sdk.stores.unread?.total || 0
          }
        ];
        if (canSend.value) {
          items.push(
            { name: 'send', label: sdk.i18n.t('sent'), icon: 'send' },
            { name: 'draft', label: sdk.i18n.t('drafts'), icon: 'draft' }
          );
        }
        items.push(
          { name: 'star', label: sdk.i18n.t('starred'), icon: 'star' },
          { name: 'trash', label: sdk.i18n.t('trash'), icon: 'trash' },
          { name: 'setting', label: sdk.i18n.t('settings'), icon: 'settings' }
        );
        return items;
      });

      const manageItems = computed(() =>
        getPermittedManageRoutes(sdk).map(item => ({
          name: item.name,
          label: sdk.i18n.t(item.labelKey),
          icon: item.icon
        }))
      );

      const siteTitle = computed(() => sdk.stores.setting.settings?.title || 'Dovailo');

      function navigate(name) {
        if (window.innerWidth <= 1024) {
          sdk.stores.ui.asideShow = false;
        }
        if (!['email', 'send', 'content'].includes(name)) {
          sdk.stores.ui.accountShow = false;
        }
        if (sdk.router.currentRoute.value?.name !== name) {
          sdk.router.push({ name }).catch(() => {});
        }
      }

      function openCompose() {
        if (window.innerWidth <= 1024) {
          sdk.stores.ui.asideShow = false;
        }
        sdk.stores.ui.writerRef?.open?.();
      }

      function renderNavItem(item) {
        const active = activeName.value === item.name;
        const iconName = active ? `${item.icon}-active` : item.icon;
        const badgeCount = Number(item.badge || 0);

        return h(
          'button',
          {
            key: item.name,
            type: 'button',
            class: ['at-nav-item', { 'is-active': active }],
            'aria-current': active ? 'page' : undefined,
            onClick: () => navigate(item.name)
          },
          [
            h('span', { class: 'at-nav-indicator', 'aria-hidden': 'true' }),
            h('span', { class: 'at-nav-icon' }, [
              h(AtelierIcon, { name: iconName, size: 18 })
            ]),
            h('span', { class: 'at-nav-label' }, item.label),
            badgeCount > 0
              ? h(
                  'span',
                  {
                    class: 'at-nav-badge',
                    title: sdk.i18n.t('unreadMails', { count: badgeCount })
                  },
                  badgeCount > 99 ? '99+' : String(badgeCount)
                )
              : null
          ]
        );
      }

      return () =>
        h('aside', { class: 'at-aside', 'aria-label': 'Primary sidebar' }, [
          // Brand header
          h('div', { class: 'at-brand', onClick: () => navigate('email') }, [
            h('div', { class: 'at-brand-mark' }, [
              !logoFailed.value
                ? h('img', {
                    class: 'at-brand-logo',
                    src: '/mail.png',
                    alt: siteTitle.value,
                    onError: () => {
                      logoFailed.value = true;
                    }
                  })
                : h(AtelierIcon, { name: 'mail-active', size: 19 })
            ]),
            h('div', { class: 'at-brand-copy' }, [
              h('span', { class: 'at-brand-title' }, siteTitle.value)
            ])
          ]),

          // Compose CTA
          canSend.value
            ? h('div', { class: 'at-compose-wrap' }, [
                h(
                  'button',
                  {
                    type: 'button',
                    class: 'at-compose-btn',
                    onClick: openCompose
                  },
                  [
                    h(AtelierIcon, { name: 'compose', size: 17 }),
                    h('span', null, sdk.i18n.t('compose'))
                  ]
                )
              ])
            : null,

          // Scrollable nav lists
          h('div', { class: 'at-aside-scroll' }, [
            h('div', { class: 'at-nav-group' }, mailItems.value.map(renderNavItem)),
            manageItems.value.length > 0
              ? h('div', { class: 'at-nav-group at-nav-manage' }, [
                  h('div', { class: 'at-nav-section-title' }, sdk.i18n.t('manage')),
                  ...manageItems.value.map(renderNavItem)
                ])
              : null
          ])
        ]);
    }
  });
}
