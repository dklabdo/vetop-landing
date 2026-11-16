'use client';
import { useMemo } from 'react';
import s from '../admin.module.css';
import { useData } from '../lib/dataContext';
import { fmtDate, fmtMoney, fmtNumber } from '../lib/api';
import { Avatar, Badge, Bars, Columns, Donut, Empty, ErrorNote, Icon, PageHeader, Spinner } from './ui';

function Stat({ icon, tone, label, value, hint, onClick, alert }) {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag className={`${s.stat} ${alert ? s.statAlert : ''}`} onClick={onClick}>
      <span className={`${s.statIcon} ${s['tone_' + tone]}`}>
        <Icon name={icon} size={22} />
      </span>
      <span className={s.statBody}>
        <small>{label}</small>
        <strong>{value}</strong>
        {hint && <em>{hint}</em>}
      </span>
    </Tag>
  );
}

function lastMonths(items, n = 6) {
  const now = new Date();
  const buckets = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    buckets.push({
      key: `${d.getFullYear()}-${d.getMonth()}`,
      label: d.toLocaleString('en-GB', { month: 'short' }),
      value: 0,
    });
  }
  items.forEach((it) => {
    const d = new Date(it.createdAt);
    if (isNaN(d)) return;
    const b = buckets.find((x) => x.key === `${d.getFullYear()}-${d.getMonth()}`);
    if (b) b.value++;
  });
  return buckets;
}

