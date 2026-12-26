import { state } from '../state.js';
import { GocabLogo } from '../icons.js';

const ADMIN_TABS = [
  { id: 'overview', label: 'Overview & Stats' },
  { id: 'customers', label: 'Customer Management' },
  { id: 'drivers', label: 'Driver Management' },
  { id: 'rides', label: 'Ride Management' },
  { id: 'payments', label: 'Payment Records' },
  { id: 'fares', label: 'Fare Configuration' },
  { id: 'verification', label: 'Driver Verification' },
  { id: 'reports', label: 'Reports & Settings' }
];

export function renderAdminDashboard() {
  const pendingDrivers = state.drivers.filter(d => d.status === 'Pending');
  const totalRevenue = state.rides.filter(r => r.status === 'Completed').reduce((s, r) => s + r.fare, 0);

  let bodyHtml = '';

  if (state.adminTab === 'overview') {
    bodyHtml = `
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Total Rides (MVP)</div>
          <div class="kpi-value">${state.rides.length}</div>
          <div class="kpi-sub">+18% vs last week</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Active Drivers</div>
          <div class="kpi-value">${state.drivers.filter(d => d.online).length} / ${state.drivers.length}</div>
          <div class="kpi-sub">Mwingi & Nairobi</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Completed Revenue</div>
          <div class="kpi-value">KSh ${totalRevenue.toLocaleString()}</div>
          <div class="kpi-sub">M-Pesa & Cash</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Pending Approvals</div>
          <div class="kpi-value" style="color:var(--gc-warning);">${pendingDrivers.length}</div>
          <div class="kpi-sub">Awaiting NTSA review</div>
        </div>
      </div>

      <div class="admin-panel">
        <h3 class="section-heading" style="margin-bottom:14px;">Recent Rides Across Kenya</h3>
        <div class="table-wrap">
          <table class="admin-table">
            <thead>
              <tr><th>Ride ID</th><th>Customer</th><th>Driver</th><th>Route</th><th>Fare</th><th>Payment</th><th>Status</th></tr>
            </thead>
            <tbody>
              ${state.rides.map(r => `
                <tr>
                  <td><strong>${r.id}</strong></td>
                  <td>${r.customer}</td>
                  <td>${r.driver}</td>
                  <td>${r.pickup} → ${r.destination}</td>
                  <td><strong>KSh ${r.fare}</strong></td>
                  <td>${r.payment}</td>
                  <td><span class="status-pill status-${r.status.toLowerCase().replace(' ', '-')}">${r.status}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (state.adminTab === 'customers') {
    bodyHtml = `
      <div class="admin-panel">
        <h3 class="section-heading" style="margin-bottom:14px;">Customer Accounts</h3>
        <div class="table-wrap">
          <table class="admin-table">
            <thead><tr><th>ID</th><th>Name</th><th>Phone (+254)</th><th>Town</th><th>Trips</th><th>Rating</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              ${state.customers.map(c => `
                <tr>
                  <td>${c.id}</td>
                  <td><strong>${c.name}</strong></td>
                  <td>${c.phone}</td>
                  <td>${c.city}</td>
                  <td>${c.trips}</td>
                  <td>${c.rating} ★</td>
                  <td><span class="status-pill ${c.status === 'Active' ? 'status-completed' : 'status-cancelled'}">${c.status}</span></td>
                  <td>
                    <button class="admin-btn-sm ${c.status === 'Active' ? 'admin-btn-reject' : 'admin-btn-approve'}" data-action="toggle-customer-status" data-id="${c.id}">
                      ${c.status === 'Active' ? 'Suspend' : 'Activate'}
                    </button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (state.adminTab === 'drivers') {
    bodyHtml = `
      <div class="admin-panel">
        <h3 class="section-heading" style="margin-bottom:14px;">Registered Drivers</h3>
        <div class="table-wrap">
          <table class="admin-table">
            <thead><tr><th>ID</th><th>Driver</th><th>Phone</th><th>Vehicle & Plate</th><th>Category</th><th>Earnings</th><th>Status</th></tr></thead>
            <tbody>
              ${state.drivers.map(d => `
                <tr>
                  <td>${d.id}</td>
                  <td><strong>${d.name}</strong><br/><span style="font-size:11px;color:var(--gc-text-muted);">${d.city}</span></td>
                  <td>${d.phone}</td>
                  <td>${d.vehicle}<br/><strong>${d.plate}</strong></td>
                  <td>${d.category}</td>
                  <td>KSh ${d.earnings.toLocaleString()}</td>
                  <td><span class="status-pill ${d.status === 'Approved' ? 'status-completed' : 'status-accepted'}">${d.status}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (state.adminTab === 'rides') {
    bodyHtml = `
      <div class="admin-panel">
        <h3 class="section-heading" style="margin-bottom:14px;">Ride Management</h3>
        <div class="table-wrap">
          <table class="admin-table">
            <thead><tr><th>Ride ID</th><th>Date</th><th>Customer</th><th>Driver</th><th>Route</th><th>Category</th><th>Fare</th><th>Status</th></tr></thead>
            <tbody>
              ${state.rides.map(r => `
                <tr>
                  <td><strong>${r.id}</strong></td>
                  <td>${r.date}</td>
                  <td>${r.customer}</td>
                  <td>${r.driver}</td>
                  <td>${r.pickup} → ${r.destination}</td>
                  <td>${r.category}</td>
                  <td><strong>KSh ${r.fare}</strong></td>
                  <td><span class="status-pill status-${r.status.toLowerCase().replace(' ', '-')}">${r.status}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (state.adminTab === 'payments') {
    bodyHtml = `
      <div class="admin-panel">
        <h3 class="section-heading" style="margin-bottom:14px;">Payment Records (M-Pesa & Cash)</h3>
        <div class="table-wrap">
          <table class="admin-table">
            <thead><tr><th>Payment ID</th><th>Ride</th><th>Customer</th><th>Method</th><th>M-Pesa / Ref Code</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead>
            <tbody>
              ${state.payments.map(p => `
                <tr>
                  <td><strong>${p.id}</strong></td>
                  <td>${p.rideId}</td>
                  <td>${p.customer}</td>
                  <td>${p.method}</td>
                  <td><code>${p.code}</code></td>
                  <td><strong>KSh ${p.amount}</strong></td>
                  <td><span class="status-pill ${p.status === 'Paid' ? 'status-completed' : 'status-accepted'}">${p.status}</span></td>
                  <td>${p.date}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (state.adminTab === 'fares') {
    bodyHtml = `
      <div class="admin-panel">
        <h3 class="section-heading" style="margin-bottom:6px;">Fare Configuration (KSh)</h3>
        <p style="font-size:13px;color:var(--gc-text-secondary);margin-bottom:16px;">Changes update fare estimation in the Customer mobile app immediately.</p>
        <div class="table-wrap">
          <table class="admin-table">
            <thead><tr><th>Category</th><th>Base Fare (KSh)</th><th>Per Km (KSh)</th><th>Minimum Fare (KSh)</th></tr></thead>
            <tbody>
              ${state.categories.map(c => `
                <tr>
                  <td><strong>${c.name}</strong></td>
                  <td><input class="text-input" style="width:110px;padding:7px 10px;" type="number" value="${c.baseFare}" data-action="update-fare" data-cat="${c.id}" data-field="baseFare" /></td>
                  <td><input class="text-input" style="width:110px;padding:7px 10px;" type="number" value="${c.perKm}" data-action="update-fare" data-cat="${c.id}" data-field="perKm" /></td>
                  <td><input class="text-input" style="width:110px;padding:7px 10px;" type="number" value="${c.minFare}" data-action="update-fare" data-cat="${c.id}" data-field="minFare" /></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (state.adminTab === 'verification') {
    bodyHtml = `
      <div class="admin-panel">
        <h3 class="section-heading" style="margin-bottom:14px;">Driver Approval & Document Verification</h3>
        <div class="table-wrap">
          <table class="admin-table">
            <thead><tr><th>Driver</th><th>Vehicle</th><th>National ID</th><th>License</th><th>NTSA</th><th>Insurance</th><th>Status</th><th>Decision</th></tr></thead>
            <tbody>
              ${state.drivers.map(d => `
                <tr>
                  <td><strong>${d.name}</strong><br/><span style="font-size:11px;color:var(--gc-text-muted);">${d.phone}</span></td>
                  <td>${d.vehicle}<br/><strong>${d.plate}</strong></td>
                  <td>${d.docs.nationalId}</td>
                  <td>${d.docs.drivingLicense}</td>
                  <td>${d.docs.ntsa}</td>
                  <td>${d.docs.insurance}</td>
                  <td><span class="status-pill ${d.status === 'Approved' ? 'status-completed' : d.status === 'Rejected' ? 'status-cancelled' : 'status-accepted'}">${d.status}</span></td>
                  <td style="display:flex;gap:6px;">
                    <button class="admin-btn-sm admin-btn-approve" data-action="verify-driver" data-id="${d.id}" data-decision="Approved">Approve</button>
                    <button class="admin-btn-sm admin-btn-reject" data-action="verify-driver" data-id="${d.id}" data-decision="Rejected">Reject</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else {
    bodyHtml = `
      <div class="kpi-grid">
        <div class="admin-panel">
          <h3 class="section-heading" style="margin-bottom:12px;">Platform Settings</h3>
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div>
              <label class="field-label">Driver Commission (%)</label>
              <input class="text-input" type="number" value="${state.commissionRate}" data-action="update-commission" />
            </div>
            <div>
              <label class="field-label">M-Pesa Paybill / Till Number</label>
              <input class="text-input" value="${state.mpesaPaybill}" />
            </div>
            <div>
              <label class="field-label">Active Service Towns</label>
              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px;">
                ${state.serviceTowns.map(t => `<span class="status-pill status-in-progress">${t}</span>`).join('')}
              </div>
            </div>
          </div>
        </div>
        <div class="admin-panel">
          <h3 class="section-heading" style="margin-bottom:12px;">Export Reports</h3>
          <p style="font-size:13px;color:var(--gc-text-secondary);margin-bottom:14px;">Download operational summaries for accounting and NTSA compliance.</p>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <button class="btn-secondary">Download Daily Rides CSV</button>
            <button class="btn-secondary">Download M-Pesa Reconciliation Report</button>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="admin-shell">
      <aside class="admin-sidebar">
        <div style="padding:4px 10px 18px;">${GocabLogo('md', false)}</div>
        ${ADMIN_TABS.map(t => `
          <button class="admin-nav-btn ${state.adminTab === t.id ? 'active' : ''}" data-action="admin-tab" data-tab="${t.id}">
            ${t.label}
          </button>
        `).join('')}
      </aside>
      <main class="admin-main">
        <div class="admin-topbar">
          <div>
            <h1 class="hero-title">${ADMIN_TABS.find(t => t.id === state.adminTab)?.label}</h1>
            <p style="font-size:13px;color:var(--gc-text-secondary);">GoCab Kenya Operations • Mwingi, Nairobi & Regional Towns</p>
          </div>
          <span class="status-pill status-in-progress">MVP Admin v1.0</span>
        </div>
        ${bodyHtml}
      </main>
    </div>
  `;
}
