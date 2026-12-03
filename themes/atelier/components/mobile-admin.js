/**
 * Mobile card controls & lists for Admin Views (`user` & `role`):
 * Replaces cramped mobile tables with refined Atelier paper cards & quick filter chips.
 */

export function createAtelierUserMobileControls(sdk, AtelierIcon) {
  const { h, defineComponent, computed } = sdk.vue;

  return defineComponent({
    name: 'AtelierUserMobileControls',
    props: {
      params: { type: Object, required: true },
      onSearch: { type: Function, default: null },
      onOpenAdd: { type: Function, default: null },
      onChangeTimeSort: { type: Function, default: null }
    },
    setup(props) {
      const statusChips = computed(() => [
        { value: -1, label: sdk.i18n.t('all') },
        { value: 0, label: sdk.i18n.t('active') },
        { value: 1, label: sdk.i18n.t('banned') },
        { value: -2, label: sdk.i18n.t('deleted') }
      ]);

      function selectStatus(val) {
        if (props.params) {
          props.params.status = val;
          props.onSearch?.();
        }
      }

      return () =>
        h('div', { class: 'at-mobile-admin-controls' }, [
          h('div', { class: 'at-mobile-search-row' }, [
            h('div', { class: 'at-mobile-search-box' }, [
              h(AtelierIcon, { name: 'search', size: 16 }),
              h('input', {
                type: 'search',
                class: 'at-mobile-search-input',
                value: props.params?.email || '',
                placeholder: sdk.i18n.t('searchByEmail'),
                onInput: e => {
                  if (props.params) props.params.email = e.target.value;
                },
                onKeyup: e => {
                  if (e.key === 'Enter') props.onSearch?.();
                }
              }),
              props.params?.email
                ? h(
                    'button',
                    {
                      type: 'button',
                      class: 'at-mobile-clear-btn',
                      'aria-label': sdk.i18n.t('clear'),
                      onClick: () => {
                        props.params.email = '';
                        props.onSearch?.();
                      }
                    },
                    [h(AtelierIcon, { name: 'close', size: 14 })]
                  )
                : null
            ]),
            h(
              'button',
              {
                type: 'button',
                class: 'at-mobile-icon-btn',
                title: sdk.i18n.t('search'),
                'aria-label': sdk.i18n.t('search'),
                onClick: () => props.onSearch?.()
              },
              [h(AtelierIcon, { name: 'search', size: 17 })]
            ),
            h(
              'button',
              {
                type: 'button',
                class: 'at-mobile-icon-btn',
                title: sdk.i18n.t('order'),
                'aria-label': sdk.i18n.t('order'),
                onClick: () => props.onChangeTimeSort?.()
              },
              [
                h(AtelierIcon, {
                  name: props.params?.timeSort === 1 ? 'sort-desc' : 'sort-asc',
                  size: 17
                })
              ]
            ),
            h(
              'button',
              {
                type: 'button',
                class: 'at-mobile-primary-icon-btn',
                title: sdk.i18n.t('addUser'),
                'aria-label': sdk.i18n.t('addUser'),
                onClick: () => props.onOpenAdd?.()
              },
              [h(AtelierIcon, { name: 'plus', size: 17 })]
            )
          ]),
          h(
            'div',
            { class: 'at-filter-chips', role: 'tablist' },
            statusChips.value.map(chip =>
              h(
                'button',
                {
                  key: chip.value,
                  type: 'button',
                  class: ['at-filter-chip', { 'is-active': props.params?.status === chip.value }],
                  onClick: () => selectStatus(chip.value)
                },
                chip.label
              )
            )
          )
        ]);
    }
  });
}

