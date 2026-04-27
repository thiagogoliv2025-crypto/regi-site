export const ADMIN_COOKIE_NAME = "espaco_lelo_admin_session";

const DEFAULT_ADMIN_USERNAME = "admin";
const DEFAULT_ADMIN_PASSWORD = "EspacoLelo@2026";
const DEFAULT_SESSION_TOKEN = "espaco-lelo-admin-auth";

export function getAdminCredentials() {
  return {
    username: process.env.ADMIN_USERNAME ?? DEFAULT_ADMIN_USERNAME,
    password: process.env.ADMIN_PASSWORD ?? DEFAULT_ADMIN_PASSWORD,
  };
}

export function getSessionToken() {
  return process.env.ADMIN_SESSION_TOKEN ?? DEFAULT_SESSION_TOKEN;
}

export function isValidAdminSession(cookieValue?: string) {
  return Boolean(cookieValue && cookieValue === getSessionToken());
}
