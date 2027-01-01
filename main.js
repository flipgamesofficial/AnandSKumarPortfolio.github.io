/**
 * Anand S Kumar — Game Developer, 3D Animation & Realtime VFX Artist Portfolio
 * Systems:
 * - Dynamic Golden Mesh Canvas with Rounder & Thicker Nodes
 * - Background Golden Vector Aesthetics (Light Theme with Red Highlights)
 * - Procedural Web Audio API Synthesizer (Zero external dependencies)
 * - Project Filter System & Interactive Architecture & Art Inspector Modal
 * - Interactive Sci-Fi Dev Console (Command Terminal)
 * - Navigation & Smooth UI Controls
 */

document.addEventListener('DOMContentLoaded', () => {
  initBootupSplash();
  initThemeToggle();
  initMedallionEasterEgg();
  initScrollOrbitSpeed();
  initMagneticButtons();
  initTabTitleSwap();
  initConsoleEasterEgg();
  initLateNightHint();
  initTransmitQuote();
  initWitcherMicroInteractions();
  initProjectBriefModal();
  initDriftingEmbers();
  initScrollBladeProgress();
  initSectionReveal();
  initAudioSystem();
  initGoldenMeshCanvas();
  initProjectFilters();
  initSystemsSection();
  initProjectModal();
  initFabCollapse();
  initDevTerminal();
  initContactForm();
  initNav();
});

/* ==========================================================================
   -1. ORBIT RING BOOT-UP SPLASH (Silver Wolf with Red Eyes)
   ========================================================================== */

function initBootupSplash() {
  const splash = document.getElementById('bootupSplash');
  if (!splash) return;

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    splash.remove();
    document.body.classList.add('hero-quest-in');
    return;
  }

  // Trigger clean exit after the orbit ring spin-up and kick off Witcher 3 quest-log reveal
  window.setTimeout(() => {
    splash.classList.add('is-done');
    document.body.classList.add('hero-quest-in');
    window.setTimeout(() => {
      splash.remove();
    }, 620);
  }, 1550);
}

/* ==========================================================================
   0. LIGHT / DARK THEME TOGGLE WITH TOP-RIGHT SWIPE RECTANGLE TRANSITION
   ========================================================================== */

function initThemeToggle() {
  const toggleBtn = document.getElementById('themeToggleBtn');
  const swipeEl = document.getElementById('themeSwipe');
  const STORAGE_KEY = 'portfolio-theme';
  let isAnimating = false;

  function applyTheme(isDark) {
    document.documentElement.classList.toggle('dark-theme', isDark);
    document.body.classList.toggle('dark-theme', isDark);
    document.body.classList.toggle('light-theme', !isDark);
    document.body.classList.toggle('theme-light', !isDark);

    if (toggleBtn) {
      toggleBtn.classList.toggle('is-dark', isDark);
      toggleBtn.setAttribute('aria-pressed', String(isDark));
      toggleBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      const label = toggleBtn.querySelector('.theme-toggle__text');
      const moonIcon = toggleBtn.querySelector('.theme-icon--moon');
      const sunIcon = toggleBtn.querySelector('.theme-icon--sun');
      if (label) label.textContent = isDark ? 'LIGHT' : 'DARK';
      if (moonIcon) moonIcon.style.display = isDark ? 'none' : 'block';
      if (sunIcon) sunIcon.style.display = isDark ? 'block' : 'none';
    }
  }

  // Default to dark mode unless the user explicitly saved light mode
  let savedTheme = null;
  try { savedTheme = localStorage.getItem(STORAGE_KEY); } catch (e) {}
  const initiallyDark = savedTheme !== 'light';
  applyTheme(initiallyDark);

  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    if (isAnimating) return;
    const nextDark = !document.documentElement.classList.contains('dark-theme');

    if (typeof sfxEnabled !== 'undefined' && sfxEnabled) {
      playUiBeep(nextDark ? 340 : 620, 0.09, 'triangle', 0.06);
    }

    // Fallback without overlay or reduced motion
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!swipeEl || prefersReduced) {
      applyTheme(nextDark);
      try { localStorage.setItem(STORAGE_KEY, nextDark ? 'dark' : 'light'); } catch (e) {}
      return;
    }

    isAnimating = true;
    swipeEl.dataset.target = nextDark ? 'dark' : 'light';
    const quoteLinger = document.getElementById('themeQuoteLinger');
    if (quoteLinger) {
      quoteLinger.dataset.target = nextDark ? 'dark' : 'light';
      quoteLinger.textContent = nextDark
        ? 'Something ends, something begins.'
        : 'Dawn breaks over Kaer Morhen.';
      quoteLinger.classList.remove('is-visible');
      void quoteLinger.offsetWidth;
      quoteLinger.classList.add('is-visible');
      window.clearTimeout(quoteLinger._hideTimer);
      quoteLinger._hideTimer = window.setTimeout(() => {
        quoteLinger.classList.remove('is-visible');
      }, 4200);
    }

    // Reset animation cleanly before starting
    swipeEl.classList.remove('is-sweeping');
    void swipeEl.offsetWidth;

    // Smooth, slower diagonal slanted rectangle wipe from right to left
    swipeEl.classList.add('is-sweeping');

    // Swap theme invisibly while the layered diagonal bars completely cover the screen
    window.setTimeout(() => {
      applyTheme(nextDark);
      try { localStorage.setItem(STORAGE_KEY, nextDark ? 'dark' : 'light'); } catch (e) {}
    }, 820);

    // Clean up after the last staggered bar finishes exiting
    window.setTimeout(() => {
      swipeEl.classList.remove('is-sweeping');
      delete swipeEl.dataset.target;
      isAnimating = false;
    }, 1960);
  });
}

/* ==========================================================================
   0b. WITCHER EASTER EGG #4 — "MEDALLION'S HUMMING" (type 'witcher' or 'medallion')
   ========================================================================== */

function initMedallionEasterEgg() {
  const MEDALLION_TRIGGERS = ['witcher', 'medallion'];
  const SIGN_TRIGGERS = {
    igni:  { msg: 'Igni cast — Burn bright.',            fx: 'fx-igni'  },
    aard:  { msg: 'Aard cast — Shockwave released.',     fx: 'fx-aard'  },
    quen:  { msg: 'Quen cast — Active shield engaged.',  fx: 'fx-quen'  },
    yrden: { msg: 'Yrden cast — Time slowed.',           fx: 'fx-yrden' },
    axii:  { msg: 'Axii cast — Calm your mind.',         fx: 'fx-axii'  }
  };
  let buffer = '';
  let cooldown = false;

  const toast = getOrCreateWhisperToast();

  // Transient overlay node for sign cast visual effects
  const fxOverlay = document.createElement('div');
  fxOverlay.className = 'sign-fx-overlay';
  fxOverlay.setAttribute('aria-hidden', 'true');
  document.body.appendChild(fxOverlay);

  function showWhisper(text, duration = 3600) {
    const textEl = toast.querySelector('.medallion-toast__text');
    if (textEl) textEl.textContent = text;
    toast.classList.add('is-visible');
    window.clearTimeout(toast._hideTimer);
    toast._hideTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
    }, duration);
  }

  function triggerPlaceOfPower() {
    if (cooldown) return;
    cooldown = true;

    const emblem = document.querySelector('.corner-emblem');
    if (emblem) {
      emblem.classList.remove('is-medallion-humming');
      void emblem.offsetWidth;
      emblem.classList.add('is-medallion-humming');
    }

    showWhisper("Medallion's humming. Place of Power, gotta be.", 3600);

    if (typeof sfxEnabled !== 'undefined' && sfxEnabled && audioCtx) {
      try {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(110, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(146.8, audioCtx.currentTime + 0.6);
        osc.frequency.exponentialRampToValueAtTime(110, audioCtx.currentTime + 1.4);
        gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
        gain.gain.linearRampToValueAtTime(0.09, audioCtx.currentTime + 0.25);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.5);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 1.55);
      } catch (e) {}
    }

    window.setTimeout(() => {
      if (emblem) emblem.classList.remove('is-medallion-humming');
      cooldown = false;
    }, 2600);
  }

  function triggerSign(signKey) {
    const info = SIGN_TRIGGERS[signKey];
    if (!info) return;

    fxOverlay.className = 'sign-fx-overlay';
    void fxOverlay.offsetWidth;
    fxOverlay.classList.add(info.fx, 'is-active');

    // Yrden slows down the orbiting sign ring for 3.5 seconds
    if (signKey === 'yrden') {
      document.querySelectorAll('.sign-orbit--single, .sign-orbit--single .sign-glyph').forEach((el) => {
        if (el.getAnimations) {
          el.getAnimations().forEach((anim) => {
            anim.playbackRate = 0.22;
            window.setTimeout(() => { anim.playbackRate = 1; }, 3500);
          });
        }
      });
    }

    showWhisper(info.msg, 2800);

    window.setTimeout(() => {
      fxOverlay.className = 'sign-fx-overlay';
    }, 1500);
  }

  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.metaKey || e.ctrlKey || e.altKey) return;
    if (!e.key || e.key.length !== 1) return;

    buffer = (buffer + e.key.toLowerCase()).slice(-12);
    if (MEDALLION_TRIGGERS.some((word) => buffer.endsWith(word))) {
      buffer = '';
      triggerPlaceOfPower();
      return;
    }

    const matchedSign = Object.keys(SIGN_TRIGGERS).find((word) => buffer.endsWith(word));
    if (matchedSign) {
      buffer = '';
      triggerSign(matchedSign);
    }
  });
}

function getOrCreateWhisperToast() {
  let toast = document.getElementById('whisperToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'whisperToast';
    toast.className = 'medallion-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.innerHTML =
      '<span class="medallion-toast__dot"></span>' +
      '<span class="medallion-toast__text"></span>';
    document.body.appendChild(toast);
  }
  return toast;
}

function showGlobalWhisper(text, duration = 3200) {
  const toast = getOrCreateWhisperToast();
  const textEl = toast.querySelector('.medallion-toast__text');
  if (textEl) textEl.textContent = text;
  toast.classList.add('is-visible');
  window.clearTimeout(toast._hideTimer);
  toast._hideTimer = window.setTimeout(() => {
    toast.classList.remove('is-visible');
  }, duration);
}

/* ==========================================================================
   0c. #3 — SCROLL-DRIVEN ORBIT SPEED
   ========================================================================== */

function initScrollOrbitSpeed() {
  const orbitTargets = Array.from(document.querySelectorAll('.sign-orbit--single, .sign-orbit--single .sign-glyph'));
  if (!orbitTargets.length) return;

  let lastScrollY = window.scrollY;
  let lastTime = performance.now();
  let targetRate = 1;
  let currentRate = 1;
  let rafId = null;

  function step() {
    currentRate += (targetRate - currentRate) * 0.08;
    targetRate += (1 - targetRate) * 0.06;

    orbitTargets.forEach((el) => {
      if (el.getAnimations) {
        el.getAnimations().forEach((anim) => {
          anim.playbackRate = currentRate;
        });
      }
    });

    if (Math.abs(currentRate - 1) > 0.02 || Math.abs(targetRate - 1) > 0.02) {
      rafId = window.requestAnimationFrame(step);
    } else {
      orbitTargets.forEach((el) => {
        if (el.getAnimations) {
          el.getAnimations().forEach((anim) => { anim.playbackRate = 1; });
        }
      });
      rafId = null;
    }
  }

  window.addEventListener('scroll', () => {
    const now = performance.now();
    const dy = Math.abs(window.scrollY - lastScrollY);
    const dt = Math.max(16, now - lastTime);
    lastScrollY = window.scrollY;
    lastTime = now;

    const velocity = dy / dt; // px per ms
    targetRate = Math.min(6, 1 + velocity * 2.4);

    if (!rafId) {
      rafId = window.requestAnimationFrame(step);
    }
  }, { passive: true });
}

