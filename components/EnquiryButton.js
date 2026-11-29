'use client';
import { useId, useRef, useState } from 'react';
import { api } from '@/lib/api';

const PLACES = ['Kerala', 'Rajasthan', 'Bali', 'Somewhere else'];

export default function EnquiryButton({ children, className = 'btn fill' }) {
  const ref = useRef(null);
  const titleId = useId();
  const [sent, setSent] = useState(null); // null, or the first name once submitted
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const open = () => { setSent(null); setError(''); ref.current?.showModal(); };
  const close = () => ref.current?.close();

  const onSubmit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    console.log("Dataaaaaaaaaaaaaaaaaaaa" + JSON.stringify(data))
    setBusy(true); setError('');
    try {
      await api('/enquiries', { method: 'POST', body: data });
      setSent(data.name.split(' ')[0]);
    } catch (err) {
      setError(err.message || 'Could not send. Please try again.');
    } finally { setBusy(false); }
  };

  return (
    <>
      <button type="button" className={className} onClick={open}>{children}</button>
      <dialog ref={ref} className="modal" aria-labelledby={titleId}
        onClick={(e) => { if (e.target === ref.current) close(); }}>
        <div className="modal-box">
          <button type="button" className="x" aria-label="Close" onClick={close}>×</button>
          {sent ? (
            <div className="done">
              <span className="small">Enquiry received</span>
              <h2 id={titleId}>Thank you, {sent}.</h2>
              <div style={{ textAlign: "center" }}>
                <p>We will get back to you within a day with a proposal.</p>
              </div>

              <button type="button" className="btn fill" onClick={close}>Close</button>
            </div>
          ) : (
            <>
              <span className="small">Tell us about your trip</span>
              <h2 id={titleId}>Get in touch</h2>
              <form className="mform" onSubmit={onSubmit}>
                <label>Full name<input name="name" required autoComplete="name" /></label>
                <label>Phone<input name="phone" type="tel" required autoComplete="tel" /></label>
                <label className="full">Email<input name="email" type="email" autoComplete="email" /></label>
                <label className="full">Language<input name="language" type="language" /></label>
                <label>Destination
                  <select name="destination">{PLACES.map((p) => <option key={p}>{p}</option>)}</select>
                </label>
                <label>Travel date<input name="travelDate" type="date" /></label>
                <label>Travellers<input name="travellers" type="number" min="1" defaultValue="2" /></label>
                <label className="full">Anything else?<textarea name="message" rows={3} /></label>
                {error && <p className="err full" role="alert">{error}</p>}
                <button type="submit" className="btn fill full" disabled={busy}>{busy ? 'Sending…' : 'Send enquiry'}</button>
              </form>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
