'use client';
import { useMemo, useState } from 'react';
import s from '../admin.module.css';
import { useData } from '../lib/dataContext';
import { fmtDate, fmtMoney, fmtNumber } from '../lib/api';
import { Avatar, Badge, Empty, ErrorNote, Icon, PageHeader, Pager, SearchBox, Spinner, usePager } from './ui';

export default function Stores() {
  const { users, products } = useData();
  const [storeId, setStoreId] = useState('all');
  const [q, setQ] = useState('');

  // A "store" is a user with the `store` role. Products also embed their owner, so stores
  // are still listed if /users is unavailable.
  const stores = useMemo(() => {
    const map = new Map();
    users.data.filter((u) => u.role === 'store').forEach((u) => map.set(u.id, { ...u, products: [] }));
    products.data.forEach((p) => {
      if (!map.has(p.userId) && p.user) map.set(p.userId, { ...p.user, products: [] });
      map.get(p.userId)?.products.push(p);
    });
    return [...map.values()];
  }, [users.data, products.data]);

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return products.data.filter((p) => {
      if (storeId !== 'all' && String(p.userId) !== storeId) return false;
      if (!needle) return true;
      return [p.name, p.category, p.user?.fullName].filter(Boolean).some((x) => String(x).toLowerCase().includes(needle));
    });
  }, [products.data, storeId, q]);

  const pager = usePager(rows, 10);

  if (!users.loaded && !products.loaded) return <Spinner />;

  return (
    <>
      <PageHeader title="Stores" subtitle="Marketplace sellers and the products they list." />
      {(users.error || products.error) && <ErrorNote>{users.error || products.error}</ErrorNote>}

      {stores.length === 0 ? (
        <div className={s.panel}><Empty icon="store" title="No stores yet" hint="Accounts with the store role appear here." /></div>
      ) : (
        <section className={s.storeGrid}>
          {stores.map((st) => {
            const stock = st.products.reduce((a, p) => a + Number(p.stock || 0), 0);
            const active = storeId === String(st.id);
            return (
              <button
                key={st.id}
                className={`${s.storeCard} ${active ? s.storeActive : ''}`}
                onClick={() => setStoreId(active ? 'all' : String(st.id))}
                aria-pressed={active}
              >
                <div className={s.cellUser}>
                  <Avatar src={st.avatarUrl} name={st.fullName} size={44} />
                  <span><b>{st.fullName}</b><small>{st.email}</small></span>
                </div>
                <dl className={s.miniStats}>
                  <div><dt>Products</dt><dd>{st.products.length}</dd></div>
                  <div><dt>In stock</dt><dd>{fmtNumber(stock)}</dd></div>
                  <div><dt>Since</dt><dd>{fmtDate(st.createdAt)}</dd></div>
                </dl>
                <Badge tone={st.isActive === false ? 'red' : 'green'}>{st.isActive === false ? 'Suspended' : 'Active'}</Badge>
              </button>
            );
          })}
        </section>
      )}

      <div className={s.toolbar}>
        <h3 className={s.toolbarTitle}>
          Products {storeId !== 'all' && <button className={s.linkBtn} onClick={() => setStoreId('all')}>Clear store filter ✕</button>}
        </h3>
        <SearchBox value={q} onChange={setQ} placeholder="Search product or category…" />
      </div>

      {rows.length === 0 ? (
        <div className={s.panel}><Empty icon="box" title="No products found" /></div>
      ) : (
        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead><tr><th>Product</th><th>Store</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th></tr></thead>
            <tbody>
              {pager.slice.map((p) => (
                <tr key={p.id}>
                  <td data-label="Product">
                    <div className={s.cellUser}>
                      {p.imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img className={s.thumb} src={p.imageUrl} alt="" loading="lazy" />
                      ) : (
                        <span className={`${s.thumb} ${s.avatarFallback}`}><Icon name="box" size={18} /></span>
                      )}
                      <span><b>{p.name}</b><small className={s.clamp}>{p.description}</small></span>
                    </div>
                  </td>
                  <td data-label="Store">{p.user?.fullName || '—'}</td>
                  <td data-label="Category">{p.category || '—'}</td>
                  <td data-label="Price">{fmtMoney(p.price)}</td>
                  <td data-label="Stock"><Badge tone={Number(p.stock) <= 10 ? 'red' : 'gray'}>{p.stock}</Badge></td>
                  <td data-label="Status"><Badge tone={p.isActive ? 'green' : 'gray'}>{p.isActive ? 'Active' : 'Inactive'}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
          <Pager pager={pager} />
        </div>
      )}
    </>
  );
}
