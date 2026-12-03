import { ATELIER_ICONS } from './icons.js';

/**
 * Brand / third-party file badges that should retain their original brand artwork.
 */
const SKIP_PREFIXES = new Set([
  'devicon',
  'codicon',
  'logos',
  'simple-icons',
  'vscode-icons',
  'material-icon-theme',
  'lineicons',
  'line-md'
]);

/**
 * Exact prefix + path signature rules matching Dovailo's bundled & dynamic Iconify icons.
 */
const EXACT_RULES = [
  // hugeicons
  { prefix: 'hugeicons', match: 'M6.5 9h2', to: 'inbox' },
  { prefix: 'hugeicons', match: 'M5.076 17', to: 'compose' },
  { prefix: 'hugeicons', match: 'm19.5 5.5', to: 'trash' },
  { prefix: 'hugeicons', match: 'M21.544 11.045', to: 'eye' },

  // fluent-color (replace glossy 3D icons with crisp unified Atelier icons)
  { prefix: 'fluent-color', match: 'M7.194 2.102', to: 'star-filled' },
  { prefix: 'fluent-color', match: 'M4 6.25A2.25', to: 'copy' },
  { prefix: 'fluent-color', match: 'M17 2H8', to: 'file-doc' },
  { prefix: 'fluent-color', match: 'M11 43h26', to: 'file-doc' },
  { prefix: 'fluent-color', match: 'M17.75 3A3.25', to: 'file-image' },

  // solar
  { prefix: 'solar', match: 'M9.153 5.408', to: 'star' },
  { prefix: 'solar', match: 'm21.067', to: 'moon' },
  { prefix: 'solar', match: 'M12 2C7.286', to: 'paperclip' },

  // material-symbols-light
  { prefix: 'material-symbols-light', match: 'm12 12.708', to: 'close' },
  { prefix: 'material-symbols-light', match: 'M16 21.308', to: 'arrow-left' },
  { prefix: 'material-symbols-light', match: 'V5h1v12.079', to: 'sort-desc' },
  { prefix: 'material-symbols-light', match: 'V6.916', to: 'sort-asc' },

  // material-symbols
  { prefix: 'material-symbols', match: 'M11 13H6', to: 'plus' },
  { prefix: 'material-symbols', match: 'M7 21q-.825', to: 'trash' },

  // ion
  { prefix: 'ion', match: 'M256 112v288', to: 'plus' },
  { prefix: 'ion', match: 'm400 148', to: 'refresh' },
  { prefix: 'ion', match: 'ban', to: 'ban' },

  // iconoir
  { prefix: 'iconoir', match: 'm17 17l4 4', to: 'search' },
  { prefix: 'iconoir', match: 'M6 19L19 6', to: 'forward' },
  { prefix: 'iconoir', match: 'M5 20v-1', to: 'user' },

  // mingcute
  { prefix: 'mingcute', match: 'M12.707 14.536', to: 'chevron-down' },
  { prefix: 'mingcute', match: 'M12 6a6 6', to: 'sun' },

  // bi (mail delivery status icons)
  { prefix: 'bi', match: 'M15.854', to: 'status-sent' },
  { prefix: 'bi', match: '1.95l-.547', to: 'status-delivered' },
  { prefix: 'bi', match: '-4.854-1.354', to: 'status-bounced' },
  { prefix: 'bi', match: 'm.5-5v1.5', to: 'status-warning' },
  { prefix: 'bi', match: 'm13.498', to: 'edit' },

  // ic
  { prefix: 'ic', match: 'M18.05 21.29', to: 'status-received' },
  { prefix: 'ic', match: 'M4 13c.55', to: 'list' },

  // mdi
  { prefix: 'mdi', match: 'm20.41 19', to: 'mail-x' },
  { prefix: 'mdi', match: 'M12 18.2', to: 'status-lock' },
  { prefix: 'mdi', match: 'M22 6c0', to: 'mail' },
  { prefix: 'mdi', match: 'M14 17h-2', to: 'file-archive' },

  // fluent (bundled + common dynamic icons)
  { prefix: 'fluent', match: 'M17.999 9.136', to: 'analytics' },
  { prefix: 'fluent', match: 'M6.826 4.175', to: 'key' },
  { prefix: 'fluent', match: 'M9 9a1 1', to: 'role' },
  { prefix: 'fluent', match: 'M15.083 6.283', to: 'all-mail' },
  { prefix: 'fluent', match: 'M24 16.5a7.5', to: 'settings' },
  { prefix: 'fluent', match: 'M12.012 2.25', to: 'more-horizontal' },
  { prefix: 'fluent', match: 'M14.147 1.146', to: 'broom' },
  { prefix: 'fluent', match: 'M2.184 2.112', to: 'send' },
  { prefix: 'fluent', match: 'M19 5.5a4.5', to: 'mail-plus' },
  { prefix: 'fluent', match: 'M5 6H3.5', to: 'copy' },
  { prefix: 'fluent', match: 'M13.854 7.854', to: 'manage' },
  { prefix: 'fluent', match: 'M9.743 2.071', to: 'mail-open' },
  { prefix: 'fluent', match: 'M8 2a.75', to: 'arrow-down' },
  { prefix: 'fluent', match: 'M14.046', to: 'check' },
  { prefix: 'fluent', match: 'm7.032', to: 'check' },
  { prefix: 'fluent', match: 'M4.5 3A2.5', to: 'file-video' }
];

