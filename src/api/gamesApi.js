// API client: the only file that knows where the data comes from.
// Data: FreeToGame (https://www.freetogame.com/api-doc), no API key needed.
const BASE_URL = 'https://www.freetogame.com/api';
const TIMEOUT_MS = 10000;

async function request(path) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(`${BASE_URL}${path}`, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`Server error (${response.status})`);
    }
    return await response.json();
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error('The server took too long to respond');
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchGames() {
  const data = await request('/games?sort-by=popularity');
  if (!Array.isArray(data)) {
    throw new Error('Unexpected server response');
  }
  return data;
}

export function fetchGame(id) {
  return request(`/game?id=${encodeURIComponent(id)}`);
}
