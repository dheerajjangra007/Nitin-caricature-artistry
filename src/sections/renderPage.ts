import { renderBrandLockup, renderOfficialLogoImage } from '../components/logo';
import { type ImageAssetRecord } from '../config/imageManifest';
import {
  aboutImage,
  contactConfig,
  experiences,
  galleryItems,
  heroImages,
  videos,
  type ExperienceItem,
  type VideoItem,
} from '../config/site';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#experiences', label: 'Experiences' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#videos', label: 'Videos' },
  { href: '#contact', label: 'Contact' },
];

function renderExperienceRow(item: ExperienceItem, index: number): string {
  const reverseClass = index % 2 === 1 ? 'experience-row--reverse' : '';
  const dualClass = item.secondaryImage ? 'experience-media--dual' : '';

  return `
    <article class="experience-row ${reverseClass} reveal">
      <div class="experience-content">
        <span class="experience-number">${item.number}</span>
        <h3 class="experience-title">${item.title}</h3>
        <p class="experience-subtitle">${item.subtitle}</p>
        <p class="experience-desc">${item.description}</p>
      </div>
      <div class="experience-media ${dualClass}">
        <figure class="experience-photo" style="margin:0;">
          <img src="${item.image}" alt="${item.imageAlt}" loading="lazy" />
        </figure>
        ${
          item.secondaryImage
            ? `<figure class="experience-photo" style="margin:0;">
                <img src="${item.secondaryImage}" alt="${item.secondaryImageAlt ?? item.imageAlt}" loading="lazy" />
              </figure>`
            : ''
        }
      </div>
    </article>
  `.trim();
}

function renderVideoCard(video: VideoItem): string {
  return `
    <article class="video-card reveal" data-video-card>
      <div class="video-frame" data-video-frame>
        <video
          src="${video.src}"
          preload="metadata"
          playsinline
          aria-label="${video.title}"
        ></video>
        <button
          type="button"
          class="video-play-overlay"
          aria-label="Play ${video.title}"
          data-video-play
        >
          <span class="video-play-circle">
            <svg width="20" height="22" viewBox="0 0 20 22" fill="none" aria-hidden="true">
              <path d="M2 1.5L18.5 11L2 20.5V1.5Z" fill="currentColor" />
            </svg>
          </span>
          <span class="video-play-label">Play Film</span>
        </button>
      </div>
      <div class="video-meta">
        <span class="video-category">${video.category}</span>
        <h3 class="video-title">${video.title}</h3>
        <p class="video-desc">${video.description}</p>
      </div>
    </article>
  `.trim();
}

function renderGalleryCard(item: ImageAssetRecord, index: number): string {
  const spanClass = `gallery-item--${item.gallerySpan ?? 'portrait'}`;

  return `
    <button
      type="button"
      class="gallery-card ${spanClass} reveal"
      data-gallery-index="${index}"
      aria-label="View larger: ${item.caption}"
    >
      <div class="gallery-image-wrap">
        <img src="${item.src}" alt="${item.alt}" loading="lazy" />
      </div>
      <div class="gallery-caption-bar">
        <span class="gallery-caption">${item.caption}</span>
        <span class="gallery-cat">${item.category}</span>
      </div>
    </button>
  `.trim();
}

