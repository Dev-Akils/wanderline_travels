'use client';
import { useCallback, useEffect, useState } from 'react';
import { api } from '@/lib/api';

const STATUSES = ['new', 'contacted', 'closed'];
const fmt = (d) => d && new Date(d).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });

export default function Admin() {
  const [token, setToken] = useState(null);
  const [ready, setReady] = useState(false);
  const [rows, setRows] = useState([]);
  const [tab, setTab] = useState('all');
  const [err, setErr] = useState('');

  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;



  useEffect(() => { setToken(sessionStorage.getItem('admin_token')); setReady(true); }, []);

  const logout = () => { sessionStorage.removeItem('admin_token'); setToken(null); setRows([]); };
  const guard = (e) => (e.status === 401 ? logout() : setErr(e.message));

  const load = useCallback(async () => {
    if (!token) return;
    try { setErr(''); setRows(await api('/enquiries', { token })); } catch (e) { guard(e); }
  }, [token]);
  useEffect(() => { load(); }, [load]);

  const login = async (e) => {
    e.preventDefault(); setErr('');
    const f = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const { token } = await api('/admin/login', { method: 'POST', body: f });
      sessionStorage.setItem('admin_token', token); setToken(token);
    } catch (e) { setErr(e.message); }
  };
  const setStatus = async (id, status) => {
    try { const u = await api(`/enquiries/${id}`, { token, method: 'PATCH', body: { status } }); setRows((r) => r.map((x) => (x._id === id ? u : x))); } catch (e) { guard(e); }
  };
  const remove = async (id) => {
    if (!confirm('Delete this enquiry?')) return;
    try { await api(`/enquiries/${id}`, { token, method: 'DELETE' }); setRows((r) => r.filter((x) => x._id !== id)); } catch (e) { guard(e); }
  };

  if (!ready) return null;
  if (!token) {
    return (
      <main className="adm-login">
        <form className="modal-box" onSubmit={login}>
          <span className="small">Wanderline Travels</span>
          <h1>Admin login</h1>
          <label>Email<input name="email" type="email" required autoComplete="username" /></label>
          <label>Password<input name="password" type="password" required autoComplete="current-password" /></label>
          {err && <p className="err" role="alert">{err}</p>}
          <button className="btn fill" type="submit">Log in</button>
        </form>
      </main>
    );
  }

  const count = (s) => rows.filter((r) => r.status === s).length;
  // const shown = tab === 'all' ? rows : rows.filter((r) => r.status === tab);

  const shown = rows.filter((r) => {
    // 1. Status filter
    const matchesStatus =
      tab === 'all' || r.status === tab;

    // 2. Date filter
    const enquiryDate = new Date(r.createdAt);

    const matchesFromDate =
      !fromDate ||
      enquiryDate >= new Date(`${fromDate}T00:00:00`);

    const matchesToDate =
      !toDate ||
      enquiryDate <= new Date(`${toDate}T23:59:59.999`);

    return matchesStatus && matchesFromDate && matchesToDate;
  });



  // pagination

  const totalPages = Math.ceil(shown.length / rowsPerPage);

  const paginatedData = shown.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );
  return (
    <main className="adm">
      <div className="adm-top">
        <h1>Enquiries</h1>
        <div><button className="btn ghost" onClick={load}>Refresh</button> <button className="btn ghost" onClick={logout}>Log out</button></div>
      </div>
      <div className="adm-stats">
        {[['Total', rows.length], ['New', count('new')], ['Contacted', count('contacted')], ['Closed', count('closed')]].map(([l, n]) => (
          <div key={l}><b>{n}</b><span className="small">{l}</span></div>
        ))}
      </div>
      <div className="adm-tabs">
        {['all', ...STATUSES].map((t) => (
          <button
            key={t}
            className={tab === t ? 'on' : ''}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="date-filter">
        <label>
          From Date
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
          />
        </label>

        <label>
          To Date
          <input
            type="date"
            value={toDate}
            min={fromDate || undefined}
            onChange={(e) => setToDate(e.target.value)}
          />
        </label>

        <button
          className="btn ghost"
          onClick={() => {
            setFromDate('');
            setToDate('');
          }}
        >
          Clear Dates
        </button>
      </div>
      {err && <p className="err" role="alert">{err}</p>}
      <div className="adm-table">
        <table>
          <thead><tr><th>Received</th><th>Name</th><th>Contact</th><th>Language</th><th>Trip</th><th>Message</th><th>Status</th><th /></tr></thead>
          {/* <tbody>
            {shown.map((r) => (
              <tr key={r._id}>
                <td>{fmt(r.createdAt)}</td>
                <td><strong>{r.name}</strong></td>
                <td><a href={`tel:${r.phone}`}>{r.phone}</a>{r.email && <><br /><a href={`mailto:${r.email}`}>{r.email}</a></>}</td>
                 <td><strong>{r.language}</strong></td>
                <td>{r.destination || '-'}<br /><span className="muted">{r.travelDate ? new Date(r.travelDate).toLocaleDateString('en-IN') : 'Date open'} · {r.travellers} traveller{r.travellers > 1 ? 's' : ''}</span></td>
                <td className="msg">{r.message || '-'}</td>
                <td>
                  <select value={r.status} onChange={(e) => setStatus(r._id, e.target.value)} aria-label={`Status for ${r.name}`}>
                    {STATUSES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </td>
                <td><button className="del" onClick={() => remove(r._id)} aria-label={`Delete ${r.name}`}>Delete</button></td>
              </tr>
            ))}
            {!shown.length && <tr><td colSpan={7} className="muted">No enquiries here yet.</td></tr>}
          </tbody> */}

          <tbody>
            {paginatedData.map((r) => (
              <tr key={r._id}>
                <td>{fmt(r.createdAt)}</td>
                <td><strong>{r.name}</strong></td>
                <td>
                  <a href={`tel:${r.phone}`}>{r.phone}</a>
                  {r.email && (
                    <>
                      <br />
                      <a href={`mailto:${r.email}`}>{r.email}</a>
                    </>
                  )}
                </td>
                <td><strong>{r.language}</strong></td>
                <td>
                  {r.destination || '-'}
                  <br />
                  <span className="muted">
                    {r.travelDate
                      ? new Date(r.travelDate).toLocaleDateString('en-IN')
                      : 'Date open'}
                    {' · '}
                    {r.travellers} traveller{r.travellers > 1 ? 's' : ''}
                  </span>
                </td>
                <td className="msg">{r.message || '-'}</td>
                <td>
                  <select
                    value={r.status}
                    onChange={(e) => setStatus(r._id, e.target.value)}
                    aria-label={`Status for ${r.name}`}
                  >
                    {STATUSES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </td>
                <td>
                  <button
                    className="del"
                    onClick={() => remove(r._id)}
                    aria-label={`Delete ${r.name}`}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {!paginatedData.length && (
              <tr>
                <td colSpan={8} className="muted">
                  No enquiries here yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {shown.length > 0 && (
        <div className="pagination">
          <span>
            Showing {Math.min((currentPage - 1) * rowsPerPage + 1, shown.length)}
            {' - '}
            {Math.min(currentPage * rowsPerPage, shown.length)}
            {' of '}
            {shown.length} enquiries
          </span>

          <div className="pagination-buttons">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
            >
              Previous
            </button>

            <span>
              {currentPage} / {totalPages}
            </span>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((prev) => prev + 1)}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