export function createAtelierUserMobileList(sdk, AtelierIcon) {
  const { h, defineComponent } = sdk.vue;
  const { ElDropdown, ElDropdownMenu, ElDropdownItem } = sdk.components;

  function statusMeta(row) {
    if (row.isDel === 1) return { tone: 'muted', text: sdk.i18n.t('deleted') };
    if (row.status === 1) return { tone: 'danger', text: sdk.i18n.t('banned') };
    return { tone: 'success', text: sdk.i18n.t('active') };
  }

  return defineComponent({
    name: 'AtelierUserMobileList',
    props: {
      users: { type: Array, default: () => [] },
      currentUserType: { type: [Number, String], default: 1 },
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
      return () => {
        const rows = Array.isArray(props.users) ? props.users : [];
        if (!rows.length) {
          return h('div', { class: 'at-mobile-empty' }, [
            h(AtelierIcon, { name: 'users', size: 28 }),
            h('span', null, sdk.i18n.t('noMessagesFound'))
          ]);
        }

        return h(
          'div',
          { class: 'at-mobile-card-list' },
          rows.map(row => {
            const st = statusMeta(row);
            const initial = String(row.email || '?').charAt(0).toUpperCase();
            const roleLabel = props.toRoleName ? props.toRoleName(row.type) : '';
            const lockedAdmin = row.type === 0 && props.currentUserType !== 0;

            return h('article', { key: row.userId || row.email, class: 'at-admin-card' }, [
              h('div', { class: 'at-admin-card-head' }, [
                h('div', { class: 'at-admin-avatar' }, initial),
                h('div', { class: 'at-admin-identity' }, [
                  h('div', { class: 'at-admin-title', title: row.email }, row.email),
                  h('div', { class: 'at-admin-badges' }, [
                    h('span', { class: ['at-pill-tag', `is-${st.tone}`] }, st.text),
                    roleLabel ? h('span', { class: 'at-pill-tag is-neutral' }, roleLabel) : null
                  ])
                ]),
                lockedAdmin
                  ? h(
                      'button',
                      { type: 'button', class: 'at-card-more-btn is-disabled', disabled: true },
                      [h(AtelierIcon, { name: 'more-horizontal', size: 18 })]
                    )
                  : h(
                      ElDropdown,
                      { trigger: 'click', placement: 'bottom-end' },
                      {
                        default: () =>
                          h(
                            'button',
                            {
                              type: 'button',
                              class: 'at-card-more-btn',
                              'aria-label': sdk.i18n.t('action')
                            },
                            [h(AtelierIcon, { name: 'more-horizontal', size: 18 })]
                          ),
                        dropdown: () =>
                          h(ElDropdownMenu, null, () => {
                            const items = [
                              h(
                                ElDropdownItem,
                                { onClick: () => props.onOpenSetPwd?.(row) },
                                () => sdk.i18n.t('chgPwd')
                              ),
                              h(
                                ElDropdownItem,
                                { onClick: () => props.onOpenSetType?.(row) },
                                () => sdk.i18n.t('perm')
                              )
                            ];
                            if (row.type !== 0) {
                              if (row.isDel !== 1) {
                                items.push(
                                  h(
                                    ElDropdownItem,
                                    { onClick: () => props.onSetStatus?.(row) },
                                    () => (props.setStatusName ? props.setStatusName(row) : sdk.i18n.t('btnBan'))
                                  )
                                );
                              } else {
                                items.push(
                                  h(
                                    ElDropdownItem,
                                    { onClick: () => props.onRestore?.(row) },
                                    () => sdk.i18n.t('restore')
                                  )
                                );
                              }
                            }
                            items.push(
                              h(
                                ElDropdownItem,
                                { onClick: () => props.onOpenAccountList?.(row.userId) },
                                () => sdk.i18n.t('account')
                              ),
                              h(
                                ElDropdownItem,
                                { onClick: () => props.onOpenDetails?.(row) },
                                () => sdk.i18n.t('details')
                              )
                            );
                            return items;
                          })
                      }
                    )
              ]),
              h('div', { class: 'at-admin-metrics' }, [
                h('div', { class: 'at-metric-cell' }, [
                  h('span', { class: 'at-metric-label' }, sdk.i18n.t('tabReceived')),
                  h('span', { class: 'at-metric-val' }, String(row.receiveEmailCount ?? 0))
                ]),
                h('div', { class: 'at-metric-cell' }, [
                  h('span', { class: 'at-metric-label' }, sdk.i18n.t('tabSent')),
                  h('span', { class: 'at-metric-val' }, String(row.sendEmailCount ?? 0))
                ]),
                h('div', { class: 'at-metric-cell' }, [
                  h('span', { class: 'at-metric-label' }, sdk.i18n.t('tabMailboxes')),
                  h('span', { class: 'at-metric-val' }, String(row.accountCount ?? 0))
                ])
              ])
            ]);
          })
        );
      };
    }
  });
}

