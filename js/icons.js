export const GocabLogo = (size = 'md', darkText = true) => {
  const textColor = darkText ? '#0F213A' : '#FFFFFF';
  const fontSize = size === 'lg' ? '32px' : size === 'sm' ? '18px' : '22px';
  const iconW = size === 'lg' ? 48 : size === 'sm' ? 28 : 36;
  return `
    <div style="display:inline-flex;align-items:center;gap:8px;user-select:none;">
      <svg width="${iconW}" height="${Math.round(iconW * 0.72)}" viewBox="0 0 48 34" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2 13H11M0 19H9M4 25H11" stroke="#0E956B" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M14 14L18.2 6.8C19 5.5 20.4 4.7 21.9 4.7H35.5C37.1 4.7 38.5 5.6 39.3 7L43.2 14H14Z" fill="#0E956B"/>
        <path d="M19.5 7.5H36L38.8 13H16.6L19.5 7.5Z" fill="#FFFFFF"/>
        <rect x="11" y="13.5" width="35" height="12.5" rx="4.5" fill="#0E956B"/>
        <circle cx="18.5" cy="19.5" r="2.5" fill="#FFFFFF"/>
        <circle cx="38.5" cy="19.5" r="2.5" fill="#FFFFFF"/>
        <rect x="15" y="25.5" width="6.5" height="4.5" rx="2" fill="#0F213A"/>
        <rect x="35.5" y="25.5" width="6.5" height="4.5" rx="2" fill="#0F213A"/>
      </svg>
      <span style="font-size:${fontSize};font-weight:800;letter-spacing:-0.6px;line-height:1;">
        <span style="color:${textColor}">Go</span><span style="color:#0E956B">Cab</span>
      </span>
    </div>
  `;
};

export const CarIllustration = (category = 'standard') => {
  if (category === 'boda') {
    return `<svg width="64" height="36" viewBox="0 0 64 36" fill="none">
      <circle cx="15" cy="25" r="8" stroke="#0F213A" stroke-width="3" fill="#E2E8F0"/>
      <circle cx="49" cy="25" r="8" stroke="#0F213A" stroke-width="3" fill="#E2E8F0"/>
      <path d="M15 25L26 14H40L49 25M28 14L24 8H19M38 14L44 10H50" stroke="#0E956B" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
  }
  const bodyColor = category === 'xl' ? '#1E293B' : category === 'comfort' ? '#E2E8F0' : '#F8FAFC';
  const strokeColor = '#0F213A';
  return `<svg width="70" height="36" viewBox="0 0 70 36" fill="none">
    <ellipse cx="35" cy="31" rx="29" ry="3.5" fill="rgba(15,33,58,0.12)"/>
    <path d="M12 19L19 9.5C20.5 7.5 22.8 6.5 25.3 6.5H43.5C46 6.5 48.2 7.6 49.8 9.5L57 18.5L62 20C63.5 20.5 64.5 21.8 64.5 23.4V26.5C64.5 27.9 63.4 29 62 29H8C6.6 29 5.5 27.9 5.5 26.5V22.5C5.5 20.6 6.9 19.2 8.8 19H12Z" fill="${bodyColor}" stroke="${strokeColor}" stroke-width="1.8"/>
    <path d="M21.5 9.5H44.5L49.5 16.5H17.5L21.5 9.5Z" fill="#CBD5E1" stroke="${strokeColor}" stroke-width="1.2"/>
    <circle cx="18" cy="28" r="5" fill="#0F213A"/>
    <circle cx="18" cy="28" r="2.2" fill="#94A3B8"/>
    <circle cx="52" cy="28" r="5" fill="#0F213A"/>
    <circle cx="52" cy="28" r="2.2" fill="#94A3B8"/>
  </svg>`;
};

export const Icons = {
  pinGreen: `<svg width="18" height="18" viewBox="0 0 24 24" fill="#0E956B"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z"/></svg>`,
  pinRed: `<svg width="18" height="18" viewBox="0 0 24 24" fill="#E5484D"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z"/></svg>`,
  crosshair: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>`,
  swap: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4"/></svg>`,
  navArrow: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M21 3L3 10.53v.98l6.84 2.65L12.48 21h.98L21 3z"/></svg>`,
  arrowRight: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>`,
  arrowLeft: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`,
  home: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>`,
  clock: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  user: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/></svg>`,
  phone: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>`,
  star: `<svg width="15" height="15" viewBox="0 0 24 24" fill="#F59E0B"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
  check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>`
};
