const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5000/api';
const REQUEST_TIMEOUT_MS = 8000;

export async function authRequest(path, { method = 'GET', token, body } = {}) {
  let response;
  let payload;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: {
        Accept: 'application/json',
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
      signal: controller.signal,
    });
    payload = await response.json().catch(() => ({}));
  } catch (cause) {
    const code = cause?.name === 'AbortError' ? 'request_timeout' : 'server_unavailable';
    const error = new Error(code);
    error.code = code;
    throw error;
  } finally {
    clearTimeout(timeout);
  }

  if (!response.ok) {
    const error = new Error(payload.error || 'server_error');
    error.code = payload.error || 'server_error';
    error.status = response.status;
    throw error;
  }
  return payload;
}

export { API_BASE_URL };
