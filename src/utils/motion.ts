// Lando-inspired GPU-compositor motion engine (transform / opacity only).
// Automatically disables non-essential motion when prefers-reduced-motion is enabled.

export function initMotionEngine(): void {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // 1. Scroll Progress Hairline
  const progressBar = document.getElementById('scroll-progress-bar');
  if (progressBar && progressBar.dataset.bound !== 'true') {
    progressBar.dataset.bound = 'true';
    let ticking = false;

    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateProgress);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateProgress();
  }

  // 2. Editorial Chapter Scroll-Spy (About Paper Section)
  const chapterItems = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter-item]'));
  const chapterCounter = document.getElementById('chapter-counter');
  if (chapterItems.length > 0 && !reducedMotion) {
    const updateActiveChapter = () => {
      const focusY = window.innerHeight * 0.45;
      let activeIdx = 0;
      let minDistance = Infinity;

      chapterItems.forEach((item, idx) => {
        const rect = item.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - focusY);
        if (dist < minDistance) {
          minDistance = dist;
          activeIdx = idx;
        }
      });

      chapterItems.forEach((item, idx) => {
        if (idx === activeIdx) {
          item.classList.add('is-active-chapter');
          item.style.opacity = '1';
        } else {
          item.classList.remove('is-active-chapter');
          item.style.opacity = '0.48';
        }
      });

      if (chapterCounter) {
        chapterCounter.textContent = `${String(activeIdx + 1).padStart(2, '0')} / ${String(
          chapterItems.length
        ).padStart(2, '0')}`;
      }
    };

    if (document.body.dataset.chapterSpyBound !== 'true') {
      document.body.dataset.chapterSpyBound = 'true';
      let chapterTicking = false;
      window.addEventListener(
        'scroll',
        () => {
          if (!chapterTicking) {
            window.requestAnimationFrame(() => {
              updateActiveChapter();
              chapterTicking = false;
            });
            chapterTicking = true;
          }
        },
        { passive: true }
      );
    }
    updateActiveChapter();
  }

  if (reducedMotion || !finePointer) {
    return;
  }

  // 3. Magnetic Controls ([data-magnetic])
  const magneticEls = document.querySelectorAll<HTMLElement>('[data-magnetic]');
  magneticEls.forEach((el) => {
    if (el.dataset.magBound === 'true') return;
    el.dataset.magBound = 'true';

    el.addEventListener('mousemove', (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      const pullX = (dx * 6).toFixed(2);
      const pullY = (dy * 4).toFixed(2);
      el.style.transform = `translate3d(${pullX}px, ${pullY}px, 0)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = 'translate3d(0, 0, 0)';
    });
  });

  // 4. Precision Reticle Cursor Follower (#lando-cursor)
  const cursor = document.getElementById('lando-cursor');
  const cursorLabel = document.getElementById('lando-cursor-label');
  if (cursor && cursor.dataset.cursorBound !== 'true') {
    cursor.dataset.cursorBound = 'true';
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let visible = false;
    let rafId = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.2;
      currentY += (targetY - currentY) * 0.2;
      cursor.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;
      if (Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const startTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener(
      'mousemove',
      (e: MouseEvent) => {
        targetX = e.clientX;
        targetY = e.clientY;
        if (!visible) {
          visible = true;
          currentX = targetX;
          currentY = targetY;
          cursor.classList.remove('opacity-0');
          cursor.classList.add('opacity-100');
        }
        startTick();
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', () => {
      visible = false;
      cursor.classList.add('opacity-0');
      cursor.classList.remove('opacity-100');
    });

    const hoverTargets = document.querySelectorAll<HTMLElement>('[data-cursor], a, button');
    hoverTargets.forEach((node) => {
      node.addEventListener('mouseenter', () => {
        const label = node.dataset.cursor;
        if (label && cursorLabel) {
          cursorLabel.textContent = label;
          cursor.classList.add('cursor-expanded');
        } else {
          cursor.classList.add('cursor-active');
        }
      });
      node.addEventListener('mouseleave', () => {
        cursor.classList.remove('cursor-expanded', 'cursor-active');
        if (cursorLabel) cursorLabel.textContent = '';
      });
    });
  }

  // 5. Scroll-Velocity Reactive Skew on Stacked Skill Tracks
  const velocityTracks = Array.from(document.querySelectorAll<HTMLElement>('[data-velocity-track]'));
  if (velocityTracks.length > 0 && document.body.dataset.velocityBound !== 'true') {
    document.body.dataset.velocityBound = 'true';
    let lastY = window.scrollY;
    let currentSkew = 0;
    let targetSkew = 0;
    let vRaf = 0;

    const decaySkew = () => {
      targetSkew *= 0.86;
      currentSkew += (targetSkew - currentSkew) * 0.22;
      velocityTracks.forEach((track, idx) => {
        const dir = idx % 2 === 1 ? -1 : 1;
        track.style.transform = `skewX(${(currentSkew * dir).toFixed(2)}deg)`;
      });
      if (Math.abs(currentSkew) > 0.02 || Math.abs(targetSkew) > 0.02) {
        vRaf = window.requestAnimationFrame(decaySkew);
      } else {
        velocityTracks.forEach((t) => {
          t.style.transform = 'skewX(0deg)';
        });
        vRaf = 0;
      }
    };

    window.addEventListener(
      'scroll',
      () => {
        const dy = window.scrollY - lastY;
        lastY = window.scrollY;
        targetSkew = Math.max(-2.2, Math.min(2.2, dy * 0.06));
        if (!vRaf) {
          vRaf = window.requestAnimationFrame(decaySkew);
        }
      },
      { passive: true }
    );
  }
}