/* ==========================================================================
   0d. #5 — MAGNETIC RED & GOLD BUTTONS
   ========================================================================== */

function initMagneticButtons() {
  if (window.matchMedia && window.matchMedia('(hover: none)').matches) return;
  const buttons = document.querySelectorAll('.btn--red, .btn--gold-outline');

  buttons.forEach((btn) => {
    btn.classList.add('btn--magnetic');
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      btn.style.transform = `translate3d(${(dx * 5).toFixed(2)}px, ${(dy * 4).toFixed(2)}px, 0)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ==========================================================================
   0e. #8 — WHITE WOLF TAB TITLE SWAP
   ========================================================================== */

function initTabTitleSwap() {
  const originalTitle = document.title;
  const favicon = document.querySelector('link[rel="icon"]');
  const originalHref = favicon ? favicon.getAttribute('href') : null;

  document.addEventListener('visibilitychange', () => {
    document.title = document.hidden ? "Medallion's humming..." : originalTitle;
    if (favicon && originalHref) {
      favicon.setAttribute('href', document.hidden ? 'assets/wolf-medallion-wipe.png' : originalHref);
    }
  });
}

/* ==========================================================================
   0f. #9 — HIDDEN DEVTOOLS CONSOLE EASTER EGG
   ========================================================================== */

function initConsoleEasterEgg() {
  if (!window.console || !console.log) return;
  console.log(
    '%c⚔ ANAND S KUMAR // SCHOOL OF THE FRAMEWORK',
    'background:#0b0c10;color:#ffd447;font-size:14px;font-weight:bold;padding:8px 14px;border:1px solid #d4af37;letter-spacing:1px;'
  );
  console.log(
    "%cHmmm... Medallion's humming. Someone's inspecting the source code.\n%cTry typing: witcher • medallion • igni • aard • quen • yrden • axii",
    'color:#ff3338;font-size:12px;font-style:italic;',
    'color:#a8b2c4;font-size:11px;'
  );
}

/* ==========================================================================
   0g. #12 — LATE-NIGHT "GOOD NIGHT FOR A CONTRACT" STATUS HINT
   ========================================================================== */

function initLateNightHint() {
  const hour = new Date().getHours();
  if (hour >= 0 && hour < 5) {
    const statusVal = document.querySelector('.status-bar__value');
    if (statusVal && !statusVal.dataset.nightHintAdded) {
      statusVal.dataset.nightHintAdded = 'true';
      statusVal.textContent = statusVal.textContent.trim() + ' • A good night for a contract.';
    }
  }
}

/* ==========================================================================
   0h. TRANSMIT MESSAGE — "Let's dance." BOTTOM-CENTER TOAST
   ========================================================================== */

function initTransmitQuote() {
  const btnText = document.getElementById('btnText');
  const submitBtn = btnText ? btnText.closest('button') : null;
  if (!submitBtn) return;

  submitBtn.addEventListener('click', () => {
    showGlobalWhisper("Let's dance.", 3400);
  });
}

/* ==========================================================================
   0i. WITCHER MICRO-INTERACTIONS (#1, #6, #7, #8, #9, #12)
   ========================================================================== */

function initWitcherMicroInteractions() {
  // #1 — Back to Top button
  document.querySelectorAll('.footer__top-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      showGlobalWhisper('Onward, Roach.', 2800);
    });
  });

  // Resume download button — force direct file download on click
  const resumeBtn = document.getElementById('resumeDownloadBtn');
  if (resumeBtn) {
    resumeBtn.addEventListener('click', (e) => {
      showGlobalWhisper('Inspecting contract.', 3200);

      // Programmatic Blob download ensures browsers download the PDF instead of opening it
      if (window.location.protocol === 'file:') return;
      e.preventDefault();
      const url = resumeBtn.getAttribute('href');
      const filename = resumeBtn.getAttribute('download') || 'Anand S Kumar Resume.pdf';
      fetch(url)
        .then((res) => {
          if (!res.ok) throw new Error('Download failed');
          return res.blob();
        })
        .then((blob) => {
          const blobUrl = URL.createObjectURL(blob);
          const tempLink = document.createElement('a');
          tempLink.href = blobUrl;
          tempLink.download = filename;
          document.body.appendChild(tempLink);
          tempLink.click();
          tempLink.remove();
          window.setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
        })
        .catch(() => {
          // Graceful fallback: trigger native browser download link
          const fallback = document.createElement('a');
          fallback.href = url;
          fallback.download = filename;
          document.body.appendChild(fallback);
          fallback.click();
          fallback.remove();
        });
    });
  }

  // #6 — Email links
  document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
    link.addEventListener('click', () => {
      showGlobalWhisper('Raven sent.', 3000);
    });
  });

  // #7 — Section Eyebrow Hover Whispers
  const eyebrowQuotes = {
    games: 'Every contract tells a story.',
    systems: 'Alchemy, steel, and syntax.',
    about: 'School of the Framework.'
  };
  Object.entries(eyebrowQuotes).forEach(([sectionId, quote]) => {
    const eyebrow = document.querySelector(`#${sectionId} .section-heading__eyebrow`);
    if (!eyebrow) return;
    eyebrow.setAttribute('title', quote);
    eyebrow.addEventListener('mouseenter', () => {
      showGlobalWhisper(quote, 2600);
    });
  });

  // #8 — Idle Whisper (after 30s with no scrolling/clicking/keypress)
  const idleLines = [
    "Wind's howling...",
    'Hmm...',
    'Looks like rain.',
    "Damn, you're ugly — wait no, that's a null ref."
  ];
  let idleTimer = null;
  let idleCooldown = false;
  function resetIdleTimer() {
    window.clearTimeout(idleTimer);
    idleTimer = window.setTimeout(() => {
      if (idleCooldown || document.hidden) return;
      idleCooldown = true;
      const line = idleLines[Math.floor(Math.random() * idleLines.length)];
      showGlobalWhisper(line, 3800);
      window.setTimeout(() => { idleCooldown = false; }, 12000);
    }, 30000);
  }
  ['scroll', 'mousemove', 'click', 'keydown'].forEach((evt) => {
    window.addEventListener(evt, resetIdleTimer, { passive: true });
  });
  resetIdleTimer();

  // #9 — Scroll-to-Bottom Footer Message (once per page load)
  let reachedBottom = false;
  window.addEventListener('scroll', () => {
    if (reachedBottom) return;
    const scrollBottom = window.scrollY + window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    if (docHeight > window.innerHeight + 200 && scrollBottom >= docHeight - 24) {
      reachedBottom = true;
      showGlobalWhisper("That's the end of the path, Witcher.", 4200);
    }
  }, { passive: true });

  // #12 — Subtle right-click whisper (does NOT block context menu)
  document.addEventListener('contextmenu', () => {
    showGlobalWhisper('Hmm... inspecting the beast?', 2600);
  });
}

/* ==========================================================================
   0j. PROJECT BRIEF POPUP MODAL (for tiles other than Kuvalamkaattu Ilam)
   ========================================================================== */

