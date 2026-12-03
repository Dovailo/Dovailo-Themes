import { ATELIER_ICONS } from '../icons.js';

/**
 * Enhances Dovailo's Compose modal (.layout ~ .send .write-box .title-left)
 * with an interactive multi-mailbox Sender Switcher popover.
 *
 * Uses official Theme SDK `sdk.api.account.accountList` + `sdk.stores.account`
 * and `sdk.stores.ui.writerRef.open()` (which safely refreshes sender fields
 * without clearing typed recipients, subject, body, or attachments).
 */
export function startAtelierWriteSender(sdk) {
  if (typeof document === 'undefined') return () => {};

  const { watch, nextTick } = sdk.vue;
  let attachedTitleLeft = null;
  let switchBtn = null;
  let popoverEl = null;
  let accountsCache = [];
  let isOpen = false;
  let isLoading = false;
  let retryTimer = null;
  let stopped = false;

  function canSwitchSender() {
    void sdk.stores.user.user?.permKeys?.length;
    return (
      sdk.stores.setting.settings?.manyEmail === 0 &&
      sdk.utils.hasPerm?.('account:query')
    );
  }

  function getDisplayedEmail() {
    const raw = attachedTitleLeft?.querySelector('.send-email')?.textContent || '';
    const cleaned = raw.replace(/^\s*<\s*|\s*>\s*$/g, '').trim();
    return cleaned || sdk.stores.account.currentAccount?.email || sdk.stores.user.user?.email || '';
  }

  function closePopover() {
    if (!isOpen) return;
    isOpen = false;
    switchBtn?.classList.remove('is-open');
    switchBtn?.setAttribute('aria-expanded', 'false');
    if (popoverEl) {
      popoverEl.hidden = true;
    }
  }

  function selectAccount(acc) {
    if (!acc) return;
    sdk.stores.account.currentAccountId = acc.accountId;
    sdk.stores.account.currentAccount = acc;

    // writer.open() updates form.sendEmail / form.accountId / form.name without resetting draft fields
    const writer = sdk.stores.ui.writerRef;
    const openFn = typeof writer?.open === 'function'
      ? writer.open
      : (typeof writer?.value?.open === 'function' ? writer.value.open : null);
    if (openFn) {
      try {
        openFn();
      } catch {
        // ignore if editor is not ready
      }
    }
    closePopover();
  }

  function renderPopoverItems() {
    if (!popoverEl) return;
    popoverEl.innerHTML = '';

    const activeEmail = getDisplayedEmail().toLowerCase();

    const header = document.createElement('div');
    header.className = 'at-sender-pop-head';
    header.textContent = sdk.i18n.locale === 'en' ? 'Switch sender mailbox' : '选择发件邮箱';
    popoverEl.appendChild(header);

    if (isLoading && accountsCache.length === 0) {
      const loadingEl = document.createElement('div');
      loadingEl.className = 'at-sender-pop-empty';
      loadingEl.textContent = sdk.i18n.locale === 'en' ? 'Loading…' : '加载中…';
      popoverEl.appendChild(loadingEl);
      return;
    }

    const list = accountsCache.length > 0
      ? accountsCache
      : (sdk.stores.user.user?.account ? [sdk.stores.user.user.account] : []);

    if (list.length === 0) {
      const emptyEl = document.createElement('div');
      emptyEl.className = 'at-sender-pop-empty';
      emptyEl.textContent = sdk.i18n.locale === 'en' ? 'No available mailboxes' : '暂无可用邮箱';
      popoverEl.appendChild(emptyEl);
      return;
    }

    const scroll = document.createElement('div');
    scroll.className = 'at-sender-pop-list';

    for (let i = 0; i < list.length; i++) {
      const acc = list[i];
      const isActive = String(acc.email || '').toLowerCase() === activeEmail;
      const itemBtn = document.createElement('button');
      itemBtn.type = 'button';
      itemBtn.className = 'at-sender-pop-item' + (isActive ? ' is-active' : '');

      const meta = document.createElement('div');
      meta.className = 'at-sender-pop-meta';

      const emailSpan = document.createElement('span');
      emailSpan.className = 'at-sender-pop-email';
      emailSpan.textContent = acc.email || '';
      meta.appendChild(emailSpan);

      if (acc.name) {
        const nameSpan = document.createElement('span');
        nameSpan.className = 'at-sender-pop-name';
        nameSpan.textContent = acc.name;
        meta.appendChild(nameSpan);
      }

      itemBtn.appendChild(meta);

      if (isActive) {
        const checkWrap = document.createElement('span');
        checkWrap.className = 'at-sender-pop-check';
        checkWrap.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" class="atelier-icon" aria-hidden="true">${ATELIER_ICONS.check}</svg>`;
        itemBtn.appendChild(checkWrap);
      }

      itemBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        selectAccount(acc);
      });

      scroll.appendChild(itemBtn);
    }

    popoverEl.appendChild(scroll);
  }

  async function refreshAccounts() {
    if (!sdk.api?.account?.accountList) return;
    isLoading = true;
    renderPopoverItems();
    try {
      const list = await sdk.api.account.accountList(0, 100, null);
      if (Array.isArray(list) && list.length > 0) {
        accountsCache = list;
      }
    } catch {
      // keep existing cache or fallback account
    } finally {
      isLoading = false;
      if (isOpen && !stopped) {
        renderPopoverItems();
      }
    }
  }

  function positionPopover() {
    if (!popoverEl || !attachedTitleLeft) return;
    const rect = attachedTitleLeft.getBoundingClientRect();
    const maxW = Math.min(340, window.innerWidth - 24);
    const left = Math.max(12, Math.min(rect.left, window.innerWidth - maxW - 12));
    popoverEl.style.top = `${Math.round(rect.bottom + 8)}px`;
    popoverEl.style.left = `${Math.round(left)}px`;
    popoverEl.style.width = `${Math.round(maxW)}px`;
  }

  function togglePopover(e) {
    e.stopPropagation();
    if (!canSwitchSender()) return;

    if (isOpen) {
      closePopover();
      return;
    }

    isOpen = true;
    switchBtn?.classList.add('is-open');
    switchBtn?.setAttribute('aria-expanded', 'true');

    if (!popoverEl) {
      popoverEl = document.createElement('div');
      popoverEl.className = 'at-sender-popover';
      popoverEl.setAttribute('role', 'listbox');
      document.body.appendChild(popoverEl);
    }

    positionPopover();
    popoverEl.hidden = false;
    renderPopoverItems();
    void refreshAccounts();
  }

  function handleDocClick(e) {
    if (!isOpen) return;
    const target = e.target;
    if (popoverEl?.contains(target) || attachedTitleLeft?.contains(target)) {
      return;
    }
    closePopover();
  }

  function handleDocKeydown(e) {
    if (!isOpen) return;
    if (e.key === 'Escape') {
      e.stopImmediatePropagation();
      e.preventDefault();
      closePopover();
    }
  }

  function handleTitleClick(e) {
    if (!canSwitchSender()) return;
    const t = e.target;
    if (t instanceof Element && (t.closest('.sender-name') || t.closest('.send-email') || t.closest('.at-sender-switch-btn'))) {
      togglePopover(e);
    }
  }

  function detachCurrent() {
    closePopover();
    if (attachedTitleLeft) {
      attachedTitleLeft.removeEventListener('click', handleTitleClick);
      attachedTitleLeft.classList.remove('at-sender-switchable');
      attachedTitleLeft = null;
    }
    if (switchBtn) {
      switchBtn.remove();
      switchBtn = null;
    }
  }

  function syncAttachment(attemptsLeft = 6) {
    if (stopped) return;
    if (retryTimer) {
      clearTimeout(retryTimer);
      retryTimer = null;
    }

    if (!canSwitchSender()) {
      detachCurrent();
      return;
    }

    if (attachedTitleLeft && attachedTitleLeft.isConnected) {
      return;
    }

    detachCurrent();
    const titleLeft = document.querySelector('.layout ~ .send .write-box .title-left');
    if (!titleLeft) {
      if (attemptsLeft > 0) {
        retryTimer = setTimeout(() => syncAttachment(attemptsLeft - 1), 250);
      }
      return;
    }

    attachedTitleLeft = titleLeft;
    titleLeft.classList.add('at-sender-switchable');

    switchBtn = document.createElement('button');
    switchBtn.type = 'button';
    switchBtn.className = 'at-sender-switch-btn';
    switchBtn.setAttribute('aria-haspopup', 'listbox');
    switchBtn.setAttribute('aria-expanded', 'false');
    switchBtn.setAttribute('title', sdk.i18n.locale === 'en' ? 'Switch sender' : '切换发件人');
    switchBtn.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" class="atelier-icon" aria-hidden="true">${ATELIER_ICONS['chevron-down']}</svg>`;
    titleLeft.appendChild(switchBtn);

    titleLeft.addEventListener('click', handleTitleClick);
  }

  document.addEventListener('click', handleDocClick, true);
  document.addEventListener('keydown', handleDocKeydown, true);

  const stopWatch = watch(
    () => [
      sdk.router.currentRoute.value?.name,
      sdk.stores.setting.settings?.manyEmail,
      sdk.stores.ui.writerRef
    ],
    () => {
      nextTick(() => syncAttachment(6));
    },
    { immediate: true }
  );

  return function stopAtelierWriteSender() {
    stopped = true;
    if (retryTimer) clearTimeout(retryTimer);
    stopWatch();
    detachCurrent();
    document.removeEventListener('click', handleDocClick, true);
    document.removeEventListener('keydown', handleDocKeydown, true);
    if (popoverEl) {
      popoverEl.remove();
      popoverEl = null;
    }
  };
}
