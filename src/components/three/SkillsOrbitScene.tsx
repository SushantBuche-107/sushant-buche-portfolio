import { Canvas, useFrame } from "@react-three/fiber";
import { Instance, Instances } from "@react-three/drei";
import { useRef } from "react";
import { Group, MathUtils } from "three";
import { usePageVisible } from "@/hooks/usePageVisible";

function Sphere({ focus }: { focus: number }): React.ReactElement {
  const mesh = useRef<Group>(null);
  useFrame(({ pointer }, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.x = MathUtils.damp(mesh.current.rotation.x, pointer.y * 0.65, 3, delta);
    mesh.current.rotation.y = MathUtils.damp(
      mesh.current.rotation.y,
      focus * 0.85 + pointer.x * 0.85,
      3,
      delta,
    );
  });
  return (
    <group ref={mesh}>
      <mesh>
        <icosahedronGeometry args={[1.44, 2]} />
        <meshBasicMaterial color="#74a891" wireframe transparent opacity={0.24} />
      </mesh>
      <Instances limit={48}>
        <sphereGeometry args={[0.075, 12, 8]} />
        <meshStandardMaterial />
        {Array.from({ length: 48 }, (_, i) => {
          const y = 1 - (i + 0.5) / 24;
          const radius = Math.sqrt(1 - y * y);
          return (
            <Instance
              key={i}
              position={[
                1.5 * Math.cos(i * 2.4) * radius,
                y * 1.5,
                1.5 * Math.sin(i * 2.4) * radius,
              ]}
              color={i % 6 === focus ? "#f2a684" : "#659c84"}
              scale={i % 6 === focus ? 1.6 : 1}
            />
          );
        })}
      </Instances>
    </group>
  );
}

export default function SkillsOrbitScene({
  focus,
  active,
}: {
  focus: number;
  active: boolean;
}): React.ReactElement {
  const visible = usePageVisible();
  return (
    <Canvas
      aria-hidden="true"
      frameloop={visible && active ? "always" : "never"}
      dpr={[1, 1.25]}
      camera={{ position: [0, 0, 5], fov: 52 }}
    >
      <ambientLight intensity={2} />
      <directionalLight position={[3, 5, 4]} intensity={2} />
      <Sphere focus={focus} />
    </Canvas>
  );
}