function initProjectBriefModal() {
  const PROJECT_BRIEFS = {
    squishy: {
      title: 'Squishy',
      year: '2024',
      type: 'Group Project',
      engine: 'Unity (C#)',
      role: 'Art, Shaders, Effects, UI & Programming',
      teamNote: 'Teammates handled level design and playtesting.',
      description:
        'A cute yet maddeningly challenging precision vertical platformer built in Unity. Guide a squishy jelly character on a relentless vertical ascent through treetops with no checkpoints — where a single mistimed leap sends you tumbling all the way back down.',
      cover: 'assets/squishy-cover.png',
      coverAlt: 'Squishy cover art',
      itchUrl: 'https://anandframeworks.itch.io/squishy'
    },
    'road-block': {
      title: 'Road Block',
      year: '2024',
      type: 'Solo Project',
      engine: 'Unity (C#)',
      role: 'Solo Developer — Programming, AI NavMesh, Design & Testing',
      teamNote: '',
      description:
        'An interactive browser-based test project built to experiment with Unity AI agents navigating dynamic roadblocks. Features real-time NavMesh surface baking, autonomous obstacle avoidance, and dynamic path recalculation.',
      cover: 'assets/RoadBlock.png',
      coverAlt: 'Road Block cover art',
      itchUrl: 'https://anandframeworks.itch.io/road-block'
    }
  };

  const cards = document.querySelectorAll('#games .project-card[data-id]');
  if (!cards.length) return;

  // Build reusable compact modal
  const modal = document.createElement('div');
  modal.id = 'projectBriefModal';
  modal.className = 'brief-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-hidden', 'true');
  modal.innerHTML =
    '<div class="brief-modal__backdrop" data-brief-close></div>' +
    '<div class="brief-modal__dialog" role="document">' +
      '<div class="brief-modal__cover">' +
        '<img id="briefCoverImg" src="" alt="" class="brief-modal__cover-img">' +
        '<button type="button" class="brief-modal__close brief-modal__close--over" data-brief-close aria-label="Close project brief">&times;</button>' +
      '</div>' +
      '<div class="brief-modal__body">' +
      '<div class="brief-modal__header">' +
        '<div>' +
          '<span class="brief-modal__eyebrow">PROJECT BRIEF</span>' +
          '<h3 class="brief-modal__title" id="briefTitle"></h3>' +
        '</div>' +
      '</div>' +
      '<div class="brief-modal__meta">' +
        '<div class="brief-meta-item"><span class="brief-meta-label">PROJECT TYPE</span><span class="brief-meta-val" id="briefType"></span></div>' +
        '<div class="brief-meta-item"><span class="brief-meta-label">ENGINE</span><span class="brief-meta-val" id="briefEngine"></span></div>' +
        '<div class="brief-meta-item"><span class="brief-meta-label">YEAR</span><span class="brief-meta-val" id="briefYear"></span></div>' +
      '</div>' +
      '<div class="brief-modal__section">' +
        '<span class="brief-meta-label">MY ROLE</span>' +
        '<p class="brief-modal__role" id="briefRole"></p>' +
        '<p class="brief-modal__team-note" id="briefTeamNote"></p>' +
      '</div>' +
      '<div class="brief-modal__section">' +
        '<span class="brief-meta-label">DESCRIPTION</span>' +
        '<p class="brief-modal__desc" id="briefDesc"></p>' +
      '</div>' +
      '<div class="brief-modal__footer">' +
        '<a href="#" target="_blank" rel="noopener noreferrer" class="btn btn--red btn--sm" id="briefItchLink">' +
          '<span>PLAY ON ITCH.IO</span>' +
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/></svg>' +
        '</a>' +
        '<button type="button" class="btn btn--ghost btn--sm" data-brief-close>CLOSE</button>' +
      '</div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);

  const coverImgEl = modal.querySelector('#briefCoverImg');
  const titleEl = modal.querySelector('#briefTitle');
  const typeEl = modal.querySelector('#briefType');
  const engineEl = modal.querySelector('#briefEngine');
  const yearEl = modal.querySelector('#briefYear');
  const roleEl = modal.querySelector('#briefRole');
  const teamNoteEl = modal.querySelector('#briefTeamNote');
  const descEl = modal.querySelector('#briefDesc');
  const itchLinkEl = modal.querySelector('#briefItchLink');

  function openBrief(id) {
    const data = PROJECT_BRIEFS[id];
    if (!data) return;

    if (coverImgEl) {
      coverImgEl.src = data.cover || '';
      coverImgEl.alt = data.coverAlt || data.title;
    }
    titleEl.textContent = data.title;
    typeEl.textContent = data.type;
    engineEl.textContent = data.engine;
    yearEl.textContent = data.year;
    roleEl.textContent = data.role;
    if (data.teamNote) {
      teamNoteEl.textContent = data.teamNote;
      teamNoteEl.style.display = 'block';
    } else {
      teamNoteEl.style.display = 'none';
    }
    descEl.textContent = data.description;
    itchLinkEl.setAttribute('href', data.itchUrl);

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeBrief() {
    if (!modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  modal.querySelectorAll('[data-brief-close]').forEach((el) => {
    el.addEventListener('click', closeBrief);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeBrief();
  });

  cards.forEach((card) => {
    const id = card.getAttribute('data-id');
    if (!id || id === 'kuvalamkaattu-ilam' || !PROJECT_BRIEFS[id]) return;

    card.classList.add('is-brief-clickable');
    card.addEventListener('click', (e) => {
      // Allow direct clicks on the itch.io button/link inside the card to work normally
      if (e.target.closest('a, button')) return;
      openBrief(id);
    });
  });
}

/* ==========================================================================
   0k. #1 — DRIFTING EMBERS & ASH PARTICLES (Dark Mode Atmospheric Canvas)
   ========================================================================== */

function initDriftingEmbers() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = document.createElement('canvas');
  canvas.id = 'embersCanvas';
  canvas.className = 'embers-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let w = 0;
  let h = 0;
  const COUNT = 38;
  const embers = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function makeEmber(spread) {
    // Originate from the bottom-right corner and drift diagonally up-left
    const originX = w - Math.random() * Math.min(220, w * 0.28);
    const originY = h + Math.random() * 50;
    const progress = spread ? Math.random() : 0;
    const vx = -(0.75 + Math.random() * 1.45);
    const vy = -(0.55 + Math.random() * 1.15);
    return {
      x: originX + vx * progress * (w * 0.45),
      y: originY + vy * progress * (h * 0.45),
      r: 0.9 + Math.random() * 2.1,
      vx,
      vy,
      driftPhase: Math.random() * Math.PI * 2,
      life: progress,
      lifeSpeed: 0.0022 + Math.random() * 0.0026,
      alpha: 0.28 + Math.random() * 0.55,
      hue: Math.random() > 0.35 ? '255, 196, 70' : '235, 86, 42'
    };
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });
  for (let i = 0; i < COUNT; i++) embers.push(makeEmber(true));

  function tick() {
    ctx.clearRect(0, 0, w, h);

    if (document.documentElement.classList.contains('dark-theme')) {
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        e.driftPhase += 0.02;
        e.life += e.lifeSpeed;
        e.x += e.vx + Math.sin(e.driftPhase) * 0.22;
        e.y += e.vy + Math.cos(e.driftPhase * 0.8) * 0.14;

        if (e.life >= 1 || e.y < -30 || e.x < -30) {
          embers[i] = makeEmber(false);
          continue;
        }

        // Smooth fade-in from corner and fade-out across the page
        const fade = Math.sin(Math.min(1, e.life) * Math.PI);
        const a = e.alpha * fade;

        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${e.hue}, ${a.toFixed(3)})`;
        ctx.shadowBlur = 9;
        ctx.shadowColor = `rgba(${e.hue}, ${(a * 0.85).toFixed(3)})`;
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    }

    window.requestAnimationFrame(tick);
  }

  window.requestAnimationFrame(tick);
}

/* ==========================================================================
   0l. #3 — SCROLL PROGRESS GOLD BLADE LINE (under fixed header)
   ========================================================================== */

function initScrollBladeProgress() {
  const header = document.getElementById('header');
  if (!header) return;

  const track = document.createElement('div');
  track.className = 'scroll-blade';
  track.setAttribute('aria-hidden', 'true');
  track.innerHTML = '<div class="scroll-blade__fill"></div>';
  header.appendChild(track);

  const fill = track.querySelector('.scroll-blade__fill');

  function update() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.max(0, Math.min(100, (window.scrollY / maxScroll) * 100));
    fill.style.width = `${pct.toFixed(2)}%`;
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
}

/* ==========================================================================
   0m. #8 — SILVER-BLADE SECTION ENTRANCE REVEAL
   ========================================================================== */

function initSectionReveal() {
  if (!('IntersectionObserver' in window)) return;
  const sections = document.querySelectorAll('main > section:not(#hero)');
  if (!sections.length) return;

  sections.forEach((sec) => sec.classList.add('section-reveal'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* ==========================================================================
   1. PROCEDURAL SOUND SYNTHESIZER (WEB AUDIO API)
   ========================================================================== */

let audioCtx = null;
let sfxEnabled = false;

function initAudioSystem() {
  const sfxToggleBtn = document.getElementById('sfxToggleBtn');
  const sfxText = sfxToggleBtn ? sfxToggleBtn.querySelector('.sfx-text') : null;
  const iconOff = sfxToggleBtn ? sfxToggleBtn.querySelector('.sfx-icon--off') : null;
  const iconOn = sfxToggleBtn ? sfxToggleBtn.querySelector('.sfx-icon--on') : null;
  const audioStatus = document.getElementById('audioStatus');

  if (!sfxToggleBtn) return;

  sfxToggleBtn.addEventListener('click', () => {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtx = new AudioContext();
      }
    }

    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    sfxEnabled = !sfxEnabled;
    sfxToggleBtn.classList.toggle('is-active', sfxEnabled);
    sfxToggleBtn.setAttribute('aria-pressed', String(sfxEnabled));

    if (sfxText) sfxText.textContent = sfxEnabled ? 'SFX: ON' : 'SFX: OFF';
    if (iconOff) iconOff.style.display = sfxEnabled ? 'none' : 'block';
    if (iconOn) iconOn.style.display = sfxEnabled ? 'block' : 'none';
    if (audioStatus) audioStatus.textContent = sfxEnabled ? 'Audio enabled' : 'Audio disabled';

    if (sfxEnabled) {
      playUiBeep(720, 0.08, 'sine');
    }
  });

  // Attach subtle UI sound to buttons & links
  document.querySelectorAll('.btn, .filter-btn, .term-chip, .nav__link').forEach((elem) => {
    elem.addEventListener('mouseenter', () => {
      if (sfxEnabled) playUiBeep(880, 0.03, 'sine', 0.04);
    });
    elem.addEventListener('click', () => {
      if (sfxEnabled) playUiBeep(440, 0.06, 'triangle', 0.06);
    });
  });
}

function playUiBeep(freq, duration, type = 'sine', volume = 0.08) {
  if (!sfxEnabled || !audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(volume, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {
    // Graceful fallback
  }
}

/* ==========================================================================
   2. DYNAMIC GOLDEN MESH BACKGROUND CANVAS
   ========================================================================== */

function initGoldenMeshCanvas() {
  const canvas = document.getElementById('goldenMeshCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let points = [];
  const pointCount = 38;
  const maxDistance = 180;
  let mouse = { x: -1000, y: -1000 };

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resize);
  resize();

  // Create points
  for (let i = 0; i < pointCount; i++) {
    points.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.random() * 2 + 1.2
    });
  }

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Update & draw golden nodes
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      // Draw point
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(197, 155, 39, 0.45)';
      ctx.fill();

      // Connect with nearby points with golden lines
      for (let j = i + 1; j < points.length; j++) {
        const p2 = points[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDistance) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          const alpha = (1 - dist / maxDistance) * 0.22;
          ctx.strokeStyle = `rgba(197, 155, 39, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Connect to mouse if close
      const mouseDx = p.x - mouse.x;
      const mouseDy = p.y - mouse.y;
      const mouseDist = Math.sqrt(mouseDx * mouseDx + mouseDy * mouseDy);
      if (mouseDist < 160) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        const mouseAlpha = (1 - mouseDist / 160) * 0.35;
        ctx.strokeStyle = `rgba(229, 37, 42, ${mouseAlpha})`; // Red interactive line on hover
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}

/* ==========================================================================
   3. PROJECT FILTERS
   ========================================================================== */

function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach((card) => {
        const categories = card.getAttribute('data-category') || '';
        if (filter === 'all' || categories.includes(filter)) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(12px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });
}

/* ==========================================================================
   3B. SYSTEMS & CRAFT BREAKDOWNS (MECHANICS / UI / SHADERS)
   Data lives in systems-data.js — this function renders the rows, filters,
   expand/collapse behavior and lazy video / BlueprintUE embeds.
   ========================================================================== */

const systemCategoryMeta = {
  mechanics: {
    index: '01',
    label: 'Mechanics',
    tag: 'MECH',
    desc: 'Gameplay systems, physics, interaction loops and feel.'
  },
  ui: {
    index: '02',
    label: 'UI & Interfaces',
    tag: 'UI',
    desc: 'HUDs, menus, widget blueprints and in-game interfaces.'
  },
  shaders: {
    index: '03',
    label: 'Shaders & Materials',
    tag: 'SHDR',
    desc: 'Material graphs, VFX shaders and rendering tricks.'
  }
};

function initSystemsSection() {
  const list = document.getElementById('systemsList');
  const filters = document.getElementById('systemsFilters');
  const empty = document.getElementById('systemsEmpty');
  if (!list || !filters) return;

  const data = (typeof systemsData !== 'undefined' && Array.isArray(systemsData) ? systemsData : [])
    .filter((entry) => entry && typeof entry === 'object')
    .map((entry) => ({
      ...entry,
      category: String(entry.category || '').toLowerCase().trim()
    }));
  let activeFilter = 'all';

  const counts = data.reduce((acc, entry) => {
    acc[entry.category] = (acc[entry.category] || 0) + 1;
    return acc;
  }, { all: data.length });

  filters.innerHTML = [
    { id: 'all', label: 'All Systems', count: data.length },
    ...Object.entries(systemCategoryMeta).map(([id, meta]) => ({
      id,
      label: meta.label,
      count: counts[id] || 0
    }))
  ].map((filter) => `
    <button type="button" class="systems-filter-btn${filter.id === activeFilter ? ' is-active' : ''}"
      data-system-filter="${filter.id}" role="tab" aria-selected="${filter.id === activeFilter}">
      <span class="systems-filter-btn__dot" aria-hidden="true"></span>
      <span>${escapeHtml(filter.label)}</span>
      <span class="systems-filter-btn__count">${filter.count}</span>
    </button>
  `).join('');

  function esc(value) {
    return escapeHtml(String(value == null ? '' : value));
  }

  function escAttr(value) {
    return esc(value).replace(/"/g, '&quot;');
  }

  function isSafeUrl(url) {
    if (typeof url !== 'string') return false;
    return /^(https?:\/\/|mailto:|\/|\.\/|\.\.\/|assets\/)/i.test(url.trim());
  }

  function absoluteUrl(src) {
    if (typeof src !== 'string' || !src.trim()) return null;
    const value = src.trim();
    return new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(value) ? value : `https://${value}`);
  }

  function toYouTubeEmbed(src) {
    try {
      const url = absoluteUrl(src);
      if (!url) return null;
      let id = '';
      if (url.hostname === 'youtu.be') id = url.pathname.slice(1).split('/')[0];
      else if (url.pathname.startsWith('/embed/')) id = url.pathname.split('/')[2];
      else if (url.pathname.startsWith('/shorts/') || url.pathname.startsWith('/live/')) id = url.pathname.split('/')[2];
      else id = url.searchParams.get('v') || '';
      return id ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0&modestbranding=1` : null;
    } catch (e) {
      return null;
    }
  }

  function toVimeoEmbed(src) {
    try {
      const url = absoluteUrl(src);
      if (!url) return null;
      if (!/(^|\.)vimeo\.com$/i.test(url.hostname)) return null;
      const parts = url.pathname.split('/').filter(Boolean);
      const index = parts.findIndex((part) => /^\d+$/.test(part));
      if (index === -1) return null;
      const id = parts[index];
      const hash = url.searchParams.get('h') || parts[index + 1] || '';
      return `https://player.vimeo.com/video/${id}${hash ? `?h=${encodeURIComponent(hash)}` : ''}`;
    } catch (e) {
      return null;
    }
  }

  /* ---- Custom blueprint graph renderer (no external embed service) ----
     Draws Unreal-style nodes, pins and wires from the `graph` object in
     systems-data.js. Everything below is plain SVG generated in the page. */

  const BP_HEADER_H = 30;
  const BP_PIN_TOP = 46;
  const BP_PIN_GAP = 24;
  const BP_MIN_W = 150;

  const bpPinColors = {
    exec: '#d9e1ec',
    boolean: '#b34a4a',
    bool: '#b34a4a',
    float: '#7ab648',
    int: '#35b6c9',
    integer: '#35b6c9',
    string: '#c95fa6',
    name: '#9a6ee0',
    object: '#4a86d8',
    struct: '#5d6fd0',
    vector: '#d4af37',
    rotator: '#d4af37',
    texture: '#c46ad4',
    material: '#d16ba5',
    wildcard: '#9aa5b8'
  };

  const bpNodeColors = {
    event: '#8d2f35',
    function: '#2b4c78',
    pure: '#2f6b4a',
    get: '#2d5f86',
    set: '#38506d',
    flow: '#4a505e',
    macro: '#5a3f78',
    material: '#6a3f66',
    parameter: '#3d6b8a',  // Blue-gray for parameters
    texture: '#6a3f66',    // Purple-magenta for textures (similar to material)
    math: '#2d6b4f',       // Green for math nodes
    default: '#3a4152'
  };

  let bpMeasureCtx = null;

  function bpTextWidth(text, font) {
    const value = String(text == null ? '' : text);
    if (typeof document === 'undefined') return value.length * 6.2;
    if (!bpMeasureCtx) bpMeasureCtx = document.createElement('canvas').getContext('2d');
    bpMeasureCtx.font = font;
    return bpMeasureCtx.measureText(value).width;
  }

  function bpPinColor(type) {
    return bpPinColors[String(type || '').toLowerCase()] || '#8b95a8';
  }

  function bpPinMarkup(pin, edgeX, y, side) {
    if (!pin) return '';
    const type = String(pin.type || 'wildcard').toLowerCase();
    const color = bpPinColor(type);
    const label = String(pin.name || '');
    const glyph = type === 'exec'
      ? (side === 'in'
        ? `<polygon points="${edgeX},${y - 6} ${edgeX + 9},${y} ${edgeX},${y + 6}" fill="${color}"></polygon>`
        : `<polygon points="${edgeX - 9},${y - 6} ${edgeX},${y} ${edgeX - 9},${y + 6}" fill="${color}"></polygon>`)
      : `<circle cx="${edgeX}" cy="${y}" r="4.5" fill="${color}" stroke="#0b0e14" stroke-width="1.4"></circle>`;
    const labelMarkup = label
      ? `<text class="bp-pin__label" x="${side === 'in' ? edgeX + 16 : edgeX - 16}" y="${y + 3.5}"${side === 'out' ? ' text-anchor="end"' : ''}>${esc(label)}</text>`
      : '';
    return `<g class="bp-pin"><title>${esc(label || type)} · ${esc(type)}</title>${glyph}${labelMarkup}</g>`;
  }

  function renderBlueprintGraph(graph) {
    if (!graph || !Array.isArray(graph.nodes) || !graph.nodes.length) return '';

    const nodes = graph.nodes
      .filter((node) => node && node.id != null)
      .map((node) => ({
        ...node,
        id: String(node.id),
        title: String(node.title || node.id),
        kind: String(node.kind || 'default').toLowerCase(),
        inputs: Array.isArray(node.inputs) ? node.inputs : [],
        outputs: Array.isArray(node.outputs) ? node.outputs : [],
        x: Number(node.x) || 0,
        y: Number(node.y) || 0
      }));

    if (!nodes.length) return '';

    const comments = (Array.isArray(graph.comments) ? graph.comments : [])
      .filter((comment) => comment && Number.isFinite(Number(comment.x)) && Number.isFinite(Number(comment.y)))
      .map((comment) => ({
        x: Number(comment.x),
        y: Number(comment.y),
        w: Math.max(120, Number(comment.w) || 320),
        h: Math.max(80, Number(comment.h) || 200),
        title: String(comment.title || comment.text || '')
      }));

    const pinMap = new Map();

    nodes.forEach((node) => {
      const inWidth = node.inputs.reduce((max, pin) => Math.max(max, bpTextWidth(pin && pin.name, '10.5px "JetBrains Mono", monospace')), 0);
      const outWidth = node.outputs.reduce((max, pin) => Math.max(max, bpTextWidth(pin && pin.name, '10.5px "JetBrains Mono", monospace')), 0);
      const titleWidth = bpTextWidth(node.title, '700 13px "LEMON MILK", sans-serif') + 48;
      const bodyWidth = (inWidth ? inWidth + 26 : 0) + (outWidth ? outWidth + 26 : 0) + 30;
      const rows = Math.max(node.inputs.length, node.outputs.length, 1);
      node.w = Math.ceil(Math.max(BP_MIN_W, titleWidth, bodyWidth));
      node.h = BP_PIN_TOP + (rows - 1) * BP_PIN_GAP + 20;

      node.inputs.forEach((pin, index) => {
        if (!pin || pin.id == null) return;
        pinMap.set(`${node.id}.${pin.id}`, { x: node.x, y: node.y + BP_PIN_TOP + index * BP_PIN_GAP, type: pin.type });
      });
      node.outputs.forEach((pin, index) => {
        if (!pin || pin.id == null) return;
        pinMap.set(`${node.id}.${pin.id}`, { x: node.x + node.w, y: node.y + BP_PIN_TOP + index * BP_PIN_GAP, type: pin.type });
      });
    });

    const wires = (Array.isArray(graph.wires) ? graph.wires : []).map((wire) => {
      if (!wire || wire.from == null || wire.to == null) return '';
      const from = pinMap.get(String(wire.from));
      const to = pinMap.get(String(wire.to));
      if (!from || !to) return '';
      const bend = Math.max(44, Math.min(170, Math.abs(to.x - from.x) * 0.5));
      const path = `M${from.x},${from.y} C${from.x + bend},${from.y} ${to.x - bend},${to.y} ${to.x},${to.y}`;
      const isExec = String(from.type || '').toLowerCase() === 'exec';
      return `<path class="bp-wire" d="${path}" fill="none" stroke="${bpPinColor(from.type)}" stroke-width="${isExec ? 2.4 : 2}" stroke-linecap="round" opacity="0.92"></path>`;
    }).join('');

    const nodeMarkup = nodes.map((node) => {
      const headerFill = bpNodeColors[node.kind] || bpNodeColors.default;
      const pins = node.inputs.map((pin, index) => bpPinMarkup(pin, 0, BP_PIN_TOP + index * BP_PIN_GAP, 'in')).join('')
        + node.outputs.map((pin, index) => bpPinMarkup(pin, node.w, BP_PIN_TOP + index * BP_PIN_GAP, 'out')).join('');
      return `<g class="bp-node bp-node--${escAttr(node.kind)}" transform="translate(${node.x} ${node.y})">
        <rect class="bp-node__body" x="0" y="0" width="${node.w}" height="${node.h}" rx="6"></rect>
        <path class="bp-node__header" d="M0,6 A6,6 0 0 1 6,0 H${node.w - 6} A6,6 0 0 1 ${node.w},6 V${BP_HEADER_H} H0 Z" fill="${headerFill}"></path>
        <text class="bp-node__title" x="12" y="20">${esc(node.title)}</text>
        ${pins}
      </g>`;
    }).join('');

    const commentMarkup = comments.map((comment) => {
      const lines = comment.title.split(/\r?\n/).map((line) => line.trim()).filter(Boolean).slice(0, 4);
      const label = lines.length
        ? `<text class="bp-comment__title" x="14" y="22">${lines.map((line, index) => `<tspan x="14" dy="${index ? 17 : 0}">${esc(line)}</tspan>`).join('')}</text>`
        : '';
      return `<g class="bp-comment" transform="translate(${comment.x} ${comment.y})">
        <rect class="bp-comment__body" x="0" y="0" width="${comment.w}" height="${comment.h}" rx="8"></rect>
        ${label}
      </g>`;
    }).join('');

    let maxX = nodes.reduce((max, node) => Math.max(max, node.x + node.w), 0);
    let maxY = nodes.reduce((max, node) => Math.max(max, node.y + node.h), 0);

    comments.forEach((comment) => {
      maxX = Math.max(maxX, comment.x + comment.w);
      maxY = Math.max(maxY, comment.y + comment.h);
    });

    const width = Math.max(Number(graph.width) || 0, maxX + 70, 420);
    const height = Math.max(Number(graph.height) || 0, maxY + 70, 280);

    return `<svg class="system-blueprint__svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid meet"
      role="img" aria-label="Blueprint graph" data-bp-width="${width}" data-bp-height="${height}">
      <g class="bp-comments">${commentMarkup}</g>
      <g class="bp-wires">${wires}</g>
      <g class="bp-nodes">${nodeMarkup}</g>
    </svg>`;
  }

  /* ---- Source-code viewer (file-backed mini IDE, no pasted snippets) ---- */

  const CODE_LANGUAGE_ALIASES = {
    cs: 'csharp', csharp: 'csharp', 'c#': 'csharp',
    cpp: 'cpp', 'c++': 'cpp', c: 'cpp', h: 'cpp', hpp: 'cpp', cc: 'cpp',
    hlsl: 'hlsl', usf: 'hlsl', ush: 'hlsl', shader: 'hlsl',
    glsl: 'glsl', frag: 'glsl', vert: 'glsl',
    js: 'javascript', javascript: 'javascript', mjs: 'javascript',
    ts: 'typescript', typescript: 'typescript',
    py: 'python', python: 'python',
    gd: 'gdscript', gdscript: 'gdscript',
    json: 'json', lua: 'lua', java: 'java', css: 'css', html: 'html', xml: 'xml',
    yaml: 'yaml', yml: 'yaml', md: 'markdown', markdown: 'markdown', txt: 'text'
  };

  const CODE_LANGUAGE_LABELS = {
    csharp: 'C#', cpp: 'C++', hlsl: 'HLSL', glsl: 'GLSL', shader: 'Shader',
    javascript: 'JavaScript', typescript: 'TypeScript', python: 'Python',
    gdscript: 'GDScript', json: 'JSON', lua: 'Lua', java: 'Java', css: 'CSS',
    html: 'HTML', xml: 'XML', yaml: 'YAML', markdown: 'Markdown', text: 'Text'
  };

  function keywordSet(words) {
    return new Set(String(words).split(/\s+/).filter(Boolean));
  }

  const CODE_FAMILIES = {
    csharp: {
      lineComment: '//', blockComment: true, preprocessor: true,
      keywords: keywordSet('abstract as async await base break case catch checked class const continue default delegate do else enum event explicit extern false finally fixed for foreach goto if implicit in interface internal is lock namespace new null operator out override params private protected public readonly record ref return sealed sizeof stackalloc static struct switch this throw true try typeof unchecked unsafe using var virtual void volatile while yield get set value partial where when nameof with init'),
      types: keywordSet('bool byte char decimal double float int long object sbyte short string uint ulong ushort Vector2 Vector3 Vector4 Quaternion Color Mathf GameObject Transform Rigidbody MonoBehaviour ScriptableObject Coroutine WaitForSeconds Debug Time Input Physics')
    },
    cpp: {
      lineComment: '//', blockComment: true, preprocessor: true,
      keywords: keywordSet('alignas alignof auto bool break case catch char class const constexpr continue decltype default delete do double else enum explicit export extern false float for friend goto if inline int long mutable namespace new noexcept nullptr operator private protected public register return short signed sizeof static struct switch template this throw true try typedef typename union unsigned using virtual void volatile while'),
      types: keywordSet('uint int8_t int16_t int32_t int64_t uint8_t uint16_t uint32_t uint64_t size_t string vector float2 float3 float4 int2 int3 int4 half matrix Texture2D SamplerState')
    },
    hlsl: {
      lineComment: '//', blockComment: true, preprocessor: true,
      keywords: keywordSet('break case cbuffer class const continue default discard do else extern false for if in inline inout int matrix namespace out packoffset pass return sampler sampler1D sampler2D sampler3D samplerCUBE sampler_state shared static string struct switch technique texture texture1D texture2D texture3D textureCube true typedef uniform unsigned vector vertexshader pixelshader void volatile while'),
      types: keywordSet('bool double dword float half int uint float2 float3 float4 int2 int3 int4 half2 half3 half4 float2x2 float3x3 float4x4 Texture2D Texture2DArray TextureCube SamplerState SV_Position SV_Target SV_Depth')
    },
    glsl: {
      lineComment: '//', blockComment: true, preprocessor: true,
      keywords: keywordSet('attribute break case const continue default discard do else false for if in inout layout out return sampler2D samplerCube smooth struct switch true uniform varying void while'),
      types: keywordSet('bool float int uint vec2 vec3 vec4 ivec2 ivec3 ivec4 uvec2 uvec3 uvec4 mat2 mat3 mat4 sampler2D samplerCube gl_FragColor gl_Position gl_FragCoord')
    },
    javascript: {
      lineComment: '//', blockComment: true, preprocessor: false, template: true,
      keywords: keywordSet('as async await break case catch class const continue debugger default delete do else export extends false finally for from function get if import in instanceof let new null of return set static super switch this throw true try typeof undefined var void while with yield interface type enum implements public private protected readonly namespace declare abstract'),
      types: keywordSet('Array Boolean Date Error Function Map Math Number Object Promise RegExp Set String Symbol JSON console document window')
    },
    typescript: {
      lineComment: '//', blockComment: true, preprocessor: false, template: true,
      keywords: keywordSet('as async await break case catch class const continue debugger default delete do else export extends false finally for from function get if import in instanceof interface implements let namespace new null of private protected public readonly return set static super switch this throw true try type typeof undefined var void while with yield enum declare abstract keyof infer'),
      types: keywordSet('Array Boolean Date Error Function Map Math Number Object Promise RegExp Set String Symbol JSON console document window')
    },
    python: {
      lineComment: '#', blockComment: false, preprocessor: false,
      keywords: keywordSet('and as assert async await break class continue def del elif else except False finally for from global if import in is lambda None nonlocal not or pass raise return True try while with yield self'),
      types: keywordSet('bool bytearray bytes dict float frozenset int list object set str tuple type')
    },
    gdscript: {
      lineComment: '#', blockComment: false, preprocessor: false,
      keywords: keywordSet('and as assert await break breakpoint class class_name const continue elif else enum extends false for func if in is match not null or pass preload return self signal static super tool true var void while yield'),
      types: keywordSet('bool Dictionary float int Array Vector2 Vector3 Vector4 Node Node2D Node3D KinematicBody2D RigidBody2D CharacterBody2D Sprite Texture Rect2 Color Transform2D Transform3D Basis Quaternion')
    },
    json: {
      lineComment: '', blockComment: false, preprocessor: false,
      keywords: keywordSet('true false null'),
      types: new Set()
    },
    lua: {
      lineComment: '--', blockComment: false, preprocessor: false,
      keywords: keywordSet('and break do else elseif end false for function goto if in local nil not or repeat return then true until while'),
      types: keywordSet('string number boolean table function thread userdata vector Color Vector2 Vector3')
    },
    java: {
      lineComment: '//', blockComment: true, preprocessor: false,
      keywords: keywordSet('abstract assert boolean break byte case catch char class const continue default do double else enum extends false final finally float for goto if implements import instanceof int interface long native new null package private protected public return short static strictfp super switch synchronized this throw throws transient true try void volatile while var record'),
      types: keywordSet('String Object Integer Double Float Boolean List Map Set ArrayList HashMap')
    },
    text: {
      lineComment: '', blockComment: false, preprocessor: false,
      keywords: new Set(), types: new Set()
    }
  };

  CODE_FAMILIES.shader = CODE_FAMILIES.hlsl;
  CODE_FAMILIES.css = { lineComment: '', blockComment: true, preprocessor: false, keywords: new Set(), types: new Set() };
  CODE_FAMILIES.html = { lineComment: '', blockComment: true, preprocessor: false, keywords: new Set(), types: new Set() };
  CODE_FAMILIES.xml = CODE_FAMILIES.html;
  CODE_FAMILIES.yaml = { lineComment: '#', blockComment: false, preprocessor: false, keywords: keywordSet('true false null yes no on off'), types: new Set() };
  CODE_FAMILIES.markdown = { lineComment: '', blockComment: false, preprocessor: false, keywords: new Set(), types: new Set() };

  function codeLanguageInfo(item, fileName) {
    const raw = String(item.language || '').trim().toLowerCase();
    let key = CODE_LANGUAGE_ALIASES[raw] || raw;
    if (!key) {
      const ext = (/\.([A-Za-z0-9]+)$/.exec(String(fileName || '')) || [])[1];
      key = CODE_LANGUAGE_ALIASES[String(ext || '').toLowerCase()] || String(ext || '').toLowerCase();
    }
    if (!CODE_FAMILIES[key]) key = 'text';
    return {
      key,
      label: CODE_LANGUAGE_LABELS[key] || (raw ? raw.toUpperCase() : 'Text')
    };
  }

  function codeFileName(item) {
    if (item.filename) return String(item.filename);
    if (item.title) return String(item.title);
    const clean = String(item.src || '').split(/[?#]/)[0];
    const name = clean.split('/').filter(Boolean).pop() || 'script';
    try { return decodeURIComponent(name); } catch (e) { return name; }
  }

  function isSafeCodeSrc(src) {
    if (typeof src !== 'string' || !src.trim()) return false;
    const value = src.trim();
    if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(value)) return /^https:\/\//i.test(value);
    return !value.startsWith('//');
  }

  function formatCodeBytes(length) {
    if (length < 1024) return `${length} B`;
    if (length < 1024 * 1024) return `${(length / 1024).toFixed(1)} KB`;
    return `${(length / (1024 * 1024)).toFixed(1)} MB`;
  }

  function highlightCode(text, languageKey) {
    const config = CODE_FAMILIES[languageKey] || CODE_FAMILIES.text;
    const lines = text.split('\n');
    let inBlockComment = false;

    return lines.map((line, index) => {
      let html = '';
      let plain = '';
      let i = 0;

      function flushPlain() {
        if (plain) {
          html += esc(plain);
          plain = '';
        }
      }

      function token(cls, value) {
        flushPlain();
        html += `<span class="tok-${cls}">${esc(value)}</span>`;
      }

      while (i < line.length) {
        if (inBlockComment) {
          const close = line.indexOf('*/', i);
          if (close === -1) {
            token('comment', line.slice(i));
            i = line.length;
            break;
          }
          token('comment', line.slice(i, close + 2));
          i = close + 2;
          inBlockComment = false;
          continue;
        }

        if (config.preprocessor && line[i] === '#' && /^\s*$/.test(line.slice(0, i))) {
          token('meta', line.slice(i));
          i = line.length;
          break;
        }

        if (config.lineComment && line.startsWith(config.lineComment, i)) {
          token('comment', line.slice(i));
          i = line.length;
          break;
        }

        if (config.blockComment && line.startsWith('/*', i)) {
          const close = line.indexOf('*/', i + 2);
          if (close === -1) {
            token('comment', line.slice(i));
            inBlockComment = true;
            i = line.length;
            break;
          }
          token('comment', line.slice(i, close + 2));
          i = close + 2;
          continue;
        }

        const ch = line[i];
        if (ch === '"' || ch === "'" || (ch === '`' && config.template)) {
          let j = i + 1;
          while (j < line.length) {
            if (line[j] === '\\') { j += 2; continue; }
            if (line[j] === ch) { j += 1; break; }
            j += 1;
          }
          token('string', line.slice(i, j));
          i = j;
          continue;
        }

        if (/[0-9]/.test(ch) && (i === 0 || !/[A-Za-z0-9_$]/.test(line[i - 1]))) {
          const number = /^\d+(?:\.\d+)?(?:[eE][+-]?\d+)?[fFuUlL]*/.exec(line.slice(i));
          if (number) {
            token('number', number[0]);
            i += number[0].length;
            continue;
          }
        }

        if (/[A-Za-z_$]/.test(ch)) {
          const wordMatch = /^[A-Za-z_$][\w$]*/.exec(line.slice(i));
          const word = wordMatch[0];
          const rest = line.slice(i + word.length);
          let cls = '';
          if (config.keywords.has(word)) cls = 'keyword';
          else if (/^\s*\(/.test(rest)) cls = 'function';
          else if (config.types.has(word)) cls = 'type';

          if (cls) token(cls, word);
          else plain += word;
          i += word.length;
          continue;
        }

        plain += ch;
        i += 1;
      }

      flushPlain();
      return { number: index + 1, html };
    });
  }

  function loadCodeViewer(viewer) {
    if (!viewer || viewer.dataset.codeState === 'loading' || viewer.dataset.codeState === 'ready') return;

    const src = viewer.getAttribute('data-code-src');
    const linesEl = viewer.querySelector('[data-code-lines]');
    const meta = viewer.querySelector('[data-code-meta]');
    const copy = viewer.querySelector('[data-code-action="copy"]');
    const name = viewer.getAttribute('data-code-name') || 'script';
    if (!src || !linesEl) return;

    viewer.dataset.codeState = 'loading';
    linesEl.innerHTML = `<div class="system-code__placeholder">Loading ${esc(name)}…</div>`;

    fetch(src, { credentials: 'same-origin', cache: 'no-cache' })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.text();
      })
      .then((text) => {
        const normalized = text.replace(/\r\n?/g, '\n');
        const language = viewer.getAttribute('data-code-language') || 'text';
        const highlighted = normalized.length > 300000
          ? normalized.split('\n').map((line, index) => ({ number: index + 1, html: esc(line) }))
          : highlightCode(normalized, language);
        const lineCount = highlighted.length;

        linesEl.innerHTML = highlighted.map((entry) => `<div class="system-code__line">` +
          `<span class="system-code__num" aria-hidden="true">${entry.number}</span>` +
          `<span class="system-code__text">${entry.html || ' '}</span>` +
          `</div>`).join('');

        viewer._codeText = normalized;
        viewer.dataset.codeState = 'ready';
        if (meta) meta.textContent = `${lineCount} lines · ${formatCodeBytes(normalized.length)}`;
        if (copy) {
          copy.disabled = false;
          copy.textContent = 'Copy';
        }
      })
      .catch((error) => {
        const openedFromDisk = window.location.protocol === 'file:';
        const hint = openedFromDisk
          ? 'This page was opened directly from disk (file://). Start a local server in the project folder, for example: python -m http.server 8768 — then open http://127.0.0.1:8768/index.html.'
          : 'Serve the site over HTTP and check the exact path and file name in systems-data.js. Paths are case-sensitive on GitHub Pages.';
        viewer.dataset.codeState = 'error';
        linesEl.innerHTML = `<div class="system-code__placeholder is-error">` +
          `Could not load <strong>${esc(src)}</strong>.<br>` +
          `<span>${esc(error.message || 'Request failed')}. ${esc(hint)}</span>` +
          `</div>`;
        if (meta) meta.textContent = 'Unavailable';
      });
  }

  function fallbackCopyText(text, done, fail) {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      if (document.execCommand('copy')) done();
      else fail();
    } catch (e) {
      fail();
    }
    document.body.removeChild(area);
  }

  function bindCodeViewers() {
    list.querySelectorAll('.system-code').forEach((viewer) => {
      if (viewer.dataset.copyBound === 'true') return;
      viewer.dataset.copyBound = 'true';

      const button = viewer.querySelector('[data-code-action="copy"]');
      if (!button) return;

      button.addEventListener('click', () => {
        const text = viewer._codeText;
        if (!text) return;

        const done = () => {
          button.textContent = 'Copied';
          window.setTimeout(() => { button.textContent = 'Copy'; }, 1600);
        };
        const fail = () => {
          button.textContent = 'Copy failed';
          window.setTimeout(() => { button.textContent = 'Copy'; }, 1600);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopyText(text, done, fail));
        } else {
          fallbackCopyText(text, done, fail);
        }
      });
    });
  }

  function mediaError(message) {
    return `<figure class="system-media system-media--error system-media--wide">
      <div class="system-media__error">${esc(message)}</div>
    </figure>`;
  }

  function mediaItemHtml(item, entry) {
    if (!item || !item.type) return mediaError('Media item is missing a type.');

    const type = String(item.type).toLowerCase();
    const caption = item.caption
      ? `<figcaption class="system-media__caption"><span class="system-media__type">${esc(type.toUpperCase())}</span><span>${esc(item.caption)}</span></figcaption>`
      : '';
    const title = item.title || `${entry.title} media`;

    if (type === 'youtube' || type === 'vimeo') {
      const embed = type === 'youtube' ? toYouTubeEmbed(item.src) : toVimeoEmbed(item.src);
      if (!embed) return mediaError(`Could not read the ${type} link. Check the URL in systems-data.js.`);
      return `<figure class="system-media system-media--${type}">
        <div class="system-media__frame">
          <iframe data-src="${escAttr(embed)}" title="${escAttr(title)}" loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
        </div>
        ${caption}
      </figure>`;
    }

    if (type === 'blueprint') {
      const svg = renderBlueprintGraph(item.graph);
      if (!svg) return mediaError('Blueprint graph needs a non-empty nodes array. See systems-data.js for the format.');
      const graphName = (item.graph && item.graph.title) || title;
      return `<figure class="system-media system-media--blueprint system-media--wide">
        <div class="system-media__frame system-blueprint">
          <div class="system-blueprint__bar">
            <span class="system-blueprint__dot" aria-hidden="true"></span>
            <span class="system-blueprint__name">${esc(graphName)}</span>
            <div class="system-blueprint__tools">
              <button type="button" data-bp-action="out" aria-label="Zoom out">−</button>
              <button type="button" class="is-wide" data-bp-action="fit" aria-label="Fit graph to view">Fit</button>
              <button type="button" data-bp-action="in" aria-label="Zoom in">+</button>
            </div>
          </div>
          <div class="system-blueprint__viewport" tabindex="0"
            aria-label="${escAttr(graphName)} — drag to pan, use the buttons or Ctrl + scroll to zoom">
            ${svg}
          </div>
        </div>
        ${caption}
      </figure>`;
    }

    if (type === 'code') {
      if (!isSafeCodeSrc(item.src)) return mediaError('Code file path is missing or not a valid relative / https URL.');
      const codeName = codeFileName(item);
      const language = codeLanguageInfo(item, codeName);
      return `<figure class="system-media system-media--code system-media--wide">
        <div class="system-media__frame system-code" data-code-src="${escAttr(item.src)}"
          data-code-language="${escAttr(language.key)}" data-code-name="${escAttr(codeName)}">
          <div class="system-code__bar">
            <span class="system-code__lights" aria-hidden="true"><i></i><i></i><i></i></span>
            <span class="system-code__name">${esc(codeName)}</span>
            <span class="system-code__lang">${esc(language.label)}</span>
            <div class="system-code__tools">
              <span class="system-code__meta" data-code-meta>Not loaded</span>
              <button type="button" class="system-code__copy" data-code-action="copy" disabled>Copy</button>
            </div>
          </div>
          <div class="system-code__scroll" tabindex="0" role="region" aria-label="Source code: ${escAttr(codeName)}">
            <div class="system-code__lines" data-code-lines>
              <div class="system-code__placeholder">Loading ${esc(codeName)}…</div>
            </div>
          </div>
        </div>
        ${caption}
      </figure>`;
    }

    if (type === 'video') {
      if (!isSafeUrl(item.src)) return mediaError('Video path is missing or not a valid relative / https URL.');
      const poster = item.poster && isSafeUrl(item.poster) ? ` poster="${escAttr(item.poster)}"` : '';
      return `<figure class="system-media system-media--video">
        <div class="system-media__frame">
          <video controls playsinline preload="none"${poster} data-src="${escAttr(item.src)}"></video>
        </div>
        ${caption}
      </figure>`;
    }

    if (type === 'image') {
      if (!isSafeUrl(item.src)) return mediaError('Image path is missing or not a valid relative / https URL.');
      return `<figure class="system-media system-media--image">
        <div class="system-media__frame">
          <a class="system-media__image-link" href="${escAttr(item.src)}" target="_blank" rel="noopener noreferrer"
            aria-label="Open image full size">
            <img src="${escAttr(item.src)}" alt="${escAttr(item.alt || item.caption || entry.title)}" loading="lazy">
          </a>
        </div>
        ${caption}
      </figure>`;
    }

    return mediaError(`Unsupported media type: ${type}`);
  }

  function entryHtml(entry) {
    const meta = systemCategoryMeta[entry.category] || { tag: 'SYS', label: 'System' };
    const bodyId = `system-body-${String(entry.id).replace(/[^A-Za-z0-9_-]/g, '-')}`;
    const tags = (entry.tags || []).map((tag) => `<span class="system-tag">${esc(tag)}</span>`).join('');
    const notes = (entry.details || []).map((detail) => `<li>${esc(detail)}</li>`).join('');
    const media = (entry.media || []).map((item) => mediaItemHtml(item, entry)).join('');
    const links = (entry.links || [])
      .filter((link) => link && isSafeUrl(link.url))
      .map((link) => `<a class="system-link" href="${escAttr(link.url)}" target="_blank" rel="noopener noreferrer">
        <span>${esc(link.label || 'Open link')}</span><span aria-hidden="true">↗</span>
      </a>`).join('');

    const mediaBlock = media
      ? `<div class="system-media-block">
          <div class="system-panel__label">Media &amp; Breakdowns</div>
          <div class="system-media-grid">${media}</div>
        </div>`
      : `<div class="system-media-empty">Media breakdown coming soon.</div>`;

    return `<article class="system-entry" data-system-id="${escAttr(entry.id)}" data-category="${escAttr(entry.category)}">
      <div class="system-entry__row">
        <div class="system-entry__thumb">
          <span class="system-entry__thumb-badge">${esc(meta.tag)}</span>
          ${entry.thumb ? `<img src="${escAttr(entry.thumb)}" alt="${escAttr(entry.title)} thumbnail" loading="lazy">` : ''}
        </div>
        <div class="system-entry__content">
          <div class="system-entry__meta">
            <span class="system-entry__engine">${esc(entry.engine || '')}</span>
            ${entry.year ? `<span class="system-entry__year">${esc(entry.year)}</span>` : ''}
          </div>
          <h4 class="system-entry__title">${esc(entry.title || 'Untitled system')}</h4>
          <p class="system-entry__summary">${esc(entry.summary || '')}</p>
          ${tags ? `<div class="system-entry__tags">${tags}</div>` : ''}
          <button type="button" class="system-entry__toggle" aria-expanded="false" aria-controls="${bodyId}">
            <span class="system-entry__toggle-icon" aria-hidden="true"></span>
            <span class="system-entry__toggle-text">More</span>
          </button>
        </div>
      </div>
      <div class="system-entry__expand" id="${bodyId}" aria-hidden="true" inert>
        <div class="system-entry__expand-inner">
          <div class="system-entry__expand-body">
            ${notes ? `<div class="system-panel__label">System Notes</div><ul class="system-notes">${notes}</ul>` : ''}
            ${mediaBlock}
            ${links ? `<div class="system-links">${links}</div>` : ''}
          </div>
        </div>
      </div>
    </article>`;
  }

  function activateEmbeds(scope) {
    scope.querySelectorAll('iframe[data-src], video[data-src]').forEach((element) => {
      const src = element.getAttribute('data-src');
      if (!src) return;
      if (element.tagName === 'IFRAME') {
        element.setAttribute('src', src);
      } else {
        element.setAttribute('src', src);
        element.load();
      }
      element.removeAttribute('data-src');
    });

    scope.querySelectorAll('.system-code[data-code-src]').forEach((viewer) => {
      loadCodeViewer(viewer);
    });
  }

  function bindToggles() {
    list.querySelectorAll('.system-entry__toggle').forEach((button) => {
      button.addEventListener('click', () => {
        const entry = button.closest('.system-entry');
        if (!entry) return;

        const expand = entry.querySelector('.system-entry__expand');
        const willOpen = !entry.classList.contains('is-open');
        entry.classList.toggle('is-open', willOpen);
        button.setAttribute('aria-expanded', String(willOpen));

        const label = button.querySelector('.system-entry__toggle-text');
        if (label) label.textContent = willOpen ? 'Less' : 'More';

        if (expand) {
          expand.setAttribute('aria-hidden', String(!willOpen));
          if ('inert' in expand) expand.inert = !willOpen;
          if (willOpen) activateEmbeds(expand);
        }
      });
    });
  }

  function bindBlueprintViewers() {
    list.querySelectorAll('.system-blueprint').forEach((viewer) => {
      if (viewer.dataset.bound === 'true') return;
      viewer.dataset.bound = 'true';

      const viewport = viewer.querySelector('.system-blueprint__viewport');
      const svg = viewer.querySelector('svg.system-blueprint__svg');
      if (!viewport || !svg) return;

      const fullW = Number(svg.dataset.bpWidth) || 1;
      const fullH = Number(svg.dataset.bpHeight) || 1;
      const fullView = { x: 0, y: 0, w: fullW, h: fullH };
      let view = { ...fullView };
      let panning = false;
      let lastX = 0;
      let lastY = 0;

      function applyView() {
        svg.setAttribute('viewBox', `${view.x.toFixed(2)} ${view.y.toFixed(2)} ${view.w.toFixed(2)} ${view.h.toFixed(2)}`);
      }

      function clampView() {
        view.h = view.w * (fullH / fullW);
        view.x = Math.min(Math.max(view.x, 0), Math.max(fullW - view.w, 0));
        view.y = Math.min(Math.max(view.y, 0), Math.max(fullH - view.h, 0));
      }

      function zoom(factor) {
        const nextW = Math.min(fullW, Math.max(fullW * 0.24, view.w * factor));
        const cx = view.x + view.w / 2;
        const cy = view.y + view.h / 2;
        const nextH = nextW * (fullH / fullW);
        view = { x: cx - nextW / 2, y: cy - nextH / 2, w: nextW, h: nextH };
        clampView();
        applyView();
      }

      function fit() {
        view = { ...fullView };
        applyView();
      }

      viewport.addEventListener('pointerdown', (event) => {
        if (event.button !== 0) return;
        panning = true;
        lastX = event.clientX;
        lastY = event.clientY;
        viewport.classList.add('is-panning');
        if (viewport.setPointerCapture) {
          try { viewport.setPointerCapture(event.pointerId); } catch (e) { /* ignore */ }
        }
        event.preventDefault();
      });

      viewport.addEventListener('pointermove', (event) => {
        if (!panning) return;
        const rect = viewport.getBoundingClientRect();
        const dx = (event.clientX - lastX) * (view.w / Math.max(rect.width, 1));
        const dy = (event.clientY - lastY) * (view.h / Math.max(rect.height, 1));
        lastX = event.clientX;
        lastY = event.clientY;
        view.x -= dx;
        view.y -= dy;
        clampView();
        applyView();
      });

      function endPan() {
        panning = false;
        viewport.classList.remove('is-panning');
      }

      viewport.addEventListener('pointerup', endPan);
      viewport.addEventListener('pointercancel', endPan);
      viewport.addEventListener('pointerleave', endPan);

      viewport.addEventListener('wheel', (event) => {
        if (!event.ctrlKey && !event.metaKey) return;
        event.preventDefault();
        zoom(event.deltaY > 0 ? 1.18 : 0.85);
      }, { passive: false });

      viewport.addEventListener('keydown', (event) => {
        if (event.key === '+' || event.key === '=') {
          zoom(0.8);
          event.preventDefault();
        } else if (event.key === '-') {
          zoom(1.25);
          event.preventDefault();
        } else if (event.key === '0') {
          fit();
          event.preventDefault();
        } else if (event.key.indexOf('Arrow') === 0) {
          const step = view.w * 0.08;
          if (event.key === 'ArrowLeft') view.x += step;
          else if (event.key === 'ArrowRight') view.x -= step;
          else if (event.key === 'ArrowUp') view.y += step;
          else if (event.key === 'ArrowDown') view.y -= step;
          clampView();
          applyView();
          event.preventDefault();
        }
      });

      viewer.querySelectorAll('[data-bp-action]').forEach((button) => {
        button.addEventListener('click', () => {
          const action = button.getAttribute('data-bp-action');
          if (action === 'in') zoom(0.8);
          else if (action === 'out') zoom(1.25);
          else fit();
        });
      });
    });
  }

  function renderSystems() {
    const categories = Object.keys(systemCategoryMeta)
      .filter((category) => activeFilter === 'all' || category === activeFilter);

    const html = categories.map((category) => {
      const entries = data.filter((entry) => entry.category === category);
      if (!entries.length) return '';
      const meta = systemCategoryMeta[category];
      return `<section class="systems-group" aria-labelledby="systems-group-${category}">
        <div class="systems-group__head">
          <span class="systems-group__index" aria-hidden="true">${meta.index}</span>
          <div class="systems-group__copy">
            <h3 class="systems-group__title" id="systems-group-${category}">${esc(meta.label)}</h3>
            <p class="systems-group__desc">${esc(meta.desc)}</p>
          </div>
          <span class="systems-group__count">${entries.length} ${entries.length === 1 ? 'ENTRY' : 'ENTRIES'}</span>
        </div>
        ${entries.map(entryHtml).join('')}
      </section>`;
    }).join('');

    list.innerHTML = html;
    bindToggles();
    bindBlueprintViewers();
    bindCodeViewers();

    if (empty) {
      if (!html) {
        empty.hidden = false;
        const message = activeFilter === 'all'
          ? 'No systems logged yet. Add your first entry to <code>systems-data.js</code>.'
          : `No ${esc(systemCategoryMeta[activeFilter].label)} entries yet. Add one to <code>systems-data.js</code>.`;
        const paragraph = empty.querySelector('p');
        if (paragraph) paragraph.innerHTML = message;
      } else {
        empty.hidden = true;
      }
    }
  }

  filters.addEventListener('click', (event) => {
    const button = event.target.closest('.systems-filter-btn');
    if (!button) return;

    activeFilter = button.getAttribute('data-system-filter') || 'all';
    filters.querySelectorAll('.systems-filter-btn').forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle('is-active', isActive);
      filterButton.setAttribute('aria-selected', String(isActive));
    });

    renderSystems();
  });

  renderSystems();
}

