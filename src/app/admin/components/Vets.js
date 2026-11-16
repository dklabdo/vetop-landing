'use client';
import { useMemo, useState } from 'react';
import s from '../admin.module.css';
import { useData } from '../lib/dataContext';
import { fmtDate, prettySpecialty, request } from '../lib/api';
import {
  Avatar, Badge, Empty, ErrorNote, Icon, Modal, PageHeader, Pager, SearchBox, Spinner, Tabs, usePager, useUI,
} from './ui';

const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

function statusOf(v) {
  if (!v.isApproved) return { tone: 'amber', label: 'Pending' };
  if (v.user && v.user.isActive === false) return { tone: 'gray', label: 'Deactivated' };
  return { tone: 'green', label: 'Approved' };
}

function Field({ label, children }) {
  return (
    <div className={s.detailRow}>
      <dt>{label}</dt>
      <dd>{children || '—'}</dd>
    </div>
  );
}

function VetDetail({ vet, busy, onApprove, onReject, onRemove, onClose }) {
  const st = statusOf(vet);
  const pending = !vet.isApproved;
  const em = vet.emergencyServices;
  const checks = [
    ['License number provided', !!vet.licenseNumber],
    ['Clinic name & address provided', !!vet.clinicName && !!vet.clinicAddress],
    ['Phone number provided', !!vet.phone],
    ['Professional bio provided', !!vet.bio],
    ['Specializations listed', Array.isArray(vet.specialization) && vet.specialization.length > 0],
    ['Profile marked complete', !!vet.isCompleted],
  ];
  const lat = Number(vet.latitude);
  const lon = Number(vet.longitude);

  return (
    <Modal
      drawer
      title={pending ? 'Review application' : 'Veterinarian profile'}
      onClose={onClose}
      footer={
        pending ? (
          <>
            <button className={s.btnDanger} disabled={busy} onClick={onReject}>
              <Icon name="x" size={16} /> Reject
            </button>
            <button className={s.btnPrimary} disabled={busy} onClick={onApprove}>
              <Icon name="check" size={16} /> Approve
            </button>
          </>
        ) : (
          <button className={s.btnDanger} disabled={busy} onClick={onRemove}>
            <Icon name="trash" size={16} /> Deactivate vet
          </button>
        )
      }
    >
      <div className={s.profileHead}>
        <Avatar src={vet.photoUrl} name={vet.user?.fullName} size={64} />
        <div>
          <h3>{vet.user?.fullName || 'Unnamed applicant'}</h3>
          <p>{vet.user?.email}</p>
          <Badge tone={st.tone}>{st.label}</Badge>
        </div>
      </div>

      {pending && (
        <div className={s.checklist}>
          <h4>Application checklist</h4>
          <ul>
            {checks.map(([label, ok]) => (
              <li key={label} className={ok ? s.ok : s.missing}>
                <Icon name={ok ? 'check' : 'alert'} size={15} /> {label}
              </li>
            ))}
          </ul>
        </div>
      )}

      <h4 className={s.sectionLabel}>Credentials</h4>
      <dl className={s.details}>
        <Field label="License number">{vet.licenseNumber}</Field>
        <Field label="Experience">{vet.yearsOfExperience != null && `${vet.yearsOfExperience} years`}</Field>
        <Field label="Specializations">
          <span className={s.chips}>
            {(vet.specialization || []).map((x) => (
              <Badge key={x} tone="teal">{prettySpecialty(x)}</Badge>
            ))}
          </span>
        </Field>
        <Field label="Languages">{(vet.languages || []).join(', ')}</Field>
        <Field label="Applied on">{fmtDate(vet.createdAt, true)}</Field>
      </dl>

      <h4 className={s.sectionLabel}>Clinic</h4>
      <dl className={s.details}>
        <Field label="Clinic name">{vet.clinicName}</Field>
        <Field label="Address">{vet.clinicAddress}</Field>
        <Field label="Phone">{vet.phone}</Field>
        <Field label="Consultation fee">{vet.consultationFee}</Field>
        <Field label="Location">
          {Number.isFinite(lat) && Number.isFinite(lon) && vet.latitude != null && (
            <a href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=15/${lat}/${lon}`} target="_blank" rel="noreferrer">
              {lat.toFixed(4)}, {lon.toFixed(4)} ↗
            </a>
          )}
        </Field>
        {em?.hasEmergencyService && (
          <Field label="Emergency service">
            {em.emergencyAvailability} · {em.emergencyFee} · {em.emergencyContact}
          </Field>
        )}
      </dl>

      {vet.bio && (
        <>
          <h4 className={s.sectionLabel}>About</h4>
          <p className={s.bio}>{vet.bio}</p>
        </>
      )}

      {vet.workingHours && Object.keys(vet.workingHours).length > 0 && (
        <>
          <h4 className={s.sectionLabel}>Working hours</h4>
          <dl className={s.details}>
            {DAYS.filter((d) => vet.workingHours[d]).map((d) => (
              <Field key={d} label={d[0].toUpperCase() + d.slice(1)}>{vet.workingHours[d]}</Field>
            ))}
          </dl>
        </>
      )}

      {(vet.doctors?.length > 0 || vet.assistants?.length > 0) && (
        <>
          <h4 className={s.sectionLabel}>Team</h4>
          <ul className={s.teamList}>
            {(vet.doctors || []).map((d, i) => (
              <li key={'d' + i}><b>{d.name}</b><span>{d.specialty || 'Doctor'}</span></li>
            ))}
            {(vet.assistants || []).map((d, i) => (
              <li key={'a' + i}><b>{d.name}</b><span>{d.role || 'Assistant'}</span></li>
            ))}
          </ul>
        </>
      )}
    </Modal>
  );
}

function CreateVetModal({ onClose, onCreated }) {
  const { token } = useData();
  const { toast } = useUI();
  const [form, setForm] = useState({ fullName: '', email: '', password: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await request('/veterinaires', { method: 'POST', body: form, token });
      toast('Vet account created.');
      onCreated();
      onClose();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <Modal title="Create vet account" onClose={onClose}>
      <form onSubmit={submit} className={s.form}>
        <p className={s.hint}>
          Creates a vet login directly. The vet completes their clinic profile after the first sign-in.
        </p>
        {error && <ErrorNote>{error}</ErrorNote>}
        <label className={s.field}><span>Full name</span><input required value={form.fullName} onChange={set('fullName')} placeholder="Dr. Karim Boumediene" /></label>
        <label className={s.field}><span>Email</span><input required type="email" value={form.email} onChange={set('email')} /></label>
        <label className={s.field}><span>Temporary password</span><input required type="password" minLength={8} autoComplete="new-password" value={form.password} onChange={set('password')} /></label>
        <div className={s.formActions}>
          <button type="button" className={s.btnGhost} onClick={onClose}>Cancel</button>
          <button className={s.btnPrimary} disabled={busy}>{busy ? 'Creating…' : 'Create account'}</button>
        </div>
      </form>
    </Modal>
  );
}

export default function Vets() {
  const { vets, token, reload } = useData();
  const { toast, confirm } = useUI();
  const [tab, setTab] = useState('pending');
  const [q, setQ] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [creating, setCreating] = useState(false);
  const [busy, setBusy] = useState(false);

  const counts = useMemo(
    () => ({
      pending: vets.data.filter((v) => !v.isApproved).length,
      approved: vets.data.filter((v) => v.isApproved).length,
      all: vets.data.length,
    }),
    [vets.data]
  );

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return vets.data.filter((v) => {
      if (tab === 'pending' && v.isApproved) return false;
      if (tab === 'approved' && !v.isApproved) return false;
      if (!needle) return true;
      return [v.user?.fullName, v.user?.email, v.clinicName, v.licenseNumber, v.phone]
        .filter(Boolean)
        .some((x) => String(x).toLowerCase().includes(needle));
    });
  }, [vets.data, tab, q]);

  const pager = usePager(rows, 10);
  const selected = vets.data.find((v) => v.id === selectedId) || null;

  async function act(fn, success) {
    setBusy(true);
    try {
      await fn();
      toast(success);
      setSelectedId(null);
      await reload('vets', 'users');
    } catch (e) {
      toast(e.message, 'error');
    } finally {
      setBusy(false);
    }
  }

  const name = (v) => v.user?.fullName || 'this applicant';

  const approve = async (v) => {
    const ok = await confirm({
      title: 'Approve veterinarian?',
      message: `${name(v)} will become visible to pet owners and can start receiving bookings.`,
      confirmLabel: 'Approve',
    });
    if (ok) act(() => request(`/veterinaires/admin/${v.id}/approve`, { method: 'PATCH', token }), `${name(v)} approved.`);
  };

  const reject = async (v) => {
    const ok = await confirm({
      title: 'Reject application?',
      message: `This rejects and permanently removes the pending profile of ${name(v)}. This cannot be undone.`,
      confirmLabel: 'Reject & remove',
      tone: 'danger',
    });
    if (ok) act(() => request(`/veterinaires/admin/${v.id}/reject`, { method: 'DELETE', token }), 'Application rejected.');
  };

  const remove = async (v) => {
    const ok = await confirm({
      title: 'Deactivate veterinarian?',
      message: `${name(v)} will be removed from the public vet list.`,
      confirmLabel: 'Deactivate',
      tone: 'danger',
    });
    if (ok) act(() => request(`/veterinaires/admin/${v.id}`, { method: 'DELETE', token }), 'Veterinarian deactivated.');
  };

  return (
    <>
      <PageHeader title="Veterinarians" subtitle="Review applications and manage approved veterinarians.">
        <button className={s.btnPrimary} onClick={() => setCreating(true)}>
          <Icon name="plus" size={16} /> Add vet
        </button>
      </PageHeader>

      {vets.error && <ErrorNote>{vets.error}</ErrorNote>}

      <div className={s.toolbar}>
        <Tabs
          value={tab}
          onChange={setTab}
          items={[
            { value: 'pending', label: 'Pending', count: counts.pending },
            { value: 'approved', label: 'Approved', count: counts.approved },
            { value: 'all', label: 'All', count: counts.all },
          ]}
        />
        <SearchBox value={q} onChange={setQ} placeholder="Search name, clinic, license…" />
      </div>

      {vets.loading && !vets.loaded ? (
        <Spinner />
      ) : rows.length === 0 ? (
        <div className={s.panel}>
          <Empty
            icon={tab === 'pending' ? 'check' : 'vet'}
            title={tab === 'pending' ? 'No pending applications' : 'No veterinarians found'}
            hint={q ? 'Try a different search.' : undefined}
          />
        </div>
      ) : (
        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead>
              <tr>
                <th>Veterinarian</th>
                <th>Clinic</th>
                <th>License</th>
                <th>Experience</th>
                <th>Applied</th>
                <th>Status</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {pager.slice.map((v) => {
                const st = statusOf(v);
                return (
                  <tr key={v.id}>
                    <td data-label="Veterinarian">
                      <div className={s.cellUser}>
                        <Avatar src={v.photoUrl} name={v.user?.fullName} />
                        <span>
                          <b>{v.user?.fullName || '—'}</b>
                          <small>{v.user?.email}</small>
                        </span>
                      </div>
                    </td>
                    <td data-label="Clinic">{v.clinicName || '—'}</td>
                    <td data-label="License">{v.licenseNumber || '—'}</td>
                    <td data-label="Experience">{v.yearsOfExperience != null ? `${v.yearsOfExperience} yrs` : '—'}</td>
                    <td data-label="Applied">{fmtDate(v.createdAt)}</td>
                    <td data-label="Status">
                      <Badge tone={st.tone}>{st.label}</Badge>
                    </td>
                    <td className={s.actions}>
                      {!v.isApproved && (
                        <button className={s.btnSmallOk} disabled={busy} onClick={() => approve(v)} title="Approve">
                          <Icon name="check" size={15} /> <span>Approve</span>
                        </button>
                      )}
                      <button className={s.btnGhost} onClick={() => setSelectedId(v.id)}>
                        <Icon name="eye" size={15} /> <span>{v.isApproved ? 'View' : 'Review'}</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <Pager pager={pager} />
        </div>
      )}

      {selected && (
        <VetDetail
          vet={selected}
          busy={busy}
          onClose={() => setSelectedId(null)}
          onApprove={() => approve(selected)}
          onReject={() => reject(selected)}
          onRemove={() => remove(selected)}
        />
      )}
      {creating && <CreateVetModal onClose={() => setCreating(false)} onCreated={() => reload('vets', 'users')} />}
    </>
  );
}
