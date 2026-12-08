import { contactConfig, galleryItems } from '../config/site';

export function initInteractions(): void {
  initMobileNav();
  initScrollSpy();
  initRevealAnimations();
  initVideoPlayers();
  initGalleryLightbox();
  initBookingForm();
}

function initMobileNav(): void {
  const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
  const drawer = document.querySelector<HTMLElement>('[data-mobile-nav]');
  const mobileLinks = document.querySelectorAll<HTMLAnchorElement>('[data-mobile-link]');

  if (!toggle || !drawer) return;

  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
    drawer.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      setOpen(false);
    }
  });
}

function initScrollSpy(): void {
  const links = document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]');
  const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));
  if (!links.length || !sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        links.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}

function initRevealAnimations(): void {
  const targets = document.querySelectorAll<HTMLElement>('.reveal');
  if (!targets.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

function initVideoPlayers(): void {
  const cards = document.querySelectorAll<HTMLElement>('[data-video-card]');
  const allVideos = Array.from(document.querySelectorAll<HTMLVideoElement>('[data-video-card] video'));

  cards.forEach((card) => {
    const frame = card.querySelector<HTMLElement>('[data-video-frame]');
    const video = card.querySelector<HTMLVideoElement>('video');
    const playBtn = card.querySelector<HTMLButtonElement>('[data-video-play]');

    if (!frame || !video || !playBtn) return;

    const applyNaturalAspectRatio = () => {
      if (video.videoWidth > 0 && video.videoHeight > 0) {
        frame.style.aspectRatio = `${video.videoWidth} / ${video.videoHeight}`;
      }
    };

    if (video.readyState >= 1) {
      applyNaturalAspectRatio();
    } else {
      video.addEventListener('loadedmetadata', applyNaturalAspectRatio);
    }

    playBtn.addEventListener('click', async () => {
      allVideos.forEach((other) => {
        if (other !== video && !other.paused) {
          other.pause();
        }
      });

      video.controls = true;
      playBtn.classList.add('is-hidden');
      try {
        await video.play();
      } catch {
        playBtn.classList.remove('is-hidden');
      }
    });

    video.addEventListener('ended', () => {
      video.controls = false;
      playBtn.classList.remove('is-hidden');
    });
  });
}

function initGalleryLightbox(): void {
  const lightbox = document.getElementById('gallery-lightbox');
  const imgEl = lightbox?.querySelector<HTMLImageElement>('[data-lightbox-img]');
  const captionEl = lightbox?.querySelector<HTMLElement>('[data-lightbox-caption]');
  const counterEl = lightbox?.querySelector<HTMLElement>('[data-lightbox-counter]');
  const closeBtn = lightbox?.querySelector<HTMLButtonElement>('[data-lightbox-close]');
  const prevBtn = lightbox?.querySelector<HTMLButtonElement>('[data-lightbox-prev]');
  const nextBtn = lightbox?.querySelector<HTMLButtonElement>('[data-lightbox-next]');
  const triggers = document.querySelectorAll<HTMLButtonElement>('[data-gallery-index]');

  if (!lightbox || !imgEl || !captionEl || !counterEl || !triggers.length) return;

  let currentIndex = 0;
  let touchStartX = 0;

  const renderSlide = (index: number) => {
    currentIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentIndex];
    imgEl.src = item.src;
    imgEl.alt = item.alt;
    captionEl.textContent = item.caption;
    counterEl.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(
      galleryItems.length
    ).padStart(2, '0')}`;
  };

  const open = (index: number) => {
    renderSlide(index);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  };

  const close = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-gallery-index') ?? '0');
      open(idx);
    });
  });

  closeBtn?.addEventListener('click', close);
  prevBtn?.addEventListener('click', () => renderSlide(currentIndex - 1));
  nextBtn?.addEventListener('click', () => renderSlide(currentIndex + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });

  lightbox.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0]?.clientX ?? 0;
    },
    { passive: true }
  );

  lightbox.addEventListener(
    'touchend',
    (e) => {
      const touchEndX = e.changedTouches[0]?.clientX ?? 0;
      const diff = touchEndX - touchStartX;
      if (Math.abs(diff) > 45) {
        renderSlide(diff > 0 ? currentIndex - 1 : currentIndex + 1);
      }
    },
    { passive: true }
  );

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') renderSlide(currentIndex - 1);
    if (e.key === 'ArrowRight') renderSlide(currentIndex + 1);
  });
}

function initBookingForm(): void {
  const form = document.getElementById('booking-form') as HTMLFormElement | null;
  const statusEl = document.getElementById('form-status');
  if (!form || !statusEl) return;

  const setFieldError = (name: string, message: string) => {
    const input = form.querySelector<HTMLElement>(`[name="${name}"]`);
    const errEl = form.querySelector<HTMLElement>(`[data-error-for="${name}"]`);
    if (input) input.classList.toggle('is-invalid', Boolean(message));
    if (errEl) errEl.textContent = message;
  };

  const validate = (): Record<string, string> | null => {
    const data = new FormData(form);
    const values = {
      fullName: String(data.get('fullName') ?? '').trim(),
      phone: String(data.get('phone') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      eventType: String(data.get('eventType') ?? '').trim(),
      eventDate: String(data.get('eventDate') ?? '').trim(),
      eventLocation: String(data.get('eventLocation') ?? '').trim(),
      guestCount: String(data.get('guestCount') ?? '').trim(),
      notes: String(data.get('notes') ?? '').trim(),
    };

    let valid = true;

    const fail = (field: string, msg: string) => {
      setFieldError(field, msg);
      valid = false;
    };

    Object.keys(values).forEach((k) => setFieldError(k, ''));

    if (values.fullName.length < 2) fail('fullName', 'Please enter your full name.');
    if (!/^[+\d\s()-]{7,20}$/.test(values.phone)) {
      fail('phone', 'Please enter a valid phone number.');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      fail('email', 'Please enter a valid email address.');
    }
    if (!values.eventType) fail('eventType', 'Please select an event type.');
    if (!values.eventDate) fail('eventDate', 'Please choose an event date.');
    if (values.eventLocation.length < 2) {
      fail('eventLocation', 'Please enter the event city or venue.');
    }
    const guests = Number(values.guestCount);
    if (!Number.isFinite(guests) || guests < 1) {
      fail('guestCount', 'Please enter expected guest count.');
    }

    return valid ? values : null;
  };

  form.querySelectorAll('input, select, textarea').forEach((field) => {
    field.addEventListener('input', () => {
      const name = field.getAttribute('name');
      if (name) setFieldError(name, '');
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const values = validate();

    if (!values) {
      statusEl.className = 'form-status is-visible form-status--error';
      statusEl.innerHTML = `
        <h4 class="form-status-title">Please review the highlighted fields</h4>
        <p style="margin:0; font-size:0.9rem; color: var(--ink-secondary);">
          All required event details must be completed before preparing your enquiry.
        </p>
      `;
      return;
    }

    const summaryText = [
      'Live Caricature Booking Enquiry — Nitin Sharma',
      `Name: ${values.fullName}`,
      `Phone: ${values.phone}`,
      `Email: ${values.email}`,
      `Event Type: ${values.eventType}`,
      `Event Date: ${values.eventDate}`,
      `Location: ${values.eventLocation}`,
      `Expected Guests: ${values.guestCount}`,
      values.notes ? `Requirements: ${values.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappDigits = contactConfig.whatsappNumber.replace(/\D/g, '');
    const hasEmail = Boolean(contactConfig.email.trim());

    const whatsappUrl = whatsappDigits
      ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(summaryText)}`
      : `https://wa.me/?text=${encodeURIComponent(summaryText)}`;

    const mailtoUrl = hasEmail
      ? `mailto:${contactConfig.email}?subject=${encodeURIComponent(
          `Event Enquiry: ${values.eventType} (${values.eventDate})`
        )}&body=${encodeURIComponent(summaryText)}`
      : '';

    statusEl.className = 'form-status is-visible form-status--ready';
    statusEl.innerHTML = `
      <h4 class="form-status-title">Enquiry details validated &amp; ready</h4>
      <p style="margin:0; font-size:0.9rem; color: var(--ink-secondary);">
        Send your prepared enquiry directly via WhatsApp or copy the summary below.
      </p>
      <div class="form-status-actions">
        <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">Send via WhatsApp</a>
        <button type="button" class="btn btn--outline" data-copy-enquiry>Copy Enquiry Summary</button>
        ${
          hasEmail
            ? `<a href="${mailtoUrl}" class="btn btn--outline">Send via Email</a>`
            : ''
        }
      </div>
    `;

    const copyBtn = statusEl.querySelector<HTMLButtonElement>('[data-copy-enquiry]');
    copyBtn?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(summaryText);
        copyBtn.textContent = 'Copied to Clipboard';
      } catch {
        copyBtn.textContent = 'Copy Failed — Select Manually';
      }
    });
  });
}
