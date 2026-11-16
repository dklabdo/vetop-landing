'use client';
import { useMemo, useState } from 'react';
import s from '../admin.module.css';
import { useData } from '../lib/dataContext';
import { fmtDate, request } from '../lib/api';
import { Avatar, Badge, Empty, ErrorNote, Icon, Modal, PageHeader, Pager, SearchBox, Spinner, usePager, useUI } from './ui';

const ROLE_TONE = { admin: 'purple', vet: 'green', store: 'blue', hotel_owner: 'amber', user: 'gray' };
const BASE_ROLES = ['user', 'vet', 'store', 'admin'];

function CreateUserModal({ roles, onClose, onCreated }) {
  const { token } = useData();
  const { toast } = useUI();
  const [form, setForm] = useState({ fullName: '', email: '', password: '', role: 'user' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await request('/users', { method: 'POST', body: { ...form, isActive: true }, token });
      toast('User created.');
      onCreated();
      onClose();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <Modal title="Create user" onClose={onClose}>
      <form onSubmit={submit} className={s.form}>
        {error && <ErrorNote>{error}</ErrorNote>}
        <label className={s.field}><span>Full name</span><input required value={form.fullName} onChange={set('fullName')} /></label>
        <label className={s.field}><span>Email</span><input required type="email" value={form.email} onChange={set('email')} /></label>
        <label className={s.field}><span>Password</span><input required type="password" minLength={8} autoComplete="new-password" value={form.password} onChange={set('password')} /></label>
        <label className={s.field}>
          <span>Role</span>
          <select value={form.role} onChange={set('role')}>
            {roles.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </label>
        <div className={s.formActions}>
          <button type="button" className={s.btnGhost} onClick={onClose}>Cancel</button>
          <button className={s.btnPrimary} disabled={busy}>{busy ? 'Creating…' : 'Create user'}</button>
        </div>
      </form>
    </Modal>
  );
}

export default function Users() {
  const { users, token, reload } = useData();
  const { toast, confirm } = useUI();
  const [q, setQ] = useState('');
  const [role, setRole] = useState('all');
  const [creating, setCreating] = useState(false);
  const [busyId, setBusyId] = useState(null);

  const roles = useMemo(() => [...new Set([...BASE_ROLES, ...users.data.map((u) => u.role).filter(Boolean)])], [users.data]);

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return users.data.filter((u) => {
      if (role !== 'all' && u.role !== role) return false;
      if (!needle) return true;
      return [u.fullName, u.email, u.phoneNumber, u.location].filter(Boolean).some((x) => String(x).toLowerCase().includes(needle));
    });
  }, [users.data, q, role]);

  const pager = usePager(rows, 12);

  async function run(u, fn, msg) {
    setBusyId(u.id);
    try {
      await fn();
      toast(msg);
      await reload('users');
    } catch (e) {
      toast(e.message, 'error');
    } finally {
      setBusyId(null);
    }
  }

  const toggle = async (u) => {
    const next = u.isActive === false;
    const ok = await confirm({
      title: next ? 'Reactivate account?' : 'Suspend account?',
      message: next ? `${u.fullName} will be able to sign in again.` : `${u.fullName} will no longer be able to sign in.`,
      confirmLabel: next ? 'Reactivate' : 'Suspend',
      tone: next ? undefined : 'danger',
    });
    if (ok) run(u, () => request(`/users/${u.id}`, { method: 'PATCH', body: { isActive: next }, token }), next ? 'Account reactivated.' : 'Account suspended.');
  };

  const remove = async (u) => {
    const ok = await confirm({
      title: 'Delete user?',
      message: `${u.fullName} (${u.email}) and their data will be permanently deleted.`,
      confirmLabel: 'Delete user',
      tone: 'danger',
    });
    if (ok) run(u, () => request(`/users/${u.id}`, { method: 'DELETE', token }), 'User deleted.');
  };

  return (
    <>
      <PageHeader title="Users" subtitle="All accounts on the platform.">
        <button className={s.btnPrimary} onClick={() => setCreating(true)}>
          <Icon name="plus" size={16} /> Add user
        </button>
      </PageHeader>
      {users.error && <ErrorNote>{users.error}</ErrorNote>}

      <div className={s.toolbar}>
        <select className={s.select} value={role} onChange={(e) => setRole(e.target.value)} aria-label="Filter by role">
          <option value="all">All roles ({users.data.length})</option>
          {roles.map((r) => (
            <option key={r} value={r}>{r} ({users.data.filter((u) => u.role === r).length})</option>
          ))}
        </select>
        <SearchBox value={q} onChange={setQ} placeholder="Search name, email, phone…" />
      </div>

      {users.loading && !users.loaded ? (
        <Spinner />
      ) : rows.length === 0 ? (
        <div className={s.panel}><Empty icon="users" title="No users found" /></div>
      ) : (
        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead>
              <tr><th>User</th><th>Role</th><th>Phone</th><th>Joined</th><th>Last login</th><th>Status</th><th aria-label="Actions" /></tr>
            </thead>
            <tbody>
              {pager.slice.map((u) => (
                <tr key={u.id}>
                  <td data-label="User">
                    <div className={s.cellUser}>
                      <Avatar src={u.avatarUrl} name={u.fullName} />
                      <span><b>{u.fullName}</b><small>{u.email}</small></span>
                    </div>
                  </td>
                  <td data-label="Role"><Badge tone={ROLE_TONE[u.role] || 'gray'}>{u.role}</Badge></td>
                  <td data-label="Phone">{u.phoneNumber || '—'}</td>
                  <td data-label="Joined">{fmtDate(u.createdAt)}</td>
                  <td data-label="Last login">{fmtDate(u.lastLogin)}</td>
                  <td data-label="Status">
                    <Badge tone={u.isActive === false ? 'red' : 'green'}>{u.isActive === false ? 'Suspended' : 'Active'}</Badge>
                  </td>
                  <td className={s.actions}>
                    <button className={s.btnGhost} disabled={busyId === u.id} onClick={() => toggle(u)}>
                      {u.isActive === false ? 'Reactivate' : 'Suspend'}
                    </button>
                    <button className={s.iconBtnDanger} disabled={busyId === u.id} onClick={() => remove(u)} aria-label={`Delete ${u.fullName}`} title="Delete">
                      <Icon name="trash" size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Pager pager={pager} />
        </div>
      )}

      {creating && <CreateUserModal roles={roles} onClose={() => setCreating(false)} onCreated={() => reload('users')} />}
    </>
  );
}
