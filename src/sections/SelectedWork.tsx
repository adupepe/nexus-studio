import { config } from '../data/config';
import { useLanguage } from '../hooks/LanguageContext';

export default function SelectedWork() {
  const { t } = useLanguage();

  return (
    <section id="work" style={{ background: '#111318' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <h2 className="display" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', marginBottom: '4rem' }}>
          {t('selectedWork')}
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2rem' }}>
          {config.projects.map((project) => (
            <article key={project.id} style={{
              background: '#08090B',
              padding: '2.5rem',
              border: '1px solid #222',
              transition: 'all 0.4s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#B5FF45';
              e.currentTarget.style.transform = 'translateY(-8px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#222';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            >
              <div style={{ fontSize: '0.75rem', letterSpacing: '0.15em', color: '#B5FF45', marginBottom: '1rem' }}>
                CONCEPTUAL
              </div>
              <h3 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{project.title}</h3>
              <p style={{ color: '#9298A1', marginBottom: '1.5rem', fontSize: '0.95rem' }}>{project.subtitle}</p>
              <p style={{ color: '#F5F5F5', lineHeight: 1.6, marginBottom: '2rem' }}>{project.description}</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {project.technologies.map(tech => (
                  <span key={tech} style={{
                    fontSize: '0.7rem',
                    letterSpacing: '0.05em',
                    padding: '0.3rem 0.6rem',
                    border: '1px solid #A2ABB5',
                    color: '#A2ABB5'
                  }}>{tech}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
