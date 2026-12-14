import { useLanguage } from '../hooks/LanguageContext';
import { config } from '../data/config';

export default function Navigation() {
  const { lang, setLang, t } = useLanguage();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1.5rem 5vw',
      background: 'linear-gradient(to bottom, #08090Bcc, transparent)',
      backdropFilter: 'blur(8px)'
    }}>
      <div style={{ fontWeight: 600, letterSpacing: '0.15em', fontSize: '0.9rem' }}>
        NEXUS
      </div>
      <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
        <button onClick={() => scrollTo('work')} style={{ background: 'none', border: 'none', color: '#F5F5F5', cursor: 'pointer', letterSpacing: '0.08em', fontSize: '0.8rem' }}>
          {t('selectedWork')}
        </button>
        <button onClick={() => scrollTo('services')} style={{ background: 'none', border: 'none', color: '#F5F5F5', cursor: 'pointer', letterSpacing: '0.08em', fontSize: '0.8rem' }}>
          {t('services')}
        </button>
        <button onClick={() => scrollTo('lab')} style={{ background: 'none', border: 'none', color: '#F5F5F5', cursor: 'pointer', letterSpacing: '0.08em', fontSize: '0.8rem' }}>
          {t('lab')}
        </button>
        <button onClick={() => scrollTo('contact')} className="btn" style={{ padding: '0.6rem 1.2rem' }}>
          {t('startProject')}
        </button>
        <button onClick={() => setLang(lang === 'en' ? 'pl' : 'en')} style={{ background: 'none', border: '1px solid #A2ABB5', color: '#A2ABB5', padding: '0.4rem 0.8rem', cursor: 'pointer', fontSize: '0.75rem' }}>
          {lang.toUpperCase()}
        </button>
      </div>
    </nav>
  );
}