/* ==========================================================================
   4. PROJECT TECHNICAL BREAKDOWN MODAL
   ========================================================================== */

const projectSpecsDatabase = {
  'squishy': {
    title: 'Squishy: Precision 2D Kinematics & Jump Physics',
    badge: 'UNITY • C# • PHYSICS2D • ITCH.IO',
    summary: 'A cute yet maddeningly difficult precision vertical platformer created and published by AnandFrameWorks on Itch.io. Features sub-pixel collision checks, responsive jump buffering, and zero checkpoints—testing raw player timing on every leap.',
    features: [
      'Dynamic jump buffering and coyote time allowing frame-forgiving leaps off ledge edges',
      'Procedural squash and stretch deformations responding dynamically to velocity on landing',
      'Deterministic 2D kinematic gravity scaling for authoritative, satisfying jump arcs',
      'Browser-playable HTML5 / WebGL export optimized for itch.io hosting'
    ],
    codeTitle: 'Squishy_PlayerKinematics.cs',
    code: `// Precision Jump Buffering & Dynamic Squash/Stretch Kinematics
public class SquishyController : MonoBehaviour {
    [SerializeField] private float jumpForce = 14f;
    [SerializeField] private float coyoteTime = 0.12f;
    [SerializeField] private float jumpBufferTime = 0.1f;
    
    private float coyoteCounter;
    private float bufferCounter;
    private Rigidbody2D rb;

    void Update() {
        // Update Coyote & Jump Buffer Windows
        coyoteCounter = isGrounded ? coyoteTime : coyoteCounter - Time.deltaTime;
        if (Input.GetButtonDown("Jump")) bufferCounter = jumpBufferTime;
        else bufferCounter -= Time.deltaTime;

        // Authoritative Jump Execution with Squash/Stretch trigger
        if (bufferCounter > 0f && coyoteCounter > 0f) {
            rb.velocity = new Vector2(rb.velocity.x, jumpForce);
            TriggerSquashStretch(0.7f, 1.35f); // Stretch on launch
            bufferCounter = 0f;
            coyoteCounter = 0f;
        }
    }
}`
  },
  'road-block': {
    title: 'Road Block: Unity AI Agents & Dynamic NavMesh',
    badge: 'UNITY • C# • NAVMESH • ITCH.IO',
    summary: 'A browser-based testbed on Itch.io exploring Unity AI agents and NavMesh pathfinding. Autonomous agents dynamically navigate around roadblock barricades, evaluating paths and avoiding congestion in real-time.',
    features: [
      'Dynamic NavMesh surface baking accommodating moving obstacles and traffic hazards',
      'Agent obstacle avoidance using multi-raycast sensory feelers and steering behaviors',
      'Traffic flow arbitration preventing multi-agent deadlocks at chokepoints',
      'Playable testbed deployed via WebGL on anandframeworks.itch.io'
    ],
    codeTitle: 'RoadBlock_NavAgentController.cs',
    code: `// Autonomous Agent Steering & Dynamic Obstacle Recalculation
public class RoadBlockAIAgent : MonoBehaviour {
    private NavMeshAgent agent;
    [SerializeField] private Transform destinationTarget;

    void Start() {
        agent = GetComponent<NavMeshAgent>();
        agent.avoidancePriority = Random.Range(10, 90);
        RecalculatePath();
    }

    public void OnRoadblockPlaced(Vector3 hazardPosition) {
        // Check if current path intersects road obstruction
        if (agent.hasPath && IsPathObstructed(agent.path, hazardPosition)) {
            agent.ResetPath();
            RecalculatePath();
        }
    }
}`
  },
  'framework-studios': {
    title: 'Framework Studios: 3D Animation & Rigging Showcase',
    badge: 'AUTODESK MAYA • BLENDER • MARVELOUS DESIGNER',
    summary: 'Curated 3D character rigs, keyframed acting, and cloth simulations featured on my official art studio account (@frameworkstudios.official). Demonstrates end-to-end technical animation skills.',
    features: [
      'Custom full-body bipedal and creature armature skeletons with IK/FK switching',
      'Marvelous Designer pattern tailoring and dynamic cloth simulation baking',
      'Dope sheet and graph editor curve smoothing for natural, weighty locomotion',
      'Curated production posts and reels shared on Instagram @frameworkstudios.official'
    ],
    codeTitle: 'FrameworkStudios_MayaRigNode.py',
    code: `# Maya Python API: Automated Limb IK/FK Limb Constraint Setup
import maya.cmds as cmds

def create_ik_fk_arm(shoulder_jnt, elbow_jnt, wrist_jnt, prefix="Arm_L"):
    # Generate IK handle with RP Solver
    ik_handle = cmds.ikHandle(sj=shoulder_jnt, ee=wrist_jnt, sol='ikRPsolver', n=f"{prefix}_IKHandle")[0]
    # Connect pole vector constraint for elbow orientation
    pole_ctrl = cmds.spaceLocator(n=f"{prefix}_PoleVector_Ctrl")[0]
    cmds.poleVectorConstraint(pole_ctrl, ik_handle)
    cmds.setAttr(f"{ik_handle}.visibility", 1)
    return ik_handle, pole_ctrl`
  },
  'framework-models': {
    title: 'Framework Studios: 3D Hard-Surface & Props',
    badge: 'BLENDER • MAYA • SUBSTANCE PAINTER',
    summary: 'Hard-surface game assets, robotic mecha armor, and weapon models from @frameworkstudios.official. Built with clean sub-d topology in Blender/Maya and procedural PBR wear in Substance Painter.',
    features: [
      'Clean game-ready low-poly topology with high-poly bake normals and curvature maps',
      'Multi-layer weathered metal, painted surfaces, and grime accumulation in Substance Painter',
      'UDIM workflow organization and custom decal alphas designed in Photoshop',
      'Production art feed shared on Instagram @frameworkstudios.official'
    ],
    codeTitle: 'PBR_MetallicRoughness_Setup.hlsl',
    code: `// Universal PBR Material Shader Snippet (Cook-Torrance Specular BRDF)
float3 EvaluatePBR(float3 N, float3 V, float3 L, float3 albedo, float metallic, float roughness) {
    float3 H = normalize(V + L);
    float NdotL = max(dot(N, L), 0.0);
    float NdotV = max(dot(N, V), 0.0);
    
    // Normal Distribution (GGX), Fresnel (Schlick), and Geometric Shadowing (Smith)
    float D = DistributionGGX(N, H, roughness);
    float G = GeometrySmith(N, V, L, roughness);
    float3 F0 = lerp(float3(0.04, 0.04, 0.04), albedo, metallic);
    float3 F = FresnelSchlick(max(dot(H, V), 0.0), F0);
    
    float3 numerator = D * G * F;
    float denominator = 4.0 * NdotV * NdotL + 0.0001;
    return (numerator / denominator) * NdotL;
}`
  },
  'neon-requiem': {
    title: 'Neon Requiem: Combat Animation & Unreal 5 Mechanics',
    badge: 'UNREAL ENGINE 5.4 • MAYA • C++',
    summary: 'A fast-paced cyberpunk melee title combining high-octane katana gameplay with hand-keyed Maya attack animations and frame-accurate parry collisions in Unreal Engine 5.',
    features: [
      'Sub-frame weapon collision sweeping using custom PhysX/Chaos tracing',
      'Directional katana slash animations with Maya combat skeletons and IK constraints',
      'Hierarchical time-dilation manager (matrix slowdown on perfect counter)',
      'Responsive hitstop freezeframes and camera trauma triggers on impact'
    ],
    codeTitle: 'NeonRequiem_ParryAbility.cpp',
    code: `// Frame-accurate Parry Window calculation with Time Dilation
void UGA_KatanaParry::ActivateAbility(...) {
    UAbilitySystemComponent* ASC = GetAbilitySystemComponentFromActorInfo();
    if (!ASC) return;

    // Apply active parry state tag (6 frame invulnerability window)
    FGameplayEffectSpecHandle SpecHandle = MakeOutgoingGameplayEffectSpec(ParryEffectClass);
    FActiveGameplayEffectHandle ActiveGE = ASC->ApplyGameplayEffectSpecToSelf(*SpecHandle.Data);

    // Bind combat tracer for directional collision check
    UCombatHitboxComponent* Tracer = GetAvatarActorFromActorInfo()->FindComponentByClass<UCombatHitboxComponent>();
    Tracer->OnHitDetected.AddDynamic(this, &UGA_KatanaParry::OnCounterSuccess);
}`
  },
  'ashfall': {
    title: 'Ashfall: Dynamic Marvelous Cloth & Dark Fantasy Combat',
    badge: 'MARVELOUS DESIGNER • MAYA • UE5',
    summary: 'A stamina-based dark fantasy combat system featuring poise breaks, telegraph recognition, root motion animation warping, and complex multi-phase boss choreography.',
    features: [
      'Realistic multi-layer fabric garments patterned in Marvelous Designer and optimized for games',
      'Handcrafted Maya boss attack animations with readable telegraph anticipation frames',
      'Poise regeneration decay curves and hyper-armor damage thresholding in Unreal Engine 5',
      'Substance Painter oxidized bronze and decayed iron PBR texture sets'
    ],
    codeTitle: 'Ashfall_PoiseSystem.cpp',
    code: `// Poise damage calculation with hyper-armor state reduction
void UPoiseComponent::TakePoiseDamage(float RawPoiseDamage, bool bIsHyperArmor) {
    float EffectiveDamage = bIsHyperArmor ? RawPoiseDamage * 0.35f : RawPoiseDamage;
    CurrentPoise = FMath::Max(0.0f, CurrentPoise - EffectiveDamage);

    if (CurrentPoise <= 0.0f) {
        TriggerStaggerBreak(); // Grants visceral critical strike window
    } else {
        GetWorld()->GetTimerManager().SetTimer(PoiseRegenTimer, this, &UPoiseComponent::StartRegen, 3.5f);
    }
}`
  }
};