export function renderPage(): string {
  const featuredVideo = videos.find((v) => v.featured) ?? videos[0];
  const supportingVideos = videos.filter((v) => v.id !== featuredVideo.id);
  const heroPrimary = heroImages[0];
  const heroSecondary = heroImages[1];
  const whatsappDigits = contactConfig.whatsappNumber.replace(/\D/g, '');
  const whatsappText = encodeURIComponent(
    'Hello Nitin, I would like to enquire about booking live caricature art for an upcoming event.'
  );
  const whatsappHref = whatsappDigits
    ? `https://wa.me/${whatsappDigits}?text=${whatsappText}`
    : `https://wa.me/?text=${whatsappText}`;
  const igUrl = contactConfig.instagramUrl;
  const igHandle = contactConfig.instagramHandle || '@the_carricature_hub';

  return `
    <header class="site-header">
      <div class="container header-inner">
        ${renderBrandLockup('default', false)}

        <nav class="nav-desktop" aria-label="Primary navigation">
          ${navLinks
            .map(
              (link) =>
                `<a href="${link.href}" class="nav-link" data-nav-link>${link.label}</a>`
            )
            .join('')}
        </nav>

        <a href="#contact" class="btn btn--primary header-cta">Book an Artist</a>

        <button
          type="button"
          class="nav-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded="false"
          aria-controls="mobile-nav"
          data-nav-toggle
        >
          <span class="nav-toggle-lines">
            <span></span>
            <span></span>
          </span>
        </button>
      </div>
    </header>

    <div id="mobile-nav" class="nav-mobile" aria-hidden="true" data-mobile-nav>
      <div class="nav-mobile-links">
        ${navLinks
          .map(
            (link) =>
              `<a href="${link.href}" class="nav-mobile-link" data-mobile-link>${link.label}</a>`
          )
          .join('')}
      </div>
      <div style="padding-bottom: 1.5rem;">
        <a href="#contact" class="btn btn--primary" style="width:100%;" data-mobile-link>
          Book an Artist
        </a>
      </div>
    </div>

    <main>
      <!-- Hero Section (Bold condensed Squeeze-style typography in brand color) -->
      <section id="home" class="hero">
        <div class="container hero-grid">
          <div class="hero-copy">
            <span class="eyebrow">
              Live Caricature Studio ·
              <a href="${igUrl}" target="_blank" rel="noopener noreferrer" class="ig-inline-link">${igHandle}</a>
            </span>
            <h1 class="hero-title">
              TURNING MOMENTS INTO MEMORIES.
            </h1>
            <p class="hero-subtitle">
              Live caricature experiences that make every celebration unforgettable.
            </p>
            <div class="hero-actions">
              <a href="#experiences" class="btn btn--primary">Explore the Experience</a>
              <a href="#contact" class="btn btn--outline">Book for Your Event</a>
            </div>
            <div class="hero-meta">
              <div class="hero-meta-item">
                <span class="hero-meta-label">Medium</span>
                <span class="hero-meta-value">Hand-Drawn Ink &amp; Color</span>
              </div>
              <div class="hero-meta-item">
                <span class="hero-meta-label">Format</span>
                <span class="hero-meta-value">Weddings, Corporate &amp; Private</span>
              </div>
              <div class="hero-meta-item">
                <span class="hero-meta-label">Keepsake</span>
                <span class="hero-meta-value">Bespoke Guest Portraits</span>
              </div>
            </div>
          </div>

          <div class="hero-composition" aria-label="Featured live caricature artwork and event photography">
            <figure class="hero-frame" style="margin:0;">
              <img src="${heroPrimary.src}" alt="${heroPrimary.alt}" />
              <figcaption class="hero-frame-caption">${heroPrimary.caption}</figcaption>
            </figure>
            <figure class="hero-frame hero-frame--secondary" style="margin:0;">
              <img src="${heroSecondary.src}" alt="${heroSecondary.alt}" />
              <figcaption class="hero-frame-caption">${heroSecondary.caption}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <!-- Live Experience Section -->
      <section id="experiences" class="experiences">
        <div class="container">
          <div class="experiences-header reveal">
            <div>
              <span class="eyebrow">The Live Experience</span>
              <h2 class="section-heading">More Than a Drawing. An Experience.</h2>
            </div>
            <p class="experiences-intro">
              At every event, the easel becomes a natural gathering point. Guests pause, share a laugh,
              and watch their likeness come to life in real time—leaving with an original hand-drawn
              caricature crafted right before their eyes.
            </p>
          </div>

          <div class="experience-list">
            ${experiences.map((item, index) => renderExperienceRow(item, index)).join('')}
          </div>
        </div>
      </section>

      <!-- Video Showcase Section -->
      <section id="videos" class="videos-section">
        <div class="container">
          <div class="reveal">
            <span class="eyebrow">Moving Portraits</span>
            <h2 class="section-heading">See The Art Come Alive.</h2>
            <p class="section-subheading">
              Every sketch has a story. Experience the creativity behind every live caricature.
            </p>
          </div>

          <div class="videos-layout">
            <div class="videos-featured">
              ${renderVideoCard(featuredVideo)}
            </div>
            <div class="videos-supporting">
              ${supportingVideos.map((video) => renderVideoCard(video)).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- Smart Asymmetrical Photo Gallery Section -->
      <section id="gallery" class="gallery-section">
        <div class="container">
          <div class="gallery-header reveal">
            <div>
              <span class="eyebrow">Selected Works &amp; Reactions</span>
              <h2 class="section-heading">Every Face Has a Story.</h2>
            </div>
            <p class="section-subheading">
              Personalized illustrations, unforgettable reactions and memories made in real time.
            </p>
          </div>

          <div class="gallery-grid">
            ${galleryItems.map((item, idx) => renderGalleryCard(item, idx)).join('')}
          </div>
        </div>
      </section>

      <!-- About Section -->
      <section id="about" class="about-section">
        <div class="container about-grid">
          <figure class="about-portrait-frame reveal" style="margin:0;">
            <img src="${aboutImage.src}" alt="${aboutImage.alt}" loading="lazy" />
            <figcaption class="about-portrait-caption">${aboutImage.caption}</figcaption>
          </figure>

          <div class="reveal">
            <span class="eyebrow">About The Artist</span>
            <h2 class="section-heading">Art That Brings People Together.</h2>
            <div class="about-copy">
              <p>
                Nitin Sharma is a live caricature artist dedicated to capturing personality, humor,
                and human warmth on paper in real time. Working directly at weddings, corporate
                gatherings, and private celebrations, he transforms brief moments at the easel into
                expressive, keepsake illustrations.
              </p>
              <p>
                Rather than relying on rigid templates, every sketch begins with close observation—the
                tilt of a smile, a shared inside joke, or the energy of a couple or family—rendered
                with confident ink linework and subtle watercolor washes.
              </p>
              <p>
                The result is both live entertainment and a personal artifact: a piece of original art
                that sparks conversation in the room and stays on a wall or desk long after the event
                concludes.
              </p>
            </div>

            <div class="about-signature">
              <span class="official-logo-frame official-logo-frame--lg">
                ${renderOfficialLogoImage('official-logo-img')}
              </span>
              <div>
                <div class="about-signature-name">Nitin Sharma</div>
                <div class="about-signature-role">
                  Live Caricature Artist ·
                  <a href="${igUrl}" target="_blank" rel="noopener noreferrer" class="ig-inline-link">${igHandle}</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Booking Section -->
      <section id="contact" class="booking-section">
        <div class="container booking-grid">
          <div class="reveal">
            <span class="eyebrow">Commissions &amp; Enquiries</span>
            <h2 class="section-heading">Let's Make Your Event Unforgettable.</h2>
            <p class="section-subheading">
              Share your event details below to check availability and plan a tailored live
              caricature setup for your guests.
            </p>

            <div class="whatsapp-panel">
              <h3 class="whatsapp-panel-title">Prefer a direct conversation?</h3>
              <p class="whatsapp-panel-text">
                Reach out directly on WhatsApp to discuss event dates, venue logistics, and custom
                stationery options.
              </p>
              <a
                href="${whatsappHref}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn--primary"
              >
                Enquire on WhatsApp
              </a>
              ${
                !whatsappDigits
                  ? `<p class="whatsapp-note">
                      Opens WhatsApp directly. Add your verified WhatsApp number in <code>src/config/site.ts</code> to pre-fill your recipient number.
                    </p>`
                  : ''
              }
            </div>
          </div>

          <form id="booking-form" class="booking-form reveal" novalidate>
            <div class="form-grid">
              <div class="form-field">
                <label class="form-label" for="fullName">Full Name *</label>
                <input
                  class="form-input"
                  id="fullName"
                  name="fullName"
                  type="text"
                  autocomplete="name"
                  placeholder="Your full name"
                  required
                />
                <span class="form-error" data-error-for="fullName"></span>
              </div>

              <div class="form-field">
                <label class="form-label" for="phone">Phone Number *</label>
                <input
                  class="form-input"
                  id="phone"
                  name="phone"
                  type="tel"
                  autocomplete="tel"
                  placeholder="+91 ..."
                  required
                />
                <span class="form-error" data-error-for="phone"></span>
              </div>

              <div class="form-field">
                <label class="form-label" for="email">Email Address *</label>
                <input
                  class="form-input"
                  id="email"
                  name="email"
                  type="email"
                  autocomplete="email"
                  placeholder="you@example.com"
                  required
                />
                <span class="form-error" data-error-for="email"></span>
              </div>

              <div class="form-field">
                <label class="form-label" for="eventType">Event Type *</label>
                <select class="form-input" id="eventType" name="eventType" required>
                  <option value="">Select event type</option>
                  <option value="Wedding & Celebration">Wedding &amp; Celebration</option>
                  <option value="Corporate Event">Corporate Event</option>
                  <option value="Private Party">Private Party</option>
                  <option value="Brand Activation">Brand Activation</option>
                  <option value="Other">Other</option>
                </select>
                <span class="form-error" data-error-for="eventType"></span>
              </div>

              <div class="form-field">
                <label class="form-label" for="eventDate">Event Date *</label>
                <input
                  class="form-input"
                  id="eventDate"
                  name="eventDate"
                  type="date"
                  required
                />
                <span class="form-error" data-error-for="eventDate"></span>
              </div>

              <div class="form-field">
                <label class="form-label" for="eventLocation">Event Location *</label>
                <input
                  class="form-input"
                  id="eventLocation"
                  name="eventLocation"
                  type="text"
                  placeholder="City &amp; venue"
                  required
                />
                <span class="form-error" data-error-for="eventLocation"></span>
              </div>

              <div class="form-field form-field--full">
                <label class="form-label" for="guestCount">Expected Number of Guests *</label>
                <input
                  class="form-input"
                  id="guestCount"
                  name="guestCount"
                  type="number"
                  min="1"
                  placeholder="e.g. 120"
                  required
                />
                <span class="form-error" data-error-for="guestCount"></span>
              </div>

              <div class="form-field form-field--full">
                <label class="form-label" for="notes">Additional Requirements</label>
                <textarea
                  class="form-input"
                  id="notes"
                  name="notes"
                  rows="4"
                  placeholder="Share timing, theme ideas, or custom branding details (optional)"
                ></textarea>
                <span class="form-error" data-error-for="notes"></span>
              </div>
            </div>

            <div style="margin-top: 1.75rem;">
              <button type="submit" class="btn btn--primary" style="width: 100%;">
                Prepare Booking Enquiry
              </button>
            </div>

            <div id="form-status" class="form-status" role="status" aria-live="polite"></div>
          </form>
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="site-footer">
      <div class="container">
        <div class="footer-top">
          <div>
            ${renderBrandLockup('inverse', true)}
            <p style="margin: 1.25rem 0 0; color: var(--ink-sand); max-width: 34ch; font-size: 0.92rem;">
              Turning Moments Into Memories — live caricature artistry for weddings, corporate
              events, and private celebrations.
            </p>
          </div>

          <div>
            <h4 class="footer-heading">Navigation</h4>
            <nav class="footer-nav" aria-label="Footer navigation">
              ${navLinks
                .map((link) => `<a href="${link.href}" class="footer-link">${link.label}</a>`)
                .join('')}
            </nav>
          </div>

          <div>
            <h4 class="footer-heading">Connect</h4>
            <div class="footer-nav">
              <a href="${whatsappHref}" target="_blank" rel="noopener noreferrer" class="footer-link">
                WhatsApp Enquiry
              </a>
              <a href="${igUrl}" target="_blank" rel="noopener noreferrer" class="footer-link">
                Instagram (${igHandle})
              </a>
              ${
                contactConfig.email.trim()
                  ? `<a href="mailto:${contactConfig.email}" class="footer-link">${contactConfig.email}</a>`
                  : ''
              }
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <span>&copy; ${new Date().getFullYear()} Nitin Sharma. All rights reserved.</span>
          <span>
            Live Caricature Artist ·
            <a href="${igUrl}" target="_blank" rel="noopener noreferrer" class="ig-inline-link">${igHandle}</a>
          </span>
        </div>
      </div>
    </footer>

    <!-- Gallery Lightbox -->
    <div
      id="gallery-lightbox"
      class="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Image gallery lightbox"
      aria-hidden="true"
    >
      <div class="lightbox-topbar">
        <span class="lightbox-counter" data-lightbox-counter>01 / 10</span>
        <button
          type="button"
          class="lightbox-close"
          aria-label="Close gallery"
          data-lightbox-close
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M2 2L16 16M16 2L2 16" stroke="currentColor" stroke-width="1.5" />
          </svg>
        </button>
      </div>

      <div class="lightbox-stage">
        <button
          type="button"
          class="lightbox-nav"
          aria-label="Previous image"
          data-lightbox-prev
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M11.5 3L5.5 9L11.5 15" stroke="currentColor" stroke-width="1.5" />
          </svg>
        </button>

        <figure class="lightbox-figure">
          <img src="" alt="" data-lightbox-img />
          <figcaption class="lightbox-caption" data-lightbox-caption></figcaption>
        </figure>

        <button
          type="button"
          class="lightbox-nav"
          aria-label="Next image"
          data-lightbox-next
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M6.5 3L12.5 9L6.5 15" stroke="currentColor" stroke-width="1.5" />
          </svg>
        </button>
      </div>
    </div>
  `.trim();
}