/**
 * Single-icon prefix shortcuts (prefixes that only supply one UI icon in Dovailo).
 */
const PREFIX_FALLBACK = {
  cil: 'send',
  ep: 'draft',
  uiw: 'trash',
  bytesize: 'search',
  'akar-icons': 'accounts',
  iconamoon: 'paperclip',
  'icon-park-outline': 'eraser',
  'fa7-solid': 'user-plus',
  'system-uicons': 'download',
  'fluent-mdl2': 'reply',
  si: 'users',
  'eos-icons': 'sys-setting',
  fe: 'info',
  lsicon: 'edit',
  mynaui: 'user',
  mage: 'user',
  'mdi-light': 'mail',
  'lets-icons': 'at-sign',
  'bitcoin-icons': 'refresh',
  ph: 'file-image',
  eva: 'mail',
  'flat-color-icons': 'layers'
};

function getIconifyPrefix(svg) {
  const cls = svg.getAttribute('class') || '';
  const idx = cls.indexOf('iconify--');
  if (idx === -1) return '';
  let end = cls.indexOf(' ', idx + 9);
  if (end === -1) end = cls.length;
  return cls.slice(idx + 9, end);
}

function resolveSemanticIcon(svg) {
  if (svg.classList.contains('hamburger')) {
    return { name: 'sidebar', clearColor: false };
  }

  const prefix = getIconifyPrefix(svg);
  if (!prefix || SKIP_PREFIXES.has(prefix)) return null;

  const html = svg.innerHTML || '';
  if (!html) return null;

  // Keep mingcute github brand icon intact
  if (prefix === 'mingcute' && html.includes('M6.315 6.176')) {
    return null;
  }

  for (let i = 0; i < EXACT_RULES.length; i++) {
    const rule = EXACT_RULES[i];
    if (rule.prefix === prefix && html.includes(rule.match)) {
      const clearColor =
        prefix === 'fluent-color' ||
        (prefix === 'fluent' && rule.to === 'more-horizontal');
      return { name: rule.to, clearColor };
    }
  }

  if (prefix in PREFIX_FALLBACK) {
    const target = PREFIX_FALLBACK[prefix];
    const clearColor = prefix === 'eva' || prefix === 'flat-color-icons';
    return { name: target, clearColor };
  }

  // Contextual matching for dynamically fetched fluent icons
  if (prefix === 'fluent') {
    if (svg.closest('.foreign-lang-icon') || (svg.closest('.el-dropdown') && svg.closest('.ai-toolbar'))) {
      return { name: 'translate', clearColor: false };
    }
    if (svg.closest('.ai-toolbar') || svg.closest('.ai-result-title')) {
      const parentText = (svg.closest('button, .ai-result-title')?.textContent || '').toLowerCase();
      if (parentText.includes('translat') || parentText.includes('翻译')) {
        return { name: 'translate', clearColor: false };
      }
      return { name: 'sparkle', clearColor: false };
    }
    if (svg.closest('.avatar-hover-mask')) {
      return { name: 'camera', clearColor: false };
    }
    if (svg.closest('.inline-edit-btn')) {
      return { name: 'edit', clearColor: false };
    }
    if (svg.closest('.passkey-badge')) {
      return { name: svg.closest('.totp-badge') ? 'role' : 'fingerprint', clearColor: false };
    }
  }

  return null;
}

