/**
 * API Configuration
 *
 * When running as a native APK, relative paths like '/api/...' won't work
 * because there is no 'origin' server. You must provide the full URL
 * to your deployed backend.
 */

// Replace this with your actual deployed backend URL (e.g., https://your-app.railway.app)
export const API_BASE_URL = '';

export const getApiUrl = (endpoint: string) => {
  // If API_BASE_URL is empty, it uses relative paths (works in dev/web)
  // If API_BASE_URL is set, it uses the full path (required for APK)
  if (!API_BASE_URL) return endpoint;

  // Ensure no double slashes
  const base = API_BASE_URL.endsWith('/') ? API_BASE_URL.slice(0, -1) : API_BASE_URL;
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;

  return `${base}${path}`;
};
