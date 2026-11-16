'use client';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import s from '../admin.module.css';
import { initials } from '../lib/api';

/* ------------------------------ icons ------------------------------ */
const PATHS = {
  dashboard: <><rect x="3" y="3" width="7" height="9" rx="1.5" /><rect x="14" y="3" width="7" height="5" rx="1.5" /><rect x="14" y="12" width="7" height="9" rx="1.5" /><rect x="3" y="16" width="7" height="5" rx="1.5" /></>,
  vet: <><path d="M12 21s-7-4.5-9-9.5C1.7 7.5 4 4 7.5 4c1.9 0 3.3 1 4.5 2.5C13.200 5 14.600 4 16.500 4 20 4 22.300 7.500 21 11.500 19 16.500 12 21 12 21z" /><path d="M12 9v5M9.500 11.500h5" /></>,
  blog: <><path d="M4 4h12a2 2 0 0 1 2 2v14H6a2 2 0 0 1-2-2V4z" /><path d="M18 8h2v10a2 2 0 0 1-2 2M8 9h6M8 13h6M8 17h3" /></>,
  users: <><circle cx="9" cy="8" r="3.500" /><path d="M2.500 20c0-3.500 3-6 6.500-6s6.500 2.500 6.500 6" /><path d="M16 4.500a3.500 3.500 0 0 1 0 7M18 14.200c2 .7 3.500 2.600 3.500 5.800" /></>,
  store: <><path d="M3 9l1.500-5h15L21 9" /><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M5 12v8h14v-8" /><path d="M10 20v-5h4v5" /></>,
  hotel: <><path d="M3 20V7a1 1 0 0 1 1-1h7v14M11 11h9a1 1 0 0 1 1 1v8M3 20h18" /><path d="M6.500 10h2M6.500 14h2M15 15h2" /></>,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.500-3.500" /></>,
  refresh: <><path d="M20 11a8 8 0 0 0-14.500-4M4 5v4h4" /><path d="M4 13a8 8 0 0 0 14.500 4M20 19v-4h-4" /></>,
  check: <path d="M5 12.500l4.500 4.500L19 7.500" />,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  trash: <><path d="M4 7h16M10 11v6M14 11v6" /><path d="M6 7l1 13h10l1-13M9 7V4h6v3" /></>,
  eye: <><path d="M2 12s3.500-7 10-7 10 7 10 7-3.500 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
  logout: <><path d="M9 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h4M16 8l4 4-4 4M20 12H9" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  external: <><path d="M14 4h6v6M20 4l-9 9" /><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  alert: <><path d="M10.300 3.900L1.800 18a2 2 0 0 0 1.700 3h17a2 2 0 0 0 1.700-3L13.700 3.900a2 2 0 0 0-3.400 0z" /><path d="M12 9v4M12 17h.01" /></>,
  box: <><path d="M21 8l-9-5-9 5v8l9 5 9-5V8z" /><path d="M3 8l9 5 9-5M12 13v8" /></>,
  paw: <><circle cx="6" cy="10" r="2" /><circle cx="10" cy="6" r="2" /><circle cx="14" cy="6" r="2" /><circle cx="18" cy="10" r="2" /><path d="M12 12c-3 0-6 3-6 5.500C6 19.500 8 20 10 20c1 0 1.500-.3 2-.3s1 .3 2 .3c2 0 4-.5 4-2.500 0-2.500-3-5.500-6-5.500z" /></>,
};

export function Icon({ name, size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name]}
    </svg>
  );
}

/* ------------------------------ small atoms ------------------------------ */
export function Badge({ tone = 'gray', children }) {
  return <span className={`${s.badge} ${s['tone_' + tone]}`}>{children}</span>;
}

export function Avatar({ src, name, size = 40 }) {
  const [failed, setFailed] = useState(false);
  const style = { width: size, height: size, fontSize: size * 0.38 };
  if (src && !failed) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className={s.avatar} style={style} src={src} alt="" onError={() => setFailed(true)} />;
  }
  return (
    <span className={`${s.avatar} ${s.avatarFallback}`} style={style} aria-hidden="true">
      {initials(name)}
    </span>
  );
}

