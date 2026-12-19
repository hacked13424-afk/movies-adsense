/**
 * Admin auth service (demo-grade, client side). Credentials are stored hashed in localStorage.
 * Default login: admin / admin123 — change it from Admin → Security.
 * Replace with a real backend auth (Supabase Auth, Firebase Auth, JWT...) for production hardening.
 */
const AUTH_KEY = "cineverse_auth_v1";
const SESSION_KEY = "cineverse_session_v1";

interface Creds {
  username: string;
  hash: string;
}

async function hash(text: string): Promise<string> {
  const salted = `cv::${text}::salt`;
  try {
    if (globalThis.crypto?.subtle) {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(salted));
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
    }
  } catch {
    /* fall through */
  }
  let h = 5381;
  for (let i = 0; i < salted.length; i++) h = ((h << 5) + h + salted.charCodeAt(i)) >>> 0;
  return "djb2-" + h.toString(16);
}

async function getCreds(): Promise<Creds> {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    if (raw) return JSON.parse(raw) as Creds;
  } catch {
    /* ignore */
  }
  return { username: "admin", hash: await hash("admin123") };
}

async function setCreds(c: Creds) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(c));
}

export async function login(username: string, password: string): Promise<boolean> {
  const c = await getCreds();
  const ok = c.username === username.trim() && c.hash === (await hash(password));
  if (ok) sessionStorage.setItem(SESSION_KEY, "1");
  return ok;
}

export function isLoggedIn(): boolean {
  try {
    return sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

export function logout() {
  sessionStorage.removeItem(SESSION_KEY);
}

export async function getUsername(): Promise<string> {
  return (await getCreds()).username;
}

export async function changeCredentials(current: string, newUsername: string, newPassword: string): Promise<string | null> {
  const c = await getCreds();
  if (c.hash !== (await hash(current))) return "Current password is incorrect.";
  if (newUsername.trim().length < 3) return "Username must be at least 3 characters.";
  if (newPassword && newPassword.length < 6) return "New password must be at least 6 characters.";
  await setCreds({ username: newUsername.trim(), hash: newPassword ? await hash(newPassword) : c.hash });
  return null;
}

export async function resetCredentials() {
  localStorage.removeItem(AUTH_KEY);
}
