// Nordic Emerald — Dovailo 3B Dynamic ESM Theme Entry
// Receives the host SDK object (ctx) with Vue 3 runtime, stores, router, api, i18n, and utils.

export default function defineTheme(ctx) {
  const { h, defineComponent, computed } = ctx.vue;

  const HeaderThemePill = defineComponent({
    name: 'NordicEmeraldHeaderPill',
    setup() {
      const unreadTotal = computed(() => Number(ctx.stores.unread?.total || 0));
      const toggleDark = () => {
        const next = !ctx.stores.ui.dark;
        ctx.stores.ui.themeMode = next ? 'dark' : 'light';
        ctx.stores.ui.dark = next;
        document.documentElement.classList.toggle('dark', next);
      };

      return () => h(
        'button',
        {
          type: 'button',
          class: 'ne-theme-pill',
          title: 'Nordic Emerald Theme — 点击切换深浅模式',
          onClick: toggleDark
        },
        [
          h('span', { class: 'ne-theme-dot' }),
          h('span', unreadTotal.value > 0 ? `Emerald · ${unreadTotal.value}` : 'Emerald')
        ]
      );
    }
  });

  const LoginRibbon = defineComponent({
    name: 'NordicEmeraldLoginRibbon',
    setup() {
      return () => h('div', { class: 'ne-login-ribbon' }, 'Nordic Emerald · Custom ESM Theme');
    }
  });

  return {
    setup(sdk) {
      document.documentElement.setAttribute('data-ne-theme', sdk.theme.version);
      return () => {
        document.documentElement.removeAttribute('data-ne-theme');
      };
    },
    // You can also override full views here:
    // views: { layout, aside, header, login, email, content, star, trash, send, draft, '404' },
    widgets: {
      'header-extra': HeaderThemePill,
      'login-extra': LoginRibbon
    }
  };
}
