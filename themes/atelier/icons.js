/**
 * AtelierIcon — Unified 24×24 geometric icon library (1.75px rounded stroke)
 * Used across both custom Atelier slots (Web & Mobile) and DOM icon unification.
 */

const STROKE = 'fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"';

export const ATELIER_ICONS = {
  // Primary Mail & Navigation
  inbox: `<g ${STROKE}><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 13h4.5l1.8 2.2a1 1 0 0 0 .78.38h3.84a1 1 0 0 0 .78-.38L16.5 13H21"/></g>`,
  'inbox-active': `<path fill="currentColor" fill-opacity="0.14" d="M3 13h4.5l1.8 2.2a1 1 0 0 0 .78.38h3.84a1 1 0 0 0 .78-.38L16.5 13H21v3a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z"/><g ${STROKE}><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 13h4.5l1.8 2.2a1 1 0 0 0 .78.38h3.84a1 1 0 0 0 .78-.38L16.5 13H21"/></g>`,

  mail: `<g ${STROKE}><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4.2 7.2L12 12.6l7.8-5.4"/></g>`,
  'mail-active': `<rect x="3" y="5" width="18" height="14" rx="3" fill="currentColor" fill-opacity="0.14"/><g ${STROKE}><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4.2 7.2L12 12.6l7.8-5.4"/></g>`,

  'mail-open': `<g ${STROKE}><path d="M3.5 9.6a2 2 0 0 1 .92-1.68l6.5-4.15a2 2 0 0 1 2.16 0l6.5 4.15a2 2 0 0 1 .92 1.68v8.4a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18z"/><path d="M4 9.5l8 5 8-5"/></g>`,
  'mail-plus': `<g ${STROKE}><path d="M21 12.5V16a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3h7"/><path d="M4.2 7.2L12 12.5l3.5-2.4"/><path d="M18.5 3.5v5M16 6h5"/></g>`,
  'mail-x': `<g ${STROKE}><path d="M21 12.5V16a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3h7"/><path d="M4.2 7.2L12 12.5l3-2.1"/><path d="M16.5 4.5l4 4m0-4l-4 4"/></g>`,

  compose: `<g ${STROKE}><path d="M12 4.5H6.5A2.5 2.5 0 0 0 4 7v10.5A2.5 2.5 0 0 0 6.5 20H17a2.5 2.5 0 0 0 2.5-2.5V12"/><path d="M18.2 3.8a2.12 2.12 0 0 1 3 3L12.5 15.5l-4 1 1-4z"/></g>`,

  send: `<g ${STROKE}><path d="M20.6 4.1L10.8 13.9"/><path d="M20.6 4.1L14.2 20.3a.55.55 0 0 1-1.02.02l-2.6-6.2-6.2-2.6a.55.55 0 0 1 .02-1.02z"/></g>`,
  'send-active': `<path fill="currentColor" fill-opacity="0.14" d="M20.6 4.1L14.2 20.3a.55.55 0 0 1-1.02.02l-2.6-6.2-6.2-2.6a.55.55 0 0 1 .02-1.02z"/><g ${STROKE}><path d="M20.6 4.1L10.8 13.9"/><path d="M20.6 4.1L14.2 20.3a.55.55 0 0 1-1.02.02l-2.6-6.2-6.2-2.6a.55.55 0 0 1 .02-1.02z"/></g>`,

  draft: `<g ${STROKE}><path d="M14.5 3.5H7.5A2.5 2.5 0 0 0 5 6v12a2.5 2.5 0 0 0 2.5 2.5h9A2.5 2.5 0 0 0 19 18V8z"/><path d="M14 3.5V8.5h5"/><path d="M8.8 12.5h6.4M8.8 16h4.2"/></g>`,
  'draft-active': `<path fill="currentColor" fill-opacity="0.14" d="M14.5 3.5H7.5A2.5 2.5 0 0 0 5 6v12a2.5 2.5 0 0 0 2.5 2.5h9A2.5 2.5 0 0 0 19 18V8z"/><g ${STROKE}><path d="M14.5 3.5H7.5A2.5 2.5 0 0 0 5 6v12a2.5 2.5 0 0 0 2.5 2.5h9A2.5 2.5 0 0 0 19 18V8z"/><path d="M14 3.5V8.5h5"/><path d="M8.8 12.5h6.4M8.8 16h4.2"/></g>`,

  star: `<g ${STROKE}><path d="M12 3.4l2.45 4.96 5.47.8-3.96 3.86.94 5.45L12 15.9l-4.9 2.57.94-5.45-3.96-3.86 5.47-.8z"/></g>`,
  'star-active': `<path fill="currentColor" fill-opacity="0.16" d="M12 3.4l2.45 4.96 5.47.8-3.96 3.86.94 5.45L12 15.9l-4.9 2.57.94-5.45-3.96-3.86 5.47-.8z"/><g ${STROKE}><path d="M12 3.4l2.45 4.96 5.47.8-3.96 3.86.94 5.45L12 15.9l-4.9 2.57.94-5.45-3.96-3.86 5.47-.8z"/></g>`,
  'star-filled': `<path fill="var(--at-star, #D98218)" stroke="var(--at-star, #D98218)" stroke-width="1.5" stroke-linejoin="round" d="M12 3.4l2.45 4.96 5.47.8-3.96 3.86.94 5.45L12 15.9l-4.9 2.57.94-5.45-3.96-3.86 5.47-.8z"/>`,

  trash: `<g ${STROKE}><path d="M4.5 6.5h15"/><path d="M9.2 6.5V4.8a1.3 1.3 0 0 1 1.3-1.3h3a1.3 1.3 0 0 1 1.3 1.3v1.7"/><path d="M6.5 6.5l.8 11.4a2.2 2.2 0 0 0 2.2 2.1h5a2.2 2.2 0 0 0 2.2-2.1l.8-11.4"/><path d="M10.2 10.8v5.2M13.8 10.8v5.2"/></g>`,
  'trash-active': `<path fill="currentColor" fill-opacity="0.14" d="M6.5 6.5l.8 11.4a2.2 2.2 0 0 0 2.2 2.1h5a2.2 2.2 0 0 0 2.2-2.1l.8-11.4z"/><g ${STROKE}><path d="M4.5 6.5h15"/><path d="M9.2 6.5V4.8a1.3 1.3 0 0 1 1.3-1.3h3a1.3 1.3 0 0 1 1.3 1.3v1.7"/><path d="M6.5 6.5l.8 11.4a2.2 2.2 0 0 0 2.2 2.1h5a2.2 2.2 0 0 0 2.2-2.1l.8-11.4"/><path d="M10.2 10.8v5.2M13.8 10.8v5.2"/></g>`,

  settings: `<g ${STROKE}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 .92-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51.92H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></g>`,
  'settings-active': `<circle cx="12" cy="12" r="3" fill="currentColor" fill-opacity="0.18"/><g ${STROKE}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 .92-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51.92H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></g>`,

  // Manage & Admin Navigation
  manage: `<g ${STROKE}><rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/></g>`,
  'manage-active': `<rect x="3.5" y="3.5" width="7" height="7" rx="2" fill="currentColor" fill-opacity="0.16"/><rect x="13.5" y="13.5" width="7" height="7" rx="2" fill="currentColor" fill-opacity="0.16"/><g ${STROKE}><rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/></g>`,

  analytics: `<g ${STROKE}><path d="M12 3.5A8.5 8.5 0 1 0 20.5 12H12z"/><path d="M15 3.8A8.5 8.5 0 0 1 20.2 9H15z"/></g>`,
  'analytics-active': `<path fill="currentColor" fill-opacity="0.16" d="M12 3.5A8.5 8.5 0 1 0 20.5 12H12z"/><g ${STROKE}><path d="M12 3.5A8.5 8.5 0 1 0 20.5 12H12z"/><path d="M15 3.8A8.5 8.5 0 0 1 20.2 9H15z"/></g>`,

  users: `<g ${STROKE}><circle cx="9.5" cy="8" r="3.2"/><path d="M3.5 19.5c0-3.2 2.7-5.5 6-5.5s6 2.3 6 5.5"/><path d="M16.2 5.4a2.8 2.8 0 0 1 0 5.2M20.5 19.5c0-2.4-1.5-4.3-3.8-5"/></g>`,
  'users-active': `<circle cx="9.5" cy="8" r="3.2" fill="currentColor" fill-opacity="0.16"/><g ${STROKE}><circle cx="9.5" cy="8" r="3.2"/><path d="M3.5 19.5c0-3.2 2.7-5.5 6-5.5s6 2.3 6 5.5"/><path d="M16.2 5.4a2.8 2.8 0 0 1 0 5.2M20.5 19.5c0-2.4-1.5-4.3-3.8-5"/></g>`,

  user: `<g ${STROKE}><circle cx="12" cy="8" r="3.6"/><path d="M4.8 19.8c0-3.6 3.2-6 7.2-6s7.2 2.4 7.2 6"/></g>`,
  'user-plus': `<g ${STROKE}><circle cx="9.5" cy="8" r="3.3"/><path d="M3.5 19.5c0-3.2 2.7-5.4 6-5.4s6 2.2 6 5.4"/><path d="M18.5 9v5M16 11.5h5"/></g>`,

  'all-mail': `<g ${STROKE}><rect x="3.5" y="7" width="17" height="12.5" rx="2.5"/><path d="M4.5 9l7.5 4.8L19.5 9"/><path d="M6.5 4h11"/></g>`,
  'all-mail-active': `<rect x="3.5" y="7" width="17" height="12.5" rx="2.5" fill="currentColor" fill-opacity="0.14"/><g ${STROKE}><rect x="3.5" y="7" width="17" height="12.5" rx="2.5"/><path d="M4.5 9l7.5 4.8L19.5 9"/><path d="M6.5 4h11"/></g>`,

  role: `<g ${STROKE}><path d="M12 3.2l7 2.8v5.5c0 4.5-3 7.8-7 9.3-4-1.5-7-4.8-7-9.3V6z"/><path d="M9.5 12l1.8 1.8 3.6-3.8"/></g>`,
  'role-active': `<path fill="currentColor" fill-opacity="0.14" d="M12 3.2l7 2.8v5.5c0 4.5-3 7.8-7 9.3-4-1.5-7-4.8-7-9.3V6z"/><g ${STROKE}><path d="M12 3.2l7 2.8v5.5c0 4.5-3 7.8-7 9.3-4-1.5-7-4.8-7-9.3V6z"/><path d="M9.5 12l1.8 1.8 3.6-3.8"/></g>`,

  key: `<g ${STROKE}><circle cx="8.5" cy="14.5" r="4"/><path d="M11.5 11.5l7.5-7.5M16 7l2.5 2.5M18.5 4.5l2 2"/></g>`,
  'key-active': `<circle cx="8.5" cy="14.5" r="4" fill="currentColor" fill-opacity="0.16"/><g ${STROKE}><circle cx="8.5" cy="14.5" r="4"/><path d="M11.5 11.5l7.5-7.5M16 7l2.5 2.5M18.5 4.5l2 2"/></g>`,

  'sys-setting': `<g ${STROKE}><path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.2" fill="var(--el-bg-color, #FDFCFA)"/><circle cx="15" cy="17" r="2.2" fill="var(--el-bg-color, #FDFCFA)"/></g>`,
  'sys-setting-active': `<g ${STROKE}><path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.2" fill="currentColor"/><circle cx="15" cy="17" r="2.2" fill="currentColor"/></g>`,

  // Actions & Controls
  search: `<g ${STROKE}><circle cx="11" cy="11" r="6.8"/><path d="M20 20l-4.2-4.2"/></g>`,
  plus: `<g ${STROKE}><path d="M12 5v14M5 12h14"/></g>`,
  close: `<g ${STROKE}><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></g>`,
  refresh: `<g ${STROKE}><path d="M20 12a8 8 0 1 1-2.34-5.66L20 8.5"/><path d="M20 4.5v4h-4"/></g>`,
  copy: `<g ${STROKE}><rect x="9" y="9" width="11" height="11" rx="2.2"/><path d="M6 15H5.5A1.5 1.5 0 0 1 4 13.5v-8A1.5 1.5 0 0 1 5.5 4h8A1.5 1.5 0 0 1 15 5.5V6"/></g>`,
  edit: `<g ${STROKE}><path d="M15.8 4.2a2.1 2.1 0 0 1 3 3L8.6 17.4l-4.1 1.1 1.1-4.1z"/><path d="M13.5 6.5l3 3"/></g>`,
  reply: `<g ${STROKE}><path d="M9.5 7.5L4.5 12l5 4.5"/><path d="M5 12h9.5a5 5 0 0 1 5 5v1.5"/></g>`,
  forward: `<g ${STROKE}><path d="M14.5 7.5l5 4.5-5 4.5"/><path d="M19 12H9.5a5 5 0 0 0-5 5v1.5"/></g>`,
  undo: `<g ${STROKE}><path d="M8.5 7.5L4.5 11.5l4 4"/><path d="M5 11.5h9.5a4.5 4.5 0 1 1 0 9H12"/></g>`,
  download: `<g ${STROKE}><path d="M12 4.5v10.5M8 11.5l4 4 4-4"/><path d="M4.5 17.5v1a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-1"/></g>`,
  upload: `<g ${STROKE}><path d="M12 15.5V5M8 8.5l4-4 4 4"/><path d="M4.5 17.5v1a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-1"/></g>`,
  paperclip: `<g ${STROKE}><path d="M18.2 11.2l-6.9 6.9a4.5 4.5 0 0 1-6.36-6.36l7.6-7.6a3 3 0 0 1 4.24 4.24l-7.6 7.6a1.5 1.5 0 1 1-2.12-2.12l6.8-6.8"/></g>`,
  eraser: `<g ${STROKE}><path d="M19.5 19.5H10"/><path d="M6.3 18.8l-2.6-2.6a2 2 0 0 1 0-2.83l8.6-8.6a2 2 0 0 1 2.83 0l4.6 4.6a2 2 0 0 1 0 2.83l-6.6 6.6a2 2 0 0 1-1.42.59H7.7a2 2 0 0 1-1.4-.59z"/><path d="M9.5 7.5l6.8 6.8"/></g>`,
  broom: `<g ${STROKE}><path d="M18.5 4.5l-6 6"/><path d="M9.5 10.5l4 4"/><path d="M13.5 14.5l-1.8 4.8a1 1 0 0 1-1.6.38l-5.8-5.8a1 1 0 0 1 .38-1.6l4.8-1.8z"/><path d="M17.5 14.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z"/></g>`,
  code: `<g ${STROKE}><path d="M8.5 7.5L4 12l4.5 4.5M15.5 7.5L20 12l-4.5 4.5M13.5 5.5l-3 13"/></g>`,
  eye: `<g ${STROKE}><path d="M2.5 12s3.6-6.5 9.5-6.5S21.5 12 21.5 12s-3.6 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/></g>`,
  sparkle: `<g ${STROKE}><path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"/><path d="M18.5 16l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/></g>`,
  translate: `<g ${STROKE}><path d="M4.5 6.5h9M9 4.5v2M6.5 6.5c.6 3.2 2.5 5.8 5.2 7.2M12 6.5c-.9 3.1-3.1 5.8-6.5 7.2"/><path d="M13.5 19.5l3.2-8.5 3.3 8.5M14.7 16.5h4.1"/></g>`,
  accounts: `<g ${STROKE}><rect x="3.5" y="4.5" width="17" height="15" rx="3"/><path d="M9.5 4.5v15"/><path d="M6.5 9h.01M6.5 12h.01M6.5 15h.01M13 9.5h4.5M13 13.5h3.2"/></g>`,
  layers: `<g ${STROKE}><path d="M12 3.8L3.5 8.5 12 13.2l8.5-4.7z"/><path d="M3.5 12.8L12 17.5l8.5-4.7"/><path d="M3.5 16.8L12 21l8.5-4.2"/></g>`,
  'more-horizontal': `<g fill="currentColor"><circle cx="6" cy="12" r="1.65"/><circle cx="12" cy="12" r="1.65"/><circle cx="18" cy="12" r="1.65"/></g>`,
  'chevron-down': `<g ${STROKE}><path d="M7 9.8L12 14.8l5-5"/></g>`,
  'chevron-right': `<g ${STROKE}><path d="M9.8 7l5 5-5 5"/></g>`,
  'arrow-left': `<g ${STROKE}><path d="M15 5.5L8.5 12 15 18.5"/></g>`,
  'arrow-down': `<g ${STROKE}><path d="M12 5v14M7 14l5 5 5-5"/></g>`,
  check: `<g ${STROKE}><path d="M5 12.5l4.5 4.5L19 7.5"/></g>`,
  'sort-desc': `<g ${STROKE}><path d="M4.5 7.5h9M4.5 12h6.5M4.5 16.5h4"/><path d="M17.5 6.5v11M14.5 14.5l3 3 3-3"/></g>`,
  'sort-asc': `<g ${STROKE}><path d="M4.5 7.5h9M4.5 12h6.5M4.5 16.5h4"/><path d="M17.5 17.5v-11M14.5 9.5l3-3 3 3"/></g>`,
  info: `<g ${STROKE}><circle cx="12" cy="12" r="8.5"/><path d="M12 11.2v4.8M12 8.2h.01"/></g>`,
  ban: `<g ${STROKE}><circle cx="12" cy="12" r="8.5"/><path d="M6.2 6.2l11.6 11.6"/></g>`,
  sun: `<g ${STROKE}><circle cx="12" cy="12" r="4"/><path d="M12 3.2v1.8M12 19v1.8M4.8 4.8l1.3 1.3M17.9 17.9l1.3 1.3M3.2 12H5M19 12h1.8M4.8 19.2l1.3-1.3M17.9 6.1l1.3-1.3"/></g>`,
  moon: `<g ${STROKE}><path d="M19.8 14.5A7.6 7.6 0 0 1 9.5 4.2a8.2 8.2 0 1 0 10.3 10.3z"/></g>`,
  'at-sign': `<g ${STROKE}><circle cx="12" cy="12" r="3.6"/><path d="M15.6 12v1a2.4 2.4 0 0 0 4.8 0V12a8.4 8.4 0 1 0-3.2 6.6"/></g>`,
  list: `<g ${STROKE}><path d="M8.5 7h11M8.5 12h11M8.5 17h11"/><circle cx="4.8" cy="7" r="1" fill="currentColor" stroke="none"/><circle cx="4.8" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="4.8" cy="17" r="1" fill="currentColor" stroke="none"/></g>`,
  sidebar: `<g ${STROKE}><rect x="3.5" y="4.5" width="17" height="15" rx="3"/><path d="M9 4.5v15"/></g>`,
  palette: `<g ${STROKE}><path d="M12 3.5a8.5 8.5 0 0 0 0 17h1.4a2.2 2.2 0 0 0 1.6-3.7 2 2 0 0 1 1.5-3.3h1.6a2.4 2.4 0 0 0 2.4-2.4A8.5 8.5 0 0 0 12 3.5z"/><circle cx="8" cy="10.5" r="1" fill="currentColor" stroke="none"/><circle cx="11.5" cy="7.8" r="1" fill="currentColor" stroke="none"/><circle cx="15.5" cy="9.5" r="1" fill="currentColor" stroke="none"/></g>`,
  bot: `<g ${STROKE}><rect x="4" y="7" width="16" height="12" rx="3.5"/><path d="M12 3.5V7M9.5 12.5v1M14.5 12.5v1M9 16h6"/></g>`,
  bell: `<g ${STROKE}><path d="M6.5 16.5h11l-1.2-2V10a4.3 4.3 0 1 0-8.6 0v4.5z"/><path d="M10 19a2.2 2.2 0 0 0 4 0"/></g>`,
  camera: `<g ${STROKE}><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.6l1.3-1.8h5.2L15.9 6h1.6A2.5 2.5 0 0 1 20 8.5v8a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5z"/><circle cx="12" cy="12.5" r="3"/></g>`,
  'shield-lock': `<g ${STROKE}><path d="M12 3.2l7 2.8v5.5c0 4.5-3 7.8-7 9.3-4-1.5-7-4.8-7-9.3V6z"/><rect x="9.5" y="11" width="5" height="4" rx="1"/><path d="M10.5 11v-1.2a1.5 1.5 0 0 1 3 0V11"/></g>`,
  fingerprint: `<g ${STROKE}><path d="M12 10.5v4.5"/><path d="M8.5 11.2a3.5 3.5 0 0 1 7 0v2.5c0 1.8-.6 3.5-1.6 4.8"/><path d="M5.5 12a6.5 6.5 0 0 1 13 0v1.5"/><path d="M8.5 15.8c0 1.4-.4 2.7-1.1 3.7"/></g>`,
  plug: `<g ${STROKE}><path d="M9 4.5v4M15 4.5v4M7 8.5h10v2.5a5 5 0 0 1-10 0zM12 16v4"/></g>`,

  // File & Attachment Types
  'file-doc': `<g ${STROKE}><path d="M14 3.5H7.5A2.5 2.5 0 0 0 5 6v12a2.5 2.5 0 0 0 2.5 2.5h9A2.5 2.5 0 0 0 19 18V8.5z"/><path d="M14 3.5V8.5h5M8.8 13h6.4M8.8 16.2h4"/></g>`,
  'file-image': `<g ${STROKE}><rect x="3.5" y="4.5" width="17" height="15" rx="2.8"/><circle cx="9" cy="9.5" r="1.5"/><path d="M4.5 17.5l4.8-4.8a1.5 1.5 0 0 1 2.1 0l2.2 2.2 1.8-1.8a1.5 1.5 0 0 1 2.1 0l2.2 2.2"/></g>`,
  'file-archive': `<g ${STROKE}><path d="M14 3.5H7.5A2.5 2.5 0 0 0 5 6v12a2.5 2.5 0 0 0 2.5 2.5h9A2.5 2.5 0 0 0 19 18V8.5z"/><path d="M14 3.5V8.5h5M11 7v1.5M11 11v1.5M11 15v2"/></g>`,
  'file-video': `<g ${STROKE}><rect x="3.5" y="5" width="17" height="14" rx="2.8"/><path d="M10.2 9.2l5 2.8-5 2.8z"/></g>`,

  // Semantic Mail Delivery Status Icons
  'status-received': `<g ${STROKE}><circle cx="12" cy="12" r="8.5"/><path d="M8.8 12.2l2.1 2.1 4.4-4.6"/></g>`,
  'status-sent': `<g ${STROKE}><circle cx="12" cy="12" r="8.5"/><path d="M12 15.5v-7M8.8 11.4L12 8.2l3.2 3.2"/></g>`,
  'status-delivered': `<g ${STROKE}><circle cx="12" cy="12" r="8.5"/><path d="M8.4 12.2l2.2 2.2 4.9-5"/></g>`,
  'status-bounced': `<g ${STROKE}><circle cx="12" cy="12" r="8.5"/><path d="M9.2 9.2l5.6 5.6M14.8 9.2l-5.6 5.6"/></g>`,
  'status-warning': `<g ${STROKE}><circle cx="12" cy="12" r="8.5"/><path d="M12 8v4.8M12 15.8h.01"/></g>`,
  'status-lock': `<g ${STROKE}><rect x="5" y="10.5" width="14" height="9.5" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 1 1 7 0v2.5"/></g>`
};

export function createAtelierIconComponent(vue) {
  const { h, defineComponent } = vue;
  return defineComponent({
    name: 'AtelierIcon',
    props: {
      name: { type: String, required: true },
      size: { type: [Number, String], default: 18 }
    },
    setup(props) {
      return () => {
        const body = ATELIER_ICONS[props.name] || ATELIER_ICONS.mail;
        return h('svg', {
          xmlns: 'http://www.w3.org/2000/svg',
          viewBox: '0 0 24 24',
          width: props.size,
          height: props.size,
          class: ['atelier-icon', `atelier-icon--${props.name}`],
          'aria-hidden': 'true',
          innerHTML: body
        });
      };
    }
  });
}
