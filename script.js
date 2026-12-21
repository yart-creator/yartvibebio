/* ============================================================
   script.js — YART / loader БЕЗ СТАТУСА
   ============================================================ */

(function () {
  'use strict';

  /* ============================================================
     1. ЗАГРУЗЧИК — ТОЛЬКО ПРОФИЛЬ, БЕЗ СТАТУСА
     ============================================================ */
  const loader = document.getElementById('loader');
  const codeEl = document.getElementById('loader-code');

  const codeLines = [
    { text: '$ open yartbio', cls: 'white' },
    { text: '  → loading profile...', cls: 'dim' },
    { text: '  → user: YART', cls: '' },
    { text: '  → role: vibe coder / programmer', cls: '' }
  ];

  let loaderDone = false;

  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function typeLoader() {
    if (!codeEl || loaderDone) return;

    let lineIndex = 0;
    let charIndex = 0;
    let currentLine = '';

    function renderCurrent() {
      const done = codeLines
        .slice(0, lineIndex)
        .map(l => `<span class="${l.cls}">${escapeHtml(l.text)}</span>`)
        .join('\n');

      const active = lineIndex < codeLines.length
        ? (lineIndex > 0 ? '\n' : '') +
          `<span class="${codeLines[lineIndex].cls}">${escapeHtml(currentLine)}</span><span class="block-cursor"></span>`
        : '';

      codeEl.innerHTML = done + active;
    }

    function step() {
      if (lineIndex >= codeLines.length) {
        finishLoader();
        return;
      }

      const line = codeLines[lineIndex];

      if (charIndex < line.text.length) {
        currentLine += line.text[charIndex++];
        renderCurrent();
        setTimeout(step, 14 + Math.random() * 20);
      } else {
        lineIndex++;
        charIndex = 0;
        currentLine = '';
        renderCurrent();
        setTimeout(step, 80 + Math.random() * 90);
      }
    }

    step();
  }

  function finishLoader() {
    if (loaderDone) return;
    loaderDone = true;

    setTimeout(() => {
      if (loader) loader.classList.add('hidden');
      document.body.classList.remove('loading');
      startRoleTyping();
    }, 500);
  }

  document.body.classList.add('loading');

  window.addEventListener('load', () => {
    setTimeout(typeLoader, 120);
  });

  setTimeout(() => {
    if (!loaderDone) finishLoader();
  }, 5000);

  /* ============================================================
     2. ПЕЧАТАЮЩИЙСЯ ТЕКСТ РОЛИ
     ============================================================ */
  let roleStarted = false;

  function startRoleTyping() {
    if (roleStarted) return;
    roleStarted = true;

    const typeEl = document.querySelector('.type-text');
    if (!typeEl) return;

    const full = typeEl.textContent;
    typeEl.textContent = '';
    let i = 0;

    const tick = () => {
      if (i < full.length) {
        typeEl.textContent += full.charAt(i++);
        setTimeout(tick, 38);
      }
    };
    setTimeout(tick, 250);
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    loaderDone = true;
    if (loader) loader.classList.add('hidden');
    document.body.classList.remove('loading');
    startRoleTyping();
  }

  /* ============================================================
     3. ПАРАЛЛАКС СКАНЛАЙНОВ
     ============================================================ */
  const scan = document.querySelector('.scanlines');
  if (scan) {
    document.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 4;
      const y = (e.clientY / window.innerHeight - 0.5) * 4;
      scan.style.transform = `translate(${x}px, ${y}px)`;
    }, { passive: true });
  }

  /* ============================================================
     4. РЕДКОЕ МЕРЦАНИЕ ТЕРМИНАЛА
     ============================================================ */
  const term = document.querySelector('.terminal');
  if (term) {
    setInterval(() => {
      if (Math.random() > 0.95) {
        term.style.opacity = '0.93';
        term.style.transform = 'translate(1px, -1px)';
        setTimeout(() => {
          term.style.opacity = '';
          term.style.transform = '';
        }, 55);
      }
    }, 1800);
  }

  /* ============================================================
     5. ПЛАВНОЕ ПОЯВЛЕНИЕ ПРИ СКРОЛЛЕ
     ============================================================ */
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.project, .contact').forEach((el) => {
      obs.observe(el);
    });
  }
})();