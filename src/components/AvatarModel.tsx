import { useEffect, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import { Color, Material, Object3D } from 'three';
import { SkeletonUtils } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { AvatarConfig, avatarModelPathById, glassesPathById, shirtPathById } from '../data/avatars';

type AvatarModelProps = {
  config: AvatarConfig;
};

function findAnchorByName(scene: Object3D, candidates: string[]): Object3D | null {
  for (const candidate of candidates) {
    const found = scene.getObjectByName(candidate);
    if (found) return found;
  }
  return null;
}

export function AvatarModel({ config }: AvatarModelProps) {
  const avatarGltf = useGLTF(avatarModelPathById[config.avatarId]);
  const glassesPath = glassesPathById[config.glassesId];
  const shirtPath = shirtPathById[config.shirtId];

  const glassesGltf = glassesPath ? useGLTF(glassesPath) : null;
  const shirtGltf = useGLTF(shirtPath);

  const avatarScene = useMemo(() => SkeletonUtils.clone(avatarGltf.scene), [avatarGltf.scene]);
  const glassesScene = useMemo(() => (glassesGltf ? SkeletonUtils.clone(glassesGltf.scene) : null), [glassesGltf]);
  const shirtScene = useMemo(() => SkeletonUtils.clone(shirtGltf.scene), [shirtGltf.scene]);

  useEffect(() => {
    avatarScene.traverse((node) => {
      const lower = node.name.toLowerCase();
      if (lower === 'hair' || lower === 'hair_mesh' || lower.includes('hair')) {
        const mesh = node as Object3D & { material?: Material | Material[] };
        if (!mesh.material) return;
        const applyColor = (material: Material) => {
          const withColor = material as Material & { color?: Color };
          if (withColor.color) {
            withColor.color.set(config.hairColor);
          }
        };

        if (Array.isArray(mesh.material)) {
          mesh.material.forEach(applyColor);
        } else {
          applyColor(mesh.material);
        }
      }
    });
  }, [avatarScene, config.hairColor]);

  const headAnchor = findAnchorByName(avatarScene, ['Head', 'head', 'head_anchor']);
  const torsoAnchor = findAnchorByName(avatarScene, ['Spine', 'spine', 'Chest', 'Torso', 'torso_anchor']);

  return (
    <group>
      <primitive object={avatarScene} />

      {glassesScene && (
        <primitive
          object={glassesScene}
          position={headAnchor ? undefined : [0, 1.57, 0.03]}
          rotation={headAnchor ? undefined : [0, 0, 0]}
          scale={headAnchor ? 1 : 1}
        />
      )}

      <primitive
        object={shirtScene}
        position={torsoAnchor ? undefined : [0, 0.95, 0]}
        rotation={torsoAnchor ? undefined : [0, 0, 0]}
        scale={torsoAnchor ? 1 : 1}
      />
    </group>
  );
}

useGLTF.preload('/assets/avatars/avatar1.glb');
useGLTF.preload('/assets/avatars/avatar2.glb');
useGLTF.preload('/assets/avatars/avatar3.glb');
useGLTF.preload('/assets/glasses/glasses1.glb');
useGLTF.preload('/assets/glasses/glasses2.glb');
useGLTF.preload('/assets/shirts/shirt1.glb');
useGLTF.preload('/assets/shirts/shirt2.glb');
useGLTF.preload('/assets/shirts/shirt3.glb');
