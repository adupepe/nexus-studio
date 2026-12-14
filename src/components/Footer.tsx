import { config } from '../data/config';

export default function Footer() {
  return (
    <footer style={{
      padding: '4rem 5vw 2rem',
      borderTop: '1px solid #222',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '1rem'
    }}>
      <div>
        <div style={{ fontWeight: 600, letterSpacing: '0.15em' }}>NEXUS STUDIO</div>
        <div style={{ color: '#9298A1', fontSize: '0.85rem', marginTop: '0.5rem' }}>
          {config.studio.tagline}
        </div>
      </div>
      <div style={{ color: '#9298A1', fontSize: '0.85rem' }}>
        © {new Date().getFullYear()} NEXUS STUDIO. All rights reserved.
      </div>
    </footer>
  );
}
