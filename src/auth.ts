/**
 * Авторизация панели управления.
 * Роли:
 * - tech (технический администратор): управляет аккаунтами, Метрикой и тех. настройками
 * - admin (администратор): редактирует контент и структуру сайта
 *
 * Данные хранятся в браузере (localStorage/sessionStorage).
 * Для публичной продакшн-версии нужна серверная авторизация (PHP/API + БД).
 */

export type Role = "tech" | "admin";

export interface Account {
  id: string;
  login: string;
  passwordHash: string;
  role: Role;
  name: string;
  createdAt: string;
}

export interface Session {
  accountId: string;
  login: string;
  role: Role;
  name: string;
  expires: number;
}

const ACCOUNTS_KEY = "vernadsky_college_media_accounts_v2";
const SESSION_KEY = "vernadsky_college_media_session_v2";
const ATTEMPTS_KEY = "vernadsky_college_media_attempts_v2";

const SESSION_HOURS = 8;
const MAX_ATTEMPTS = 5;
const LOCK_MS = 60_000;

const K = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
];

function sha256Sync(text: string): string {
  const bytes = new TextEncoder().encode(text);
  const l = bytes.length;
  const bitLen = l * 8;
  const withPad = new Uint8Array(Math.ceil((l + 9) / 64) * 64);
  withPad.set(bytes);
  withPad[l] = 0x80;
  const dv = new DataView(withPad.buffer);
  dv.setUint32(withPad.length - 4, bitLen >>> 0, false);
  dv.setUint32(withPad.length - 8, Math.floor(bitLen / 4294967296), false);

  const H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const w = new Uint32Array(64);
  const rr = (x: number, n: number) => (x >>> n) | (x << (32 - n));

  for (let i = 0; i < withPad.length; i += 64) {
    for (let j = 0; j < 16; j++) w[j] = dv.getUint32(i + j * 4, false);
    for (let j = 16; j < 64; j++) {
      const s0 = rr(w[j - 15], 7) ^ rr(w[j - 15], 18) ^ (w[j - 15] >>> 3);
      const s1 = rr(w[j - 2], 17) ^ rr(w[j - 2], 19) ^ (w[j - 2] >>> 10);
      w[j] = (w[j - 16] + s0 + w[j - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let j = 0; j < 64; j++) {
      const s1 = rr(e, 6) ^ rr(e, 11) ^ rr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (h + s1 + ch + K[j] + w[j]) >>> 0;
      const s0 = rr(a, 2) ^ rr(a, 13) ^ rr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (s0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + t1) >>> 0;
      d = c; c = b; b = a; a = (t1 + t2) >>> 0;
    }
    H[0] = (H[0] + a) >>> 0;
    H[1] = (H[1] + b) >>> 0;
    H[2] = (H[2] + c) >>> 0;
    H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0;
    H[5] = (H[5] + f) >>> 0;
    H[6] = (H[6] + g) >>> 0;
    H[7] = (H[7] + h) >>> 0;
  }
  return H.map((x) => x.toString(16).padStart(8, "0")).join("");
}

export async function sha256(text: string): Promise<string> {
  return sha256Sync(text);
}

function uid() {
  return `acc_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function readAccounts(): Account[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Account[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeAccounts(accounts: Account[]) {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

export function listAccounts(): Account[] {
  return readAccounts().map((a) => ({ ...a }));
}

export function hasTechAdmin(): boolean {
  return readAccounts().some((a) => a.role === "tech");
}

export function hasAnyAccount(): boolean {
  return readAccounts().length > 0;
}

export async function createTechAdmin(login: string, password: string, name = "Технический администратор"): Promise<{ ok: boolean; error?: string }> {
  const accounts = readAccounts();
  if (accounts.some((a) => a.role === "tech")) return { ok: false, error: "Технический администратор уже создан." };
  const v = validateLogin(login);
  if (v) return { ok: false, error: v };
  const p = validatePassword(password);
  if (p) return { ok: false, error: p };
  const account: Account = {
    id: uid(),
    login: login.trim(),
    passwordHash: await sha256(password),
    role: "tech",
    name: name.trim() || "Технический администратор",
    createdAt: new Date().toISOString(),
  };
  writeAccounts([...accounts, account]);
  return { ok: true };
}

export async function createAdminAccount(login: string, password: string, name: string): Promise<{ ok: boolean; error?: string }> {
  const accounts = readAccounts();
  const v = validateLogin(login);
  if (v) return { ok: false, error: v };
  const p = validatePassword(password);
  if (p) return { ok: false, error: p };
  if (accounts.some((a) => a.login.toLowerCase() === login.trim().toLowerCase())) {
    return { ok: false, error: "Аккаунт с таким логином уже существует." };
  }
  const account: Account = {
    id: uid(),
    login: login.trim(),
    passwordHash: await sha256(password),
    role: "admin",
    name: name.trim() || "Администратор",
    createdAt: new Date().toISOString(),
  };
  writeAccounts([...accounts, account]);
  return { ok: true };
}

export function deleteAccount(id: string): { ok: boolean; error?: string } {
  const accounts = readAccounts();
  const target = accounts.find((a) => a.id === id);
  if (!target) return { ok: false, error: "Аккаунт не найден." };
  if (target.role === "tech") return { ok: false, error: "Технического администратора нельзя удалить." };
  writeAccounts(accounts.filter((a) => a.id !== id));
  return { ok: true };
}

export async function updateOwnPassword(accountId: string, currentPassword: string, nextPassword: string): Promise<{ ok: boolean; error?: string }> {
  const accounts = readAccounts();
  const idx = accounts.findIndex((a) => a.id === accountId);
  if (idx < 0) return { ok: false, error: "Аккаунт не найден." };
  const hash = await sha256(currentPassword);
  if (hash !== accounts[idx].passwordHash) return { ok: false, error: "Текущий пароль введён неверно." };
  const p = validatePassword(nextPassword);
  if (p) return { ok: false, error: p };
  accounts[idx] = { ...accounts[idx], passwordHash: await sha256(nextPassword) };
  writeAccounts(accounts);
  return { ok: true };
}

export function validateLogin(login: string): string | null {
  const v = login.trim();
  if (v.length < 3) return "Логин должен содержать минимум 3 символа.";
  if (v.length > 64) return "Логин слишком длинный.";
  if (!/^[A-Za-z0-9._@-]+$/.test(v)) return "Логин может содержать латинские буквы, цифры и символы . _ @ -";
  return null;
}

export function validatePassword(password: string): string | null {
  if (password.length < 8) return "Пароль должен содержать минимум 8 символов.";
  if (!/[A-Za-zА-Яа-яЁё]/.test(password) || !/\d/.test(password)) return "Пароль должен содержать буквы и цифры.";
  return null;
}

interface Attempts {
  count: number;
  lockedUntil: number;
}

function getAttempts(): Attempts {
  try {
    const raw = sessionStorage.getItem(ATTEMPTS_KEY);
    return raw ? (JSON.parse(raw) as Attempts) : { count: 0, lockedUntil: 0 };
  } catch {
    return { count: 0, lockedUntil: 0 };
  }
}

function setAttempts(a: Attempts) {
  try {
    sessionStorage.setItem(ATTEMPTS_KEY, JSON.stringify(a));
  } catch {
    /* noop */
  }
}

export function getLockRemaining() {
  return Math.max(0, getAttempts().lockedUntil - Date.now());
}

export async function verifyLogin(login: string, password: string): Promise<{ ok: boolean; error?: string; session?: Session }> {
  const attempts = getAttempts();
  if (attempts.lockedUntil > Date.now()) {
    const sec = Math.ceil((attempts.lockedUntil - Date.now()) / 1000);
    return { ok: false, error: `Слишком много попыток. Повторите через ${sec} с.` };
  }

  const accounts = readAccounts();
  const account = accounts.find((a) => a.login.toLowerCase() === login.trim().toLowerCase());
  const hash = await sha256(password);
  const passOk = !!account && hash === account.passwordHash;

  if (!account || !passOk) {
    const count = attempts.count + 1;
    setAttempts({ count: count >= MAX_ATTEMPTS ? 0 : count, lockedUntil: count >= MAX_ATTEMPTS ? Date.now() + LOCK_MS : 0 });
    return {
      ok: false,
      error:
        count >= MAX_ATTEMPTS
          ? "Доступ временно заблокирован на 60 секунд."
          : `Неверный логин или пароль. Осталось попыток: ${MAX_ATTEMPTS - count}.`,
    };
  }

  setAttempts({ count: 0, lockedUntil: 0 });
  const session: Session = {
    accountId: account.id,
    login: account.login,
    role: account.role,
    name: account.name,
    expires: Date.now() + SESSION_HOURS * 3600 * 1000,
  };
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return { ok: true, session };
}

export function getSession(): Session | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as Session;
    if (!s || s.expires < Date.now() || !s.accountId || !s.role) {
      sessionStorage.removeItem(SESSION_KEY);
      return null;
    }
    // ensure account still exists
    const account = readAccounts().find((a) => a.id === s.accountId);
    if (!account) {
      sessionStorage.removeItem(SESSION_KEY);
      return null;
    }
    // refresh role/name from source of truth
    return { ...s, role: account.role, name: account.name, login: account.login };
  } catch {
    return null;
  }
}

export function logout() {
  sessionStorage.removeItem(SESSION_KEY);
}
