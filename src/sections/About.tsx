import { config } from '../data/config';
import { useLanguage } from '../hooks/LanguageContext';

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" style={{ background: '#111318' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2 className="display" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', marginBottom: '2rem' }}>
          {t('about')}
        </h2>
        <p style={{ fontSize: '1.15rem', lineHeight: 1.7, color: '#F5F5F5', marginBottom: '2rem' }}>
          I operate at the intersection of engineering and design. Every project is treated as a precision instrument — 
          where materials, motion, and interface are composed with the same rigor.
        </p>
        <p style={{ color: '#9298A1', lineHeight: 1.7, marginBottom: '3rem' }}>
          This portfolio is itself a demonstration of the level of craft I bring to client work. 
          No inflated metrics, no fabricated awards. Just executed work.
        </p>
        <div style={{ borderTop: '1px solid #222', paddingTop: '2rem' }}>
          <p style={{ color: '#9298A1', fontSize: '0.9rem' }}>
            Editable profile data lives in <code style={{ color: '#B5FF45' }}>src/data/config.ts</code>
          </p>
        </div>
      </div>
    </section>
  );
}
