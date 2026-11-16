'use client';
import { useState } from 'react';
import s from '../admin.module.css';
import { useData } from '../lib/dataContext';
import { fmtMoney, request } from '../lib/api';
import { Badge, Empty, ErrorNote, Icon, Modal, PageHeader, Spinner, Tabs, useUI } from './ui';

const EMPTY = {
  name: '', description: '', address: '', city: '', phone: '', email: '', password: '',
  latitude: '', longitude: '', pricePerNight: '', capacity: '', acceptedPetTypes: 'dog, cat', amenities: '',
};

const list = (v) => v.split(',').map((x) => x.trim()).filter(Boolean);

function CreateHotelModal({ onClose, onCreated }) {
  const { token } = useData();
  const { toast } = useUI();
  const [f, setF] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const body = {
        name: f.name,
        description: f.description,
        address: f.address,
        city: f.city,
        phone: f.phone,
        email: f.email,
        password: f.password,
        pricePerNight: String(f.pricePerNight),
        capacity: Number(f.capacity),
        acceptedPetTypes: list(f.acceptedPetTypes),
        amenities: list(f.amenities),
        isAvailable: true,
      };
      if (f.latitude !== '') body.latitude = Number(f.latitude);
      if (f.longitude !== '') body.longitude = Number(f.longitude);
      await request('/pet-hotel/admin', { method: 'POST', body, token });
      toast('Pet hotel created with an owner account.');
      onCreated();
      onClose();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <Modal title="Create pet hotel" onClose={onClose} wide>
      <form onSubmit={submit} className={s.form}>
        <p className={s.hint}>An owner account is created automatically using the email and password below.</p>
        {error && <ErrorNote>{error}</ErrorNote>}
        <div className={s.formGrid}>
          <label className={s.field}><span>Hotel name</span><input required value={f.name} onChange={set('name')} /></label>
          <label className={s.field}><span>City</span><input required value={f.city} onChange={set('city')} /></label>
          <label className={`${s.field} ${s.full}`}><span>Description</span><textarea rows={3} required value={f.description} onChange={set('description')} /></label>
          <label className={`${s.field} ${s.full}`}><span>Address</span><input required value={f.address} onChange={set('address')} /></label>
          <label className={s.field}><span>Phone</span><input required value={f.phone} onChange={set('phone')} /></label>
          <label className={s.field}><span>Price / night (DZD)</span><input required type="number" min="0" value={f.pricePerNight} onChange={set('pricePerNight')} /></label>
          <label className={s.field}><span>Capacity</span><input required type="number" min="1" value={f.capacity} onChange={set('capacity')} /></label>
          <label className={s.field}><span>Accepted pets (comma separated)</span><input value={f.acceptedPetTypes} onChange={set('acceptedPetTypes')} /></label>
          <label className={s.field}><span>Latitude</span><input type="number" step="any" value={f.latitude} onChange={set('latitude')} /></label>
          <label className={s.field}><span>Longitude</span><input type="number" step="any" value={f.longitude} onChange={set('longitude')} /></label>
          <label className={`${s.field} ${s.full}`}><span>Amenities (comma separated)</span><input value={f.amenities} onChange={set('amenities')} /></label>
          <label className={s.field}><span>Owner email</span><input required type="email" value={f.email} onChange={set('email')} /></label>
          <label className={s.field}><span>Owner password</span><input required type="password" minLength={8} autoComplete="new-password" value={f.password} onChange={set('password')} /></label>
        </div>
        <div className={s.formActions}>
          <button type="button" className={s.btnGhost} onClick={onClose}>Cancel</button>
          <button className={s.btnPrimary} disabled={busy}>{busy ? 'Creating…' : 'Create hotel'}</button>
        </div>
      </form>
    </Modal>
  );
}

function ServiceCard({ item, hotel }) {
  return (
    <article className={s.serviceCard}>
      <div className={s.serviceImg}>
        {item.photoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.photoUrl} alt="" loading="lazy" />
        ) : (
          <Icon name={hotel ? 'hotel' : 'paw'} size={34} />
        )}
      </div>
      <div className={s.serviceBody}>
        <h3>{item.name}</h3>
        <small>{[item.city, item.address].filter(Boolean).join(' · ')}</small>
        <p>{item.description}</p>
        <div className={s.chips}>
          {hotel && item.pricePerNight && <Badge tone="teal">{fmtMoney(item.pricePerNight)} / night</Badge>}
          {hotel && item.capacity != null && <Badge tone="gray">Capacity {item.capacity}</Badge>}
          {(item.acceptedPetTypes || []).map((p) => <Badge key={p} tone="gray">{p}</Badge>)}
          <Badge tone={item.isAvailable === false ? 'red' : 'green'}>{item.isAvailable === false ? 'Unavailable' : 'Available'}</Badge>
        </div>
        <small className={s.byline}>{item.phone} {item.email && `· ${item.email}`}</small>
      </div>
    </article>
  );
}

export default function Services() {
  const { hotels, salons, reload } = useData();
  const [tab, setTab] = useState('hotels');
  const [creating, setCreating] = useState(false);
  const src = tab === 'hotels' ? hotels : salons;

  return (
    <>
      <PageHeader title="Hotels & salons" subtitle="Pet hotels and grooming salons registered on Vetop.">
        <button className={s.btnPrimary} onClick={() => setCreating(true)}>
          <Icon name="plus" size={16} /> Add pet hotel
        </button>
      </PageHeader>

      <div className={s.toolbar}>
        <Tabs
          value={tab}
          onChange={setTab}
          items={[
            { value: 'hotels', label: 'Pet hotels', count: hotels.data.length },
            { value: 'salons', label: 'Grooming salons', count: salons.data.length },
          ]}
        />
      </div>

      {src.error && <ErrorNote>{src.error}</ErrorNote>}
      {src.loading && !src.loaded ? (
        <Spinner />
      ) : src.data.length === 0 ? (
        <div className={s.panel}><Empty icon={tab === 'hotels' ? 'hotel' : 'paw'} title={`No ${tab === 'hotels' ? 'pet hotels' : 'salons'} yet`} /></div>
      ) : (
        <div className={s.serviceGrid}>
          {src.data.map((it) => <ServiceCard key={it.id} item={it} hotel={tab === 'hotels'} />)}
        </div>
      )}

      {creating && <CreateHotelModal onClose={() => setCreating(false)} onCreated={() => reload('hotels', 'users')} />}
    </>
  );
}
