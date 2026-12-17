const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

async function adminFetch(path, adminKey, options = {}) {
  const response = await fetch(`${API_BASE}/api/admin${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'x-admin-key': adminKey,
      ...(options.headers || {}),
    },
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const error = new Error(data?.message || 'Admin request failed.');
    error.status = response.status;
    error.fieldErrors = data?.errors || {};
    throw error;
  }

  return data;
}

export const getAdminOverview = (adminKey) => adminFetch('/overview', adminKey);
export const getAdminCamps = (adminKey) => adminFetch('/camps', adminKey);
export const getAdminParticipants = (adminKey, { search = '', campId = '', sort = 'newest' } = {}) => {
  const params = new URLSearchParams();
  if (search) params.set('search', search);
  if (campId) params.set('campId', campId);
  if (sort) params.set('sort', sort);
  const query = params.toString();
  return adminFetch(`/participants${query ? `?${query}` : ''}`, adminKey);
};
export const createAdminParticipant = (adminKey, payload) =>
  adminFetch('/participants', adminKey, { method: 'POST', body: JSON.stringify(payload) });
export const updateAdminParticipant = (adminKey, id, payload) =>
  adminFetch(`/participants/${id}`, adminKey, { method: 'PUT', body: JSON.stringify(payload) });
export const deleteAdminParticipant = (adminKey, id) =>
  adminFetch(`/participants/${id}`, adminKey, { method: 'DELETE' });
