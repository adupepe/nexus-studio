import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import { Suspense } from 'react';
import NexusCore from '../scenes/NexusCore';
import { useLanguage } from '../hooks/LanguageContext';
import { config } from '../data/config';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="hero" style={{ height: '100vh', padding: 0, position: 'relative' }}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 2]}
        style={{ position: 'absolute', inset: 0 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.2} />
          <directionalLight position={[5, 5, 5]} intensity={1.2} color="#ffffff" />
          <pointLight position={[-5, 3, 2]} intensity={0.8} color="#B5FF45" />
          <NexusCore />
          <ContactShadows opacity={0.4} scale={10} blur={2} far={4} />
          <Environment preset="city" />
          <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 1.8} minPolarAngle={Math.PI / 3} />
        </Suspense>
      </Canvas>

      <div style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        pointerEvents: 'none',
        zIndex: 10
      }}>
        <h1 className="display" style={{ marginBottom: '1.5rem', maxWidth: '90%' }}>
          ENGINEERING<br />DIGITAL<br />EXPERIENCES
        </h1>
        <p style={{
          fontSize: '1.1rem',
          color: '#9298A1',
          maxWidth: '480px',
          marginBottom: '3rem',
          lineHeight: 1.6
        }}>
          Precision-engineered digital experiences that combine industrial luxury with advanced interaction design.
        </p>
        <div style={{ display: 'flex', gap: '1.5rem', pointerEvents: 'auto' }}>
          <button className="btn" onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}>
            {t('explore')}
          </button>
          <button className="btn btn-primary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            {t('startProject')}
          </button>
        </div>
      </div>

      <div style={{
        position: 'absolute',
        bottom: '2rem',
        left: '50%',
        transform: 'translateX(-50%)',
        color: '#9298A1',
        fontSize: '0.75rem',
        letterSpacing: '0.2em'
      }}>
        SCROLL
      </div>
    </section>
  );
}
