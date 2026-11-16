'use client';
import { useCallback, useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import s from '../admin.module.css';
import {
  asList,
  clearToken,
  getToken,
  login,
  request,
  saveToken,
  sessionFromToken,
  setUnauthorizedHandler,
} from '../lib/api';
import { DataContext, useData } from '../lib/dataContext';
import { Icon, Spinner, UIProvider } from './ui';
import Overview from './Overview';
import Vets from './Vets';
import Blogs from './Blogs';
import Users from './Users';
import Stores from './Stores';
import Services from './Services';

/* ------------------------------ data context ------------------------------ */
// key → loader. Each runs independently so one failing endpoint never blanks the dashboard.
const LOADERS = {
  vets: async (token) => {
    const [all, pending] = await Promise.allSettled([
      request('/veterinaires/admin/all', { token }),
      request('/veterinaires/admin/pending', { token }),
    ]);
    if (all.status === 'rejected' && pending.status === 'rejected') throw all.reason;
    // The pending list may or may not be included in /admin/all — merge by id to be safe.
    const map = new Map();
    [all, pending].forEach((r) => {
      if (r.status === 'fulfilled') asList(r.value).forEach((v) => map.set(v.id, { ...map.get(v.id), ...v }));
    });
    return [...map.values()];
  },
  blogs: async (token) => asList(await request('/blogs/admin', { token })),
  users: async (token) => asList(await request('/users', { token })),
  products: async (token) => asList(await request('/store/products', { token })),
  hotels: async (token) => asList(await request('/pet-hotel', { token })),
  salons: async (token) => asList(await request('/toilettage', { token })),
};

const byNewest = (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0);

function DataProvider({ session, children }) {
  const [state, setState] = useState(() =>
    Object.fromEntries(Object.keys(LOADERS).map((k) => [k, { data: [], loading: true, error: null, loaded: false }]))
  );

  const load = useCallback(
    async (keys) => {
      setState((st) => {
        const next = { ...st };
        keys.forEach((k) => (next[k] = { ...next[k], loading: true }));
        return next;
      });
      await Promise.all(
        keys.map(async (k) => {
          try {
            const data = (await LOADERS[k](session.token)).sort(byNewest);
            setState((st) => ({ ...st, [k]: { data, loading: false, error: null, loaded: true } }));
          } catch (e) {
            setState((st) => ({ ...st, [k]: { ...st[k], loading: false, error: e.message, loaded: true } }));
          }
        })
      );
    },
    [session.token]
  );

  useEffect(() => {
    load(Object.keys(LOADERS));
  }, [load]);

  const value = useMemo(
    () => ({
      ...state,
      token: session.token,
      reload: (...keys) => load(keys.length ? keys : Object.keys(LOADERS)),
      anyLoading: Object.values(state).some((x) => x.loading),
    }),
    [state, session.token, load]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

/* ------------------------------ navigation ------------------------------ */
const NAV = [
  { id: 'overview', label: 'Overview', icon: 'dashboard', View: Overview },
  { id: 'vets', label: 'Veterinarians', icon: 'vet', View: Vets },
  { id: 'blogs', label: 'Blog content', icon: 'blog', View: Blogs },
  { id: 'users', label: 'Users', icon: 'users', View: Users },
  { id: 'stores', label: 'Stores', icon: 'store', View: Stores },
  { id: 'services', label: 'Hotels & salons', icon: 'hotel', View: Services },
];

function useHashRoute() {
  const read = () => {
    const h = typeof window === 'undefined' ? '' : window.location.hash.replace('#', '');
    return NAV.some((n) => n.id === h) ? h : 'overview';
  };
  const [route, setRoute] = useState('overview');
  useEffect(() => {
    setRoute(read());
    const on = () => setRoute(read());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return [route, (id) => (window.location.hash = id)];
}

/* ------------------------------ shell ------------------------------ */
function Shell({ session, onLogout }) {
  const [route, go] = useHashRoute();
  const [open, setOpen] = useState(false);
  const data = useData();
  const current = NAV.find((n) => n.id === route) || NAV[0];

  const pendingVets = data.vets.data.filter((v) => !v.isApproved).length;
  const pendingBlogs = data.blogs.data.filter((b) => b.status === 'pending').length;
  const badges = { vets: pendingVets, blogs: pendingBlogs };

  useEffect(() => {
    setOpen(false);
    window.scrollTo?.(0, 0);
  }, [route]);

  return (
    <div className={s.shell}>
      <aside className={`${s.sidebar} ${open ? s.sidebarOpen : ''}`} aria-label="Main navigation">
        <div className={s.brand}>
          <Image src="/logo-vetop.png" alt="Vetop" width={84} height={58} priority />
          <span>Admin</span>
        </div>
        <nav>
          {NAV.map((n) => (
            <button
              key={n.id}
              className={`${s.navItem} ${route === n.id ? s.navActive : ''}`}
              aria-current={route === n.id ? 'page' : undefined}
              onClick={() => go(n.id)}
            >
              <Icon name={n.icon} />
              <span>{n.label}</span>
              {badges[n.id] > 0 && <em className={s.navBadge}>{badges[n.id]}</em>}
            </button>
          ))}
        </nav>
        <div className={s.sideFoot}>
          <a href="/" target="_blank" rel="noreferrer" className={s.navItem}>
            <Icon name="external" />
            <span>View website</span>
          </a>
          <button className={s.navItem} onClick={onLogout}>
            <Icon name="logout" />
            <span>Sign out</span>
          </button>
        </div>
      </aside>
      {open && <div className={s.scrim} onClick={() => setOpen(false)} />}

      <div className={s.main}>
        <header className={s.topbar}>
          <button className={`${s.iconBtn} ${s.menuBtn}`} onClick={() => setOpen(true)} aria-label="Open menu">
            <Icon name="menu" size={22} />
          </button>
          <h2 className={s.topTitle}>{current.label}</h2>
          <div className={s.topRight}>
            <button
              className={s.iconBtn}
              onClick={() => data.reload()}
              disabled={data.anyLoading}
              aria-label="Refresh all data"
              title="Refresh all data"
            >
              <span className={data.anyLoading ? s.spin : ''}>
                <Icon name="refresh" />
              </span>
            </button>
            <div className={s.me}>
              <span className={s.meDot}>{(session.email || 'A')[0].toUpperCase()}</span>
              <span className={s.meEmail}>{session.email}</span>
            </div>
          </div>
        </header>

        <main className={s.content}>
          <current.View go={go} />
        </main>
      </div>
    </div>
  );
}

/* ------------------------------ login ------------------------------ */
function LoginScreen({ onLogin, notice }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      onLogin(await login(email.trim(), password));
    } catch (err) {
      setError(err.status === 401 ? 'Incorrect email or password.' : err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={s.loginPage}>
      <form className={s.loginCard} onSubmit={submit}>
        <Image src="/logo-vetop.png" alt="Vetop" width={110} height={76} priority />
        <h1>Admin sign in</h1>
        <p>Manage veterinarians, blog content, stores and more.</p>
        {(notice || error) && (
          <div className={s.errorNote} role="alert">
            <Icon name="alert" />
            <span>{error || notice}</span>
          </div>
        )}
        <label className={s.field}>
          <span>Email</span>
          <input type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label className={s.field}>
          <span>Password</span>
          <input
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        <button className={s.btnPrimary} disabled={busy} type="submit">
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
        <a className={s.backLink} href="/">
          ← Back to website
        </a>
      </form>
    </div>
  );
}

/* ------------------------------ root ------------------------------ */
export default function AdminApp() {
  const [session, setSession] = useState(null);
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState('');

  const logout = useCallback((msg = '') => {
    clearToken();
    setSession(null);
    setNotice(typeof msg === 'string' ? msg : '');
  }, []);

  useEffect(() => {
    const t = getToken();
    const sess = t && sessionFromToken(t);
    if (sess) setSession(sess);
    else if (t) clearToken();
    setReady(true);
    setUnauthorizedHandler(() => logout('Your session expired. Please sign in again.'));
  }, [logout]);

  // Auto sign-out when the token expires.
  useEffect(() => {
    if (!session?.exp) return;
    const ms = session.exp * 1000 - Date.now();
    if (ms <= 0) return logout('Your session expired. Please sign in again.');
    const id = setTimeout(() => logout('Your session expired. Please sign in again.'), Math.min(ms, 2 ** 31 - 1));
    return () => clearTimeout(id);
  }, [session, logout]);

  return (
    <div className={s.root} dir="ltr">
      {!ready ? (
        <Spinner />
      ) : !session ? (
        <LoginScreen
          notice={notice}
          onLogin={(sess) => {
            saveToken(sess.token);
            setNotice('');
            setSession(sess);
          }}
        />
      ) : (
        <UIProvider>
          <DataProvider session={session}>
            <Shell session={session} onLogout={() => logout()} />
          </DataProvider>
        </UIProvider>
      )}
    </div>
  );
}