export function Spinner({ label = 'Loading…' }) {
  return (
    <div className={s.center} role="status">
      <span className={s.spinner} />
      <span>{label}</span>
    </div>
  );
}

export function Empty({ icon = 'box', title, hint }) {
  return (
    <div className={s.empty}>
      <Icon name={icon} size={34} />
      <strong>{title}</strong>
      {hint && <span>{hint}</span>}
    </div>
  );
}

export function ErrorNote({ children }) {
  return (
    <div className={s.errorNote} role="alert">
      <Icon name="alert" />
      <span>{children}</span>
    </div>
  );
}

export function PageHeader({ title, subtitle, children }) {
  return (
    <div className={s.pageHeader}>
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {children && <div className={s.pageActions}>{children}</div>}
    </div>
  );
}

export function SearchBox({ value, onChange, placeholder = 'Search…' }) {
  return (
    <label className={s.search}>
      <Icon name="search" size={16} />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
    </label>
  );
}

export function Tabs({ value, onChange, items }) {
  return (
    <div className={s.tabs} role="tablist">
      {items.map((it) => (
        <button
          key={it.value}
          role="tab"
          aria-selected={value === it.value}
          className={value === it.value ? s.tabActive : ''}
          onClick={() => onChange(it.value)}
        >
          {it.label}
          {it.count !== undefined && <span className={s.tabCount}>{it.count}</span>}
        </button>
      ))}
    </div>
  );
}

export function usePager(items, size = 10) {
  const [page, setPage] = useState(1);
  const pages = Math.max(1, Math.ceil(items.length / size));
  const current = Math.min(page, pages);
  useEffect(() => {
    if (page > pages) setPage(pages);
  }, [page, pages]);
  return {
    page: current,
    pages,
    setPage,
    slice: items.slice((current - 1) * size, current * size),
    total: items.length,
    size,
  };
}

export function Pager({ pager }) {
  if (pager.pages <= 1) return null;
  const from = (pager.page - 1) * pager.size + 1;
  const to = Math.min(pager.total, pager.page * pager.size);
  return (
    <div className={s.pager}>
      <span>
        {from}–{to} of {pager.total}
      </span>
      <div>
        <button className={s.btnGhost} disabled={pager.page <= 1} onClick={() => pager.setPage(pager.page - 1)}>
          Previous
        </button>
        <span className={s.pageNum}>
          {pager.page} / {pager.pages}
        </span>
        <button className={s.btnGhost} disabled={pager.page >= pager.pages} onClick={() => pager.setPage(pager.page + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}

/* ------------------------------ modal / drawer ------------------------------ */
const modalStack = [];

export function Modal({ title, onClose, children, footer, drawer = false, wide = false }) {
  const ref = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const prev = document.activeElement;
    const token = {};
    modalStack.push(token);
    const onKey = (e) => {
      // only the topmost dialog reacts to Escape
      if (e.key === 'Escape' && modalStack[modalStack.length - 1] === token) closeRef.current();
    };
    document.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (!ref.current?.contains(document.activeElement)) ref.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      modalStack.splice(modalStack.indexOf(token), 1);
      if (!modalStack.length) document.body.style.overflow = overflow;
      prev?.focus?.();
    };
  }, []);

  return (
    <div className={s.overlay} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`${s.modal} ${drawer ? s.drawer : ''} ${wide ? s.modalWide : ''}`}
      >
        <header className={s.modalHead}>
          <h2>{title}</h2>
          <button className={s.iconBtn} onClick={onClose} aria-label="Close">
            <Icon name="close" />
          </button>
        </header>
        <div className={s.modalBody}>{children}</div>
        {footer && <footer className={s.modalFoot}>{footer}</footer>}
      </div>
    </div>
  );
}

/* ------------------------------ toast + confirm ------------------------------ */
const UIContext = createContext(null);
export const useUI = () => useContext(UIContext);

