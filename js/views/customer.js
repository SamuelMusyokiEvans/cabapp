import { KENYAN_LOCATIONS } from '../data.js';
import { state, calculateFare } from '../state.js';
import { GocabLogo, CarIllustration, Icons } from '../icons.js';
import { renderInteractiveMap } from '../components/map.js';

export const CUSTOMER_SCREENS = [
  { id: 'splash', label: 'Splash Screen' },
  { id: 'onboarding', label: 'Welcome & Onboarding' },
  { id: 'auth', label: 'Login & Registration' },
  { id: 'home', label: 'Customer Home' },
  { id: 'confirm', label: 'Ride Confirmation' },
  { id: 'searching', label: 'Searching Driver' },
  { id: 'assigned', label: 'Driver Assigned' },
  { id: 'status', label: 'Ride Status' },
  { id: 'payment', label: 'Payment (M-Pesa / Cash)' },
  { id: 'complete', label: 'Completion & Rating' },
  { id: 'history', label: 'Ride History' },
  { id: 'profile', label: 'Profile & Settings' }
];

function renderBottomNav(activeTab) {
  return `
    <nav class="bottom-nav">
      <button class="nav-tab ${activeTab === 'home' ? 'active' : ''}" data-action="cust-nav" data-screen="home">
        ${Icons.home}
        <span>Home</span>
      </button>
      <button class="nav-tab ${activeTab === 'history' ? 'active' : ''}" data-action="cust-nav" data-screen="history">
        ${Icons.clock}
        <span>Activity</span>
      </button>
      <button class="nav-tab ${activeTab === 'profile' ? 'active' : ''}" data-action="cust-nav" data-screen="profile">
        ${Icons.user}
        <span>Account</span>
      </button>
    </nav>
  `;
}

function renderBackHeader(title, backScreen) {
  return `
    <div class="app-header" style="border-bottom:1px solid var(--gc-border-light);padding-bottom:12px;">
      <button class="app-avatar-btn" data-action="cust-nav" data-screen="${backScreen}">${Icons.arrowLeft}</button>
      <span class="section-heading">${title}</span>
      <div style="width:36px;"></div>
    </div>
  `;
}

