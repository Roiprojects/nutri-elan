import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/router';
import {
  validateFullName,
  validateEmail,
  validateIndianPhone,
  validatePassword,
} from '../utils/validation';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  createdAt: string;
}

export interface StoredOrder {
  id: string;
  date: string;
  itemsSummary: string;
  total: number;
  paymentMethod: string;
  city: string;
  occasion: string;
  status: string;
}

export interface PendingCartAction {
  type: 'single' | 'bundle';
  productId?: string;
  productIds?: string[];
  quantity: number;
  label: string;
  image?: string;
  openDrawer?: boolean;
  silent?: boolean;
}

interface StoredAccount extends AuthUser {
  password: string;
}

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isAuthReady: boolean;
  pendingCartAction: PendingCartAction | null;
  orders: StoredOrder[];
  login: (email: string, password: string) => { ok: boolean; message: string };
  signup: (payload: {
    name: string;
    email: string;
    phone: string;
    password: string;
  }) => { ok: boolean; message: string };
  loginDemoParent: () => void;
  logout: () => void;
  requireLoginForCart: (action: PendingCartAction) => void;
  consumePendingCartAction: () => PendingCartAction | null;
  clearPendingCartAction: () => void;
  recordOrder: (order: StoredOrder) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_USER_KEY = 'nutrielan_auth_user_v1';
const AUTH_ACCOUNTS_KEY = 'nutrielan_auth_accounts_v1';
const PENDING_CART_KEY = 'nutrielan_pending_cart_v1';
const ORDERS_KEY_PREFIX = 'nutrielan_orders_v1_';

const DEMO_PARENT: StoredAccount = {
  id: 'demo-parent-priya',
  name: 'Priya Sharma',
  email: 'priya.sharma@example.com',
  phone: '+91 98450 12345',
  password: 'password123',
  createdAt: '2026-10-01T09:00:00.000Z',
};

const DEFAULT_DEMO_ORDERS: StoredOrder[] = [
  {
    id: 'NE-492019',
    date: '20 Nov 2026',
    itemsSummary: 'Choco Millet Nutri Bar (×2), Ragi Bhel (×1)',
    total: 185,
    paymentMethod: 'UPI (GPay)',
    city: 'Bengaluru',
    occasion: 'School Tiffin',
    status: 'Delivered',
  },
  {
    id: 'NE-481022',
    date: '14 Oct 2026',
    itemsSummary: 'Nutri Ragi Mix 75g (×3)',
    total: 165,
    paymentMethod: 'UPI (PhonePe)',
    city: 'Bengaluru',
    occasion: 'Toddler (1–3 yrs)',
    status: 'Delivered',
  },
];

function readAccounts(): StoredAccount[] {
  try {
    const raw = localStorage.getItem(AUTH_ACCOUNTS_KEY);
    if (!raw) return [DEMO_PARENT];
    const parsed = JSON.parse(raw) as StoredAccount[];
    if (!Array.isArray(parsed) || parsed.length === 0) return [DEMO_PARENT];
    return parsed;
  } catch {
    return [DEMO_PARENT];
  }
}

