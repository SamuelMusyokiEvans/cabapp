import { state } from '../state.js';
import { GocabLogo, Icons } from '../icons.js';
import { renderInteractiveMap } from '../components/map.js';

export const DRIVER_SCREENS = [
  { id: 'auth', label: 'Driver Login & Signup' },
  { id: 'profile', label: 'Driver & Vehicle Profile' },
  { id: 'documents', label: 'Document Submission' },
  { id: 'dashboard', label: 'Driver Dashboard' },
  { id: 'online', label: 'Online / Offline Toggle' },
  { id: 'incoming', label: 'Incoming Ride Request' },
  { id: 'accept-reject', label: 'Accept / Reject Action' },
  { id: 'passenger', label: 'Passenger & Pickup Info' },
  { id: 'ride-status', label: 'Ride Status Management' },
  { id: 'complete', label: 'Trip Completion' },
  { id: 'earnings', label: 'Earnings Summary' },
  { id: 'history', label: 'Driver Trip History' }
];

function renderDriverNav(active) {
  return `
    <nav class="bottom-nav">
      <button class="nav-tab ${active === 'dashboard' ? 'active' : ''}" data-action="drv-nav" data-screen="dashboard">
        ${Icons.home}<span>Drive</span>
      </button>
      <button class="nav-tab ${active === 'earnings' ? 'active' : ''}" data-action="drv-nav" data-screen="earnings">
        ${Icons.clock}<span>Earnings</span>
      </button>
      <button class="nav-tab ${active === 'history' ? 'active' : ''}" data-action="drv-nav" data-screen="history">
        ${Icons.clock}<span>Trips</span>
      </button>
      <button class="nav-tab ${active === 'profile' ? 'active' : ''}" data-action="drv-nav" data-screen="profile">
        ${Icons.user}<span>Profile</span>
      </button>
    </nav>
  `;
}