function initProjectModal() {
  const modal = document.getElementById('projectModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBadge = document.getElementById('modalBadge');
  const modalBody = document.getElementById('modalBody');
  const closeBtn = document.getElementById('modalCloseBtn');
  const dismissBtn = document.getElementById('modalDismissBtn');
  const backdrop = document.getElementById('modalBackdrop');

  if (!modal) return;

  function openModal(projectId) {
    const data = projectSpecsDatabase[projectId];
    if (!data) return;

    modalTitle.textContent = data.title;
    modalBadge.textContent = data.badge;

    modalBody.innerHTML = `
      <p style="font-size: 15px; color: var(--text-main); line-height: 1.6;">${data.summary}</p>

      <div>
        <h4 style="font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.16em; color: var(--gold-primary); margin-bottom: 12px;">KEY TECHNICAL & ART SYSTEMS</h4>
        <div class="modal-feature-list">
          ${data.features.map(f => `<div class="modal-feature-item"><span>${f}</span></div>`).join('')}
        </div>
      </div>

      <div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
          <h4 style="font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.16em; color: var(--red-primary);">${data.codeTitle}</h4>
          <span style="font-family: 'JetBrains Mono', monospace; font-size: 9px; color: var(--gold-primary);">GAMEPLAY & VFX CODE</span>
        </div>
        <pre class="modal-code-snippet"><code>${escapeHtml(data.code)}</code></pre>
      </div>
    `;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.open-modal-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const projectId = btn.getAttribute('data-project');
      openModal(projectId);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (dismissBtn) dismissBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/* ==========================================================================
   5. INTERACTIVE SCI-FI DEV CONSOLE (COMMAND TERMINAL)
   ========================================================================== */

function initDevTerminal() {
  const terminalForm = document.getElementById('terminalForm');
  const terminalInput = document.getElementById('terminalInput');
  const terminalOutput = document.getElementById('terminalOutput');
  const chips = document.querySelectorAll('.term-chip');

  if (!terminalForm || !terminalInput || !terminalOutput) return;

  const commands = {
    help: () => `
Available commands:
  <span class="term-highlight">help</span>       - Displays available terminal commands
  <span class="term-highlight">projects</span>   - Lists Squishy, Road Block, and 3D animation showcases
  <span class="term-highlight">skills</span>     - Outputs Unity C#, Unreal, 3D animation & VFX toolkit
  <span class="term-highlight">stats</span>      - Returns age (22), shipped titles & creative metrics
  <span class="term-highlight">hire</span>       - Prints role availability, contracts & direct email
  <span class="term-highlight">whoami</span>     - Displays Anand S Kumar's developer & artist biography
  <span class="term-highlight">clear</span>      - Clears current terminal buffer`,

    projects: () => `
Featured Created Games & Projects:
  [01] <span class="term-line--accent">Kuvalamkaattu Ilam</span> (First-Person Horror • Unreal Engine 5 • In Development)
  [02] <span class="term-line--accent">Squishy</span>            (Precision Vertical Platformer • Unity C# • Itch.io)
  [03] <span class="term-line--accent">Road Block</span>         (Unity AI Agents & NavMesh Testbed • Itch.io)`,

    skills: () => `
Core Technical & Artistic Toolkit:
  • Game Engines:   Unreal Engine (Blueprints, C++, Lumen, Nanite, MetaSounds), Unity (C# Gameplay, Physics2D, NavMesh)
  • 3D Animation:   Blender, Autodesk Maya (Character Rigging & Keyframing)
  • Cloth & Sim:    Marvelous Designer (Dynamic pattern tailoring & garment draping)
  • 3D Texturing:   Substance 3D Painter (AAA PBR Materials & Normal Baking), Photoshop
  • VFX & Video:    Adobe After Effects (Compositing, VFX, Motion Graphics), Adobe Premiere Pro`,

    stats: () => `
Production & Creative Telemetry:
  • Age:                  22 Years Old
  • Studio:               Framework Studio
  • Current:              M.Sc. Game Technology (Backstage Pass)
  • Film Credits:         3D Generalist @ Flyfish Studio — 'Rekhachithram' & 'Emerald' (2025)
  • Degree:               B.Sc. Animation & VFX (Westford Institute of Film Technology - WIFT)
  • Projects:             Kuvalamkaattu Ilam (UE5 In Dev), Squishy (Itch.io), Road Block (Itch.io)
  • Direct Email:         anandskumarndd@gmail.com`,

    hire: () => `
Role Availability & Contract Engagements:
  • Status:     <span class="term-line--accent">OPEN FOR OFFERS (Full-Time Studio Roles & Senior Contracts)</span>
  • Roles:      Game Developer / 3D Animator / VFX Artist
  • Portfolios: https://anandframeworks.itch.io | https://www.instagram.com/frameworkstudios.official
  • Contact:    anandskumarndd@gmail.com`,

    whoami: () => `
Anand S Kumar (22) — Game Developer, 3D Animator & VFX Artist.
• M.Sc. Game Technology student at Backstage Pass.
• Worked full-time as 3D Generalist at Flyfish Studio during 6th semester on 2 movies: Rekhachithram & Emerald (2025).
• B.Sc. Animation & VFX from Westford Institute of Film Technology (WIFT).
• Creator of Squishy & Road Block on itch.io.
Proficient in Unity (C#), Blender, Maya, Marvelous Designer, Substance Painter, After Effects, and Premiere Pro.`,

    clear: () => {
      terminalOutput.innerHTML = '';
      return null;
    }
  };

  function executeCommand(rawCmd) {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    // Append user query
    const queryLine = document.createElement('div');
    queryLine.className = 'term-line term-line--accent';
    queryLine.innerHTML = `guest@anand-dev:~$ ${escapeHtml(rawCmd)}`;
    terminalOutput.appendChild(queryLine);

    // Execute
    if (commands[cmd]) {
      const output = commands[cmd]();
      if (output) {
        const outLine = document.createElement('div');
        outLine.className = 'term-line term-line--out';
        outLine.innerHTML = output;
        terminalOutput.appendChild(outLine);
      }
    } else {
      const errLine = document.createElement('div');
      errLine.className = 'term-line';
      errLine.style.color = 'var(--red-primary)';
      errLine.innerHTML = `Command not recognized: '${escapeHtml(cmd)}'. Type <span class="term-highlight">help</span> for commands.`;
      terminalOutput.appendChild(errLine);
    }

    terminalOutput.scrollTop = terminalOutput.scrollHeight;
    terminalInput.value = '';
  }

  terminalForm.addEventListener('submit', (e) => {
    e.preventDefault();
    executeCommand(terminalInput.value);
  });

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const cmd = chip.getAttribute('data-cmd');
      executeCommand(cmd);
    });
  });
}

