import {
  getPermittedManageRoutes,
  MAIL_SUB_ROUTE_SET,
  MANAGE_ROUTE_SET
} from './theme-toggle.js';

const sharedTabMemory = {
  lastMailRoute: 'email',
  lastManageRoute: ''
};

/**
 * Contextual top sub-tab bar for mobile & tablet (<= 1024px):
 * - In Mail tab: shows segmented switcher for Inbox / Sent / Drafts / Trash with sliding pill indicator
 * - In Manage tab: shows scrollable pill strip for Analytics / Users / All Mail / Roles / Invite Codes / System Settings
 */
export function createAtelierMobileSubnav(sdk, AtelierIcon) {
  const { h, defineComponent, computed, ref, reactive, watch, nextTick, onMounted, onBeforeUnmount } = sdk.vue;

  return defineComponent({
    name: 'AtelierMobileSubnav',
    setup() {
      const trackRef = ref(null);
      const itemRefs = new Map();
      const indicator = reactive({ left: 0, width: 0, visible: false });
      let resizeObserver = null;

      const activeName = computed(() => {
        const route = sdk.router.currentRoute.value;
        return route?.meta?.name || route?.name || '';
      });

      const sectionType = computed(() => {
        const name = activeName.value;
        if (MAIL_SUB_ROUTE_SET.has(name)) return 'mail';
        if (MANAGE_ROUTE_SET.has(name)) return 'manage';
        return '';
      });

      const items = computed(() => {
        void sdk.stores.user.user?.permKeys?.length;

        if (sectionType.value === 'mail') {
          const list = [
            {
              name: 'email',
              label: sdk.i18n.t('inbox'),
              icon: 'inbox',
              badge: sdk.stores.unread?.total || 0
            }
          ];
          if (sdk.utils.hasPerm('email:send')) {
            list.push(
              { name: 'send', label: sdk.i18n.t('sent'), icon: 'send' },
              { name: 'draft', label: sdk.i18n.t('drafts'), icon: 'draft' }
            );
          }
          list.push({ name: 'trash', label: sdk.i18n.t('trash'), icon: 'trash' });
          return list;
        }

        if (sectionType.value === 'manage') {
          return getPermittedManageRoutes(sdk).map(item => ({
            name: item.name,
            label: sdk.i18n.t(item.labelKey),
            icon: item.icon
          }));
        }

        return [];
      });

      function setItemRef(name, el) {
        if (el) itemRefs.set(name, el);
        else itemRefs.delete(name);
      }

      let resizeRaf = 0;

      function syncIndicator() {
        if (typeof window !== 'undefined' && window.innerWidth > 1024) {
          if (indicator.visible) indicator.visible = false;
          return;
        }
        const activeEl = itemRefs.get(activeName.value);
        if (!activeEl || !trackRef.value) {
          if (indicator.visible) indicator.visible = false;
          return;
        }
        const nextLeft = activeEl.offsetLeft;
        const nextWidth = activeEl.offsetWidth;
        const nextVisible = nextWidth > 0;
        if (indicator.left !== nextLeft) indicator.left = nextLeft;
        if (indicator.width !== nextWidth) indicator.width = nextWidth;
        if (indicator.visible !== nextVisible) indicator.visible = nextVisible;
      }

      function scheduleSyncIndicator() {
        if (resizeRaf) return;
        resizeRaf = requestAnimationFrame(() => {
          resizeRaf = 0;
          syncIndicator();
        });
      }

      function scrollActiveIntoView() {
        if (typeof window !== 'undefined' && window.innerWidth > 1024) return;
        const activeEl = itemRefs.get(activeName.value);
        if (activeEl && typeof activeEl.scrollIntoView === 'function') {
          activeEl.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
        }
      }

      function reobserve() {
        if (!resizeObserver) return;
        resizeObserver.disconnect();
        if (trackRef.value) {
          resizeObserver.observe(trackRef.value);
        }
      }

      onMounted(() => {
        nextTick(() => {
          syncIndicator();
          if (typeof ResizeObserver !== 'undefined') {
            resizeObserver = new ResizeObserver(scheduleSyncIndicator);
            reobserve();
          }
        });
        window.addEventListener('resize', scheduleSyncIndicator, { passive: true });
      });

      onBeforeUnmount(() => {
        if (resizeRaf) cancelAnimationFrame(resizeRaf);
        resizeObserver?.disconnect();
        window.removeEventListener('resize', scheduleSyncIndicator);
      });

      watch(
        () => [activeName.value, items.value.length, sdk.i18n.locale],
        () => {
          nextTick(() => {
            reobserve();
            syncIndicator();
            scrollActiveIntoView();
          });
        }
      );

      function go(name) {
        sdk.stores.ui.asideShow = false;
        if (name !== 'email' && name !== 'send') {
          sdk.stores.ui.accountShow = false;
        }
        if (MAIL_SUB_ROUTE_SET.has(name)) {
          sharedTabMemory.lastMailRoute = name;
        } else if (MANAGE_ROUTE_SET.has(name)) {
          sharedTabMemory.lastManageRoute = name;
        }
        if (sdk.router.currentRoute.value?.name !== name) {
          sdk.router.push({ name }).catch(() => {});
        }
      }

      return () => {
        if (items.value.length <= 1) return null;
        const isMail = sectionType.value === 'mail';

        return h(
          'nav',
          {
            class: ['at-mobile-subnav', isMail ? 'is-mail-segment' : 'is-manage-strip'],
            'aria-label': isMail ? 'Mailbox folders' : 'Management sections'
          },
          [
            h('div', { ref: trackRef, class: 'at-subnav-track' }, [
              indicator.visible
                ? h('div', {
                    class: 'at-subnav-slider',
                    style: {
                      width: `${indicator.width}px`,
                      transform: `translate3d(${indicator.left}px, 0, 0)`
                    },
                    'aria-hidden': 'true'
                  })
                : null,
              ...items.value.map(item => {
                const active = activeName.value === item.name;
                const badgeCount = Number(item.badge || 0);
                return h(
                  'button',
                  {
                    key: item.name,
                    ref: el => setItemRef(item.name, el),
                    type: 'button',
                    class: ['at-subnav-item', { 'is-active': active }],
                    'aria-current': active ? 'page' : undefined,
                    onClick: () => go(item.name)
                  },
                  [
                    !isMail
                      ? h(AtelierIcon, { name: active ? `${item.icon}-active` : item.icon, size: 15 })
                      : null,
                    h('span', { class: 'at-subnav-label' }, item.label),
                    badgeCount > 0
                      ? h('span', { class: 'at-subnav-count' }, badgeCount > 99 ? '99+' : String(badgeCount))
                      : null
                  ]
                );
              })
            ])
          ]
        );
      };
    }
  });
}

