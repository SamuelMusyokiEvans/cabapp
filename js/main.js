import { state, setState, subscribe, calculateFare } from './state.js';
import { api } from './api.js';
import { KENYAN_LOCATIONS } from './data.js';
import { GocabLogo } from './icons.js';
import { CUSTOMER_SCREENS, renderCustomerScreen } from './views/customer.js';
import { DRIVER_SCREENS, renderDriverScreen } from './views/driver.js';
import { renderAdminDashboard } from './views/admin.js';
import { renderDesignSystem } from './views/designSystem.js';

const root = document.getElementById('app');

async function syncFromBackend() {
  try {
    const data = await api.bootstrap();
    setState({
      backendConnected: true,
      customers: data.customers,
      drivers: data.drivers,
      categories: data.categories,
      rides: data.rides,
      payments: data.payments,
      commissionRate: data.commissionRate,
      mpesaPaybill: data.mpesaPaybill,
      driverOnline: data.drivers[0]?.online ?? true
    });
  } catch {
    setState({ backendConnected: false });
  }
}

function renderPhoneShell(screens, activeId, navAction, bodyHtml, darkStatus = false) {
  return `
    <div class="mobile-workspace">
      <aside class="screen-navigator">
        <h3>${state.studioMode === 'customer' ? 'Customer Screens (12)' : 'Driver Screens (12)'}</h3>
        <div class="screen-list">
          ${screens.map((sc, idx) => `
            <button class="screen-item ${sc.id === activeId ? 'active' : ''}" data-action="${navAction}" data-screen="${sc.id}">
              <span class="screen-num">${idx + 1}</span>
              <span>${sc.label}</span>
            </button>
          `).join('')}
        </div>
      </aside>

      <div class="phone-frame">
        <div class="phone-statusbar ${darkStatus ? 'dark' : ''}">
          <span>9:41</span>
          <div class="phone-notch"></div>
          <div class="status-icons">
            <span>5G</span>
            <span class="battery-pill">85%</span>
          </div>
        </div>
        <div class="phone-content">
          ${bodyHtml}
        </div>
      </div>
    </div>
  `;
}

function render() {
  const studioTabs = [
    { id: 'customer', label: 'Customer App' },
    { id: 'driver', label: 'Driver App' },
    { id: 'admin', label: 'Admin Web' },
    { id: 'design', label: 'Design System' }
  ];

  let mainContent = '';
  if (state.studioMode === 'customer') {
    const darkStatus = state.customerScreen === 'splash';
    mainContent = renderPhoneShell(
      CUSTOMER_SCREENS,
      state.customerScreen,
      'cust-nav',
      renderCustomerScreen(),
      darkStatus
    );
  } else if (state.studioMode === 'driver') {
    const darkStatus = state.driverScreen === 'incoming' || state.driverScreen === 'accept-reject';
    mainContent = renderPhoneShell(
      DRIVER_SCREENS,
      state.driverScreen,
      'drv-nav',
      renderDriverScreen(),
      darkStatus
    );
  } else if (state.studioMode === 'admin') {
    mainContent = renderAdminDashboard();
  } else {
    mainContent = renderDesignSystem();
  }

  root.innerHTML = `
    <header class="studio-bar">
      <div class="studio-brand">
        ${GocabLogo('sm', false)}
        <span class="studio-badge">${state.backendConnected ? 'LIVE API • SQLite' : 'KENYA MVP • KSh'}</span>
      </div>
      <div class="studio-tabs">
        ${studioTabs.map(t => `
          <button class="studio-tab ${state.studioMode === t.id ? 'active' : ''}" data-action="switch-studio" data-mode="${t.id}">
            ${t.label}
          </button>
        `).join('')}
      </div>
    </header>
    ${mainContent}
  `;
}