export function renderDriverScreen() {
  const s = state.driverScreen;
  const driver = state.drivers[0];
  const trip = state.driverActiveTrip;

  if (s === 'auth') {
    return `
      <div class="mobile-pad" style="flex:1;justify-content:space-between;">
        <div>
          <div style="margin:10px 0 18px;">${GocabLogo('md', true)}</div>
          <span class="status-pill status-in-progress" style="margin-bottom:10px;">Driver Partner Portal</span>
          <h2 class="hero-title" style="margin-bottom:6px;">Drive & Earn with GoCab</h2>
          <p style="font-size:13px;color:var(--gc-text-secondary);margin-bottom:18px;">Register your vehicle in Kenya and keep 85% of every fare.</p>
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div>
              <label class="field-label">Driver Full Name</label>
              <input class="text-input" value="${driver.name}" />
            </div>
            <div>
              <label class="field-label">Phone Number (+254)</label>
              <input class="text-input" value="${driver.phone}" />
            </div>
            <div>
              <label class="field-label">Operating City / Town</label>
              <input class="text-input" value="${driver.city}" />
            </div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          <button class="btn-primary" data-action="drv-nav" data-screen="documents">Continue to Documents ${Icons.arrowRight}</button>
          <button class="btn-secondary" data-action="drv-nav" data-screen="dashboard">Already Registered? Go to Dashboard</button>
        </div>
      </div>
    `;
  }

  if (s === 'profile') {
    return `
      <div style="flex:1;display:flex;flex-direction:column;">
        <div class="app-header">
          <h2 class="hero-title" style="font-size:20px;">Driver Profile</h2>
          ${GocabLogo('sm', true)}
        </div>
        <div class="mobile-pad" style="flex:1;">
          <div class="card-box" style="display:flex;align-items:center;gap:14px;">
            <div style="width:52px;height:52px;border-radius:50%;background:var(--gc-navy);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px;">KN</div>
            <div>
              <div style="font-size:16px;font-weight:800;">${driver.name}</div>
              <div style="font-size:12px;color:var(--gc-text-muted);">${driver.phone} • ${driver.city}</div>
              <span class="status-pill status-completed" style="margin-top:4px;">Approved Partner</span>
            </div>
          </div>

          <div class="card-box">
            <div style="font-weight:800;font-size:13px;color:var(--gc-text-muted);text-transform:uppercase;margin-bottom:8px;">Vehicle Details</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:13px;">
              <div><strong>Model:</strong><br/>${driver.vehicle}</div>
              <div><strong>Plate:</strong><br/>${driver.plate}</div>
              <div><strong>Category:</strong><br/>${driver.category}</div>
              <div><strong>Rating:</strong><br/>${driver.rating} ★</div>
            </div>
          </div>

          <button class="btn-secondary" data-action="drv-nav" data-screen="documents">Manage NTSA & Insurance Docs</button>
          <button class="btn-navy" style="margin-top:auto;" data-action="switch-studio" data-mode="customer">Switch to Customer Mode</button>
        </div>
      </div>
      ${renderDriverNav('profile')}
    `;
  }

  if (s === 'documents') {
    const docList = [
      { key: 'nationalId', title: 'Kenyan National ID (Front & Back)', status: driver.docs.nationalId },
      { key: 'drivingLicense', title: 'Valid Driving License (Class B/BCE)', status: driver.docs.drivingLicense },
      { key: 'ntsa', title: 'NTSA Inspection Certificate', status: driver.docs.ntsa },
      { key: 'insurance', title: 'PSV Comprehensive Insurance', status: driver.docs.insurance }
    ];
    return `
      <div style="flex:1;display:flex;flex-direction:column;">
        <div class="app-header">
          <button class="app-avatar-btn" data-action="drv-nav" data-screen="profile">${Icons.arrowLeft}</button>
          <span class="section-heading">Document Submission</span>
          <div style="width:36px;"></div>
        </div>
        <div class="mobile-pad" style="flex:1;">
          <p style="font-size:13px;color:var(--gc-text-secondary);">Upload clear photos of your compliance documents for Admin verification.</p>
          ${docList.map(d => `
            <div class="card-box" style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
              <div>
                <div style="font-size:13px;font-weight:800;color:var(--gc-navy);">${d.title}</div>
                <div style="font-size:11px;color:var(--gc-text-muted);margin-top:2px;">Updated Dec 2026</div>
              </div>
              <span class="status-pill ${d.status === 'Verified' ? 'status-completed' : 'status-accepted'}">${d.status}</span>
            </div>
          `).join('')}
          <button class="btn-primary" style="margin-top:auto;" data-action="drv-nav" data-screen="dashboard">Save & Return to Dashboard</button>
        </div>
      </div>
    `;
  }

  if (s === 'dashboard' || s === 'online') {
    return `
      <div style="flex:1;display:flex;flex-direction:column;">
        <div class="app-header">
          ${GocabLogo('sm', true)}
          <button class="online-toggle ${state.driverOnline ? 'online' : 'offline'}" data-action="toggle-driver-online">
            <span class="toggle-dot"></span>
            ${state.driverOnline ? 'Online' : 'Offline'}
          </button>
        </div>

        <div class="mobile-pad" style="padding-top:6px;flex:1;">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <div class="card-box" style="background:var(--gc-navy);color:#fff;">
              <div style="font-size:11px;color:#94A3B8;font-weight:700;">TODAY'S EARNINGS</div>
              <div style="font-size:22px;font-weight:800;margin-top:4px;">KSh 3,850</div>
              <div style="font-size:11px;color:#5EEAD4;margin-top:2px;">7 trips completed</div>
            </div>
            <div class="card-box">
              <div style="font-size:11px;color:var(--gc-text-muted);font-weight:700;">ACCEPTANCE RATE</div>
              <div style="font-size:22px;font-weight:800;color:var(--gc-navy);margin-top:4px;">94%</div>
              <div style="font-size:11px;color:var(--gc-emerald);font-weight:700;margin-top:2px;">${driver.rating} ★ Rating</div>
            </div>
          </div>

          ${renderInteractiveMap({ pickupId: 'mwingi-cbd', destinationId: 'mwingi-town', height: 180, showOverlayActions: false })}

          ${state.driverOnline ? `
            <div class="card-box" style="border:2px solid var(--gc-emerald);background:#FAFFFD;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                <span class="status-pill status-in-progress">Incoming Ride Request</span>
                <strong style="color:var(--gc-navy);">KSh ${trip.fare}</strong>
              </div>
              <div style="font-size:14px;font-weight:800;color:var(--gc-navy);">${trip.pickup}</div>
              <div style="font-size:12px;color:var(--gc-text-secondary);margin-bottom:10px;">→ ${trip.destination} (${trip.distance} • ${trip.payment})</div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                <button class="btn-danger" style="padding:10px;" data-action="reject-trip">Reject</button>
                <button class="btn-primary" style="padding:10px;" data-action="accept-trip">Accept Ride</button>
              </div>
            </div>
          ` : `
            <div class="card-box" style="text-align:center;padding:24px 16px;">
              <div style="font-weight:800;font-size:15px;color:var(--gc-navy);">You are currently Offline</div>
              <p style="font-size:12px;color:var(--gc-text-muted);margin:6px 0 12px;">Go online to start receiving ride requests in ${driver.city}.</p>
              <button class="btn-primary" data-action="toggle-driver-online">Go Online Now</button>
            </div>
          `}
        </div>
      </div>
      ${renderDriverNav('dashboard')}
    `;
  }

  if (s === 'incoming' || s === 'accept-reject') {
    return `
      <div style="flex:1;display:flex;flex-direction:column;justify-content:space-between;background:var(--gc-navy);color:#fff;padding:22px 20px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="status-pill status-in-progress">New Request • 18s</span>
          <span style="font-size:13px;font-weight:700;color:#CBD5E1;">${trip.payment}</span>
        </div>

        <div class="card-box" style="color:var(--gc-navy);">
          <div style="text-align:center;padding-bottom:12px;border-bottom:1px solid var(--gc-border-light);">
            <div style="font-size:12px;color:var(--gc-text-muted);font-weight:700;">ESTIMATED PAYOUT</div>
            <div style="font-size:32px;font-weight:800;color:var(--gc-emerald);">KSh ${trip.fare}</div>
            <div style="font-size:12px;color:var(--gc-text-secondary);">${trip.distance} • 4 min to pickup</div>
          </div>
          <div style="padding-top:12px;display:flex;flex-direction:column;gap:10px;">
            <div>
              <div style="font-size:11px;color:var(--gc-text-muted);font-weight:700;">PASSENGER</div>
              <div style="font-size:14px;font-weight:800;">${trip.passenger} (${trip.rating} ★)</div>
            </div>
            <div>
              <div style="font-size:11px;color:var(--gc-text-muted);font-weight:700;">PICKUP ADDRESS</div>
              <div style="font-size:14px;font-weight:700;">${trip.pickup}</div>
            </div>
            <div>
              <div style="font-size:11px;color:var(--gc-text-muted);font-weight:700;">DESTINATION</div>
              <div style="font-size:14px;font-weight:700;">${trip.destination}</div>
            </div>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1.4fr;gap:12px;">
          <button class="btn-danger" data-action="reject-trip">Reject</button>
          <button class="btn-primary" data-action="accept-trip">Accept Ride ${Icons.check}</button>
        </div>
      </div>
    `;
  }

  if (s === 'passenger' || s === 'ride-status') {
    const nextLabel =
      trip.status === 'Accepted' ? 'Start Trip (In Progress)' :
      trip.status === 'In Progress' ? 'Complete Trip' :
      trip.status === 'Completed' ? 'View Completion Receipt' : 'Mark Arrived & Accepted';
    return `
      <div style="flex:1;display:flex;flex-direction:column;">
        <div class="app-header">
          <button class="app-avatar-btn" data-action="drv-nav" data-screen="dashboard">${Icons.arrowLeft}</button>
          <span class="section-heading">Active Trip • ${trip.id}</span>
          <span class="status-pill status-${trip.status.toLowerCase().replace(' ', '-')}">${trip.status}</span>
        </div>

        ${renderInteractiveMap({ pickupId: 'mwingi-cbd', destinationId: 'mwingi-town', height: 180, showOverlayActions: false })}

        <div class="mobile-pad" style="flex:1;">
          <div class="card-box">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <div>
                <div style="font-size:16px;font-weight:800;color:var(--gc-navy);">${trip.passenger}</div>
                <div style="font-size:12px;color:var(--gc-text-muted);">${trip.phone} • ${trip.rating} ★</div>
              </div>
              <button class="app-avatar-btn" title="Call Passenger">${Icons.phone}</button>
            </div>
            <div style="font-size:13px;padding-top:8px;border-top:1px solid var(--gc-border-light);">
              <div><strong>Pickup:</strong> ${trip.pickup}</div>
              <div style="margin-top:4px;"><strong>Dropoff:</strong> ${trip.destination}</div>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:8px;margin-top:auto;">
            <button class="btn-primary" data-action="driver-advance-trip">${nextLabel}</button>
            <button class="btn-danger" data-action="reject-trip">Cancel Trip</button>
          </div>
        </div>
      </div>
    `;
  }

  if (s === 'complete') {
    return `
      <div class="mobile-pad" style="flex:1;justify-content:space-between;text-align:center;">
        <div style="margin-top:24px;">
          <div style="width:68px;height:68px;border-radius:50%;background:var(--gc-emerald-soft);color:var(--gc-emerald);display:flex;align-items:center;justify-content:center;margin:0 auto 14px;">
            ${Icons.check}
          </div>
          <h2 class="hero-title">Trip Completed</h2>
          <p style="font-size:13px;color:var(--gc-text-secondary);margin-top:6px;">Collect payment via <strong>${trip.payment}</strong></p>

          <div class="card-box" style="margin-top:20px;text-align:left;">
            <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
              <span>Total Fare</span><strong>KSh ${trip.fare}</strong>
            </div>
            <div style="display:flex;justify-content:space-between;margin-bottom:8px;color:var(--gc-text-muted);">
              <span>GoCab Fee (${state.commissionRate}%)</span><span>- KSh ${Math.round(trip.fare * state.commissionRate / 100)}</span>
            </div>
            <div style="display:flex;justify-content:space-between;padding-top:8px;border-top:1px solid var(--gc-border-light);font-size:16px;color:var(--gc-emerald);">
              <strong>Your Net Earnings</strong><strong>KSh ${trip.fare - Math.round(trip.fare * state.commissionRate / 100)}</strong>
            </div>
          </div>
        </div>
        <button class="btn-primary" data-action="drv-nav" data-screen="dashboard">Confirm & Back Online</button>
      </div>
    `;
  }

  if (s === 'earnings') {
    return `
      <div style="flex:1;display:flex;flex-direction:column;">
        <div class="app-header">
          <h2 class="hero-title" style="font-size:20px;">Earnings Summary</h2>
          ${GocabLogo('sm', true)}
        </div>
        <div class="mobile-pad" style="flex:1;">
          <div class="card-box" style="background:var(--gc-navy);color:#fff;">
            <div style="font-size:12px;color:#94A3B8;font-weight:700;">WEEKLY NET PAYOUT</div>
            <div style="font-size:30px;font-weight:800;margin:4px 0;">KSh 18,450</div>
            <div style="font-size:12px;color:#5EEAD4;">38 trips • 85% driver share</div>
          </div>

          <div class="card-box">
            <div style="font-weight:800;font-size:14px;margin-bottom:10px;">Daily Breakdown (KSh)</div>
            ${[
              { day: 'Mon', amt: 2400 },
              { day: 'Tue', amt: 3100 },
              { day: 'Wed', amt: 2850 },
              { day: 'Thu', amt: 3600 },
              { day: 'Fri', amt: 3850 }
            ].map(d => `
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;font-size:12px;">
                <span style="width:32px;font-weight:700;">${d.day}</span>
                <div style="flex:1;height:10px;background:var(--gc-surface-muted);border-radius:99px;overflow:hidden;">
                  <div style="width:${Math.round(d.amt / 45)}%;height:100%;background:var(--gc-emerald);"></div>
                </div>
                <strong style="width:68px;text-align:right;">KSh ${d.amt}</strong>
              </div>
            `).join('')}
          </div>

          <button class="btn-primary" style="margin-top:auto;">Withdraw to M-Pesa (${driver.phone})</button>
        </div>
      </div>
      ${renderDriverNav('earnings')}
    `;
  }

  // Driver Trip History
  return `
    <div style="flex:1;display:flex;flex-direction:column;">
      <div class="app-header">
        <h2 class="hero-title" style="font-size:20px;">Trip History</h2>
        ${GocabLogo('sm', true)}
      </div>
      <div class="mobile-pad" style="flex:1;">
        ${state.rides.map(r => `
          <div class="card-box">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
              <span style="font-size:11px;color:var(--gc-text-muted);font-weight:700;">${r.id} • ${r.date}</span>
              <span class="status-pill status-${r.status.toLowerCase().replace(' ', '-')}">${r.status}</span>
            </div>
            <div style="font-size:14px;font-weight:800;color:var(--gc-navy);">${r.pickup} → ${r.destination}</div>
            <div style="display:flex;justify-content:space-between;margin-top:6px;font-size:12px;color:var(--gc-text-secondary);">
              <span>Passenger: ${r.customer}</span>
              <strong style="color:var(--gc-emerald);">+ KSh ${r.fare}</strong>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
    ${renderDriverNav('history')}
  `;
}
