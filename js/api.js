async function request(path, options = {}) {
  const res = await fetch(path, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  if (!res.ok) {
    throw new Error(`API ${res.status}: ${path}`);
  }
  return res.json();
}

export const api = {
  bootstrap: () => request('/api/bootstrap'),
  login: (payload) => request('/api/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  createRide: (payload) => request('/api/rides', { method: 'POST', body: JSON.stringify(payload) }),
  updateRideStatus: (rideId, payload) =>
    request(`/api/rides/${rideId}/status`, { method: 'PATCH', body: JSON.stringify(payload) }),
  stkPush: (payload) => request('/api/mpesa/stkpush', { method: 'POST', body: JSON.stringify(payload) }),
  toggleDriverOnline: (driverId) => request(`/api/drivers/${driverId}/online`, { method: 'PATCH' }),
  verifyDriver: (driverId, status) =>
    request(`/api/drivers/${driverId}/verify`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  toggleCustomerStatus: (customerId) => request(`/api/customers/${customerId}/status`, { method: 'PATCH' }),
  updateCategoryFare: (catId, payload) =>
    request(`/api/categories/${catId}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  updateSettings: (payload) => request('/api/settings', { method: 'PATCH', body: JSON.stringify(payload) })
};
