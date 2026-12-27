/**
 * UI interactions:
 * - Playful 3D perspective tilt on profile photo
 * - Click-to-enlarge figure lightbox
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Interactive 3D Tilt on Profile Photo & Research Pins
  const tiltElements = document.querySelectorAll('[data-tilt]');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion) {
    tiltElements.forEach((el) => {
      const isPin = el.classList.contains('pin');
      const maxTilt = isPin ? 24 : 14;
      const persp = isPin ? 420 : 900;

      const applyTilt = (clientX, clientY) => {
        const rect = el.getBoundingClientRect();
        const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
        const y = Math.max(0, Math.min(rect.height, clientY - rect.top));
        const px = x / rect.width;
        const py = y / rect.height;

        const rotateY = (px - 0.5) * maxTilt * 2;
        const rotateX = (0.5 - py) * maxTilt * 2;

        el.style.setProperty('--gx', `${x}px`);
        el.style.setProperty('--gy', `${y}px`);
        el.style.transform = `perspective(${persp}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.06, 1.06, 1.06)`;
      };

      el.addEventListener('pointermove', (e) => {
        applyTilt(e.clientX, e.clientY);
      });

      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });

      el.addEventListener('pointerdown', (e) => {
        applyTilt(e.clientX, e.clientY);
        el.style.transform += ' scale3d(0.96, 0.96, 0.96)';
      });

      el.addEventListener('pointerup', (e) => {
        applyTilt(e.clientX, e.clientY);
      });
    });
  }

  // 2. Figure preview dialog
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('.pub-thumb').forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const img = thumb.querySelector('img');
      if (!img || !lightbox || !lightboxImg || !lightboxCaption) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = thumb.getAttribute('data-caption') || img.alt;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
});