export function UIProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const [dialog, setDialog] = useState(null);
  const [reason, setReason] = useState('');
  const idRef = useRef(0);

  const toast = useCallback((message, tone = 'success') => {
    const id = ++idRef.current;
    setToasts((t) => [...t, { id, message, tone }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4500);
  }, []);

  /** confirm({title, message, confirmLabel, tone, input}) → true | reason string | false */
  const confirm = useCallback(
    (opts) =>
      new Promise((resolve) => {
        setReason('');
        setDialog({ ...opts, resolve });
      }),
    []
  );

  const close = (result) => {
    dialog?.resolve(result);
    setDialog(null);
  };

  const needsReason = dialog?.input && !reason.trim();

  return (
    <UIContext.Provider value={{ toast, confirm }}>
      {children}

      {dialog && (
        <Modal
          title={dialog.title}
          onClose={() => close(false)}
          footer={
            <>
              <button className={s.btnGhost} onClick={() => close(false)}>
                Cancel
              </button>
              <button
                className={dialog.tone === 'danger' ? s.btnDanger : s.btnPrimary}
                disabled={needsReason}
                onClick={() => close(dialog.input ? reason.trim() : true)}
              >
                {dialog.confirmLabel || 'Confirm'}
              </button>
            </>
          }
        >
          <p className={s.confirmText}>{dialog.message}</p>
          {dialog.input && (
            <label className={s.field}>
              <span>{dialog.input}</span>
              <textarea
                rows={4}
                value={reason}
                autoFocus
                onChange={(e) => setReason(e.target.value)}
                placeholder="Visible to the author…"
              />
            </label>
          )}
        </Modal>
      )}

      <div className={s.toasts} aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`${s.toast} ${s['toast_' + t.tone]}`}>
            <Icon name={t.tone === 'error' ? 'alert' : 'check'} size={16} />
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </UIContext.Provider>
  );
}

/* ------------------------------ charts (dependency-free SVG/CSS) ------------------------------ */
export function Donut({ parts, size = 150, centerLabel }) {
  const total = parts.reduce((a, p) => a + p.value, 0);
  const r = 52;
  const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <div className={s.donutWrap}>
      <svg width={size} height={size} viewBox="0 0 140 140" role="img" aria-label={`${centerLabel}: ${total}`}>
        <circle cx="70" cy="70" r={r} fill="none" stroke="var(--track)" strokeWidth="16" />
        {total > 0 &&
          parts
            .filter((p) => p.value > 0)
            .map((p) => {
              const len = (p.value / total) * c;
              const el = (
                <circle
                  key={p.label}
                  cx="70"
                  cy="70"
                  r={r}
                  fill="none"
                  stroke={p.color}
                  strokeWidth="16"
                  strokeDasharray={`${len} ${c - len}`}
                  strokeDashoffset={-offset}
                  transform="rotate(-90 70 70)"
                />
              );
              offset += len;
              return el;
            })}
        <text x="70" y="68" textAnchor="middle" className={s.donutNum}>
          {total}
        </text>
        <text x="70" y="86" textAnchor="middle" className={s.donutLbl}>
          {centerLabel}
        </text>
      </svg>
      <ul className={s.legend}>
        {parts.map((p) => (
          <li key={p.label}>
            <i style={{ background: p.color }} />
            <span>{p.label}</span>
            <b>{p.value}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Bars({ data, color = 'var(--teal)' }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <ul className={s.hbars}>
      {data.map((d) => (
        <li key={d.label}>
          <span className={s.hbarLabel}>{d.label}</span>
          <span className={s.hbarTrack}>
            <span style={{ width: `${(d.value / max) * 100}%`, background: d.color || color }} />
          </span>
          <b>{d.value}</b>
        </li>
      ))}
    </ul>
  );
}

export function Columns({ data }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <div className={s.cols} role="img" aria-label="Monthly sign-ups">
      {data.map((d) => (
        <div key={d.label} className={s.col}>
          <b>{d.value}</b>
          <span className={s.colBar} style={{ height: `${Math.max(4, (d.value / max) * 100)}%` }} />
          <small>{d.label}</small>
        </div>
      ))}
    </div>
  );
}
