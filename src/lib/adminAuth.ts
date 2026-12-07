import crypto from 'crypto';
import type { NextApiRequest, NextApiResponse } from 'next';

export const ADMIN_COOKIE_NAME = 'ne_admin_session';

const DEFAULT_ADMIN_EMAIL = 'admin@nutrielan.com';
const DEFAULT_ADMIN_PASSWORD = 'NutriElan@2026';
const DEFAULT_SESSION_SECRET = 'nutri-elan-foods-bengaluru-admin-hmac-secret-2026';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface AdminSessionPayload {
  email: string;
  name: string;
  role: 'founder_admin';
  exp: number;
}

function getSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || DEFAULT_SESSION_SECRET;
}

export function getAdminCredentials(): { email: string; password: string } {
  return {
    email: (process.env.ADMIN_EMAIL || DEFAULT_ADMIN_EMAIL).trim().toLowerCase(),
    password: process.env.ADMIN_PASSWORD || DEFAULT_ADMIN_PASSWORD,
  };
}

export function hashAdminPassword(password: string): string {
  return crypto.createHmac('sha256', getSecret()).update(`pw:${password}`).digest('hex');
}

export function verifyAdminCredentials(
  email: string,
  password: string,
  storedPasswordHash?: string
): boolean {
  const expected = getAdminCredentials();
  const cleanEmail = email.trim().toLowerCase();
  if (cleanEmail !== expected.email) return false;

  if (storedPasswordHash) {
    const incomingHash = Buffer.from(hashAdminPassword(password));
    const expectedHash = Buffer.from(storedPasswordHash);
    if (incomingHash.length !== expectedHash.length) return false;
    return crypto.timingSafeEqual(incomingHash, expectedHash);
  }

  const a = Buffer.from(password);
  const b = Buffer.from(expected.password);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function signAdminToken(payload: Omit<AdminSessionPayload, 'exp'>): string {
  const full: AdminSessionPayload = {
    ...payload,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(full)).toString('base64url');
  const sig = crypto.createHmac('sha256', getSecret()).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyAdminToken(token: string | undefined): AdminSessionPayload | null {
  if (!token || !token.includes('.')) return null;
  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac('sha256', getSecret())
    .update(encoded)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf8')
    ) as AdminSessionPayload;
    if (!parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    out[key] = decodeURIComponent(val);
  }
  return out;
}

export function getAdminSession(req: NextApiRequest): AdminSessionPayload | null {
  const cookies = parseCookies(req.headers.cookie);
  return verifyAdminToken(cookies[ADMIN_COOKIE_NAME]);
}

export function setAdminSessionCookie(res: NextApiResponse, token: string): void {
  const isProd = process.env.NODE_ENV === 'production';
  const parts = [
    `${ADMIN_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${SESSION_TTL_SECONDS}`,
  ];
  if (isProd) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
}

export function clearAdminSessionCookie(res: NextApiResponse): void {
  const isProd = process.env.NODE_ENV === 'production';
  const parts = [
    `${ADMIN_COOKIE_NAME}=`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    'Max-Age=0',
  ];
  if (isProd) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
}

export function requireAdmin(
  req: NextApiRequest,
  res: NextApiResponse
): AdminSessionPayload | null {
  const session = getAdminSession(req);
  if (!session) {
    res.status(401).json({ error: 'Admin authentication required.' });
    return null;
  }
  return session;
}
