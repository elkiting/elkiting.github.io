/**
 * ============================================================================
 * js/app.js — Logika Interaktif Portofolio Dual-Mode Bento Grid
 * ============================================================================
 * Mengatur: render dinamis dari js/data.js, toggle tema, jam digital WIB,
 * Terminal Arch Linux interaktif (kitty / fastfetch), terminal sesi build
 * Cacing Nokia, modal studi kasus, modal dokumentasi kegiatan, lightbox
 * video, tooltip stack, scroll reveal, scrollspy, dan
 * panel Edit Data dengan ekspor ulang js/data.js.
 */

(function () {
  'use strict';

  const STORAGE_THEME_KEY = 'vranxx-portfolio-theme';
  const STORAGE_DATA_KEY = 'vranxx-portfolio-custom-data-v2';

  const clone = (obj) => JSON.parse(JSON.stringify(obj));

  const baseData = clone(window.PORTFOLIO_DATA || {});
  let stateData = loadInitialData();
  let activeTermTab = 'fastfetch';
  let activeProjTermTab = 'build';
  let activeEditorTab = 'profile';
  let lastFocusedEl = null;
  let promptHistory = [];
  let tempDocPreviews = {};

  function loadInitialData() {
    try {
      const saved = localStorage.getItem(STORAGE_DATA_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.PROFILE && Array.isArray(parsed.ACTIVITIES)) {
          return parsed;
        }
      }
    } catch (e) {}
    return clone(baseData);
  }

  function saveDraftData() {
    try {
      localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(stateData));
    } catch (e) {}
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(url) {
    const raw = String(url ?? '').trim();
    if (!raw) return '';
    if (/^(https?:\/\/|mailto:|#|assets\/|\.\/|blob:|data:image\/)/i.test(raw)) return raw;
    return '';
  }

  function isImageUrl(url) {
    const raw = String(url ?? '').trim();
    if (!raw) return false;
    if (/^(blob:|data:image\/)/i.test(raw)) return true;
    return /\.(png|jpe?g|webp|gif|svg|avif)(\?.*)?$/i.test(raw);
  }

  // ============================================================================
  // IKON INLINE SVG
  // ============================================================================
  function getSocialIcon(name) {
    const icons = {
      github:
        '<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>',
      linkedin:
        '<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14zm-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75zM6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68zm1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>',
      instagram:
        '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"></circle></svg>',
      discord:
        '<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.317 4.37a19.79 19.79 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>',
      youtube:
        '<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
      link:
        '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>',
    };
    return icons[name] || icons.link;
  }

  // ============================================================================
  // TOAST & CLIPBOARD
  // ============================================================================
  function showToast(message, variant = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    const dotColor = variant === 'error' ? 'bg-rose-400' : 'bg-emerald-400';
    toast.className =
      'pointer-events-auto flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border border-lightBorder dark:border-darkBorder bg-white/95 dark:bg-[#161A20]/95 backdrop-blur-md shadow-lg text-xs font-mono text-slate-900 dark:text-slate-100 translate-y-2 opacity-0 transition-all duration-200';
    toast.innerHTML = `<span class="w-2 h-2 rounded-full ${dotColor} shrink-0"></span><span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.remove('translate-y-2', 'opacity-0'));
    setTimeout(() => {
      toast.classList.add('translate-y-2', 'opacity-0');
      setTimeout(() => toast.remove(), 220);
    }, 2600);
  }

  async function copyText(text, label) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast(`${label} disalin: ${text}`);
    } catch (e) {
      showToast(`Gagal menyalin ${label}`, 'error');
    }
  }

  // ============================================================================
  // TEMA DUAL-MODE
  // ============================================================================
  function getCurrentTheme() {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    const html = document.documentElement;
    if (theme === 'light') {
      html.classList.remove('dark');
      html.classList.add('light');
    } else {
      html.classList.add('dark');
      html.classList.remove('light');
    }
    try {
      localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch (e) {}
    const heroLabel = document.getElementById('hero-theme-label');
    if (heroLabel) {
      heroLabel.textContent = theme === 'dark' ? 'Dark Terminal' : 'Light Monospace';
    }
  }

  function toggleTheme() {
    const next = getCurrentTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    showToast(`Tema diubah ke ${next === 'dark' ? 'Dark Terminal' : 'Light Monospace'}`);
  }

  // ============================================================================
  // JAM DIGITAL WIB
  // ============================================================================
  let clockTimer = null;
  function updateClock() {
    const timeEl = document.getElementById('live-clock-time');
    const dateEl = document.getElementById('live-clock-date');
    if (!timeEl || !dateEl) return;
    const now = new Date();
    try {
      const timeFmt = new Intl.DateTimeFormat('id-ID', {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
      const dateFmt = new Intl.DateTimeFormat('id-ID', {
        timeZone: 'Asia/Jakarta',
        weekday: 'long',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
      timeEl.textContent = `${timeFmt.format(now).replace(/\./g, ':')} WIB`;
      dateEl.textContent = dateFmt.format(now);
    } catch (e) {
      timeEl.textContent = `${now.toTimeString().slice(0, 8)} WIB`;
      dateEl.textContent = now.toDateString();
    }
  }

  // ============================================================================
  // KONTEN TERMINAL ARCH LINUX (HERO)
  // ============================================================================
  const ARCH_LOGO = [
    '       /\\',
    '      /  \\',
    '     /\\   \\',
    '    /      \\',
    '   /   ,,   \\',
    '  /   |  |  -\\',
    ' /_-\'\'    \'\'-_\\',
  ].join('\n');

  function getArchTerminalScreen(tab) {
    const p = stateData.PROFILE;
    const t = p.terminal || {};
    const userHost = t.userHost || 'vranxx@arch';
    const sep = '-'.repeat(Math.max(12, userHost.length));

    if (tab === 'whoami') {
      return `
        <div class="space-y-1.5 text-[11px] sm:text-xs font-mono">
          <p><span class="text-emerald-400">${escapeHtml(userHost)}</span>:<span class="text-sky-400">~</span>$ whoami --verbose</p>
          <div class="pl-1 space-y-0.5 text-slate-300">
            <p><span class="text-sky-400">Nama</span>      : ${escapeHtml(p.fullName)}</p>
            <p><span class="text-sky-400">Handle</span>    : @${escapeHtml(p.handle)}</p>
            <p><span class="text-sky-400">NPM</span>       : ${escapeHtml(p.npm)}</p>
            <p><span class="text-sky-400">Prodi</span>     : Sistem Informasi — FMIPA Unila</p>
            <p><span class="text-sky-400">Peran</span>     : Komti SI '26 • Adapter HIMAKOM Internal</p>
            <p><span class="text-sky-400">Status</span>    : ${escapeHtml(p.statusLabel)}</p>
          </div>
        </div>
      `;
    }

    if (tab === 'ls') {
      return `
        <div class="space-y-1.5 text-[11px] sm:text-xs font-mono">
          <p><span class="text-emerald-400">${escapeHtml(userHost)}</span>:<span class="text-sky-400">~</span>$ ls -la proyek/ kegiatan/</p>
          <div class="text-slate-300 space-y-0.5">
            <p class="text-slate-500">proyek/:</p>
            <p class="pl-2"><span class="text-sky-400">drwxr-xr-x</span>  token-limit  <span class="text-emerald-300">cacing-nokia/</span>  (C++ / ncurses)</p>
            <p class="text-slate-500 pt-1">kegiatan/:</p>
            <p class="pl-2"><span class="text-amber-300">-rw-r--r--</span>  2026-11-07  komti-si-26.md</p>
            <p class="pl-2"><span class="text-amber-300">-rw-r--r--</span>  2026-08-07  adapter-himakom-internal.md</p>
            <p class="pl-2"><span class="text-amber-300">-rw-r--r--</span>  2026-10-25  volunteer-css.md</p>
            <p class="pl-2"><span class="text-amber-300">-rw-r--r--</span>  2026-10-05  google-gemini-student.md</p>
          </div>
        </div>
      `;
    }

    if (tab === 'git') {
      return `
        <div class="space-y-1.5 text-[11px] sm:text-xs font-mono">
          <p><span class="text-emerald-400">${escapeHtml(userHost)}</span>:<span class="text-sky-400">~/portofolio</span>$ git status</p>
          <div class="text-slate-300 space-y-0.5">
            <p>On branch <span class="text-emerald-400 font-semibold">main</span></p>
            <p class="text-slate-400">Your branch is up to date with 'origin/main'.</p>
            <p class="pt-1 text-emerald-400">nothing to commit, working tree clean</p>
            <p class="pt-1 text-slate-400">total kegiatan: <span class="text-white">${(stateData.ACTIVITIES || []).length}</span> (dokumentasi siap)</p>
            <p class="text-slate-400">proyek aktif  : <span class="text-white">${(stateData.PROJECTS || []).length}</span> (cacing-nokia)</p>
          </div>
        </div>
      `;
    }

    // Default: fastfetch
    const paletteDots = [
      'bg-slate-700', 'bg-rose-500', 'bg-emerald-400', 'bg-amber-400',
      'bg-sky-400', 'bg-violet-400', 'bg-cyan-300', 'bg-slate-200',
    ].map((c) => `<span class="inline-block w-3 h-2.5 rounded-[2px] ${c}"></span>`).join('');

    return `
      <div class="space-y-2">
        <p class="text-[11px] sm:text-xs font-mono"><span class="text-emerald-400">${escapeHtml(userHost)}</span>:<span class="text-sky-400">~</span>$ fastfetch</p>
        <div class="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start">
          <pre class="font-mono text-[10px] sm:text-[10.5px] leading-[1.2] text-[#38BDF8] select-none shrink-0" aria-hidden="true">${escapeHtml(ARCH_LOGO)}</pre>
          <div class="font-mono text-[10.5px] sm:text-[11px] leading-[1.45] text-slate-300 min-w-0">
            <p class="text-[#38BDF8] font-bold">${escapeHtml(userHost)}</p>
            <p class="text-slate-600">${escapeHtml(sep)}</p>
            <p><span class="text-[#38BDF8]">OS</span>: ${escapeHtml(t.os || 'Arch Linux x86_64')}</p>
            <p><span class="text-[#38BDF8]">Host</span>: ${escapeHtml(t.host || 'HP Victus 16')}</p>
            <p><span class="text-[#38BDF8]">WM</span>: ${escapeHtml(t.wm || 'Hyprland (Wayland)')}</p>
            <p><span class="text-[#38BDF8]">Terminal</span>: ${escapeHtml(t.terminal || 'kitty')}</p>
            <p><span class="text-[#38BDF8]">Editor</span>: ${escapeHtml(t.editor || 'Visual Studio Code')}</p>
            <p><span class="text-[#38BDF8]">Campus</span>: ${escapeHtml(t.campus || 'SI FMIPA Unila')}</p>
            <div class="flex items-center gap-1 pt-1.5" aria-hidden="true">${paletteDots}</div>
          </div>
        </div>
      </div>
    `;
  }

  function runTerminalCommand(rawCmd) {
    const cmd = rawCmd.trim();
    const lower = cmd.toLowerCase();
    const p = stateData.PROFILE;
    const t = p.terminal || {};

    if (!cmd) return;
    if (lower === 'clear') {
      promptHistory = [];
      renderTerminalOutput();
      return;
    }

    let response = '';
    if (lower === 'help') {
      response = 'Perintah: fastfetch, whoami, ls, git status, uname -a, date, clear';
    } else if (lower === 'fastfetch') {
      activeTermTab = 'fastfetch';
      promptHistory = [];
      renderTerminalTabs();
      renderTerminalOutput();
      return;
    } else if (lower === 'whoami') {
      response = `${p.handle} — ${p.fullName} (NPM ${p.npm}, SI FMIPA Unila)`;
    } else if (lower === 'ls' || lower === 'ls proyek/') {
      response = 'proyek/cacing-nokia  kegiatan/  assets/  index.html  js/';
    } else if (lower === 'git status') {
      response = 'On branch main — working tree clean (siap GitHub Pages)';
    } else if (lower === 'uname -a') {
      response = `Linux arch 6.x-arch1-1 x86_64 GNU/Linux (${t.wm || 'Hyprland'})`;
    } else if (lower === 'date') {
      try {
        response = new Intl.DateTimeFormat('id-ID', {
          timeZone: 'Asia/Jakarta',
          dateStyle: 'full',
          timeStyle: 'medium',
        }).format(new Date()) + ' WIB';
      } catch (e) {
        response = new Date().toString();
      }
    } else {
      response = `bash: ${cmd}: command not found — ketik 'help' untuk daftar perintah.`;
    }

    promptHistory.push({ cmd, response });
    if (promptHistory.length > 3) promptHistory.shift();
    renderTerminalOutput();
  }

  function renderTerminalTabs() {
    const tabs = document.querySelectorAll('[data-term-tab]');
    tabs.forEach((btn) => {
      const active = btn.getAttribute('data-term-tab') === activeTermTab;
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      btn.className = active
        ? 'font-mono text-[10.5px] px-2.5 py-1 rounded-md bg-sky-500/20 text-[#38BDF8] border border-sky-400/30 transition-colors'
        : 'font-mono text-[10.5px] px-2.5 py-1 rounded-md text-slate-400 hover:text-slate-200 border border-transparent transition-colors';
    });
  }

  function renderTerminalOutput() {
    const screen = document.getElementById('arch-term-screen');
    const hist = document.getElementById('arch-term-history');
    if (screen) screen.innerHTML = getArchTerminalScreen(activeTermTab);
    if (hist) {
      const userHost = (stateData.PROFILE.terminal && stateData.PROFILE.terminal.userHost) || 'vranxx@arch';
      hist.innerHTML = promptHistory
        .map(
          (entry) => `<div class="text-[10.5px] font-mono space-y-0.5 border-t border-slate-800/80 pt-1.5">
            <p><span class="text-emerald-400">${escapeHtml(userHost)}</span>:<span class="text-sky-400">~</span>$ <span class="text-slate-200">${escapeHtml(entry.cmd)}</span></p>
            <p class="text-slate-400 break-words">${escapeHtml(entry.response)}</p>
          </div>`
        )
        .join('');
    }
  }

  // ============================================================================
  // RENDER SEKSI 1: HERO BENTO GRID
  // ============================================================================
  function renderHero() {
    const container = document.getElementById('hero-bento');
    if (!container) return;
    const p = stateData.PROFILE;
    const t = p.terminal || {};

    const navHandle = document.getElementById('nav-handle');
    if (navHandle) navHandle.textContent = p.handle || 'vranxx';

    const editBtn = document.getElementById('open-editor-btn');
    if (editBtn) {
      if (p.showEditButton) {
        editBtn.classList.remove('hidden');
        editBtn.classList.add('flex');
      } else {
        editBtn.classList.add('hidden');
        editBtn.classList.remove('flex');
      }
    }

    const avatarMarkup = safeUrl(p.avatarUrl)
      ? `<img src="${escapeHtml(safeUrl(p.avatarUrl))}" alt="Foto profil ${escapeHtml(p.fullName)}" class="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border border-lightBorder dark:border-darkBorder shrink-0" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
         <div style="display:none" class="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-slate-900 dark:bg-sky-500/15 border border-lightBorder dark:border-sky-400/30 items-center justify-center shrink-0 font-mono text-xl sm:text-2xl font-bold text-white dark:text-darkAccent" aria-hidden="true">${escapeHtml(p.shortInitials || 'EK')}</div>`
      : `<div class="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-slate-900 dark:bg-sky-500/15 border border-lightBorder dark:border-sky-400/30 flex items-center justify-center shrink-0 font-mono text-xl sm:text-2xl font-bold text-white dark:text-darkAccent" aria-hidden="true">${escapeHtml(p.shortInitials || 'EK')}</div>`;

    const socialsHtml = (p.socials || [])
      .map((s) => {
        const href = safeUrl(s.url) || '#';
        return `<a
          href="${escapeHtml(href)}"
          target="${href.startsWith('http') ? '_blank' : '_self'}"
          rel="noopener noreferrer"
          aria-label="${escapeHtml(s.name)}"
          title="${escapeHtml(s.name)} — ${escapeHtml(s.handle || '')}"
          class="flex items-center justify-center aspect-square rounded-2xl border border-lightBorder dark:border-darkBorder bg-lightBg dark:bg-darkBg text-slate-700 dark:text-slate-300 hover:border-lightAccent dark:hover:border-darkAccent hover:text-lightAccent dark:hover:text-darkAccent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >${getSocialIcon(s.icon)}</a>`;
      })
      .join('');

    const chipsHtml = (p.heroStackChips || [])
      .map(
        (chip) => `<a href="#stack" class="font-mono text-[11px] px-2.5 py-1 rounded-lg border border-lightBorder dark:border-darkBorder bg-lightBg dark:bg-darkBg text-slate-700 dark:text-slate-300 hover:border-lightAccent dark:hover:border-darkAccent hover:text-lightAccent dark:hover:text-darkAccent transition-colors">${escapeHtml(chip)}</a>`
      )
      .join('');

    container.innerHTML = `
      <!-- 1. Kartu Bio & Identitas (span 2 kolom di desktop) -->
      <article class="bento-card md:col-span-2 rounded-3xl border border-lightBorder dark:border-darkBorder bg-lightCard dark:bg-darkCard p-6 sm:p-7 flex flex-col justify-between gap-6">
        <div class="space-y-5">
          <div class="flex items-center gap-4">
            ${avatarMarkup}
            <div class="min-w-0">
              <h1 class="mono-on-light text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">${escapeHtml(p.fullName)}</h1>
              <p class="font-mono text-xs sm:text-sm text-lightAccent dark:text-darkAccent mt-1">@${escapeHtml(p.handle)} • NPM ${escapeHtml(p.npm)}</p>
              <p class="text-xs sm:text-sm text-[#52525B] dark:text-[#9CA3AF] mt-0.5">${escapeHtml(p.role)} — ${escapeHtml(p.institution)}</p>
            </div>
          </div>
          <p class="text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-slate-300 max-w-xl">${escapeHtml(p.bio)}</p>
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <a
            href="#proyek"
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold mono-on-light bg-slate-900 text-white dark:bg-darkAccent dark:text-slate-950 hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            Lihat Proyek
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/>
            </svg>
          </a>
          <a
            href="#kegiatan"
            class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium mono-on-light border border-lightBorder dark:border-darkBorder text-slate-700 dark:text-slate-200 hover:border-lightAccent dark:hover:border-darkAccent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            Kegiatan &amp; Dokumentasi
          </a>
        </div>
      </article>

      <!-- 2. Kartu Terminal Arch Linux (kitty / fastfetch interaktif) -->
      <article class="md:col-span-2 rounded-3xl border border-slate-800 bg-[#0B0E14] text-slate-200 overflow-hidden flex flex-col shadow-xl shadow-black/20">
        <!-- Title bar kitty -->
        <div class="flex items-center justify-between gap-2 px-4 py-2.5 bg-[#12161F] border-b border-slate-800/90">
          <div class="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span class="w-2.5 h-2.5 rounded-full bg-rose-500/85"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-amber-400/85"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400/85"></span>
          </div>
          <span class="font-mono text-[11px] text-slate-400 truncate">${escapeHtml(t.windowTitle || 'kitty — vranxx@arch: ~')}</span>
          <span class="font-mono text-[10px] px-2 py-0.5 rounded bg-sky-500/15 text-[#38BDF8] shrink-0">Arch</span>
        </div>

        <!-- Tab command switcher -->
        <div role="tablist" aria-label="Tab tampilan terminal Arch" class="flex flex-wrap items-center gap-1.5 px-4 pt-3 pb-1">
          <button type="button" role="tab" data-term-tab="fastfetch">fastfetch</button>
          <button type="button" role="tab" data-term-tab="whoami">whoami</button>
          <button type="button" role="tab" data-term-tab="ls">ls proyek/</button>
          <button type="button" role="tab" data-term-tab="git">git status</button>
        </div>

        <!-- Layar output -->
        <div class="px-4 py-3 flex-1 overflow-x-auto space-y-2.5">
          <div id="arch-term-screen"></div>
          <div id="arch-term-history" class="space-y-2"></div>
        </div>

        <!-- Mini interactive prompt -->
        <form id="arch-term-form" class="flex items-center gap-2 px-4 py-2.5 bg-[#0F131B] border-t border-slate-800/90 font-mono text-[11px]">
          <label for="arch-term-input" class="shrink-0 select-none">
            <span class="text-emerald-400">${escapeHtml(t.userHost || 'vranxx@arch')}</span>:<span class="text-sky-400">~</span>$
          </label>
          <input
            id="arch-term-input"
            type="text"
            autocomplete="off"
            spellcheck="false"
            placeholder="ketik 'help' lalu Enter..."
            class="w-full bg-transparent text-slate-100 placeholder:text-slate-600 focus:outline-none"
          />
          <span class="w-1.5 h-3.5 bg-[#38BDF8] cursor-blink shrink-0" aria-hidden="true"></span>
        </form>
      </article>

      <!-- 3. Kartu Status & Jam Digital WIB -->
      <article class="bento-card rounded-3xl border border-lightBorder dark:border-darkBorder bg-lightCard dark:bg-darkCard p-5 flex flex-col justify-between gap-4">
        <div class="flex items-center gap-2">
          <span class="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span class="font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-400 truncate">${escapeHtml(p.statusLabel)}</span>
        </div>

        <div class="space-y-0.5">
          <p id="live-clock-time" class="font-mono text-2xl font-bold tracking-tight text-slate-900 dark:text-white">--:--:-- WIB</p>
          <p id="live-clock-date" class="font-mono text-xs text-[#52525B] dark:text-[#9CA3AF]">Memuat tanggal...</p>
        </div>

        <button
          id="hero-theme-toggle"
          type="button"
          class="w-full flex items-center justify-between px-3 py-2 rounded-xl border border-lightBorder dark:border-darkBorder bg-lightBg dark:bg-darkBg text-xs font-mono text-slate-700 dark:text-slate-200 hover:border-lightAccent dark:hover:border-darkAccent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <span id="hero-theme-label">${getCurrentTheme() === 'dark' ? 'Dark Terminal' : 'Light Monospace'}</span>
          <span class="text-lightAccent dark:text-darkAccent">Switch</span>
        </button>
      </article>

      <!-- 4. Kartu Tautan Sosial -->
      <article class="bento-card rounded-3xl border border-lightBorder dark:border-darkBorder bg-lightCard dark:bg-darkCard p-5 flex flex-col justify-between gap-4">
        <div class="flex items-center justify-between">
          <span class="font-mono text-xs uppercase tracking-wider text-[#52525B] dark:text-[#9CA3AF]">Tautan</span>
          <span class="font-mono text-[11px] text-lightAccent dark:text-darkAccent">@${escapeHtml(p.handle)}</span>
        </div>
        <div class="grid grid-cols-5 sm:grid-cols-3 gap-2">
          ${socialsHtml}
        </div>
      </article>

      <!-- 5. Kartu Tech Stack Ringkas -->
      <article class="bento-card rounded-3xl border border-lightBorder dark:border-darkBorder bg-lightCard dark:bg-darkCard p-5 flex flex-col justify-between gap-3">
        <div class="flex items-center justify-between">
          <span class="font-mono text-xs uppercase tracking-wider text-[#52525B] dark:text-[#9CA3AF]">Stack Utama</span>
          <a href="#stack" class="font-mono text-[11px] text-lightAccent dark:text-darkAccent hover:underline">Detail →</a>
        </div>
        <div class="flex flex-wrap gap-1.5">
          ${chipsHtml}
        </div>
      </article>

      <!-- 6. Kartu Kontak Cepat -->
      <article class="bento-card rounded-3xl border border-lightBorder dark:border-darkBorder bg-lightCard dark:bg-darkCard p-5 flex flex-col justify-between gap-3">
        <div>
          <span class="font-mono text-xs uppercase tracking-wider text-[#52525B] dark:text-[#9CA3AF]">Kontak Cepat</span>
          <p class="font-mono text-xs text-slate-700 dark:text-slate-300 truncate mt-1" title="${escapeHtml(p.email)}">${escapeHtml(p.email)}</p>
        </div>
        <div class="space-y-2">
          <button
            id="copy-email-btn"
            type="button"
            class="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-mono font-semibold bg-slate-900 text-white dark:bg-darkAccent dark:text-slate-950 hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"></rect><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"></path></svg>
            Copy Email
          </button>
          <button
            id="copy-npm-btn"
            type="button"
            class="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-mono border border-lightBorder dark:border-darkBorder text-slate-700 dark:text-slate-200 hover:border-lightAccent dark:hover:border-darkAccent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            Copy NPM (${escapeHtml(p.npm)})
          </button>
        </div>
      </article>
    `;

    renderTerminalTabs();
    renderTerminalOutput();

    container.querySelectorAll('[data-term-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTermTab = btn.getAttribute('data-term-tab') || 'fastfetch';
        renderTerminalTabs();
        renderTerminalOutput();
      });
    });

    document.getElementById('arch-term-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('arch-term-input');
      if (!input) return;
      runTerminalCommand(input.value);
      input.value = '';
    });

    document.getElementById('hero-theme-toggle')?.addEventListener('click', toggleTheme);
    document.getElementById('copy-email-btn')?.addEventListener('click', () => copyText(p.email, 'Email'));
    document.getElementById('copy-npm-btn')?.addEventListener('click', () => copyText(p.npm, 'NPM'));

    updateClock();
    if (clockTimer) clearInterval(clockTimer);
    clockTimer = setInterval(updateClock, 1000);
  }

  // ============================================================================
  // RENDER SEKSI 2: PROYEK UNGGULAN (Cacing Nokia + Terminal Sesi Build/Files/Git)
  // ============================================================================
  function getProjectTerminalContent(pr, tab) {
    const userHost = (stateData.PROFILE.terminal && stateData.PROFILE.terminal.userHost) || 'vranxx@arch';
    if (tab === 'files') {
      const rows = (pr.modularFiles || [])
        .map(
          (f) => `<div class="grid grid-cols-[62px_1fr] gap-2 text-[10.5px] sm:text-[11px]">
            <span class="text-slate-500">${escapeHtml(f.size)}</span>
            <div>
              <span class="text-emerald-300 font-medium">${escapeHtml(f.name)}</span>
              <span class="text-slate-400"> — ${escapeHtml(f.desc)}</span>
            </div>
          </div>`
        )
        .join('');
      return `
        <div class="font-mono space-y-2">
          <p class="text-[11px]"><span class="text-emerald-400">${escapeHtml(userHost)}</span>:<span class="text-sky-400">~/cacing-nokia</span>$ ls -lh</p>
          <div class="space-y-1.5">${rows}</div>
        </div>
      `;
    }

    if (tab === 'git') {
      const logs = (pr.gitLog || [])
        .map(
          (g) => `<div class="text-[10.5px] sm:text-[11px] leading-snug">
            <span class="text-amber-300">${escapeHtml(g.hash)}</span>
            <span class="text-sky-400"> (${escapeHtml(g.branch)})</span>
            <p class="text-slate-300 pl-2">${escapeHtml(g.msg)}</p>
          </div>`
        )
        .join('');
      return `
        <div class="font-mono space-y-2">
          <p class="text-[11px]"><span class="text-emerald-400">${escapeHtml(userHost)}</span>:<span class="text-sky-400">~/cacing-nokia</span>$ git log --oneline -n 5</p>
          <div class="space-y-1.5">${logs}</div>
        </div>
      `;
    }

    // Default: build
    return `
      <div class="font-mono text-[10.5px] sm:text-[11px] space-y-2 leading-relaxed">
        <p><span class="text-emerald-400">${escapeHtml(userHost)}</span>:<span class="text-sky-400">~/cacing-nokia</span>$ make</p>
        <div class="text-slate-400 space-y-0.5 pl-1">
          <p>g++ -std=c++17 -c main.cpp</p>
          <p>g++ -std=c++17 -c mekanik.cpp</p>
          <p>g++ -std=c++17 -c map.cpp</p>
          <p>g++ -std=c++17 -c visual.cpp</p>
          <p>g++ *.o <span class="text-sky-300">-lncurses</span> -o cacing-nokia</p>
        </div>
        <p class="text-emerald-400">[OK] Binary siap dijalankan via ./cacing-nokia</p>
        <p class="text-slate-500 pt-1">level: Classic (120ms) • Twin (90ms) • Cross (65ms)</p>
      </div>
    `;
  }

  function renderProjects() {
    const container = document.getElementById('projects-container');
    if (!container) return;
    const pr = (stateData.PROJECTS || [])[0];
    if (!pr) return;

    const repoBtn = safeUrl(pr.repoUrl)
      ? `<a href="${escapeHtml(safeUrl(pr.repoUrl))}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 font-mono text-xs font-medium px-4 py-2.5 rounded-xl border border-lightBorder dark:border-darkBorder text-slate-700 dark:text-slate-200 hover:border-lightAccent dark:hover:border-darkAccent transition-colors">Lihat Repo GitHub ↗</a>`
      : '';

    container.innerHTML = `
      <article class="bento-card reveal rounded-3xl border border-lightBorder dark:border-darkBorder bg-lightCard dark:bg-darkCard p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <!-- Kolom Kiri: Deskripsi & Aksi -->
        <div class="lg:col-span-7 flex flex-col justify-between gap-5">
          <div class="space-y-4">
            <div class="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span class="px-2.5 py-1 rounded-full bg-sky-500/10 text-lightAccent dark:text-darkAccent border border-sky-500/20">${escapeHtml(pr.category)}</span>
              <span class="px-2.5 py-1 rounded-full border border-lightBorder dark:border-darkBorder text-[#52525B] dark:text-[#9CA3AF]">${escapeHtml(pr.type)}</span>
              <span class="text-[#52525B] dark:text-[#9CA3AF]">${escapeHtml(pr.period)}</span>
            </div>

            <h3 class="mono-on-light text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug">${escapeHtml(pr.title)}</h3>
            <p class="text-sm sm:text-[15px] leading-relaxed text-[#52525B] dark:text-[#9CA3AF]">${escapeHtml(pr.summary)}</p>

            <div class="rounded-2xl border border-lightBorder dark:border-darkBorder bg-lightBg dark:bg-darkBg p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <p class="font-mono text-[#52525B] dark:text-[#9CA3AF] mb-1">Tim Kolaborasi</p>
                <p class="font-medium text-slate-900 dark:text-white">${escapeHtml(pr.team)}</p>
              </div>
              <div>
                <p class="font-mono text-[#52525B] dark:text-[#9CA3AF] mb-1">Peran</p>
                <p class="font-medium text-slate-900 dark:text-white">${escapeHtml(pr.role)}</p>
              </div>
            </div>

            <div class="flex flex-wrap gap-1.5">
              ${(pr.tags || [])
                .map(
                  (t) => `<span class="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-lightBg dark:bg-darkBg border border-lightBorder dark:border-darkBorder text-slate-700 dark:text-slate-300">${escapeHtml(t)}</span>`
                )
                .join('')}
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2.5 pt-2">
            <button
              id="open-featured-project-btn"
              type="button"
              class="inline-flex items-center gap-2 font-mono text-xs font-semibold px-4 py-2.5 rounded-xl bg-slate-900 text-white dark:bg-darkAccent dark:text-slate-950 hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Detail Studi Kasus
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
            </button>
            ${repoBtn}
          </div>
        </div>

        <!-- Kolom Kanan: Terminal Arch (build / files / git log) -->
        <div class="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#0B0E14] text-slate-200 overflow-hidden flex flex-col">
          <div class="flex items-center justify-between px-3.5 py-2 bg-[#12161F] border-b border-slate-800/90">
            <div class="flex items-center gap-1.5" aria-hidden="true">
              <span class="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
              <span class="w-2.5 h-2.5 rounded-full bg-amber-400/80"></span>
              <span class="w-2.5 h-2.5 rounded-full bg-emerald-400/80"></span>
            </div>
            <span class="font-mono text-[10px] text-slate-400 truncate">kitty — ~/cacing-nokia</span>
          </div>

          <div role="tablist" aria-label="Tab terminal proyek Cacing Nokia" class="flex items-center gap-1.5 px-3.5 pt-3 pb-1">
            <button type="button" role="tab" data-proj-term="build">build</button>
            <button type="button" role="tab" data-proj-term="files">files</button>
            <button type="button" role="tab" data-proj-term="git">git log</button>
          </div>

          <div id="proj-term-screen" class="px-3.5 py-3 flex-1 overflow-x-auto"></div>
        </div>
      </article>
    `;

    const syncProjTabs = () => {
      container.querySelectorAll('[data-proj-term]').forEach((btn) => {
        const active = btn.getAttribute('data-proj-term') === activeProjTermTab;
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
        btn.className = active
          ? 'font-mono text-[10.5px] px-2.5 py-1 rounded-md bg-sky-500/20 text-[#38BDF8] border border-sky-400/30 transition-colors'
          : 'font-mono text-[10.5px] px-2.5 py-1 rounded-md text-slate-400 hover:text-slate-200 border border-transparent transition-colors';
      });
      const scr = document.getElementById('proj-term-screen');
      if (scr) scr.innerHTML = getProjectTerminalContent(pr, activeProjTermTab);
    };

    syncProjTabs();
    container.querySelectorAll('[data-proj-term]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeProjTermTab = btn.getAttribute('data-proj-term') || 'build';
        syncProjTabs();
      });
    });

    document.getElementById('open-featured-project-btn')?.addEventListener('click', (e) => {
      openProjectModal(pr.id, e.currentTarget);
    });
  }

  // ============================================================================
  // MODAL DETAIL STUDI KASUS PROYEK
  // ============================================================================
  function openProjectModal(projectId, triggerEl) {
    const pr = (stateData.PROJECTS || []).find((item) => item.id === projectId);
    const modal = document.getElementById('project-modal');
    const body = document.getElementById('project-modal-body');
    if (!pr || !modal || !body) return;

    lastFocusedEl = triggerEl || document.activeElement;

    const highlightsHtml = (pr.highlights || []).length
      ? `<div class="space-y-2">
          <h4 class="font-mono text-xs uppercase tracking-wider text-lightAccent dark:text-darkAccent">Highlight Pengembangan</h4>
          <ul class="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            ${pr.highlights
              .map(
                (h) => `<li class="flex items-start gap-2.5"><span class="mt-2 w-1.5 h-1.5 rounded-full bg-lightAccent dark:bg-darkAccent shrink-0"></span><span>${escapeHtml(h)}</span></li>`
              )
              .join('')}
          </ul>
        </div>`
      : '';

    const tableHtml =
      pr.specsTableHeaders && pr.specsTableRows && pr.specsTableRows.length
        ? `<div class="space-y-2">
            <h4 class="font-mono text-xs uppercase tracking-wider text-lightAccent dark:text-darkAccent">${escapeHtml(pr.specsTableTitle || 'Spesifikasi')}</h4>
            <div class="overflow-x-auto rounded-2xl border border-lightBorder dark:border-darkBorder">
              <table class="w-full text-left text-xs sm:text-sm">
                <thead class="bg-lightBg dark:bg-darkBg font-mono text-slate-600 dark:text-slate-400">
                  <tr>${pr.specsTableHeaders.map((h) => `<th class="px-3.5 py-2.5 font-semibold">${escapeHtml(h)}</th>`).join('')}</tr>
                </thead>
                <tbody class="divide-y divide-lightBorder dark:divide-darkBorder">
                  ${pr.specsTableRows
                    .map(
                      (row) => `<tr class="text-slate-700 dark:text-slate-300">${row
                        .map((cell, idx) => `<td class="px-3.5 py-2.5 ${idx === 0 ? 'font-mono font-medium text-slate-900 dark:text-white' : ''}">${escapeHtml(cell)}</td>`)
                        .join('')}</tr>`
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
          </div>`
        : '';

    const cmdsHtml = (pr.buildCommands || []).length
      ? `<div class="space-y-2">
          <h4 class="font-mono text-xs uppercase tracking-wider text-lightAccent dark:text-darkAccent">Perintah Kompilasi (Linux / WSL)</h4>
          <div class="space-y-2">
            ${pr.buildCommands
              .map(
                (cmd, i) => `<div class="flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 font-mono text-[11px] text-emerald-300">
                  <code class="overflow-x-auto whitespace-nowrap">${escapeHtml(cmd)}</code>
                  <button type="button" data-copy-cmd="${i}" class="shrink-0 text-[10px] px-2 py-1 rounded-md border border-slate-700 text-slate-300 hover:border-sky-400 hover:text-sky-300">Copy</button>
                </div>`
              )
              .join('')}
          </div>
        </div>`
      : '';

    body.innerHTML = `
      <div class="pr-10 space-y-2">
        <div class="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span class="px-2.5 py-0.5 rounded-full bg-sky-500/10 text-lightAccent dark:text-darkAccent border border-sky-500/20">${escapeHtml(pr.category)}</span>
          <span class="text-[#52525B] dark:text-[#9CA3AF]">${escapeHtml(pr.period)}</span>
        </div>
        <h3 id="project-modal-title" class="mono-on-light text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">${escapeHtml(pr.title)}</h3>
        <p class="text-xs font-mono text-[#52525B] dark:text-[#9CA3AF]">${escapeHtml(pr.type || '')}</p>
      </div>

      <p class="text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">${escapeHtml(pr.summary)}</p>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div class="rounded-2xl border border-lightBorder dark:border-darkBorder bg-lightBg dark:bg-darkBg p-3.5">
          <p class="font-mono text-[#52525B] dark:text-[#9CA3AF] mb-1">Tim Kolaborasi</p>
          <p class="font-medium text-slate-900 dark:text-white">${escapeHtml(pr.team || '-')}</p>
        </div>
        <div class="rounded-2xl border border-lightBorder dark:border-darkBorder bg-lightBg dark:bg-darkBg p-3.5">
          <p class="font-mono text-[#52525B] dark:text-[#9CA3AF] mb-1">Peran</p>
          <p class="font-medium text-slate-900 dark:text-white">${escapeHtml(pr.role || '-')}</p>
        </div>
      </div>

      ${highlightsHtml}
      ${tableHtml}
      ${cmdsHtml}
    `;

    body.querySelectorAll('[data-copy-cmd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-copy-cmd'));
        const cmd = (pr.buildCommands || [])[idx];
        if (cmd) copyText(cmd, 'Perintah build');
      });
    });

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.classList.add('overflow-hidden');
    document.getElementById('project-modal-close')?.focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') lastFocusedEl.focus();
  }

  // ============================================================================
  // RENDER SEKSI 3: KEGIATAN & ORGANISASI (HANYA TOMBOL "LIHAT DOKUMENTASI")
  // ============================================================================
  function renderActivities() {
    const grid = document.getElementById('activities-grid');
    if (!grid) return;

    grid.innerHTML = (stateData.ACTIVITIES || [])
      .map((act) => {
        const hasDoc = Boolean(safeUrl(act.docUrl) || tempDocPreviews[act.id]);
        return `<article class="bento-card reveal rounded-3xl border border-lightBorder dark:border-darkBorder bg-lightCard dark:bg-darkCard p-6 flex flex-col justify-between gap-5">
          <div class="space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
              <span class="px-2.5 py-0.5 rounded-full bg-sky-500/10 text-lightAccent dark:text-darkAccent border border-sky-500/20">${escapeHtml(act.badge || 'Kegiatan')}</span>
              <span class="text-[11px] text-[#52525B] dark:text-[#9CA3AF]">${escapeHtml(act.period || '')}</span>
            </div>

            <h3 class="mono-on-light text-lg font-bold text-slate-900 dark:text-white leading-snug">${escapeHtml(act.title)}</h3>
            <p class="text-sm text-[#52525B] dark:text-[#9CA3AF] leading-relaxed">${escapeHtml(act.summary)}</p>

            <ul class="space-y-1.5 pt-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              ${(act.details || [])
                .map(
                  (d) => `<li class="flex items-start gap-2"><span class="mt-2 w-1.5 h-1.5 rounded-full bg-lightAccent dark:bg-darkAccent shrink-0"></span><span>${escapeHtml(d)}</span></li>`
                )
                .join('')}
            </ul>
          </div>

          <div class="pt-4 border-t border-lightBorder dark:border-darkBorder flex items-center justify-between gap-3">
            <span class="font-mono text-[10.5px] ${hasDoc ? 'text-emerald-600 dark:text-emerald-400' : 'text-[#52525B] dark:text-[#9CA3AF]'}">
              ${hasDoc ? '● Dokumentasi terpasang' : '○ Siap ditautkan'}
            </span>
            <button
              type="button"
              data-open-doc="${escapeHtml(act.id)}"
              class="inline-flex items-center gap-2 font-mono text-xs font-semibold px-4 py-2 rounded-xl bg-slate-900 text-white dark:bg-darkAccent dark:text-slate-950 hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2"></rect>
                <circle cx="8.5" cy="10" r="1.5"></circle>
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 15l-5-5L5 19"></path>
              </svg>
              Lihat Dokumentasi
            </button>
          </div>
        </article>`;
      })
      .join('');

    grid.querySelectorAll('button[data-open-doc]').forEach((btn) => {
      btn.addEventListener('click', () => openDocModal(btn.getAttribute('data-open-doc'), btn));
    });
  }

  // ============================================================================
  // MODAL DOKUMENTASI KEGIATAN
  // ============================================================================
  function openDocModal(activityId, triggerEl) {
    const act = (stateData.ACTIVITIES || []).find((a) => a.id === activityId);
    const modal = document.getElementById('doc-modal');
    const meta = document.getElementById('doc-modal-meta');
    const title = document.getElementById('doc-modal-title');
    const stage = document.getElementById('doc-modal-stage');
    const note = document.getElementById('doc-modal-note');
    const actions = document.getElementById('doc-modal-actions');
    if (!act || !modal || !stage) return;

    lastFocusedEl = triggerEl || document.activeElement;
    if (meta) meta.textContent = `${act.badge || 'Kegiatan'} • ${act.period || ''}`;
    if (title) title.textContent = `Dokumentasi — ${act.title}`;
    if (note) note.textContent = act.docCaption || act.summary || '';

    const activeSrc = tempDocPreviews[act.id] || safeUrl(act.docUrl);
    const placeholderPath = act.docPlaceholderPath || 'assets/dokumentasi.jpg';

    if (activeSrc && isImageUrl(activeSrc)) {
      stage.innerHTML = `<img id="doc-modal-img" src="${escapeHtml(activeSrc)}" alt="Dokumentasi ${escapeHtml(act.title)}" class="w-full max-h-[60vh] object-contain mx-auto bg-slate-950" />`;
      const imgEl = document.getElementById('doc-modal-img');
      if (imgEl) {
        imgEl.addEventListener('error', () => {
          stage.innerHTML = `<div class="p-8 text-center font-mono text-xs text-slate-400">File gambar belum ditemukan di path <span class="text-sky-400">${escapeHtml(placeholderPath)}</span>. Letakkan foto di folder assets/ atau perbarui docUrl di js/data.js.</div>`;
        });
      }
    } else if (activeSrc && /^https?:\/\//i.test(activeSrc)) {
      stage.innerHTML = `
        <div class="w-full min-h-[240px] flex flex-col items-center justify-center p-6 text-center gap-3">
          <p class="font-mono text-xs text-sky-400">&gt;_ TAUTAN_DOKUMENTASI_EKSTERNAL</p>
          <p class="text-sm text-slate-200 max-w-md">${escapeHtml(act.title)}</p>
          <a href="${escapeHtml(activeSrc)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 font-mono text-xs font-semibold px-4 py-2 rounded-xl bg-sky-400 text-slate-950 hover:opacity-90">Buka Tautan Dokumentasi ↗</a>
        </div>`;
    } else {
      stage.innerHTML = `
        <div class="w-full min-h-[240px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900">
          <p class="font-mono text-xs text-sky-400 mb-2">&gt;_ SLOT_DOKUMENTASI_SIAP_DIISI</p>
          <p class="text-sm sm:text-base font-semibold text-white max-w-md">${escapeHtml(act.title)}</p>
          <p class="text-xs text-slate-400 mt-2 max-w-md leading-relaxed">
            Letakkan foto dokumentasi di <code class="font-mono text-emerald-300">${escapeHtml(placeholderPath)}</code> lalu isi properti <code class="font-mono text-sky-300">docUrl</code> di <code class="font-mono text-sky-300">js/data.js</code> (bisa juga isi URL gambar/Google Drive).
          </p>
        </div>`;
    }

    if (actions) {
      actions.innerHTML = `
        <label class="cursor-pointer inline-flex items-center gap-1.5 font-mono text-[11px] px-3 py-1.5 rounded-xl border border-lightBorder dark:border-darkBorder text-slate-700 dark:text-slate-200 hover:border-sky-400 transition-colors">
          <span>Uji Foto Lokal</span>
          <input id="doc-temp-upload" type="file" accept="image/*" class="sr-only" />
        </label>
        ${tempDocPreviews[act.id] ? '<button id="doc-temp-clear" type="button" class="font-mono text-[11px] px-3 py-1.5 rounded-xl border border-rose-500/40 text-rose-400 hover:bg-rose-500/10">Hapus Uji</button>' : ''}
      `;

      document.getElementById('doc-temp-upload')?.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        if (tempDocPreviews[act.id]) URL.revokeObjectURL(tempDocPreviews[act.id]);
        tempDocPreviews[act.id] = URL.createObjectURL(file);
        renderActivities();
        openDocModal(act.id, triggerEl);
        showToast('Foto pratinjau lokal dimuat (sementara).');
      });

      document.getElementById('doc-temp-clear')?.addEventListener('click', () => {
        if (tempDocPreviews[act.id]) URL.revokeObjectURL(tempDocPreviews[act.id]);
        delete tempDocPreviews[act.id];
        renderActivities();
        openDocModal(act.id, triggerEl);
      });
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.classList.add('overflow-hidden');
    document.getElementById('doc-modal-close')?.focus();
  }

  function closeDocModal() {
    const modal = document.getElementById('doc-modal');
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') lastFocusedEl.focus();
  }

  // ============================================================================
  // RENDER SEKSI 4: TIMELINE
  // ============================================================================
  function renderTimeline() {
    const list = document.getElementById('timeline-list');
    if (!list) return;
    list.innerHTML = (stateData.TIMELINE || [])
      .map(
        (item) => `<li class="reveal relative pl-6 sm:pl-8">
          <span class="absolute -left-[7px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-lightCard dark:border-darkCard bg-lightAccent dark:bg-darkAccent shadow" aria-hidden="true"></span>
          <div class="space-y-1.5">
            <span class="font-mono text-xs font-semibold text-lightAccent dark:text-darkAccent">${escapeHtml(item.period)}</span>
            <h3 class="mono-on-light text-base sm:text-lg font-bold text-slate-900 dark:text-white">${escapeHtml(item.title)}</h3>
            <p class="text-sm text-[#52525B] dark:text-[#9CA3AF] leading-relaxed max-w-3xl">${escapeHtml(item.description)}</p>
            <div class="flex flex-wrap gap-1.5 pt-1">
              ${(item.tags || [])
                .map(
                  (t) => `<span class="font-mono text-[11px] px-2 py-0.5 rounded-md border border-lightBorder dark:border-darkBorder bg-lightBg dark:bg-darkBg text-slate-600 dark:text-slate-300">${escapeHtml(t)}</span>`
                )
                .join('')}
            </div>
          </div>
        </li>`
      )
      .join('');
  }

  // ============================================================================
  // RENDER SEKSI 5: TECH STACK & TOOLTIP
  // ============================================================================
  function renderStack() {
    const grid = document.getElementById('stack-grid');
    if (!grid) return;
    grid.innerHTML = (stateData.TECH_STACK || [])
      .map(
        (group) => `<article class="bento-card reveal rounded-3xl border border-lightBorder dark:border-darkBorder bg-lightCard dark:bg-darkCard p-6 space-y-4">
          <div>
            <h3 class="mono-on-light text-base sm:text-lg font-bold text-slate-900 dark:text-white">${escapeHtml(group.group)}</h3>
            <p class="text-xs text-[#52525B] dark:text-[#9CA3AF] mt-0.5">${escapeHtml(group.subtitle || '')}</p>
          </div>
          <div class="flex flex-wrap gap-2">
            ${(group.items || [])
              .map(
                (item) => `<button
                  type="button"
                  data-tooltip-open="false"
                  class="stack-chip font-mono text-xs sm:text-[13px] px-3.5 py-2 rounded-xl border border-lightBorder dark:border-darkBorder bg-lightBg dark:bg-darkBg text-slate-800 dark:text-slate-200 hover:border-lightAccent dark:hover:border-darkAccent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 transition-colors"
                >
                  ${escapeHtml(item.name)}
                  <span role="tooltip" class="stack-tooltip absolute bottom-full left-1/2 mb-2 z-20 w-56 rounded-xl border border-lightBorder dark:border-darkBorder bg-slate-900 text-slate-100 dark:bg-slate-950 px-3 py-2 text-[11px] font-sans leading-snug text-left shadow-xl">
                    ${escapeHtml(item.tip)}
                  </span>
                </button>`
              )
              .join('')}
          </div>
        </article>`
      )
      .join('');

    grid.querySelectorAll('.stack-chip').forEach((chip) => {
      chip.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = chip.getAttribute('data-tooltip-open') === 'true';
        grid.querySelectorAll('.stack-chip').forEach((c) => c.setAttribute('data-tooltip-open', 'false'));
        chip.setAttribute('data-tooltip-open', isOpen ? 'false' : 'true');
      });
    });
  }

  // ============================================================================
  // RENDER SEKSI 6: GALERI VIDEO TUNGGAL & LIGHTBOX
  // ============================================================================
  function getYoutubeEmbedUrl(url) {
    const raw = String(url || '').trim();
    const match = raw.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    if (!match) return '';
    return `https://www.youtube.com/embed/${match[1]}?autoplay=1&rel=0`;
  }

  function renderVideos() {
    const grid = document.getElementById('videos-grid');
    if (!grid) return;
    grid.innerHTML = (stateData.VIDEOS || [])
      .map(
        (v) => `<article class="bento-card reveal rounded-3xl border border-lightBorder dark:border-darkBorder bg-lightCard dark:bg-darkCard overflow-hidden grid grid-cols-1 md:grid-cols-12">
          <button
            type="button"
            data-open-video="${escapeHtml(v.id)}"
            aria-label="Putar video ${escapeHtml(v.title)}"
            class="group relative md:col-span-7 aspect-video w-full bg-slate-950 flex flex-col items-center justify-center p-6 text-center overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-400"
          >
            <div class="absolute inset-0 bg-gradient-to-br from-sky-500/20 via-slate-950 to-emerald-500/15"></div>
            <div class="relative z-10 flex flex-col items-center gap-3">
              <span class="w-14 h-14 rounded-full bg-white/10 border border-white/25 backdrop-blur-sm flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-sky-400 group-hover:text-slate-950 group-hover:border-sky-400 transition-all">
                <svg class="w-6 h-6 ml-0.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
              </span>
              <span class="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-black/50 border border-white/15 text-slate-200">${escapeHtml(v.duration || 'Video')}</span>
            </div>
            <span class="relative z-10 mt-3 font-mono text-[10px] text-slate-400">
              ${safeUrl(v.videoUrl) ? 'Klik untuk memutar video' : 'Siap ditautkan (YouTube / MP4 lokal via js/data.js)'}
            </span>
          </button>

          <div class="md:col-span-5 p-6 flex flex-col justify-center gap-3">
            <p class="font-mono text-xs text-lightAccent dark:text-darkAccent">${escapeHtml(v.platform || 'Video')}</p>
            <h3 class="mono-on-light text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">${escapeHtml(v.title)}</h3>
            <p class="text-sm text-[#52525B] dark:text-[#9CA3AF] leading-relaxed">${escapeHtml(v.description)}</p>
          </div>
        </article>`
      )
      .join('');

    grid.querySelectorAll('button[data-open-video]').forEach((btn) => {
      btn.addEventListener('click', () => openVideoModal(btn.getAttribute('data-open-video'), btn));
    });
  }

  function openVideoModal(videoId, triggerEl) {
    const v = (stateData.VIDEOS || []).find((item) => item.id === videoId);
    const modal = document.getElementById('video-modal');
    const stage = document.getElementById('video-modal-stage');
    const title = document.getElementById('video-modal-title');
    const meta = document.getElementById('video-modal-meta');
    const desc = document.getElementById('video-modal-desc');
    if (!v || !modal || !stage) return;

    lastFocusedEl = triggerEl || document.activeElement;
    if (title) title.textContent = v.title;
    if (meta) meta.textContent = `${v.platform || 'Video'} • ${v.duration || ''}`;
    if (desc) desc.textContent = v.description || '';

    const url = safeUrl(v.videoUrl);
    const ytEmbed = getYoutubeEmbedUrl(url);
    if (ytEmbed) {
      stage.innerHTML = `<iframe src="${escapeHtml(ytEmbed)}" title="${escapeHtml(v.title)}" class="w-full h-full" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    } else if (url && /\.mp4($|\?)/i.test(url)) {
      stage.innerHTML = `<video src="${escapeHtml(url)}" controls autoplay class="w-full h-full bg-black"></video>`;
    } else {
      stage.innerHTML = `
        <div class="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900">
          <div class="font-mono text-xs text-sky-400 mb-2">&gt;_ SLOT_VIDEO_SIAP_DITAUTKAN</div>
          <p class="text-sm sm:text-base font-semibold text-white max-w-md">${escapeHtml(v.title)}</p>
          <p class="text-xs text-slate-400 mt-2 max-w-md">
            Buka <code class="font-mono text-sky-300">js/data.js</code> lalu isi <code class="font-mono text-sky-300">videoUrl</code> dengan tautan YouTube atau file lokal (misal: <code class="font-mono text-emerald-300">"assets/demo-cacing-nokia.mp4"</code>).
          </p>
        </div>`;
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.classList.add('overflow-hidden');
    document.getElementById('video-modal-close')?.focus();
  }

  function closeVideoModal() {
    const modal = document.getElementById('video-modal');
    const stage = document.getElementById('video-modal-stage');
    if (!modal || modal.classList.contains('hidden')) return;
    if (stage) stage.innerHTML = '';
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') lastFocusedEl.focus();
  }

  // ============================================================================
  // RENDER FOOTER
  // ============================================================================
  function renderFooter() {
    const footer = document.getElementById('footer-content');
    if (!footer) return;
    const p = stateData.PROFILE;
    const socials = (p.socials || [])
      .map(
        (s) => `<a href="${escapeHtml(safeUrl(s.url) || '#')}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(s.name)}" class="text-[#52525B] dark:text-[#9CA3AF] hover:text-lightAccent dark:hover:text-darkAccent transition-colors">${getSocialIcon(s.icon)}</a>`
      )
      .join('');

    footer.innerHTML = `
      <div class="text-center sm:text-left space-y-1">
        <p class="font-mono text-slate-900 dark:text-white font-medium">@${escapeHtml(p.handle)} • ${escapeHtml(p.fullName)} • SI FMIPA Unila (${escapeHtml(p.npm)})</p>
        <p class="text-xs">Dibangun dengan HTML, Tailwind CSS &amp; Vanilla JS — Data terpusat di <code class="font-mono">js/data.js</code></p>
      </div>
      <div class="flex items-center gap-4">
        <div class="flex items-center gap-3">${socials}</div>
        <a href="#beranda" class="font-mono text-xs px-3 py-1.5 rounded-xl border border-lightBorder dark:border-darkBorder text-slate-700 dark:text-slate-200 hover:border-lightAccent dark:hover:border-darkAccent transition-colors whitespace-nowrap">↑ Atas</a>
      </div>
    `;
  }

  // ============================================================================
  // SCROLL REVEAL & SCROLLSPY
  // ============================================================================
  let revealObserver = null;
  function initScrollReveal() {
    if (revealObserver) revealObserver.disconnect();
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => revealObserver.observe(el));
  }

  function initScrollSpy() {
    const sections = ['beranda', 'proyek', 'kegiatan', 'jejak', 'stack', 'video'];
    const navLinks = document.querySelectorAll('[data-nav]');
    const setActive = (id) => {
      navLinks.forEach((link) => {
        const match = link.getAttribute('data-nav') === id;
        if (match) {
          link.classList.add('bg-slate-900', 'text-white', 'dark:bg-darkAccent/15', 'dark:text-darkAccent');
          link.classList.remove('text-slate-600', 'dark:text-slate-400');
        } else {
          link.classList.remove('bg-slate-900', 'text-white', 'dark:bg-darkAccent/15', 'dark:text-darkAccent');
          link.classList.add('text-slate-600', 'dark:text-slate-400');
        }
      });
    };

    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible && visible.target.id) setActive(visible.target.id);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    setActive('beranda');
  }

  // ============================================================================
  // PANEL EDITOR VISUAL & EKSPOR data.js
  // ============================================================================
  function buildDataJsString() {
    const d = stateData;
    const s = (obj) => JSON.stringify(obj, null, 2);
    return `/**
 * File ini diekspor dari Panel Edit Data portofolio.
 * Ganti isi js/data.js dengan kode ini lalu push ke GitHub.
 */

const PROFILE = ${s(d.PROFILE)};

const PROJECTS = ${s(d.PROJECTS)};

const ACTIVITIES = ${s(d.ACTIVITIES)};

const TIMELINE = ${s(d.TIMELINE)};

const TECH_STACK = ${s(d.TECH_STACK)};

const VIDEOS = ${s(d.VIDEOS)};

window.PORTFOLIO_DATA = {
  PROFILE,
  PROJECTS,
  ACTIVITIES,
  TIMELINE,
  TECH_STACK,
  VIDEOS,
};
`;
  }

  function renderEditorBody() {
    const body = document.getElementById('editor-body');
    if (!body) return;

    document.querySelectorAll('.editor-tab').forEach((tab) => {
      const active = tab.getAttribute('data-editor-tab') === activeEditorTab;
      tab.classList.toggle('border-sky-400', active);
      tab.classList.toggle('text-lightAccent', active);
      tab.classList.toggle('dark:text-darkAccent', active);
      tab.classList.toggle('font-semibold', active);
      tab.classList.toggle('border-transparent', !active);
      tab.classList.toggle('text-slate-500', !active);
      tab.classList.toggle('dark:text-slate-400', !active);
    });

    const inputCls =
      'w-full rounded-xl border border-lightBorder dark:border-darkBorder bg-lightBg dark:bg-darkBg px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-400';

    if (activeEditorTab === 'profile') {
      const p = stateData.PROFILE;
      const t = p.terminal || {};
      body.innerHTML = `
        <div class="space-y-3">
          <p class="font-mono text-xs font-semibold text-lightAccent dark:text-darkAccent">Identitas &amp; Kontak</p>
          <label class="block space-y-1">
            <span class="font-mono text-xs text-[#52525B] dark:text-[#9CA3AF]">Nama Lengkap</span>
            <input id="ed-fullName" type="text" value="${escapeHtml(p.fullName)}" class="${inputCls}" />
          </label>
          <div class="grid grid-cols-2 gap-3">
            <label class="block space-y-1">
              <span class="font-mono text-xs text-[#52525B] dark:text-[#9CA3AF]">Handle</span>
              <input id="ed-handle" type="text" value="${escapeHtml(p.handle)}" class="${inputCls}" />
            </label>
            <label class="block space-y-1">
              <span class="font-mono text-xs text-[#52525B] dark:text-[#9CA3AF]">NPM</span>
              <input id="ed-npm" type="text" value="${escapeHtml(p.npm)}" class="${inputCls}" />
            </label>
          </div>
          <label class="block space-y-1">
            <span class="font-mono text-xs text-[#52525B] dark:text-[#9CA3AF]">Email Kontak</span>
            <input id="ed-email" type="email" value="${escapeHtml(p.email)}" class="${inputCls}" />
          </label>
          <label class="block space-y-1">
            <span class="font-mono text-xs text-[#52525B] dark:text-[#9CA3AF]">Bio Ringkas</span>
            <textarea id="ed-bio" rows="2" class="${inputCls}">${escapeHtml(p.bio)}</textarea>
          </label>

          <p class="font-mono text-xs font-semibold text-lightAccent dark:text-darkAccent pt-2 border-t border-lightBorder dark:border-darkBorder">Info Terminal Arch (fastfetch)</p>
          <div class="grid grid-cols-2 gap-3">
            <label class="block space-y-1">
              <span class="font-mono text-xs text-[#52525B] dark:text-[#9CA3AF]">user@host</span>
              <input id="ed-term-user" type="text" value="${escapeHtml(t.userHost || '')}" class="${inputCls}" />
            </label>
            <label class="block space-y-1">
              <span class="font-mono text-xs text-[#52525B] dark:text-[#9CA3AF]">OS</span>
              <input id="ed-term-os" type="text" value="${escapeHtml(t.os || '')}" class="${inputCls}" />
            </label>
            <label class="block space-y-1">
              <span class="font-mono text-xs text-[#52525B] dark:text-[#9CA3AF]">Host</span>
              <input id="ed-term-host" type="text" value="${escapeHtml(t.host || '')}" class="${inputCls}" />
            </label>
            <label class="block space-y-1">
              <span class="font-mono text-xs text-[#52525B] dark:text-[#9CA3AF]">WM</span>
              <input id="ed-term-wm" type="text" value="${escapeHtml(t.wm || '')}" class="${inputCls}" />
            </label>
            <label class="block space-y-1">
              <span class="font-mono text-xs text-[#52525B] dark:text-[#9CA3AF]">Terminal</span>
              <input id="ed-term-app" type="text" value="${escapeHtml(t.terminal || '')}" class="${inputCls}" />
            </label>
            <label class="block space-y-1">
              <span class="font-mono text-xs text-[#52525B] dark:text-[#9CA3AF]">Editor</span>
              <input id="ed-term-editor" type="text" value="${escapeHtml(t.editor || '')}" class="${inputCls}" />
            </label>
          </div>

          <button id="ed-save-profile" type="button" class="w-full py-2 rounded-xl font-mono text-xs font-semibold bg-slate-900 text-white dark:bg-darkAccent dark:text-slate-950 hover:opacity-90">
            Terapkan Perubahan
          </button>
        </div>
      `;

      document.getElementById('ed-save-profile')?.addEventListener('click', () => {
        stateData.PROFILE.fullName = document.getElementById('ed-fullName').value.trim() || stateData.PROFILE.fullName;
        stateData.PROFILE.handle = document.getElementById('ed-handle').value.trim() || stateData.PROFILE.handle;
        stateData.PROFILE.npm = document.getElementById('ed-npm').value.trim() || stateData.PROFILE.npm;
        stateData.PROFILE.email = document.getElementById('ed-email').value.trim() || stateData.PROFILE.email;
        stateData.PROFILE.bio = document.getElementById('ed-bio').value.trim();
        stateData.PROFILE.terminal = {
          ...(stateData.PROFILE.terminal || {}),
          userHost: document.getElementById('ed-term-user').value.trim() || 'vranxx@arch',
          os: document.getElementById('ed-term-os').value.trim() || 'Arch Linux x86_64',
          host: document.getElementById('ed-term-host').value.trim() || 'HP Victus 16',
          wm: document.getElementById('ed-term-wm').value.trim() || 'Hyprland (Wayland)',
          terminal: document.getElementById('ed-term-app').value.trim() || 'kitty',
          editor: document.getElementById('ed-term-editor').value.trim() || 'Visual Studio Code',
        };
        saveDraftData();
        renderAll();
        showToast('Profil & terminal diperbarui!');
      });
    } else if (activeEditorTab === 'activities') {
      const itemsHtml = (stateData.ACTIVITIES || [])
        .map(
          (act, i) => `<div class="rounded-2xl border border-lightBorder dark:border-darkBorder bg-lightBg dark:bg-darkBg p-3.5 space-y-2">
            <p class="font-mono text-xs font-semibold text-slate-900 dark:text-white">${escapeHtml(act.title)}</p>
            <input data-act-idx="${i}" data-act-field="period" type="text" value="${escapeHtml(act.period || '')}" placeholder="Periode" class="${inputCls}" />
            <input data-act-idx="${i}" data-act-field="docUrl" type="text" value="${escapeHtml(act.docUrl || '')}" placeholder="Path/URL dokumentasi (misal: assets/dok.jpg)" class="${inputCls}" />
            <input data-act-idx="${i}" data-act-field="docCaption" type="text" value="${escapeHtml(act.docCaption || '')}" placeholder="Keterangan foto dokumentasi" class="${inputCls}" />
          </div>`
        )
        .join('');

      body.innerHTML = `
        <div class="space-y-3">
          <p class="text-xs text-[#52525B] dark:text-[#9CA3AF]">Tautkan path lokal (<code class="font-mono">assets/nama-file.jpg</code>) atau URL gambar/Drive untuk tiap kegiatan.</p>
          ${itemsHtml}
          <button id="ed-save-activities" type="button" class="w-full py-2 rounded-xl font-mono text-xs font-semibold bg-slate-900 text-white dark:bg-darkAccent dark:text-slate-950 hover:opacity-90">
            Simpan Perubahan Kegiatan
          </button>
        </div>
      `;

      document.getElementById('ed-save-activities')?.addEventListener('click', () => {
        body.querySelectorAll('[data-act-idx]').forEach((el) => {
          const idx = Number(el.getAttribute('data-act-idx'));
          const field = el.getAttribute('data-act-field');
          if (stateData.ACTIVITIES[idx] && field) {
            stateData.ACTIVITIES[idx][field] = el.value.trim();
          }
        });
        saveDraftData();
        renderAll();
        showToast('Dokumentasi kegiatan diperbarui!');
      });
    } else {
      const code = buildDataJsString();
      body.innerHTML = `
        <div class="space-y-2">
          <p class="text-xs text-[#52525B] dark:text-[#9CA3AF]">
            Gunakan tombol <strong>Salin data.js</strong> atau <strong>Unduh data.js</strong> di bawah, lalu timpa file <code class="font-mono text-lightAccent dark:text-darkAccent">js/data.js</code> di folder proyekmu.
          </p>
          <pre class="rounded-2xl border border-lightBorder dark:border-darkBorder bg-slate-950 text-emerald-300 font-mono text-[11px] p-3.5 overflow-x-auto max-h-[55vh]"><code>${escapeHtml(code)}</code></pre>
        </div>
      `;
    }
  }

  function openEditor() {
    const drawer = document.getElementById('editor-drawer');
    if (!drawer) return;
    drawer.classList.remove('hidden');
    drawer.classList.add('flex');
    document.body.classList.add('overflow-hidden');
    renderEditorBody();
  }

  function closeEditor() {
    const drawer = document.getElementById('editor-drawer');
    if (!drawer || drawer.classList.contains('hidden')) return;
    drawer.classList.add('hidden');
    drawer.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
  }

  function downloadDataJs() {
    const blob = new Blob([buildDataJsString()], { type: 'text/javascript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'data.js';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('File data.js berhasil diunduh!');
  }

  // ============================================================================
  // RENDER SEMUA & BIND EVENT GLOBAL
  // ============================================================================
  function renderAll() {
    renderHero();
    renderProjects();
    renderActivities();
    renderTimeline();
    renderStack();
    renderVideos();
    renderFooter();
    initScrollReveal();
  }

  function bindGlobalEvents() {
    document.getElementById('theme-toggle-nav')?.addEventListener('click', toggleTheme);

    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobilePanel = document.getElementById('mobile-menu-panel');
    const iconOpen = document.getElementById('mobile-menu-icon-open');
    const iconClose = document.getElementById('mobile-menu-icon-close');

    const closeMobileMenu = () => {
      if (!mobilePanel) return;
      mobilePanel.classList.add('hidden');
      mobileBtn?.setAttribute('aria-expanded', 'false');
      iconOpen?.classList.remove('hidden');
      iconClose?.classList.add('hidden');
    };

    mobileBtn?.addEventListener('click', () => {
      if (!mobilePanel) return;
      const hidden = mobilePanel.classList.contains('hidden');
      if (hidden) {
        mobilePanel.classList.remove('hidden');
        mobileBtn.setAttribute('aria-expanded', 'true');
        iconOpen?.classList.add('hidden');
        iconClose?.classList.remove('hidden');
      } else {
        closeMobileMenu();
      }
    });

    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.getElementById('project-modal-close')?.addEventListener('click', closeProjectModal);
    document.getElementById('project-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'project-modal') closeProjectModal();
    });

    document.getElementById('doc-modal-close')?.addEventListener('click', closeDocModal);
    document.getElementById('doc-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'doc-modal') closeDocModal();
    });

    document.getElementById('video-modal-close')?.addEventListener('click', closeVideoModal);
    document.getElementById('video-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'video-modal') closeVideoModal();
    });

    document.getElementById('open-editor-btn')?.addEventListener('click', openEditor);
    document.getElementById('editor-close-btn')?.addEventListener('click', closeEditor);
    document.getElementById('editor-drawer')?.addEventListener('click', (e) => {
      if (e.target.id === 'editor-drawer') closeEditor();
    });
    document.querySelectorAll('.editor-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        activeEditorTab = tab.getAttribute('data-editor-tab') || 'profile';
        renderEditorBody();
      });
    });
    document.getElementById('editor-copy-btn')?.addEventListener('click', () => copyText(buildDataJsString(), 'Kode data.js'));
    document.getElementById('editor-download-btn')?.addEventListener('click', downloadDataJs);
    document.getElementById('editor-reset-btn')?.addEventListener('click', () => {
      localStorage.removeItem(STORAGE_DATA_KEY);
      stateData = clone(baseData);
      Object.values(tempDocPreviews).forEach((u) => URL.revokeObjectURL(u));
      tempDocPreviews = {};
      renderAll();
      renderEditorBody();
      showToast('Data dikembalikan ke default js/data.js');
    });

    document.addEventListener('click', () => {
      document.querySelectorAll('.stack-chip[data-tooltip-open="true"]').forEach((el) => {
        el.setAttribute('data-tooltip-open', 'false');
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeProjectModal();
        closeDocModal();
        closeVideoModal();
        closeEditor();
        closeMobileMenu();
      }
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        openEditor();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderAll();
    bindGlobalEvents();
    initScrollSpy();
  });
})();
