export function getToken() {
  return localStorage.getItem(
    'accessToken',
  );
}

export function logout() {
  localStorage.removeItem(
    'accessToken',
  );

  window.location.href =
    '/login';
}

export function isAuthenticated() {
  return !!getToken();
}