import { config } from '../data/config';
import { useLanguage } from '../hooks/LanguageContext';

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="services">
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 className="display" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', marginBottom: '1rem' }}>
          {t('services')}
        </h2>
        <p style={{ color: '#9298A1', maxWidth: '520px', marginBottom: '4rem' }}>
          Capabilities engineered to deliver measurable business impact through exceptional digital craft.
        </p>
        <div style={{ display: 'grid', gap: '1.5rem' }}>
          {config.services.map((service, i) => (
            <div key={i} style={{
              display: 'grid',
              gridTemplateColumns: '1fr 2fr',
              gap: '2rem',
              padding: '2rem 0',
              borderBottom: '1px solid #222'
            }}>
              <h3 style={{ fontSize: '1.5rem' }}>{service.title}</h3>
              <div>
                <p style={{ color: '#B5FF45', marginBottom: '0.75rem', fontWeight: 500 }}>{service.benefit}</p>
                <p style={{ color: '#9298A1', lineHeight: 1.6 }}>{service.details}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