export function renderCustomerScreen() {
  const s = state.customerScreen;
  const pickup = KENYAN_LOCATIONS.find(l => l.id === state.pickupId) || KENYAN_LOCATIONS[0];
  const dest = KENYAN_LOCATIONS.find(l => l.id === state.destinationId) || KENYAN_LOCATIONS[1];
  const cat = state.categories.find(c => c.id === state.selectedCategory) || state.categories[1];
  const fare = calculateFare(state.pickupId, state.destinationId, state.selectedCategory);
  const driver = state.drivers[0];

  if (s === 'splash') {
    return `
      <div style="flex:1;background:linear-gradient(160deg, #0F213A 0%, #091526 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:32px;text-align:center;color:#fff;">
        <div style="background:rgba(14,149,107,0.16);border:1px solid rgba(14,149,107,0.35);padding:24px 30px;border-radius:28px;margin-bottom:24px;">
          ${GocabLogo('lg', false)}
        </div>
        <p style="color:#94A3B8;font-size:14px;font-weight:500;max-width:240px;line-height:1.5;">
          Reliable, affordable rides across Kenya.
        </p>
        <div style="margin-top:48px;width:100%;">
          <button class="btn-primary" data-action="cust-nav" data-screen="onboarding">
            Get Started ${Icons.arrowRight}
          </button>
        </div>
      </div>
    `;
  }

  if (s === 'onboarding') {
    const slides = [
      { title: 'Move effortlessly across Kenya', desc: 'From Mwingi Town to Nairobi CBD, book a safe ride in seconds with upfront KSh fares.', badge: 'Fast & Reliable' },
      { title: 'Pay easily with M-Pesa or Cash', desc: 'Seamless M-Pesa STK push or cash payments at the end of every trip. No hidden fees.', badge: 'Flexible Payments' },
      { title: 'One app for Riders & Drivers', desc: 'Switch between Customer and Driver modes anytime using your verified GoCab account.', badge: 'Dual Role MVP' }
    ];
    const cur = slides[state.onboardingSlide] || slides[0];
    return `
      <div style="flex:1;display:flex;flex-direction:column;justify-content:space-between;padding:28px 22px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          ${GocabLogo('sm', true)}
          <button style="border:none;background:none;color:var(--gc-text-muted);font-weight:700;font-size:13px;cursor:pointer;" data-action="cust-nav" data-screen="auth">Skip</button>
        </div>
        <div style="text-align:center;padding:20px 8px;">
          <div style="width:190px;height:150px;margin:0 auto 24px;border-radius:26px;background:var(--gc-emerald-soft);display:flex;align-items:center;justify-content:center;">
            ${CarIllustration('standard')}
          </div>
          <span class="status-pill status-in-progress" style="margin-bottom:12px;">${cur.badge}</span>
          <h2 class="hero-title" style="margin-bottom:10px;">${cur.title}</h2>
          <p style="font-size:14px;color:var(--gc-text-secondary);line-height:1.55;">${cur.desc}</p>
          <div style="display:flex;justify-content:center;gap:8px;margin-top:22px;">
            ${slides.map((_, i) => `
              <span style="width:${i === state.onboardingSlide ? '22px' : '8px'};height:8px;border-radius:99px;background:${i === state.onboardingSlide ? 'var(--gc-emerald)' : 'var(--gc-border)'};transition:all 0.2s;"></span>
            `).join('')}
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <button class="btn-primary" data-action="next-onboarding">
            ${state.onboardingSlide < 2 ? 'Continue' : 'Create Account'} ${Icons.arrowRight}
          </button>
        </div>
      </div>
    `;
  }

  if (s === 'auth') {
    return `
      <div class="mobile-pad" style="flex:1;justify-content:space-between;">
        <div>
          <div style="margin:8px 0 18px;">${GocabLogo('md', true)}</div>
          <h2 class="hero-title" style="margin-bottom:6px;">${state.authMode === 'login' ? 'Welcome back' : 'Create your account'}</h2>
          <p style="font-size:13px;color:var(--gc-text-secondary);margin-bottom:18px;">Sign in with your Kenyan mobile number to ride or drive.</p>

          <div style="display:flex;gap:8px;background:var(--gc-surface-muted);padding:4px;border-radius:12px;margin-bottom:16px;">
            <button style="flex:1;border:none;padding:9px;border-radius:9px;font-weight:700;font-size:13px;cursor:pointer;background:${state.authMode === 'login' ? '#fff' : 'transparent'};color:var(--gc-navy);" data-action="toggle-auth" data-mode="login">Login</button>
            <button style="flex:1;border:none;padding:9px;border-radius:9px;font-weight:700;font-size:13px;cursor:pointer;background:${state.authMode === 'register' ? '#fff' : 'transparent'};color:var(--gc-navy);" data-action="toggle-auth" data-mode="register">Register</button>
          </div>

          <div style="display:flex;flex-direction:column;gap:12px;">
            ${state.authMode === 'register' ? `
              <div>
                <label class="field-label">Full Name</label>
                <input class="text-input" type="text" value="${state.currentUser.name}" placeholder="e.g. Faith Mutua" />
              </div>
            ` : ''}
            <div>
              <label class="field-label">Phone Number (Kenya)</label>
              <input class="text-input" type="tel" value="${state.currentUser.phone}" placeholder="+254 712 345 678" />
            </div>
            <div>
              <label class="field-label">Select Account Role</label>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                <button class="card-box" style="text-align:center;cursor:pointer;border:2px solid ${state.userRole === 'customer' ? 'var(--gc-emerald)' : 'var(--gc-border)'};" data-action="select-role" data-role="customer">
                  <div style="font-weight:800;font-size:13px;color:var(--gc-navy);">Customer</div>
                  <div style="font-size:11px;color:var(--gc-text-muted);">Book rides</div>
                </button>
                <button class="card-box" style="text-align:center;cursor:pointer;border:2px solid ${state.userRole === 'driver' ? 'var(--gc-emerald)' : 'var(--gc-border)'};" data-action="select-role" data-role="driver">
                  <div style="font-weight:800;font-size:13px;color:var(--gc-navy);">Driver</div>
                  <div style="font-size:11px;color:var(--gc-text-muted);">Earn driving</div>
                </button>
              </div>
            </div>
          </div>
        </div>

        <button class="btn-primary" data-action="complete-auth">
          Continue as ${state.userRole === 'driver' ? 'Driver' : 'Customer'} ${Icons.arrowRight}
        </button>
      </div>
    `;
  }

  if (s === 'home') {
    return `
      <div style="flex:1;display:flex;flex-direction:column;">
        <div class="app-header">
          ${GocabLogo('md', true)}
          <button class="app-avatar-btn" data-action="cust-nav" data-screen="profile" title="Account">
            ${Icons.user}
          </button>
        </div>

        <div style="padding:4px 20px 12px;">
          <h1 class="hero-title">Where are you going?</h1>
        </div>

        <div class="location-input-group">
          <div class="location-pill">
            ${Icons.pinGreen}
            <select data-action="change-pickup" aria-label="Pickup location">
              ${KENYAN_LOCATIONS.map(loc => `<option value="${loc.id}" ${loc.id === state.pickupId ? 'selected' : ''}>${loc.name}</option>`).join('')}
            </select>
            <button class="location-pill-icon" data-action="reset-pickup" title="Use current location">${Icons.crosshair}</button>
          </div>
          <div class="location-pill">
            ${Icons.pinRed}
            <select data-action="change-dest" aria-label="Destination">
              ${KENYAN_LOCATIONS.map(loc => `<option value="${loc.id}" ${loc.id === state.destinationId ? 'selected' : ''}>${loc.name}</option>`).join('')}
            </select>
            <button class="location-pill-icon" data-action="swap-locations" title="Swap pickup and destination">${Icons.swap}</button>
          </div>
        </div>

        ${renderInteractiveMap({ pickupId: state.pickupId, destinationId: state.destinationId, height: 225 })}

        <div class="category-chips">
          ${state.categories.map(c => `
            <button class="category-chip ${c.id === state.selectedCategory ? 'active' : ''}" data-action="select-category" data-cat="${c.id}">
              ${c.name.replace('GoCab ', '')}
            </button>
          `).join('')}
        </div>

        <div class="ride-card selected" data-action="cust-nav" data-screen="confirm">
          <div class="ride-card-left">
            ${CarIllustration(cat.id)}
            <div>
              <div style="font-size:15px;font-weight:800;color:var(--gc-navy);">${cat.name}</div>
              <div style="font-size:12px;color:var(--gc-text-muted);font-weight:600;">${cat.eta} • ${cat.seats}</div>
            </div>
          </div>
          <div class="ride-card-price">KSh ${fare}</div>
        </div>

        <div style="padding:0 20px 14px;margin-top:auto;">
          <button class="btn-primary" data-action="cust-nav" data-screen="confirm">
            Find a ride ${Icons.arrowRight}
          </button>
        </div>
      </div>
      ${renderBottomNav('home')}
    `;
  }

  if (s === 'confirm') {
    return `
      <div style="flex:1;display:flex;flex-direction:column;">
        ${renderBackHeader('Confirm Ride', 'home')}
        ${renderInteractiveMap({ pickupId: state.pickupId, destinationId: state.destinationId, height: 170, showOverlayActions: false })}
        <div class="mobile-pad" style="flex:1;">
          <div class="card-box">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
              ${Icons.pinGreen}
              <div>
                <div style="font-size:11px;color:var(--gc-text-muted);font-weight:700;">PICKUP</div>
                <div style="font-size:14px;font-weight:700;color:var(--gc-navy);">${pickup.name}, ${pickup.area}</div>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:10px;">
              ${Icons.pinRed}
              <div>
                <div style="font-size:11px;color:var(--gc-text-muted);font-weight:700;">DESTINATION</div>
                <div style="font-size:14px;font-weight:700;color:var(--gc-navy);">${dest.name}, ${dest.area}</div>
              </div>
            </div>
          </div>

          <div class="card-box" style="display:flex;justify-content:space-between;align-items:center;">
            <div style="display:flex;align-items:center;gap:10px;">
              ${CarIllustration(cat.id)}
              <div>
                <div style="font-weight:800;font-size:14px;">${cat.name}</div>
                <div style="font-size:12px;color:var(--gc-text-muted);">${cat.eta}</div>
              </div>
            </div>
            <div style="text-align:right;">
              <div style="font-weight:800;font-size:18px;color:var(--gc-navy);">KSh ${fare}</div>
              <div style="font-size:11px;color:var(--gc-emerald);font-weight:700;">${state.paymentMethod}</div>
            </div>
          </div>

          <div style="display:flex;gap:8px;">
            <button class="btn-secondary" style="flex:1;" data-action="cust-nav" data-screen="payment">Payment: ${state.paymentMethod}</button>
          </div>

          <button class="btn-primary" style="margin-top:auto;" data-action="request-ride">
            Confirm GoCab Request ${Icons.arrowRight}
          </button>
        </div>
      </div>
    `;
  }

  if (s === 'searching') {
    return `
      <div style="flex:1;display:flex;flex-direction:column;justify-content:space-between;padding:24px 20px;text-align:center;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          ${GocabLogo('sm', true)}
          <span class="status-pill status-requested">Requested</span>
        </div>

        <div>
          <div style="width:120px;height:120px;border-radius:50%;background:var(--gc-emerald-soft);margin:0 auto 22px;display:flex;align-items:center;justify-content:center;position:relative;">
            <div style="position:absolute;inset:0;border-radius:50%;border:2px solid var(--gc-emerald);" class="pulse-circle"></div>
            ${CarIllustration(cat.id)}
          </div>
          <h2 class="hero-title" style="font-size:21px;margin-bottom:8px;">Finding your GoCab driver...</h2>
          <p style="font-size:13px;color:var(--gc-text-secondary);line-height:1.5;">
            Connecting with verified drivers near <strong>${pickup.name}</strong> for <strong>${cat.name}</strong> (KSh ${fare}).
          </p>
        </div>

        <div style="display:flex;flex-direction:column;gap:10px;">
          <button class="btn-primary" data-action="simulate-driver-found">Simulate Driver Accepted</button>
          <button class="btn-danger" data-action="cancel-ride">Cancel Request</button>
        </div>
      </div>
    `;
  }

  if (s === 'assigned') {
    return `
      <div style="flex:1;display:flex;flex-direction:column;">
        ${renderBackHeader('Driver Assigned', 'home')}
        ${renderInteractiveMap({ pickupId: state.pickupId, destinationId: state.destinationId, height: 185, showOverlayActions: false })}
        <div class="mobile-pad" style="flex:1;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="status-pill status-accepted">Accepted • Arriving in 4 min</span>
            <span style="font-weight:800;font-size:15px;color:var(--gc-navy);">KSh ${fare}</span>
          </div>

          <div class="card-box" style="display:flex;align-items:center;gap:14px;">
            <div style="width:54px;height:54px;border-radius:50%;background:var(--gc-navy);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px;flex-shrink:0;">
              KN
            </div>
            <div style="flex:1;">
              <div style="font-size:16px;font-weight:800;color:var(--gc-navy);">${driver.name}</div>
              <div style="font-size:12px;color:var(--gc-text-secondary);display:flex;align-items:center;gap:4px;">
                ${Icons.star} <strong>${driver.rating}</strong> (${driver.trips} trips)
              </div>
              <div style="font-size:12px;color:var(--gc-text-muted);margin-top:3px;">${driver.vehicle}</div>
            </div>
            <div style="background:var(--gc-surface-muted);border:1px solid var(--gc-border);padding:6px 10px;border-radius:8px;font-weight:800;font-size:12px;color:var(--gc-navy);">
              ${driver.plate}
            </div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <button class="btn-secondary">${Icons.phone} Call Driver</button>
            <button class="btn-secondary" data-action="cust-nav" data-screen="status">View Status</button>
          </div>

          <button class="btn-primary" style="margin-top:auto;" data-action="cust-nav" data-screen="status">
            Track Ride Status ${Icons.arrowRight}
          </button>
        </div>
      </div>
    `;
  }

  if (s === 'status') {
    const steps = ['Requested', 'Accepted', 'In Progress', 'Completed'];
    const curIdx = steps.indexOf(state.activeRideStatus);
    return `
      <div style="flex:1;display:flex;flex-direction:column;">
        ${renderBackHeader('Ride Status', 'assigned')}
        <div class="mobile-pad" style="flex:1;">
          <div class="card-box">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <span style="font-size:12px;color:var(--gc-text-muted);font-weight:700;">TRIP #GC-8942</span>
              <span class="status-pill status-${state.activeRideStatus.toLowerCase().replace(' ', '-')}">${state.activeRideStatus}</span>
            </div>
            <div style="font-size:15px;font-weight:800;color:var(--gc-navy);">${pickup.name} → ${dest.name}</div>
            <div style="font-size:12px;color:var(--gc-text-secondary);margin-top:4px;">Note: MVP uses manual status updates (no continuous live GPS).</div>
          </div>

          <div class="card-box" style="display:flex;flex-direction:column;gap:14px;">
            ${steps.map((st, idx) => {
              const done = curIdx >= idx && state.activeRideStatus !== 'Cancelled';
              return `
                <div style="display:flex;align-items:center;gap:12px;">
                  <div style="width:26px;height:26px;border-radius:50%;background:${done ? 'var(--gc-emerald)' : 'var(--gc-surface-muted)'};color:${done ? '#fff' : 'var(--gc-text-muted)'};display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;">
                    ${done ? Icons.check : idx + 1}
                  </div>
                  <div>
                    <div style="font-size:14px;font-weight:700;color:${done ? 'var(--gc-navy)' : 'var(--gc-text-muted)'};">${st}</div>
                    <div style="font-size:11px;color:var(--gc-text-muted);">${st === 'In Progress' ? 'En route to destination' : st === 'Completed' ? 'Arrived safely' : st === 'Accepted' ? driver.name + ' (' + driver.plate + ')' : 'Request sent'}</div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <div style="display:flex;flex-direction:column;gap:8px;margin-top:auto;">
            <button class="btn-primary" data-action="advance-ride-status">
              ${state.activeRideStatus === 'Completed' ? 'Proceed to Payment & Rating' : 'Advance Status (Demo)'}
            </button>
            <button class="btn-secondary" data-action="cust-nav" data-screen="payment">Choose Payment (${state.paymentMethod})</button>
          </div>
        </div>
      </div>
    `;
  }

  if (s === 'payment') {
    return `
      <div style="flex:1;display:flex;flex-direction:column;">
        ${renderBackHeader('Payment Method', 'confirm')}
        <div class="mobile-pad" style="flex:1;">
          <div class="card-box" style="background:var(--gc-navy);color:#fff;">
            <div style="font-size:12px;color:#94A3B8;font-weight:700;">ESTIMATED FARE</div>
            <div style="font-size:28px;font-weight:800;margin-top:4px;">KSh ${fare}</div>
          </div>

          <div class="card-box" style="cursor:pointer;border:2px solid ${state.paymentMethod === 'M-Pesa' ? 'var(--gc-emerald)' : 'var(--gc-border)'};" data-action="select-payment" data-method="M-Pesa">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <div>
                <div style="font-weight:800;font-size:15px;color:var(--gc-navy);">M-Pesa Express (STK Push)</div>
                <div style="font-size:12px;color:var(--gc-text-muted);">Paybill ${state.mpesaPaybill} • Instant confirmation</div>
              </div>
              <span class="status-pill status-in-progress">Recommended</span>
            </div>
            ${state.paymentMethod === 'M-Pesa' ? `
              <div style="margin-top:12px;">
                <label class="field-label">M-Pesa Phone Number</label>
                <input class="text-input" type="tel" value="${state.mpesaPhone}" />
              </div>
            ` : ''}
          </div>

          <div class="card-box" style="cursor:pointer;border:2px solid ${state.paymentMethod === 'Cash' ? 'var(--gc-emerald)' : 'var(--gc-border)'};" data-action="select-payment" data-method="Cash">
            <div style="font-weight:800;font-size:15px;color:var(--gc-navy);">Cash</div>
            <div style="font-size:12px;color:var(--gc-text-muted);">Pay driver directly in KSh upon arrival</div>
          </div>

          <button class="btn-primary" style="margin-top:auto;" data-action="cust-nav" data-screen="complete">
            Confirm ${state.paymentMethod} Payment ${Icons.arrowRight}
          </button>
        </div>
      </div>
    `;
  }

  if (s === 'complete') {
    return `
      <div class="mobile-pad" style="flex:1;text-align:center;justify-content:space-between;">
        <div>
          <div style="width:68px;height:68px;border-radius:50%;background:var(--gc-emerald-soft);color:var(--gc-emerald);display:flex;align-items:center;justify-content:center;margin:16px auto 14px;">
            ${Icons.check}
          </div>
          <h2 class="hero-title">You've arrived!</h2>
          <p style="font-size:13px;color:var(--gc-text-secondary);margin-top:6px;">Paid <strong>KSh ${fare}</strong> via <strong>${state.paymentMethod}</strong></p>

          <div class="card-box" style="margin-top:20px;">
            <div style="font-size:13px;font-weight:700;color:var(--gc-navy);margin-bottom:10px;">Rate your trip with ${driver.name}</div>
            <div style="display:flex;justify-content:center;gap:10px;margin-bottom:14px;">
              ${[1, 2, 3, 4, 5].map(n => `
                <button style="border:none;background:${n <= state.rideRating ? 'var(--gc-warning-bg)' : 'var(--gc-surface-muted)'};padding:8px 10px;border-radius:10px;cursor:pointer;font-size:16px;" data-action="set-rating" data-rating="${n}">
                  ★
                </button>
              `).join('')}
            </div>
            <textarea class="text-input" rows="2" placeholder="Leave a compliment (e.g. Clean car, smooth driving in Mwingi)..."></textarea>
          </div>
        </div>

        <button class="btn-primary" data-action="submit-rating">Submit Rating & Done</button>
      </div>
    `;
  }

  if (s === 'history') {
    return `
      <div style="flex:1;display:flex;flex-direction:column;">
        <div class="app-header">
          <h2 class="hero-title" style="font-size:21px;">Your Activity</h2>
          ${GocabLogo('sm', true)}
        </div>
        <div class="mobile-pad" style="flex:1;">
          ${state.rides.map(r => `
            <div class="card-box">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <span style="font-size:12px;color:var(--gc-text-muted);font-weight:600;">${r.date}</span>
                <span class="status-pill status-${r.status.toLowerCase().replace(' ', '-')}">${r.status}</span>
              </div>
              <div style="font-size:14px;font-weight:800;color:var(--gc-navy);">${r.pickup} → ${r.destination}</div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;font-size:12px;color:var(--gc-text-secondary);">
                <span>${r.category} • ${r.payment}</span>
                <strong style="color:var(--gc-navy);font-size:14px;">KSh ${r.fare}</strong>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      ${renderBottomNav('history')}
    `;
  }

  // Profile & Settings
  return `
    <div style="flex:1;display:flex;flex-direction:column;">
      <div class="app-header">
        <h2 class="hero-title" style="font-size:21px;">Account</h2>
        ${GocabLogo('sm', true)}
      </div>
      <div class="mobile-pad" style="flex:1;">
        <div class="card-box" style="display:flex;align-items:center;gap:14px;">
          <div style="width:52px;height:52px;border-radius:50%;background:var(--gc-navy);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px;">FM</div>
          <div>
            <div style="font-size:16px;font-weight:800;color:var(--gc-navy);">${state.currentUser.name}</div>
            <div style="font-size:12px;color:var(--gc-text-muted);">${state.currentUser.phone}</div>
            <div style="font-size:12px;color:var(--gc-emerald);font-weight:700;">4.9 ★ Customer</div>
          </div>
        </div>

        <div class="card-box" style="display:flex;flex-direction:column;gap:12px;">
          <div style="font-weight:800;font-size:13px;color:var(--gc-text-muted);text-transform:uppercase;">Saved Kenyan Places</div>
          <div style="font-size:13px;"><strong>Home:</strong> Mwingi CBD, Kitui County</div>
          <div style="font-size:13px;"><strong>Work:</strong> Mwingi Level 4 Hospital</div>
        </div>

        <div class="card-box">
          <div style="font-weight:800;font-size:14px;color:var(--gc-navy);margin-bottom:4px;">Switch Account Role</div>
          <p style="font-size:12px;color:var(--gc-text-secondary);margin-bottom:10px;">Your account is approved for both Customer and Driver modes.</p>
          <button class="btn-navy" data-action="switch-studio" data-mode="driver">Switch to Driver Interface</button>
        </div>

        <button class="btn-danger" data-action="cust-nav" data-screen="auth">Log Out</button>
      </div>
    </div>
    ${renderBottomNav('profile')}
  `;
}
