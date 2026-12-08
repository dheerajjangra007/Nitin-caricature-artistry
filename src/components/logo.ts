import { contactConfig } from '../config/site';

export type LogoVariant = 'default' | 'inverse';

export const OFFICIAL_LOGO_SRC = './media/brand/official-logo.jpg';

export function renderOfficialLogoImage(className = 'official-logo-img'): string {
  return `
    <img
      src="${OFFICIAL_LOGO_SRC}"
      alt="Nitin Sharma — @the_carricature_hub Official Brand Logo"
      class="${className}"
    />
  `.trim();
}

export function renderBrandLockup(
  variant: LogoVariant = 'default',
  showSubtitle = false
): string {
  const igUrl = contactConfig.instagramUrl;
  const igHandle = contactConfig.instagramHandle || '@the_carricature_hub';

  return `
    <div class="brand-lockup brand-lockup--${variant}">
      <a href="#home" class="brand-home-link" aria-label="Nitin Sharma — Live Caricature Artist, Home">
        <span class="official-logo-frame">
          ${renderOfficialLogoImage('official-logo-img')}
        </span>
      </a>
      <span class="brand-wordmark-group">
        <a href="#home" class="brand-wordmark">NITIN SHARMA</a>
        ${
          showSubtitle
            ? `<span class="brand-subtitle">Live Caricature Artist · <a href="${igUrl}" target="_blank" rel="noopener noreferrer" class="ig-inline-link">${igHandle}</a></span>`
            : `<a href="${igUrl}" target="_blank" rel="noopener noreferrer" class="brand-handle ig-inline-link">${igHandle}</a>`
        }
      </span>
    </div>
  `.trim();
}