/* ==========================================================================
6. CONTACT FORM (WEB3FORMS)
   ========================================================================== */

function initContactForm() {
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  const submitBtn = document.getElementById('submitBtn');
  const btnText = document.getElementById('btnText');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = form.userName.value.trim();
    const email = form.userEmail.value.trim();
    const message = form.userMessage.value.trim();

    if (!name || !email || !message) {
      feedback.className = 'form-feedback is-error';
      feedback.textContent = 'ERROR: Please complete all required transmission parameters (Name, Email, Brief).';
      return;
    }

    const formData = new FormData(form);
    formData.append('access_key', 'b51e62b0-ddf5-4587-a9b6-ba48ae935b30');
    formData.append('subject', `Portfolio Inquiry from ${name}`);

    const originalText = btnText.textContent;
    btnText.textContent = 'TRANSMITTING...';
    submitBtn.disabled = true;
    feedback.className = 'form-feedback';
    feedback.textContent = 'Transmitting packet over secure channel [TLS 1.3]...';

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (response.ok) {
        btnText.textContent = 'TRANSMISSION CONFIRMED';
        feedback.className = 'form-feedback is-success';
        feedback.textContent = `SUCCESS: Transmission acknowledged by Anand S Kumar. A reply will be routed to ${email} shortly.`;
        form.reset();
      } else {
        feedback.className = 'form-feedback is-error';
        feedback.textContent = `ERROR: ${data.message || 'Transmission failed.'}`;
      }
    } catch (error) {
      feedback.className = 'form-feedback is-error';
      feedback.textContent = 'ERROR: Network failure. Please try again or email anandskumarndd@gmail.com directly.';
    } finally {
      setTimeout(() => {
        btnText.textContent = originalText;
        submitBtn.disabled = false;
      }, 4000);
    }
  });
}


