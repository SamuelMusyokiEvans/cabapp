import { GocabLogo } from '../icons.js';
import { CUSTOMER_SCREENS } from './customer.js';
import { DRIVER_SCREENS } from './driver.js';

export function renderDesignSystem() {
  const swatches = [
    { name: 'Deep Navy (Primary)', hex: '#0F213A', token: '--gc-navy', use: 'Headings, dark surfaces, driver cards' },
    { name: 'Emerald Green (Brand)', hex: '#0E956B', token: '--gc-emerald', use: 'Primary CTAs, route lines, active states' },
    { name: 'Pure White', hex: '#FFFFFF', token: '--gc-white', use: 'Cards, mobile canvas, modal sheets' },
    { name: 'Soft Slate Surface', hex: '#F1F4F9', token: '--gc-surface-muted', use: 'Location pills, secondary inputs' },
    { name: 'Coral Red (Destination)', hex: '#E5484D', token: '--gc-danger', use: 'Destination pin, cancel & reject actions' },
    { name: 'Amber Gold', hex: '#D97706', token: '--gc-warning', use: 'Ratings, pending verification badges' }
  ];

  return `
    <div class="ds-container">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;margin-bottom:24px;">
        <div>
          <div style="margin-bottom:8px;">${GocabLogo('lg', true)}</div>
          <h1 class="hero-title">GoCab Design System & MVP Specification</h1>
          <p style="color:var(--gc-text-secondary);font-size:14px;margin-top:4px;">Production UI reference for Android, iOS, and Web Admin implementation in Kenya.</p>
        </div>
        <button class="btn-primary" style="width:auto;padding:12px 20px;" data-action="switch-studio" data-mode="customer">
          Open Customer App
        </button>
      </div>

      <h2 class="section-heading" style="margin-bottom:12px;">1. Color Palette</h2>
      <div class="ds-grid" style="margin-bottom:28px;">
        ${swatches.map(s => `
          <div class="swatch-card">
            <div class="swatch-color" style="background:${s.hex};border-bottom:1px solid var(--gc-border-light);"></div>
            <div class="swatch-info">
              <div style="font-weight:800;font-size:14px;color:var(--gc-navy);">${s.name}</div>
              <div style="font-size:12px;color:var(--gc-emerald);font-weight:700;margin:2px 0;">${s.hex} • <code>${s.token}</code></div>
              <div style="font-size:12px;color:var(--gc-text-secondary);">${s.use}</div>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="ds-grid" style="margin-bottom:28px;">
        <div class="admin-panel">
          <h3 class="section-heading" style="margin-bottom:10px;">2. Typography & Localization</h3>
          <ul style="padding-left:18px;font-size:13px;color:var(--gc-text-secondary);line-height:1.8;">
            <li><strong>Font Family:</strong> Plus Jakarta Sans / Inter (geometric, high legibility).</li>
            <li><strong>Currency:</strong> Always prefix with <code>KSh</code> (e.g., <code>KSh 450</code>).</li>
            <li><strong>Phone Format:</strong> Kenyan standard <code>+254 7XX XXX XXX</code>.</li>
            <li><strong>Radii:</strong> <code>16px</code> buttons/inputs, <code>22px</code> map & ride cards, <code>9999px</code> pills.</li>
          </ul>
        </div>
        <div class="admin-panel">
          <h3 class="section-heading" style="margin-bottom:10px;">3. MVP Functional Scope</h3>
          <ul style="padding-left:18px;font-size:13px;color:var(--gc-text-secondary);line-height:1.8;">
            <li>Single mobile app with dual-role switching (Customer & Driver).</li>
            <li>Manual pickup/destination selection (no continuous live GPS tracking).</li>
            <li>Upfront fare estimation for Boda, Standard, Comfort, and XL.</li>
            <li>Ride states: <code>Requested</code>, <code>Accepted</code>, <code>In Progress</code>, <code>Completed</code>, <code>Cancelled</code>.</li>
            <li>Payments via <strong>M-Pesa STK Push</strong> and <strong>Cash</strong>.</li>
          </ul>
        </div>
      </div>

      <div class="ds-grid">
        <div class="admin-panel">
          <h3 class="section-heading" style="margin-bottom:10px;">Customer Screens (12)</h3>
          <ol style="padding-left:18px;font-size:13px;color:var(--gc-text-secondary);line-height:1.8;">
            ${CUSTOMER_SCREENS.map(sc => `<li>${sc.label}</li>`).join('')}
          </ol>
        </div>
        <div class="admin-panel">
          <h3 class="section-heading" style="margin-bottom:10px;">Driver Screens (12)</h3>
          <ol style="padding-left:18px;font-size:13px;color:var(--gc-text-secondary);line-height:1.8;">
            ${DRIVER_SCREENS.map(sc => `<li>${sc.label}</li>`).join('')}
          </ol>
        </div>
      </div>
    </div>
  `;
}