/**
 * Starts a zero-leak, low-overhead MutationObserver that:
 * 1. Unifies built-in Iconify SVGs to the AtelierIcon 1.75px rounded-stroke language.
 * 2. Strips redundant square brackets `[...]` from `.code-tag` verification pills (reversibly).
 */
export function startAtelierIconSync() {
  if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') {
    return () => {};
  }

  // WeakMaps ensure detached virtual-list nodes are garbage-collected with zero memory leaks
  const appliedMap = new WeakMap();
  const skipFirstChildMap = new WeakMap();
  const codeTagOrigMap = new WeakMap();
  const pendingSvgs = new Set();
  const pendingCodeTags = new Set();
  let rafId = 0;
  let stopped = false;

  function cleanCodeTag(el) {
    if (!(el instanceof Element)) return;
    const node = el.firstChild;
    if (!node || node.nodeType !== 3) return;
    const raw = node.nodeValue || '';
    if (raw.length >= 2 && raw.startsWith('[') && raw.endsWith(']')) {
      codeTagOrigMap.set(el, raw);
      node.nodeValue = raw.slice(1, -1);
      el.setAttribute('data-atelier-code-clean', '1');
    }
  }

  function unifySvg(svg) {
    if (!(svg instanceof SVGSVGElement)) return;
    if (svg.classList.contains('atelier-icon')) return;

    const firstChild = svg.firstChild;
    const prev = appliedMap.get(svg);
    if (prev && firstChild === prev.appliedFirstChild && svg.hasAttribute('data-atelier-icon')) {
      return;
    }

    if (firstChild && skipFirstChildMap.get(svg) === firstChild) {
      return;
    }

    const match = resolveSemanticIcon(svg);
    if (!match) {
      if (firstChild) skipFirstChildMap.set(svg, firstChild);
      return;
    }

    const body = ATELIER_ICONS[match.name];
    if (!body) return;

    const origViewBox = prev ? prev.origViewBox : (svg.getAttribute('viewBox') || '');
    const origHtml = prev ? prev.origHtml : svg.innerHTML;
    const origColor = prev ? prev.origColor : (svg.style.color || '');
    const origAttrColor = prev ? prev.origAttrColor : svg.getAttribute('color');

    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('data-atelier-icon', match.name);
    if (match.clearColor) {
      svg.removeAttribute('color');
      svg.style.color = '';
    }
    svg.innerHTML = body;

    appliedMap.set(svg, {
      origViewBox,
      origHtml,
      origColor,
      origAttrColor,
      appliedFirstChild: svg.firstChild
    });
  }

  function scanTree(root) {
    if (!root || !(root instanceof Element || root instanceof Document)) return;
    if (root instanceof SVGSVGElement) {
      if (root.classList.contains('iconify') || root.classList.contains('hamburger')) {
        pendingSvgs.add(root);
      }
      return;
    }
    if (root instanceof Element && root.classList.contains('code-tag')) {
      pendingCodeTags.add(root);
    }
    // Fast skip for leaf nodes that cannot contain descendant SVGs or code tags
    if (!root.firstElementChild) return;
    const svgs = root.querySelectorAll('svg.iconify, svg.hamburger');
    for (let i = 0; i < svgs.length; i++) {
      pendingSvgs.add(svgs[i]);
    }
    const tags = root.querySelectorAll('.code-tag');
    for (let i = 0; i < tags.length; i++) {
      pendingCodeTags.add(tags[i]);
    }
  }

  function flush() {
    rafId = 0;
    if (stopped) return;
    if (pendingSvgs.size > 0) {
      const batch = Array.from(pendingSvgs);
      pendingSvgs.clear();
      for (let i = 0; i < batch.length; i++) {
        const svg = batch[i];
        if (svg.isConnected) {
          unifySvg(svg);
        }
      }
    }
    if (pendingCodeTags.size > 0) {
      const tags = Array.from(pendingCodeTags);
      pendingCodeTags.clear();
      for (let i = 0; i < tags.length; i++) {
        const tag = tags[i];
        if (tag.isConnected) {
          cleanCodeTag(tag);
        }
      }
    }
  }

  function scheduleFlush() {
    if (stopped || rafId || (pendingSvgs.size === 0 && pendingCodeTags.size === 0)) return;
    rafId = requestAnimationFrame(flush);
  }

  const observer = new MutationObserver((mutations) => {
    if (stopped) return;
    for (let i = 0; i < mutations.length; i++) {
      const m = mutations[i];
      if (m.target instanceof SVGSVGElement) {
        const rec = appliedMap.get(m.target);
        if (rec && m.target.firstChild === rec.appliedFirstChild && m.target.hasAttribute('data-atelier-icon')) {
          continue;
        }
        if (m.target.classList.contains('iconify') || m.target.classList.contains('hamburger')) {
          pendingSvgs.add(m.target);
        }
        continue;
      }
      if (m.target instanceof Element && m.target.classList.contains('code-tag')) {
        pendingCodeTags.add(m.target);
        continue;
      }
      const added = m.addedNodes;
      for (let j = 0; j < added.length; j++) {
        const node = added[j];
        if (node.nodeType === 1) {
          scanTree(node);
        } else if (node.nodeType === 3 && node.parentElement?.classList.contains('code-tag')) {
          pendingCodeTags.add(node.parentElement);
        }
      }
    }
    if (pendingSvgs.size > 0 || pendingCodeTags.size > 0) scheduleFlush();
  });

  // Initial pass
  scanTree(document.body);
  flush();

  // Only observe childList (never global class attributes) to eliminate scroll/hover mutation overhead
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

  // Clean reversible teardown when switching themes or entering safe mode
  return function stopAtelierIconSync() {
    stopped = true;
    observer.disconnect();
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    pendingSvgs.clear();
    pendingCodeTags.clear();

    const activeSvgs = document.querySelectorAll('svg[data-atelier-icon]');
    for (let i = 0; i < activeSvgs.length; i++) {
      const svg = activeSvgs[i];
      const rec = appliedMap.get(svg);
      if (!rec) continue;
      try {
        if (rec.origViewBox) svg.setAttribute('viewBox', rec.origViewBox);
        else svg.removeAttribute('viewBox');
        svg.removeAttribute('data-atelier-icon');
        if (rec.origAttrColor != null) svg.setAttribute('color', rec.origAttrColor);
        if (rec.origColor) svg.style.color = rec.origColor;
        svg.innerHTML = rec.origHtml;
      } catch {
        // ignore detached nodes
      }
    }

    const cleanedTags = document.querySelectorAll('.code-tag[data-atelier-code-clean]');
    for (let i = 0; i < cleanedTags.length; i++) {
      const tag = cleanedTags[i];
      const orig = codeTagOrigMap.get(tag);
      try {
        tag.removeAttribute('data-atelier-code-clean');
        if (orig && tag.firstChild && tag.firstChild.nodeType === 3) {
          tag.firstChild.nodeValue = orig;
        }
      } catch {
        // ignore
      }
    }
  };
}
