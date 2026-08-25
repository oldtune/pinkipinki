import { useState } from 'react';

type Status = 'idle' | 'sending' | 'sent';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => setStatus('sent'), 1200);
  };

  if (status === 'sent') {
    return (
      <div className="panel flex flex-col items-center justify-center gap-5 py-16 text-center">
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#cc0016" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
        </svg>
        <div className="flex flex-col gap-2">
          <p className="font-display text-cream text-[15px]">Message received.</p>
          <p className="text-cream/40 text-[12px]">We'll be in touch within two business days.</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input name="name"    type="text"  placeholder="Your name"  required value={form.name}  onChange={handleChange} className="field" />
        <input name="email"   type="email" placeholder="Your email" required value={form.email} onChange={handleChange} className="field" />
      </div>

      <select
        name="subject"
        required
        value={form.subject}
        onChange={handleChange}
        className="field appearance-none cursor-pointer bg-bg"
      >
        <option value="" disabled>Subject</option>
        <option value="acquisition">Specimen acquisition enquiry</option>
        <option value="commission">Custom commission</option>
        <option value="wholesale">Wholesale & institutional</option>
        <option value="press">Press & editorial</option>
        <option value="other">Other</option>
      </select>

      <textarea
        name="message"
        placeholder="Your message"
        required
        rows={6}
        value={form.message}
        onChange={handleChange}
        className="field resize-none"
      />

      <button type="submit" disabled={status === 'sending'} className="btn-accent self-start">
        {status === 'sending' ? 'Sending…' : (
          <>
            Send Message
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </>
        )}
      </button>
    </form>
  );
}
