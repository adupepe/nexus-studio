import { config } from '../data/config';
import { useLanguage } from '../hooks/LanguageContext';

export default function Process() {
  const { t } = useLanguage();

  return (
    <section id="process" style={{ background: '#111318' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <h2 className="display" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', marginBottom: '4rem', textAlign: 'center' }}>
          {t('process')}
        </h2>
        <div style={{ position: 'relative' }}>
          <div style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            bottom: 0,
            width: '1px',
            background: '#222',
            transform: 'translateX(-50%)'
          }} />
          {config.process.map((item, i) => (
            <div key={i} style={{
              display: 'flex',
              marginBottom: '3rem',
              flexDirection: i % 2 === 0 ? 'row' : 'row-reverse',
              alignItems: 'center',
              gap: '3rem'
            }}>
              <div style={{ flex: 1, textAlign: i % 2 === 0 ? 'right' : 'left' }}>
                <div style={{ fontSize: '0.75rem', color: '#B5FF45', letterSpacing: '0.15em', marginBottom: '0.5rem' }}>
                  {item.step}
                </div>
                <h3 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>{item.title}</h3>
                <p style={{ color: '#9298A1' }}>{item.desc}</p>
              </div>
              <div style={{
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                background: '#B5FF45',
                flexShrink: 0,
                zIndex: 1
              }} />
              <div style={{ flex: 1 }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
