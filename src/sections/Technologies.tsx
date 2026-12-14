export default function Technologies() {
  const techs = [
    { name: 'React', used: true },
    { name: 'TypeScript', used: true },
    { name: 'Three.js', used: true },
    { name: 'WebGL', used: true },
    { name: 'GSAP', used: true },
    { name: 'Vite', used: true },
    { name: 'HTML5 / CSS3', used: true },
    { name: 'JavaScript', used: true }
  ];

  return (
    <section id="tech">
      <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
        <h2 className="display" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1rem' }}>
          Technologies
        </h2>
        <p style={{ color: '#9298A1', marginBottom: '4rem' }}>
          Tools actively used in this portfolio and client work.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1.5rem' }}>
          {techs.map(tech => (
            <div key={tech.name} style={{
              padding: '1.25rem 2rem',
              border: '1px solid #222',
              background: '#111318',
              minWidth: '140px'
            }}>
              <div style={{ fontSize: '1.1rem' }}>{tech.name}</div>
              {tech.used && <div style={{ fontSize: '0.7rem', color: '#B5FF45', marginTop: '0.4rem' }}>IMPLEMENTED</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
