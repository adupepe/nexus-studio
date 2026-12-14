import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Suspense, useState } from 'react';
import { useLanguage } from '../hooks/LanguageContext';

function LabScene({ color, exploded }: { color: string; exploded: boolean }) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[3, 3, 3]} intensity={1} />
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.2, 1.2, 1.2]} />
        <meshStandardMaterial color={color} metalness={0.7} roughness={0.3} />
      </mesh>
      {exploded && (
        <>
          <mesh position={[1.8, 0, 0]}>
            <boxGeometry args={[0.4, 0.4, 0.4]} />
            <meshStandardMaterial color="#A2ABB5" />
          </mesh>
          <mesh position={[-1.8, 0, 0]}>
            <sphereGeometry args={[0.3]} />
            <meshStandardMaterial color="#B5FF45" emissive="#B5FF45" emissiveIntensity={0.5} />
          </mesh>
        </>
      )}
      <OrbitControls enableDamping />
    </>
  );
}

export default function NexusLab() {
  const { t } = useLanguage();
  const [color, setColor] = useState('#A2ABB5');
  const [exploded, setExploded] = useState(false);

  return (
    <section id="lab" style={{ background: '#08090B' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <h2 className="display" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', marginBottom: '1rem' }}>
          {t('lab')}
        </h2>
        <p style={{ color: '#9298A1', maxWidth: '520px', marginBottom: '3rem' }}>
          Live technical demonstrations. All controls are functional.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }}>
          <div style={{ height: '500px', background: '#111318', border: '1px solid #222' }}>
            <Canvas camera={{ position: [3, 2, 3], fov: 45 }}>
              <Suspense fallback={null}>
                <LabScene color={color} exploded={exploded} />
              </Suspense>
            </Canvas>
          </div>
          <div>
            <h3 style={{ marginBottom: '1.5rem' }}>Interactive Controls</h3>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#9298A1', fontSize: '0.85rem' }}>Material Color</label>
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                style={{ width: '100%', height: '40px', background: 'none', border: '1px solid #A2ABB5' }}
              />
            </div>
            <button
              className="btn"
              onClick={() => setExploded(!exploded)}
              style={{ width: '100%' }}
            >
              {exploded ? 'Collapse Model' : 'Exploded View'}
            </button>
            <p style={{ marginTop: '2rem', color: '#9298A1', fontSize: '0.9rem', lineHeight: 1.6 }}>
              This scene demonstrates real-time material updates, exploded view, and camera control. 
              On production projects these systems scale to full product configurators.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
