import { useState } from 'react';
import { config } from '../data/config';
import { useLanguage } from '../hooks/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    type: 'Web Experience',
    budget: '',
    timeline: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\nType: ${form.type}\nBudget: ${form.budget}\nTimeline: ${form.timeline}\n\n${form.message}`
    );
    window.location.href = `mailto:${config.studio.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact">
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        <h2 className="display" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', marginBottom: '1rem' }}>
          {t('contact')}
        </h2>
        <p style={{ color: '#9298A1', marginBottom: '3rem' }}>
          {t('letsWork')}. Tell me about the project.
        </p>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <input
            required
            placeholder="Name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            style={inputStyle}
          />
          <input
            required
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            style={inputStyle}
          />
          <input
            placeholder="Company"
            value={form.company}
            onChange={e => setForm({ ...form, company: e.target.value })}
            style={inputStyle}
          />
          <select
            value={form.type}
            onChange={e => setForm({ ...form, type: e.target.value })}
            style={inputStyle}
          >
            <option>Web Experience</option>
            <option>3D / WebGL</option>
            <option>Product Showcase</option>
            <option>Full Digital Platform</option>
          </select>
          <input
            placeholder="Approximate Budget"
            value={form.budget}
            onChange={e => setForm({ ...form, budget: e.target.value })}
            style={inputStyle}
          />
          <input
            placeholder="Timeline"
            value={form.timeline}
            onChange={e => setForm({ ...form, timeline: e.target.value })}
            style={inputStyle}
          />
          <textarea
            required
            placeholder="Project description"
            rows={5}
            value={form.message}
            onChange={e => setForm({ ...form, message: e.target.value })}
            style={{ ...inputStyle, resize: 'vertical' }}
          />
          <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
            {t('requestQuote')}
          </button>
        </form>
        <p style={{ marginTop: '1.5rem', fontSize: '0.85rem', color: '#9298A1' }}>
          This form opens your email client. No data is stored on the server.
        </p>
      </div>
    </section>
  );
}

const inputStyle: React.CSSProperties = {
  background: '#111318',
  border: '1px solid #222',
  color: '#F5F5F5',
  padding: '1rem',
  fontSize: '1rem',
  outline: 'none'
};
