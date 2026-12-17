const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

/**
 * Sends a registration request to POST /api/registrations.
 */
export async function submitRegistration(payload) {
  const response = await fetch(`${API_BASE}/api/registrations`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const error = new Error(
      data?.message || 'Unable to process registration. Please try again.'
    );
    error.status = response.status;
    error.fieldErrors = data?.errors || {};
    throw error;
  }

  return data;
}
