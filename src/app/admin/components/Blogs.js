'use client';
import { useMemo, useState } from 'react';
import s from '../admin.module.css';
import { useData } from '../lib/dataContext';
import { blogParagraphs, fmtDate, request } from '../lib/api';
import { Avatar, Badge, Empty, ErrorNote, Icon, Modal, PageHeader, Pager, SearchBox, Spinner, Tabs, usePager, useUI } from './ui';

const TONES = { pending: 'amber', approved: 'green', rejected: 'red' };
const LABELS = { pending: 'Pending', approved: 'Published', rejected: 'Rejected' };

function BlogPreview({ blog, busy, onClose, onApprove, onReject, onDelete }) {
  const paras = useMemo(() => blogParagraphs(blog.content), [blog.content]);
  return (
    <Modal
      drawer
      wide
      title="Blog preview"
      onClose={onClose}
      footer={
        <>
          <button className={s.btnDanger} disabled={busy} onClick={onDelete}>
            <Icon name="trash" size={16} /> Delete
          </button>
          {blog.status !== 'rejected' && (
            <button className={s.btnWarn} disabled={busy} onClick={onReject}>
              <Icon name="x" size={16} /> Reject
            </button>
          )}
          {blog.status !== 'approved' && (
            <button className={s.btnPrimary} disabled={busy} onClick={onApprove}>
              <Icon name="check" size={16} /> Approve
            </button>
          )}
        </>
      }
    >
      {blog.coverImageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className={s.cover} src={blog.coverImageUrl} alt="" />
      )}
      <div className={s.blogMeta}>
        <Badge tone={TONES[blog.status] || 'gray'}>{LABELS[blog.status] || blog.status}</Badge>
        <span>{fmtDate(blog.createdAt, true)}</span>
      </div>
      <h3 className={s.blogTitle}>{blog.title}</h3>
      <div className={s.cellUser} style={{ marginBottom: 14 }}>
        <Avatar src={blog.user?.avatarUrl} name={blog.user?.fullName} size={32} />
        <span>
          <b>{blog.user?.fullName || 'Unknown author'}</b>
          <small>{blog.user?.email} · {blog.user?.role}</small>
        </span>
      </div>
      {blog.status === 'rejected' && blog.rejectionReason && (
        <ErrorNote>Rejection reason: {blog.rejectionReason}</ErrorNote>
      )}
      {blog.summary && <p className={s.blogSummary}>{blog.summary}</p>}
      {(blog.tags || []).length > 0 && (
        <div className={s.chips} style={{ marginBottom: 16 }}>
          {blog.tags.map((t) => (
            <Badge key={t} tone="teal">{t}</Badge>
          ))}
        </div>
      )}
      <article className={s.article}>
        {paras.map((x, i) => (x.h ? <h4 key={i}>{x.h}</h4> : <p key={i}>{x.p}</p>))}
      </article>
    </Modal>
  );
}