function writeAccounts(accounts: StoredAccount[]) {
  try {
    localStorage.setItem(AUTH_ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {
    // ignore storage errors
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [pendingCartAction, setPendingCartAction] = useState<PendingCartAction | null>(null);
  const [orders, setOrders] = useState<StoredOrder[]>([]);

  // Hydrate auth user and any pending cart intent on mount
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem(AUTH_USER_KEY);
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
      const pendingRaw = sessionStorage.getItem(PENDING_CART_KEY);
      if (pendingRaw) {
        setPendingCartAction(JSON.parse(pendingRaw));
      }
    } catch {
      // ignore storage errors
    }
    setIsAuthReady(true);
  }, []);

  // Load user's saved orders whenever user changes
  useEffect(() => {
    if (!user) {
      setOrders([]);
      return;
    }
    try {
      const key = `${ORDERS_KEY_PREFIX}${user.email.toLowerCase()}`;
      const raw = localStorage.getItem(key);
      if (raw) {
        setOrders(JSON.parse(raw));
      } else if (user.id === DEMO_PARENT.id) {
        setOrders(DEFAULT_DEMO_ORDERS);
      } else {
        setOrders([]);
      }
    } catch {
      setOrders([]);
    }
  }, [user]);

  const persistUser = (nextUser: AuthUser | null) => {
    setUser(nextUser);
    try {
      if (nextUser) {
        localStorage.setItem(AUTH_USER_KEY, JSON.stringify(nextUser));
      } else {
        localStorage.removeItem(AUTH_USER_KEY);
      }
    } catch {
      // ignore storage errors
    }
  };

  const login = (rawEmail: string, password: string): { ok: boolean; message: string } => {
    const emailCheck = validateEmail(rawEmail);
    if (!emailCheck.valid) {
      return { ok: false, message: emailCheck.error || 'Please enter a valid email address.' };
    }
    const pwCheck = validatePassword(password, false);
    if (!pwCheck.valid) {
      return { ok: false, message: pwCheck.error || 'Please enter your password.' };
    }
    const email = rawEmail.trim().toLowerCase();

    const accounts = readAccounts();
    const found = accounts.find((acc) => acc.email.toLowerCase() === email);
    if (!found) {
      return {
        ok: false,
        message: 'No account found with this email. Switch to Create Account to sign up in seconds!',
      };
    }
    if (found.password !== password) {
      return { ok: false, message: 'Incorrect password. Please try again.' };
    }

    const sessionUser: AuthUser = {
      id: found.id,
      name: found.name,
      email: found.email,
      phone: found.phone,
      createdAt: found.createdAt,
    };
    persistUser(sessionUser);
    return { ok: true, message: `Welcome back, ${found.name.split(' ')[0]}!` };
  };

  const signup = (payload: {
    name: string;
    email: string;
    phone: string;
    password: string;
  }): { ok: boolean; message: string } => {
    const nameCheck = validateFullName(payload.name);
    if (!nameCheck.valid) return { ok: false, message: nameCheck.error || 'Enter your full name.' };

    const phoneCheck = validateIndianPhone(payload.phone);
    if (!phoneCheck.valid) {
      return { ok: false, message: phoneCheck.error || 'Enter a valid 10-digit mobile number.' };
    }

    const emailCheck = validateEmail(payload.email);
    if (!emailCheck.valid) {
      return { ok: false, message: emailCheck.error || 'Enter a valid email address.' };
    }

    const pwCheck = validatePassword(payload.password, true);
    if (!pwCheck.valid) {
      return { ok: false, message: pwCheck.error || 'Choose a stronger password.' };
    }

    const name = payload.name.trim();
    const email = payload.email.trim().toLowerCase();
    const phone = payload.phone.trim();
    const password = payload.password;

    const accounts = readAccounts();
    if (accounts.some((acc) => acc.email.toLowerCase() === email)) {
      return {
        ok: false,
        message: 'An account with this email already exists. Try signing in instead.',
      };
    }

    const newAcc: StoredAccount = {
      id: `user-${Date.now()}`,
      name,
      email,
      phone,
      password,
      createdAt: new Date().toISOString(),
    };
    writeAccounts([...accounts, newAcc]);

    const sessionUser: AuthUser = {
      id: newAcc.id,
      name: newAcc.name,
      email: newAcc.email,
      phone: newAcc.phone,
      createdAt: newAcc.createdAt,
    };
    persistUser(sessionUser);
    return { ok: true, message: `Welcome to Nutri Elan, ${name.split(' ')[0]}!` };
  };

  const loginDemoParent = () => {
    const accounts = readAccounts();
    if (!accounts.some((a) => a.email === DEMO_PARENT.email)) {
      writeAccounts([DEMO_PARENT, ...accounts]);
    }
    const sessionUser: AuthUser = {
      id: DEMO_PARENT.id,
      name: DEMO_PARENT.name,
      email: DEMO_PARENT.email,
      phone: DEMO_PARENT.phone,
      createdAt: DEMO_PARENT.createdAt,
    };
    persistUser(sessionUser);
  };

  const logout = () => {
    persistUser(null);
    setPendingCartAction(null);
    try {
      sessionStorage.removeItem(PENDING_CART_KEY);
    } catch {
      // ignore
    }
  };

  const requireLoginForCart = useCallback(
    (action: PendingCartAction) => {
      setPendingCartAction(action);
      try {
        sessionStorage.setItem(PENDING_CART_KEY, JSON.stringify(action));
      } catch {
        // ignore
      }
      const nextUrl =
        router.asPath && !router.asPath.startsWith('/login') ? router.asPath : '/shop';
      router.push(`/login?reason=cart&next=${encodeURIComponent(nextUrl)}`);
    },
    [router]
  );

  const consumePendingCartAction = useCallback((): PendingCartAction | null => {
    let action = pendingCartAction;
    if (!action) {
      try {
        const raw = sessionStorage.getItem(PENDING_CART_KEY);
        if (raw) action = JSON.parse(raw);
      } catch {
        action = null;
      }
    }
    setPendingCartAction(null);
    try {
      sessionStorage.removeItem(PENDING_CART_KEY);
    } catch {
      // ignore
    }
    return action;
  }, [pendingCartAction]);

  const clearPendingCartAction = useCallback(() => {
    setPendingCartAction(null);
    try {
      sessionStorage.removeItem(PENDING_CART_KEY);
    } catch {
      // ignore
    }
  }, []);

  const recordOrder = useCallback(
    (order: StoredOrder) => {
      if (!user) return;
      setOrders((prev) => {
        const next = [order, ...prev];
        try {
          localStorage.setItem(
            `${ORDERS_KEY_PREFIX}${user.email.toLowerCase()}`,
            JSON.stringify(next)
          );
        } catch {
          // ignore
        }
        return next;
      });
    },
    [user]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isAuthReady,
        pendingCartAction,
        orders,
        login,
        signup,
        loginDemoParent,
        logout,
        requireLoginForCart,
        consumePendingCartAction,
        clearPendingCartAction,
        recordOrder,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
};