/**
 * Floating ceramic pill bottom tabbar for mobile & tablet (<= 1024px):
 * Houses all primary domains with zero sidebars:
 *   Mail (Inbox/Sent/Drafts/Trash) | Starred | [Manage] | Settings
 */
export function createAtelierMobileTabbar(sdk, AtelierIcon) {
  const { h, defineComponent, computed, ref, reactive, watch, nextTick, onMounted, onBeforeUnmount } = sdk.vue;

  return defineComponent({
    name: 'AtelierMobileTabbar',
    setup() {
      const dockRef = ref(null);
      const itemRefs = new Map();
      const pill = reactive({ left: 0, width: 0, visible: false });
      let resizeObserver = null;

      const routeMetaName = computed(() => {
        const route = sdk.router.currentRoute.value;
        return route?.meta?.name || route?.name || '';
      });

      const permittedManage = computed(() => getPermittedManageRoutes(sdk));
      const canManage = computed(() => permittedManage.value.length > 0);

      const tabs = computed(() => {
        const list = [
          { name: 'mail', label: sdk.i18n.t('tabMail'), icon: 'mail' },
          { name: 'star', label: sdk.i18n.t('tabStarred'), icon: 'star' }
        ];
        if (canManage.value) {
          list.push({ name: 'manage', label: sdk.i18n.t('manage'), icon: 'manage' });
        }
        list.push({ name: 'setting', label: sdk.i18n.t('tabSettings'), icon: 'settings' });
        return list;
      });

      const activeTab = computed(() => {
        const name = routeMetaName.value;
        if (MAIL_SUB_ROUTE_SET.has(name)) return 'mail';
        if (MANAGE_ROUTE_SET.has(name)) return 'manage';
        if (name === 'star') return 'star';
        if (name === 'setting') return 'setting';
        return 'mail';
      });

      const showTabbar = computed(() => routeMetaName.value !== 'content');

      watch(
        routeMetaName,
        name => {
          if (MAIL_SUB_ROUTE_SET.has(name)) {
            sharedTabMemory.lastMailRoute = name;
          } else if (MANAGE_ROUTE_SET.has(name)) {
            sharedTabMemory.lastManageRoute = name;
          }
        },
        { immediate: true }
      );

      function setTabRef(name, el) {
        if (el) itemRefs.set(name, el);
        else itemRefs.delete(name);
      }

      let resizeRaf = 0;

      function syncPill() {
        if (typeof window !== 'undefined' && window.innerWidth > 1024) {
          if (pill.visible) pill.visible = false;
          return;
        }
        const el = itemRefs.get(activeTab.value);
        if (!el || !dockRef.value) {
          if (pill.visible) pill.visible = false;
          return;
        }
        const nextLeft = el.offsetLeft;
        const nextWidth = el.offsetWidth;
        const nextVisible = nextWidth > 0;
        if (pill.left !== nextLeft) pill.left = nextLeft;
        if (pill.width !== nextWidth) pill.width = nextWidth;
        if (pill.visible !== nextVisible) pill.visible = nextVisible;
      }

      function scheduleSyncPill() {
        if (resizeRaf) return;
        resizeRaf = requestAnimationFrame(() => {
          resizeRaf = 0;
          syncPill();
        });
      }

      function reobserve() {
        if (!resizeObserver) return;
        resizeObserver.disconnect();
        if (dockRef.value) resizeObserver.observe(dockRef.value);
      }

      onMounted(() => {
        nextTick(() => {
          syncPill();
          if (typeof ResizeObserver !== 'undefined') {
            resizeObserver = new ResizeObserver(scheduleSyncPill);
            reobserve();
          }
        });
        window.addEventListener('resize', scheduleSyncPill, { passive: true });
      });

      onBeforeUnmount(() => {
        if (resizeRaf) cancelAnimationFrame(resizeRaf);
        resizeObserver?.disconnect();
        window.removeEventListener('resize', scheduleSyncPill);
      });

      watch(
        () => [activeTab.value, tabs.value.length, showTabbar.value, sdk.i18n.locale],
        () => {
          nextTick(() => {
            reobserve();
            syncPill();
          });
        }
      );

      function handleTap(tabName) {
        sdk.stores.ui.asideShow = false;
        sdk.stores.ui.accountShow = false;

        const currentRoute = routeMetaName.value;

        if (tabName === 'mail') {
          // If already on a secondary mail folder (sent/draft/trash), tapping Mail returns directly to Inbox
          let target = 'email';
          if (!MAIL_SUB_ROUTE_SET.has(currentRoute)) {
            const remembered = sharedTabMemory.lastMailRoute || 'email';
            if ((remembered === 'send' || remembered === 'draft') && !sdk.utils.hasPerm('email:send')) {
              target = 'email';
            } else {
              target = remembered;
            }
          }
          if (currentRoute !== target) {
            sdk.router.push({ name: target }).catch(() => {});
          }
          return;
        }

        if (tabName === 'manage') {
          const allowed = permittedManage.value;
          if (!allowed.length) return;
          const target = allowed.some(i => i.name === sharedTabMemory.lastManageRoute)
            ? sharedTabMemory.lastManageRoute
            : allowed[0].name;
          if (currentRoute !== target) {
            sdk.router.push({ name: target }).catch(() => {});
          }
          return;
        }

        if (currentRoute !== tabName) {
          sdk.router.push({ name: tabName }).catch(() => {});
        }
      }

      return () => {
        if (!showTabbar.value) return null;
        const unreadTotal = Number(sdk.stores.unread?.total || 0);

        return h('div', { class: 'at-mobile-tabbar-layer' }, [
          h('div', { class: 'at-mobile-tabbar-scrim', 'aria-hidden': 'true' }),
          h(
            'nav',
            {
              ref: dockRef,
              class: ['at-mobile-tabbar', `at-tabs-${tabs.value.length}`],
              'aria-label': 'Bottom navigation'
            },
            [
              pill.visible
                ? h('div', {
                    class: 'at-tabbar-pill',
                    style: {
                      width: `${pill.width}px`,
                      transform: `translate3d(${pill.left}px, 0, 0)`
                    },
                    'aria-hidden': 'true'
                  })
                : null,
              ...tabs.value.map(tab => {
                const active = activeTab.value === tab.name;
                return h(
                  'button',
                  {
                    key: tab.name,
                    ref: el => setTabRef(tab.name, el),
                    type: 'button',
                    class: ['at-tab-btn', { 'is-active': active }],
                    'aria-current': active ? 'page' : undefined,
                    onClick: () => handleTap(tab.name)
                  },
                  [
                    h('span', { class: 'at-tab-icon' }, [
                      h(AtelierIcon, {
                        name: active ? `${tab.icon}-active` : tab.icon,
                        size: 20
                      }),
                      tab.name === 'mail' && unreadTotal > 0
                        ? h('span', { class: 'at-tab-badge' }, unreadTotal > 99 ? '99+' : String(unreadTotal))
                        : null
                    ]),
                    h('span', { class: 'at-tab-label' }, tab.label)
                  ]
                );
              })
            ]
          )
        ]);
      };
    }
  });
}
