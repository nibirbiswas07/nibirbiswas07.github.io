/* Optional local enhancement. All links, alt text and layout work without it. */
'use strict';
for (const frame of document.querySelectorAll('.portrait,.brand-image,.sample-link')) {
  const image = frame.querySelector('img');
  const caption = frame.querySelector('.media-mark small, .sample-mark');
  if (!image) continue;
  const gallery = frame.classList.contains('sample-link');
  const setState = (state) => {
    frame.dataset.mediaState = state;
    if (caption) caption.textContent = gallery
      ? (state === 'unavailable' ? 'Preview unavailable · View original ↗' : 'View original ↗')
      : (state === 'unavailable' ? 'Image preview unavailable' : 'Image preview');
  };
  const update = () => {
    if (!image.complete) return;
    setState(image.naturalWidth > 0 ? 'ready' : 'unavailable');
  };
  setState('pending');
  image.addEventListener('load', update);
  image.addEventListener('error', () => setState('unavailable'));
  update();
}

/* Copy email address to clipboard */

const copyEmail = document.getElementById('copyEmail');
const copyTooltip = document.getElementById('copyTooltip');

if (copyEmail && copyTooltip) {
  let copyTimer;

  copyEmail.addEventListener('click', async (event) => {
    event.preventDefault();

    const email = 'biswasnibir618@gmail.com';

    try {
      await navigator.clipboard.writeText(email);

      copyTooltip.textContent = 'Email copied!';
      copyTooltip.classList.add('show');

      clearTimeout(copyTimer);

      copyTimer = setTimeout(() => {
        copyTooltip.classList.remove('show');
        copyTooltip.textContent = '';
      }, 5000);

    } catch (error) {
      window.prompt('Copy this email address:', email);
    }
  });
}


/* Lightbox for .sample-link images and .mbm-video-grid links */
const mediaLinks = document.querySelectorAll('.sample-link, .mbm-video-grid figcaption a');

if (mediaLinks.length) {
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.hidden = true;
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Media preview');

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'lightbox-close';
  closeBtn.setAttribute('aria-label', 'Close preview');
  closeBtn.textContent = '×';

  const img = document.createElement('img');
  img.alt = '';
  img.hidden = true;

  const video = document.createElement('video');
  video.controls = true;
  video.playsInline = true;
  video.hidden = true;

  lightbox.append(closeBtn, img, video);
  document.body.appendChild(lightbox);

  let lastFocused = null;

  const close = () => {
    lightbox.hidden = true;
    img.src = '';
    img.hidden = true;
    video.pause();
    video.removeAttribute('src');
    video.load();
    video.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  };

  for (const link of mediaLinks) {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      lastFocused = document.activeElement;
      const href = link.getAttribute('href') || '';
      const isVideo = /\.(mp4|mov|webm)(\?.*)?$/i.test(href);

      if (isVideo) {
        img.hidden = true;
        video.src = href;
        video.hidden = false;
        video.play().catch(() => { });
      } else {
        video.hidden = true;
        const thumb = link.querySelector('img');
        img.src = href;
        img.alt = thumb ? thumb.alt : 'Full size image';
        img.hidden = false;
      }

      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    });
  }

  closeBtn.addEventListener('click', close);
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !lightbox.hidden) close();
  });
}


/* Creative Briefs text viewbox modal */
const briefCards = document.querySelectorAll('.mbm-brief-card[data-brief-target]');

if (briefCards.length) {
  const modal = document.createElement('div');
  modal.className = 'brief-modal';
  modal.hidden = true;
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'Creative brief');

  const dialog = document.createElement('div');
  dialog.className = 'brief-modal-dialog';

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'brief-modal-close';
  closeBtn.setAttribute('aria-label', 'Close brief');
  closeBtn.textContent = '×';

  const body = document.createElement('div');

  dialog.append(closeBtn, body);
  modal.appendChild(dialog);
  document.body.appendChild(modal);

  let lastFocused = null;

  const closeBrief = () => {
    modal.hidden = true;
    body.replaceChildren();
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  };

  for (const card of briefCards) {
    card.addEventListener('click', () => {
      const tpl = document.getElementById(card.dataset.briefTarget);
      if (!tpl) return;
      lastFocused = document.activeElement;
      body.replaceChildren(tpl.content.cloneNode(true));
      dialog.scrollTop = 0;
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    });
  }

  closeBtn.addEventListener('click', closeBrief);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeBrief();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) closeBrief();
  });
}