export default function Blogs() {
  const { blogs, token, reload } = useData();
  const { toast, confirm } = useUI();
  const [tab, setTab] = useState('pending');
  const [q, setQ] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [busy, setBusy] = useState(false);

  const counts = useMemo(() => {
    const c = { pending: 0, approved: 0, rejected: 0, all: blogs.data.length };
    blogs.data.forEach((b) => c[b.status] !== undefined && c[b.status]++);
    return c;
  }, [blogs.data]);

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return blogs.data.filter((b) => {
      if (tab !== 'all' && b.status !== tab) return false;
      if (!needle) return true;
      return [b.title, b.user?.fullName, ...(b.tags || [])].filter(Boolean).some((x) => String(x).toLowerCase().includes(needle));
    });
  }, [blogs.data, tab, q]);

  const pager = usePager(rows, 8);
  const selected = blogs.data.find((b) => b.id === selectedId) || null;

  async function act(fn, success) {
    setBusy(true);
    try {
      await fn();
      toast(success);
      setSelectedId(null);
      await reload('blogs');
    } catch (e) {
      toast(e.message, 'error');
    } finally {
      setBusy(false);
    }
  }

  const approve = async (b) => {
    const ok = await confirm({
      title: 'Approve blog post?',
      message: `“${b.title}” will be published on Vetop.`,
      confirmLabel: 'Approve & publish',
    });
    if (ok) act(() => request(`/blogs/${b.id}/approve`, { method: 'PATCH', token }), 'Blog approved and published.');
  };

  const reject = async (b) => {
    const reason = await confirm({
      title: 'Reject blog post',
      message: `Tell the author why “${b.title}” can’t be published.`,
      input: 'Reason for rejection',
      confirmLabel: 'Reject',
      tone: 'danger',
    });
    if (reason) act(() => request(`/blogs/${b.id}/reject`, { method: 'PATCH', body: { reason }, token }), 'Blog rejected.');
  };

  const remove = async (b) => {
    const ok = await confirm({
      title: 'Delete blog post?',
      message: `“${b.title}” will be permanently deleted along with its comments and likes.`,
      confirmLabel: 'Delete',
      tone: 'danger',
    });
    if (ok) act(() => request(`/blogs/${b.id}`, { method: 'DELETE', token }), 'Blog deleted.');
  };

  return (
    <>
      <PageHeader title="Blog content" subtitle="Moderate posts submitted by veterinarians before they go live." />
      {blogs.error && <ErrorNote>{blogs.error}</ErrorNote>}

      <div className={s.toolbar}>
        <Tabs
          value={tab}
          onChange={setTab}
          items={[
            { value: 'pending', label: 'Pending', count: counts.pending },
            { value: 'approved', label: 'Published', count: counts.approved },
            { value: 'rejected', label: 'Rejected', count: counts.rejected },
            { value: 'all', label: 'All', count: counts.all },
          ]}
        />
        <SearchBox value={q} onChange={setQ} placeholder="Search title, author, tag…" />
      </div>

      {blogs.loading && !blogs.loaded ? (
        <Spinner />
      ) : rows.length === 0 ? (
        <div className={s.panel}>
          <Empty icon="blog" title={tab === 'pending' ? 'No posts awaiting review' : 'No blog posts found'} hint={q ? 'Try a different search.' : undefined} />
        </div>
      ) : (
        <>
          <div className={s.blogGrid}>
            {pager.slice.map((b) => (
              <article key={b.id} className={s.blogCard}>
                <button className={s.blogThumb} onClick={() => setSelectedId(b.id)} aria-label={`Preview ${b.title}`}>
                  {b.coverImageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={b.coverImageUrl} alt="" loading="lazy" />
                  ) : (
                    <Icon name="blog" size={36} />
                  )}
                </button>
                <div className={s.blogBody}>
                  <div className={s.blogMeta}>
                    <Badge tone={TONES[b.status] || 'gray'}>{LABELS[b.status] || b.status}</Badge>
                    <span>{fmtDate(b.createdAt)}</span>
                  </div>
                  <h3>{b.title}</h3>
                  <p>{b.summary}</p>
                  <small className={s.byline}>By {b.user?.fullName || 'Unknown'}</small>
                </div>
                <div className={s.blogActions}>
                  <button className={s.btnGhost} onClick={() => setSelectedId(b.id)} aria-label="Read full post" title="Read full post">
                    <Icon name="eye" size={15} />
                  </button>
                  {b.status !== 'approved' && (
                    <button className={s.btnSmallOk} disabled={busy} onClick={() => approve(b)}>
                      <Icon name="check" size={15} /> Approve
                    </button>
                  )}
                  {b.status !== 'rejected' && (
                    <button className={s.btnSmallWarn} disabled={busy} onClick={() => reject(b)}>
                      <Icon name="x" size={15} /> Reject
                    </button>
                  )}
                  <button className={s.iconBtnDanger} disabled={busy} onClick={() => remove(b)} aria-label="Delete blog" title="Delete">
                    <Icon name="trash" size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
          <Pager pager={pager} />
        </>
      )}

      {selected && (
        <BlogPreview
          blog={selected}
          busy={busy}
          onClose={() => setSelectedId(null)}
          onApprove={() => approve(selected)}
          onReject={() => reject(selected)}
          onDelete={() => remove(selected)}
        />
      )}
    </>
  );
}
