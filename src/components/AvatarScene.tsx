import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import { AvatarConfig } from '../data/avatars';
import { AvatarModel } from './AvatarModel';

type AvatarSceneProps = {
  config: AvatarConfig;
};

function Loader() {
  return <Html center>Loading avatar assets…</Html>;
}

export function AvatarScene({ config }: AvatarSceneProps) {
  return (
    <div className="scene-shell">
      <Canvas camera={{ position: [0, 1.4, 3.2], fov: 35 }}>
        <color attach="background" args={['#f4f6fb']} />
        <ambientLight intensity={0.75} />
        <directionalLight intensity={1.1} position={[4, 6, 4]} />
        <hemisphereLight intensity={0.5} groundColor="#d1d8e0" />

        <Suspense fallback={<Loader />}>
          <group position={[0, -1, 0]}>
            <AvatarModel config={config} />
          </group>
        </Suspense>

        <OrbitControls
          enablePan={false}
          minDistance={2.8}
          maxDistance={4.5}
          minPolarAngle={Math.PI / 2.5}
          maxPolarAngle={Math.PI / 2}
          autoRotate
          autoRotateSpeed={0.8}
        />
      </Canvas>
    </div>
  );
}