// Delegated Event Handling
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;

  if (action === 'switch-studio') {
    setState({ studioMode: el.dataset.mode });
  } else if (action === 'cust-nav') {
    setState({ customerScreen: el.dataset.screen });
  } else if (action === 'drv-nav') {
    setState({ driverScreen: el.dataset.screen });
  } else if (action === 'admin-tab') {
    setState({ adminTab: el.dataset.tab });
  } else if (action === 'next-onboarding') {
    if (state.onboardingSlide < 2) {
      setState({ onboardingSlide: state.onboardingSlide + 1 });
    } else {
      setState({ customerScreen: 'auth' });
    }
  } else if (action === 'toggle-auth') {
    setState({ authMode: el.dataset.mode });
  } else if (action === 'select-role') {
    setState({ userRole: el.dataset.role });
  } else if (action === 'complete-auth') {
    if (state.userRole === 'driver') {
      setState({ studioMode: 'driver', driverScreen: 'dashboard' });
    } else {
      setState({ studioMode: 'customer', customerScreen: 'home' });
    }
  } else if (action === 'select-category') {
    setState({ selectedCategory: el.dataset.cat });
  } else if (action === 'swap-locations') {
    setState(s => {
      const tmp = s.pickupId;
      s.pickupId = s.destinationId;
      s.destinationId = tmp;
    });
  } else if (action === 'reset-pickup') {
    setState({ pickupId: 'mwingi-cbd' });
  } else if (action === 'request-ride') {
    const p = KENYAN_LOCATIONS.find(l => l.id === state.pickupId)?.name || state.pickupId;
    const d = KENYAN_LOCATIONS.find(l => l.id === state.destinationId)?.name || state.destinationId;
    const catName = state.categories.find(c => c.id === state.selectedCategory)?.name || 'GoCab Standard';
    const fare = calculateFare(state.pickupId, state.destinationId, state.selectedCategory);
    setState({ activeRideStatus: 'Requested', customerScreen: 'searching' });
    api.createRide({
      customer_name: state.currentUser.name,
      pickup: p,
      destination: d,
      category: catName,
      fare,
      payment_method: state.paymentMethod
    }).then(res => {
      setState({ activeRideId: res.id });
      syncFromBackend();
    }).catch(() => {});
  } else if (action === 'simulate-driver-found') {
    setState({ activeRideStatus: 'Accepted', customerScreen: 'assigned' });
    if (state.activeRideId) {
      const drv = state.drivers[0];
      api.updateRideStatus(state.activeRideId, { status: 'Accepted', driver_id: drv.id, driver_name: drv.name })
        .then(syncFromBackend).catch(() => {});
    }
  } else if (action === 'cancel-ride') {
    setState({ activeRideStatus: 'Cancelled', customerScreen: 'home' });
    if (state.activeRideId) {
      api.updateRideStatus(state.activeRideId, { status: 'Cancelled' }).then(syncFromBackend).catch(() => {});
    }
  } else if (action === 'advance-ride-status') {
    const order = ['Requested', 'Accepted', 'In Progress', 'Completed'];
    const idx = order.indexOf(state.activeRideStatus);
    if (idx < order.length - 1) {
      const nextStatus = order[idx + 1];
      setState({ activeRideStatus: nextStatus });
      if (state.activeRideId) {
        api.updateRideStatus(state.activeRideId, { status: nextStatus }).then(syncFromBackend).catch(() => {});
      }
    } else {
      setState({ customerScreen: 'complete' });
    }
  } else if (action === 'select-payment') {
    setState({ paymentMethod: el.dataset.method });
  } else if (action === 'set-rating') {
    setState({ rideRating: Number(el.dataset.rating) });
  } else if (action === 'submit-rating') {
    const fare = calculateFare(state.pickupId, state.destinationId, state.selectedCategory);
    const rideId = state.activeRideId || 'GC-' + (8942 + state.rides.length);
    const finalize = async () => {
      try {
        if (state.paymentMethod === 'M-Pesa') {
          await api.stkPush({
            ride_id: rideId,
            customer_name: state.currentUser.name,
            phone: state.mpesaPhone || state.currentUser.phone,
            amount: fare
          });
        }
        if (state.activeRideId) {
          await api.updateRideStatus(state.activeRideId, { status: 'Completed', rating: state.rideRating });
        }
        await syncFromBackend();
      } catch { /* fallback if offline */ }
      setState({ customerScreen: 'history', activeRideId: null });
    };
    finalize();
  } else if (action === 'toggle-driver-online') {
    setState({ driverOnline: !state.driverOnline });
    const drvId = state.drivers[0]?.id;
    if (drvId) api.toggleDriverOnline(drvId).then(syncFromBackend).catch(() => {});
  } else if (action === 'accept-trip') {
    setState(s => {
      s.driverActiveTrip.status = 'Accepted';
      s.driverScreen = 'ride-status';
    });
  } else if (action === 'reject-trip') {
    setState(s => {
      s.driverActiveTrip.status = 'Cancelled';
      s.driverScreen = 'dashboard';
    });
  } else if (action === 'driver-advance-trip') {
    setState(s => {
      const cur = s.driverActiveTrip.status;
      if (cur === 'Requested') s.driverActiveTrip.status = 'Accepted';
      else if (cur === 'Accepted') s.driverActiveTrip.status = 'In Progress';
      else if (cur === 'In Progress') {
        s.driverActiveTrip.status = 'Completed';
        s.driverScreen = 'complete';
      } else {
        s.driverScreen = 'complete';
      }
    });
  } else if (action === 'toggle-customer-status') {
    const id = el.dataset.id;
    setState(s => {
      const c = s.customers.find(x => x.id === id);
      if (c) c.status = c.status === 'Active' ? 'Suspended' : 'Active';
    });
    api.toggleCustomerStatus(id).then(syncFromBackend).catch(() => {});
  } else if (action === 'verify-driver') {
    const id = el.dataset.id;
    const decision = el.dataset.decision;
    setState(s => {
      const d = s.drivers.find(x => x.id === id);
      if (d) {
        d.status = decision;
        if (decision === 'Approved') {
          d.docs.ntsa = 'Verified';
          d.docs.insurance = 'Verified';
        }
      }
    });
    api.verifyDriver(id, decision).then(syncFromBackend).catch(() => {});
  }
});

document.addEventListener('change', (e) => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;

  if (action === 'change-pickup') {
    setState({ pickupId: el.value });
  } else if (action === 'change-dest') {
    setState({ destinationId: el.value });
  } else if (action === 'update-fare') {
    const catId = el.dataset.cat;
    const field = el.dataset.field;
    const val = Math.max(0, Number(el.value) || 0);
    const dbField = field === 'baseFare' ? 'base_fare' : field === 'perKm' ? 'per_km' : 'min_fare';
    setState(s => {
      const c = s.categories.find(x => x.id === catId);
      if (c) c[field] = val;
    });
    api.updateCategoryFare(catId, { [dbField]: val }).then(syncFromBackend).catch(() => {});
  } else if (action === 'update-commission') {
    const rate = Math.min(50, Math.max(0, Number(el.value) || 0));
    setState({ commissionRate: rate });
    api.updateSettings({ commission_rate: rate }).then(syncFromBackend).catch(() => {});
  }
});

subscribe(render);
render();
syncFromBackend();