export function createAtelierRoleMobileControls(sdk, AtelierIcon) {
  const { h, defineComponent } = sdk.vue;

  return defineComponent({
    name: 'AtelierRoleMobileControls',
    props: {
      onOpenAddRole: { type: Function, default: null }
    },
    setup(props) {
      return () =>
        h('div', { class: 'at-mobile-admin-controls at-role-controls' }, [
          h('div', { class: 'at-role-controls-copy' }, [
            h(AtelierIcon, { name: 'role', size: 17 }),
            h('span', null, sdk.i18n.t('permissions'))
          ]),
          h(
            'button',
            {
              type: 'button',
              class: 'at-mobile-primary-pill',
              onClick: () => props.onOpenAddRole?.()
            },
            [
              h(AtelierIcon, { name: 'plus', size: 15 }),
              h('span', null, sdk.i18n.t('addRoleTitle'))
            ]
          )
        ]);
    }
  });
}

export function createAtelierRoleMobileList(sdk, AtelierIcon) {
  const { h, defineComponent } = sdk.vue;
  const { ElDropdown, ElDropdownMenu, ElDropdownItem } = sdk.components;

  return defineComponent({
    name: 'AtelierRoleMobileList',
    props: {
      roles: { type: Array, default: () => [] },
      onOpenRoleSet: { type: Function, default: null },
      onSetDef: { type: Function, default: null },
      onDelRole: { type: Function, default: null }
    },
    setup(props) {
      return () => {
        const list = Array.isArray(props.roles) ? props.roles : [];
        if (!list.length) {
          return h('div', { class: 'at-mobile-empty' }, [
            h(AtelierIcon, { name: 'role', size: 28 }),
            h('span', null, sdk.i18n.t('noMessagesFound'))
          ]);
        }

        return h(
          'div',
          { class: 'at-mobile-card-list' },
          list.map(row =>
            h('article', { key: row.roleId || row.name, class: 'at-admin-card at-role-card' }, [
              h('div', { class: 'at-admin-card-head' }, [
                h('div', { class: 'at-admin-avatar is-role' }, [
                  h(AtelierIcon, { name: 'role', size: 17 })
                ]),
                h('div', { class: 'at-admin-identity' }, [
                  h('div', { class: 'at-admin-title-row' }, [
                    h('span', { class: 'at-admin-title' }, row.name),
                    row.isDefault
                      ? h('span', { class: 'at-pill-tag is-accent' }, sdk.i18n.t('default'))
                      : null,
                    h('span', { class: 'at-pill-tag is-neutral' }, `#${row.sort ?? 0}`)
                  ]),
                  row.description
                    ? h('div', { class: 'at-admin-desc' }, row.description)
                    : null
                ]),
                h(
                  ElDropdown,
                  { trigger: 'click', placement: 'bottom-end' },
                  {
                    default: () =>
                      h(
                        'button',
                        {
                          type: 'button',
                          class: 'at-card-more-btn',
                          'aria-label': sdk.i18n.t('action')
                        },
                        [h(AtelierIcon, { name: 'more-horizontal', size: 18 })]
                      ),
                    dropdown: () =>
                      h(ElDropdownMenu, null, () => [
                        h(
                          ElDropdownItem,
                          { onClick: () => props.onOpenRoleSet?.(row) },
                          () => sdk.i18n.t('change')
                        ),
                        h(
                          ElDropdownItem,
                          { onClick: () => props.onSetDef?.(row) },
                          () => sdk.i18n.t('default')
                        ),
                        h(
                          ElDropdownItem,
                          { onClick: () => props.onDelRole?.(row) },
                          () => sdk.i18n.t('delete')
                        )
                      ])
                  }
                )
              ])
            ])
          )
        );
      };
    }
  });
}
