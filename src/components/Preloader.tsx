import { useEffect, useState } from 'react';

export default function Preloader() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 15;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
      }
      setProgress(Math.min(p, 100));
    }, 80);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="preloader" style={{
      position: 'fixed',
      inset: 0,
      background: '#08090B',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      transition: 'opacity 0.6s ease'
    }}>
      <div style={{ marginBottom: '3rem' }}>
        <svg width="80" height="80" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="18" fill="none" stroke="#B5FF45" strokeWidth="2" />
          <circle cx="32" cy="32" r="8" fill="#A2ABB5" />
        </svg>
      </div>
      <div style={{
        width: '180px',
        height: '1px',
        background: '#111318',
        position: 'relative'
      }}>
        <div style={{
          position: 'absolute',
          left: 0,
          top: 0,
          height: '100%',
          width: `${progress}%`,
          background: '#B5FF45',
          transition: 'width 0.1s linear'
        }} />
      </div>
      <div style={{
        marginTop: '1.5rem',
        fontSize: '0.75rem',
        letterSpacing: '0.2em',
        color: '#9298A1'
      }}>
        {Math.floor(progress)}%
      </div>
    </div>
  );
}