export default function Overview({ go }) {
  const { vets, blogs, users, products, hotels, salons } = useData();

  const stats = useMemo(() => {
    const v = vets.data;
    const b = blogs.data;
    const u = users.data;
    const approvedVets = v.filter((x) => x.isApproved);
    const pendingVets = v.filter((x) => !x.isApproved);
    const roles = {};
    u.forEach((x) => (roles[x.role || 'unknown'] = (roles[x.role || 'unknown'] || 0) + 1));
    const storeIds = new Set([
      ...u.filter((x) => x.role === 'store').map((x) => x.id),
      ...products.data.map((p) => p.userId),
    ]);
    const rated = approvedVets.filter((x) => x.ratingsCount > 0);
    return {
      approvedVets,
      pendingVets,
      blog: {
        approved: b.filter((x) => x.status === 'approved').length,
        pending: b.filter((x) => x.status === 'pending').length,
        rejected: b.filter((x) => x.status === 'rejected').length,
      },
      roles,
      stores: storeIds.size,
      stockValue: products.data.reduce((a, p) => a + Number(p.price || 0) * Number(p.stock || 0), 0),
      units: products.data.reduce((a, p) => a + Number(p.stock || 0), 0),
      avgRating: rated.length ? rated.reduce((a, x) => a + Number(x.averageRating || 0), 0) / rated.length : 0,
      topVets: [...rated].sort((a, c) => c.averageRating - a.averageRating).slice(0, 5),
      lowStock: products.data.filter((p) => Number(p.stock) <= 10),
    };
  }, [vets.data, blogs.data, users.data, products.data]);

  const initialLoad = [vets, blogs, users, products].every((x) => !x.loaded);
  if (initialLoad) return <Spinner label="Loading dashboard…" />;

  const errors = Object.entries({ vets, blogs, users, products, hotels, salons })
    .filter(([, x]) => x.error)
    .map(([k, x]) => `${k}: ${x.error}`);

  const needsAttention = stats.pendingVets.length + stats.blog.pending;

  return (
    <>
      <PageHeader title="Dashboard" subtitle="A live snapshot of the Vetop platform." />

      {errors.map((e) => (
        <ErrorNote key={e}>Could not load {e}</ErrorNote>
      ))}

      <section className={s.statGrid}>
        <Stat
          icon="clock"
          tone="amber"
          label="Pending vet requests"
          value={stats.pendingVets.length}
          hint={stats.pendingVets.length ? 'Waiting for your review' : 'All caught up'}
          alert={stats.pendingVets.length > 0}
          onClick={() => go('vets')}
        />
        <Stat
          icon="blog"
          tone="amber"
          label="Blogs to moderate"
          value={stats.blog.pending}
          hint={`${stats.blog.approved} published`}
          alert={stats.blog.pending > 0}
          onClick={() => go('blogs')}
        />
        <Stat
          icon="vet"
          tone="green"
          label="Approved veterinarians"
          value={stats.approvedVets.length}
          hint={stats.avgRating ? `Avg. rating ${stats.avgRating.toFixed(1)} / 5` : 'No ratings yet'}
          onClick={() => go('vets')}
        />
        <Stat icon="users" tone="teal" label="Registered users" value={fmtNumber(users.data.length)} onClick={() => go('users')} />
        <Stat
          icon="store"
          tone="purple"
          label="Stores"
          value={stats.stores}
          hint={`${products.data.length} active products`}
          onClick={() => go('stores')}
        />
        <Stat
          icon="hotel"
          tone="blue"
          label="Hotels & salons"
          value={hotels.data.length + salons.data.length}
          hint={`${hotels.data.length} hotel${hotels.data.length === 1 ? '' : 's'} · ${salons.data.length} salon${salons.data.length === 1 ? '' : 's'}`}
          onClick={() => go('services')}
        />
      </section>

      {needsAttention > 0 && (
        <div className={s.callout}>
          <Icon name="alert" />
          <span>
            <b>{needsAttention}</b> item{needsAttention > 1 ? 's need' : ' needs'} your attention.
          </span>
        </div>
      )}

      <section className={s.grid2}>
        <article className={s.panel}>
          <h3>Blog moderation</h3>
          <Donut
            centerLabel="blogs"
            parts={[
              { label: 'Published', value: stats.blog.approved, color: 'var(--green)' },
              { label: 'Pending', value: stats.blog.pending, color: 'var(--amber)' },
              { label: 'Rejected', value: stats.blog.rejected, color: 'var(--red)' },
            ]}
          />
        </article>

        <article className={s.panel}>
          <h3>Veterinarian applications</h3>
          <Donut
            centerLabel="vets"
            parts={[
              { label: 'Approved', value: stats.approvedVets.length, color: 'var(--green)' },
              { label: 'Pending', value: stats.pendingVets.length, color: 'var(--amber)' },
            ]}
          />
        </article>

        <article className={s.panel}>
          <h3>Users by role</h3>
          {Object.keys(stats.roles).length ? (
            <Bars
              data={Object.entries(stats.roles)
                .sort((a, b) => b[1] - a[1])
                .map(([label, value]) => ({ label, value }))}
            />
          ) : (
            <Empty icon="users" title="No users yet" />
          )}
        </article>

        <article className={s.panel}>
          <h3>New users — last 6 months</h3>
          <Columns data={lastMonths(users.data)} />
        </article>

        <article className={s.panel}>
          <h3>Marketplace</h3>
          <dl className={s.kv}>
            <div><dt>Active products</dt><dd>{products.data.length}</dd></div>
            <div><dt>Units in stock</dt><dd>{fmtNumber(stats.units)}</dd></div>
            <div><dt>Inventory value</dt><dd>{fmtMoney(stats.stockValue)}</dd></div>
            <div><dt>Low stock (≤ 10)</dt><dd>{stats.lowStock.length}</dd></div>
          </dl>
        </article>

        <article className={s.panel}>
          <h3>Top-rated veterinarians</h3>
          {stats.topVets.length ? (
            <ul className={s.list}>
              {stats.topVets.map((v) => (
                <li key={v.id}>
                  <Avatar src={v.photoUrl} name={v.user?.fullName || v.clinicName} size={34} />
                  <span className={s.listMain}>
                    <b>{v.user?.fullName || v.clinicName}</b>
                    <small>{v.clinicName}</small>
                  </span>
                  <Badge tone="amber">★ {Number(v.averageRating).toFixed(1)} · {v.ratingsCount}</Badge>
                </li>
              ))}
            </ul>
          ) : (
            <Empty icon="vet" title="No ratings yet" />
          )}
        </article>

        <article className={`${s.panel} ${s.span2}`}>
          <div className={s.panelHead}>
            <h3>Awaiting review</h3>
          </div>
          {stats.pendingVets.length + stats.blog.pending === 0 ? (
            <Empty icon="check" title="Nothing to review" hint="New vet applications and blog posts will appear here." />
          ) : (
            <ul className={s.list}>
              {stats.pendingVets.slice(0, 4).map((v) => (
                <li key={'v' + v.id}>
                  <Avatar src={v.photoUrl} name={v.user?.fullName} size={34} />
                  <span className={s.listMain}>
                    <b>{v.user?.fullName || 'Unnamed applicant'}</b>
                    <small>Vet application · {v.clinicName || 'No clinic'} · {fmtDate(v.createdAt)}</small>
                  </span>
                  <button className={s.btnGhost} onClick={() => go('vets')}>Review</button>
                </li>
              ))}
              {blogs.data
                .filter((b) => b.status === 'pending')
                .slice(0, 4)
                .map((b) => (
                  <li key={'b' + b.id}>
                    <span className={`${s.statIcon} ${s.tone_teal}`} style={{ width: 34, height: 34 }}>
                      <Icon name="blog" size={16} />
                    </span>
                    <span className={s.listMain}>
                      <b>{b.title}</b>
                      <small>Blog post · {b.user?.fullName || 'Unknown author'} · {fmtDate(b.createdAt)}</small>
                    </span>
                    <button className={s.btnGhost} onClick={() => go('blogs')}>Review</button>
                  </li>
                ))}
            </ul>
          )}
        </article>
      </section>
    </>
  );
}