/* ==========================================================================
   6B. FAB COLLAPSIBLE (SMOOTH OPEN/CLOSE)
   ========================================================================== */

function initFabCollapse() {
  const details = document.getElementById('fabCollapse');
  if (!details) return;

  const summary = details.querySelector('.fab-collapse__summary');
  const shell = details.querySelector('.fab-collapse__shell');
  if (!summary || !shell) return;

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const sync = () => {
    const open = details.open;
    details.classList.toggle('is-collapsed', !open);
    shell.setAttribute('aria-hidden', String(!open));
  };

  sync();
  if (reduceMotion) {
    details.addEventListener('toggle', sync);
    return;
  }

  let animating = false;

  summary.addEventListener('click', (e) => {
    e.preventDefault();
    if (animating) return;

    if (details.open) {
      // Collapse: animate to 0fr, then actually close the details.
      animating = true;
      details.classList.add('is-collapsed');
      shell.setAttribute('aria-hidden', 'true');
      const onEnd = (ev) => {
        if (ev.target !== shell || ev.propertyName !== 'grid-template-rows') return;
        shell.removeEventListener('transitionend', onEnd);
        details.open = false;
        animating = false;
      };
      shell.addEventListener('transitionend', onEnd);
    } else {
      // Expand: open details first (so content is measurable), then animate to 1fr.
      animating = true;
      details.open = true;
      details.classList.add('is-collapsed'); // start collapsed
      shell.setAttribute('aria-hidden', 'false');
      // force layout
      shell.offsetHeight; // eslint-disable-line no-unused-expressions
      details.classList.remove('is-collapsed');
      const onEnd = (ev) => {
        if (ev.target !== shell || ev.propertyName !== 'grid-template-rows') return;
        shell.removeEventListener('transitionend', onEnd);
        animating = false;
      };
      shell.addEventListener('transitionend', onEnd);
    }
  });
}

/* ==========================================================================
   7. NAVIGATION & SMOOTH SCROLLING
   ========================================================================== */

function initNav() {
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  const header = document.getElementById('header');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('.nav__link').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Header shadow on scroll
  window.addEventListener('scroll', () => {
    if (!header) return;
    if (window.scrollY > 40) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  });
}

