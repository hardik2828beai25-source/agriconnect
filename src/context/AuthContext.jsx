import { createContext, useContext, useEffect, useMemo, useState } from 'react';

// AuthContext holds the accounts and the currently logged-in user.
//
// IMPORTANT: AgriConnect has no backend, so accounts are kept in this
// browser's localStorage. Passwords are stored only as a SHA-256 hash, but
// this is still a DEMO — real security needs a server.

export const ROLES = ['Farmer', 'Buyer', 'Service Provider'];

const USERS_KEY = 'agri-users';
const SESSION_KEY = 'agri-session';

function read(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

async function hashPassword(password) {
  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

const normalizeEmail = (email) => email.trim().toLowerCase();
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => read(USERS_KEY, []));
  const [sessionId, setSessionId] = useState(() => read(SESSION_KEY, null));

  useEffect(() => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionId));
  }, [sessionId]);

  // profile is null when nobody is logged in.
  const profile = useMemo(() => {
    const user = users.find((u) => u.id === sessionId);
    return user ? { id: user.id, name: user.name, email: user.email, role: user.role } : null;
  }, [users, sessionId]);

  const register = async (email, password) => {
    const cleanEmail = normalizeEmail(email);
    if (users.some((u) => u.email === cleanEmail)) {
      return { ok: false, error: 'This email is already registered. Please login.' };
    }
    const user = {
      id: newId(),
      email: cleanEmail,
      passwordHash: await hashPassword(password),
      name: cleanEmail.split('@')[0], // can be changed later in Edit Profile
      role: 'Farmer',
    };
    setUsers((prev) => [...prev, user]);
    setSessionId(user.id);
    return { ok: true };
  };

  const login = async (email, password) => {
    const user = users.find((u) => u.email === normalizeEmail(email));
    if (!user) {
      return { ok: false, error: 'No account found with this email. Please register first.' };
    }
    if ((await hashPassword(password)) !== user.passwordHash) {
      return { ok: false, error: 'Incorrect password.' };
    }
    setSessionId(user.id);
    return { ok: true };
  };

  const logout = () => setSessionId(null);

  // Merge changed fields into the logged-in user's profile.
  // Returns { ok, error } so the form can show a problem (e.g. duplicate email).
  const updateProfile = (changes) => {
    if (!profile) return { ok: false, error: 'You are not logged in.' };
    let next = changes;
    if (changes.email) {
      const email = normalizeEmail(changes.email);
      if (users.some((u) => u.id !== profile.id && u.email === email)) {
        return { ok: false, error: 'That email is already registered.' };
      }
      next = { ...changes, email };
    }
    setUsers((prev) => prev.map((u) => (u.id === profile.id ? { ...u, ...next } : u)));
    return { ok: true };
  };

  return (
    <AuthContext.Provider value={{ profile, register, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside <AuthProvider>');
  return context;
}
