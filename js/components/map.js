import { KENYAN_LOCATIONS } from '../data.js';
import { Icons } from '../icons.js';

export function renderInteractiveMap({ pickupId, destinationId, height = 235, showOverlayActions = true }) {
  const pickup = KENYAN_LOCATIONS.find(l => l.id === pickupId) || KENYAN_LOCATIONS[0];
  const dest = KENYAN_LOCATIONS.find(l => l.id === destinationId) || KENYAN_LOCATIONS[1];

  const midX1 = Math.round(pickup.x + (dest.x - pickup.x) * 0.35);
  const midY1 = Math.round(pickup.y + (dest.y - pickup.y) * 0.15);
  const midX2 = Math.round(pickup.x + (dest.x - pickup.x) * 0.65);
  const midY2 = Math.round(pickup.y + (dest.y - pickup.y) * 0.65);

  const routePath = `M ${pickup.x} ${pickup.y} L ${midX1} ${midY1} L ${midX2} ${midY2} L ${dest.x} ${dest.y}`;

  return `
    <div class="map-card" style="height:${height}px;">
      ${showOverlayActions ? `
        <button class="map-float-btn map-float-tl" data-action="recenter-map" title="Navigate">${Icons.navArrow}</button>
        <button class="map-float-btn map-float-br" data-action="recenter-map" title="Current location">${Icons.crosshair}</button>
      ` : ''}
      <svg viewBox="0 0 350 220" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style="display:block;">
        <!-- Base map land & parks -->
        <rect width="350" height="220" fill="#EDF2EE"/>
        <path d="M18 110 Q45 95 62 125 T42 160 Q14 148 18 110Z" fill="#9BD1F2" opacity="0.75"/>
        <rect x="215" y="15" width="75" height="45" rx="12" fill="#CDEAC0" opacity="0.75"/>
        <rect x="25" y="20" width="52" height="36" rx="10" fill="#CDEAC0" opacity="0.7"/>
        <rect x="225" y="150" width="60" height="42" rx="10" fill="#CDEAC0" opacity="0.65"/>

        <!-- City blocks / minor streets -->
        <g stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round">
          <path d="M0 45 L350 75"/>
          <path d="M0 105 L350 135"/>
          <path d="M0 170 L350 190"/>
          <path d="M55 0 L35 220"/>
          <path d="M115 0 L95 220"/>
          <path d="M185 0 L205 220"/>
          <path d="M265 0 L295 220"/>
        </g>

        <!-- Major Kenyan Highways (Amber) -->
        <g stroke="#F8D26A" stroke-width="7.5" fill="none" stroke-linecap="round">
          <path d="M0 120 L145 148 L350 55"/>
          <path d="M158 0 L125 220"/>
          <path d="M210 0 L255 220"/>
        </g>

        <!-- Labels -->
        <text x="88" y="64" fill="#1E293B" font-size="13" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Mwingi</text>
        <text x="92" y="79" fill="#1E293B" font-size="13" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Town</text>
        <text x="155" y="168" fill="#1E293B" font-size="11" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Mwingi</text>
        <text x="160" y="180" fill="#1E293B" font-size="11" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">CBD</text>

        <!-- Emerald Route Polyline -->
        <path d="${routePath}" stroke="#0E956B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>

        <!-- Pickup Current Location Blue Dot -->
        <circle cx="${pickup.x}" cy="${pickup.y}" r="18" fill="#2563EB" opacity="0.22" class="pulse-circle"/>
        <circle cx="${pickup.x}" cy="${pickup.y}" r="10" fill="#FFFFFF"/>
        <circle cx="${pickup.x}" cy="${pickup.y}" r="7" fill="#1D4ED8"/>

        <!-- Destination Red Pin -->
        <g transform="translate(${dest.x - 14}, ${dest.y - 30})">
          <path d="M14 2C8.48 2 4 6.48 4 12c0 7.5 10 18 10 18s10-10.5 10-18c0-5.52-4.48-10-10-10z" fill="#E5484D" stroke="#FFFFFF" stroke-width="2"/>
          <circle cx="14" cy="12" r="4" fill="#FFFFFF"/>
        </g>
      </svg>
    </div>
  `;
}
