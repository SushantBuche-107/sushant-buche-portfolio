import { Float, Instance, Instances, RoundedBox, useGLTF } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef } from "react";
import { CanvasTexture, MathUtils, type Group } from "three";
import { SceneErrorBoundary } from "@/components/three/SceneErrorBoundary";
import { usePageVisible } from "@/hooks/usePageVisible";

function Icon({ glyph, color }: { glyph: string; color: string }): React.ReactElement {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    const context = canvas.getContext("2d");
    if (!context) return null;
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = "bold 83px system-ui";
    context.fillStyle = color;
    context.fillText(glyph, 64, 67);
    return new CanvasTexture(canvas);
  }, [color, glyph]);
  useEffect(() => () => texture?.dispose(), [texture]);
  return (
    <mesh position={[0, 0, 0.121]}>
      <planeGeometry args={[0.65, 0.65]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} />
    </mesh>
  );
}

function WheatEmblem(): React.ReactElement {
  const { scene } = useGLTF("/models/wheat.glb", "/draco/");
  return <primitive object={scene} position={[0, 0, 0.16]} />;
}

function CameraMotion(): null {
  const scroll = useRef(0);
  useEffect(() => {
    const update = (): void => {
      scroll.current = Math.min(1, window.scrollY / window.innerHeight);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useFrame(({ camera, pointer }, delta) => {
    const step = Math.min(delta, 0.05);
    camera.position.x = MathUtils.damp(
      camera.position.x,
      pointer.x * 0.65 + scroll.current * 0.65,
      3,
      step,
    );
    camera.position.y = MathUtils.damp(
      camera.position.y,
      1.1 + pointer.y * 0.4 + scroll.current * 1.5,
      3,
      step,
    );
    camera.position.z = MathUtils.damp(camera.position.z, 8.6 - scroll.current * 0.5, 3, step);
    camera.lookAt(0, 0.1, 0);
  });
  return null;
}

function FirstFrame({ onReady }: { onReady: () => void }): null {
  const reported = useRef(false);
  useFrame(({ gl }) => {
    if (reported.current || gl.info.render.calls === 0) return;
    reported.current = true;
    onReady();
  });
  return null;
}

function MascotReaction({
  mascot,
  energyRef,
}: {
  mascot: React.RefObject<Group | null>;
  energyRef: React.RefObject<number>;
}): null {
  useFrame((_, delta) => {
    if (!mascot.current || energyRef.current <= 0) return;
    energyRef.current = Math.max(0, energyRef.current - Math.min(delta, 0.05) * 2.2);
    const squash = Math.sin(energyRef.current * Math.PI) * 0.085;
    mascot.current.scale.set(1 + squash, 1 - squash, 1 + squash * 0.5);
  });
  return null;
}

const tiles = [
  { glyph: "‹›", color: "#41234d", panel: "#e4bbed", position: [-2.05, 1.45, 0.02] },
  { glyph: "₹", color: "#774000", panel: "#ffd075", position: [2.05, 0.85, 0.3] },
  { glyph: "♧", color: "#124e3f", panel: "#9cdbc3", position: [-1.95, -0.7, 0.62] },
  { glyph: "✓", color: "#402430", panel: "#ffc1a7", position: [1.8, -1.12, 0.7] },
] as const;

export default function HeroScene({
  dark,
  active,
  onReady,
  wave,
}: {
  wave: number;
  dark: boolean;
  active: boolean;
  onReady: () => void;
}): React.ReactElement {
  const visible = usePageVisible();
  const clothing = dark ? "#bc674e" : "#287c64";
  const mascot = useRef<Group>(null);
  const energyRef = useRef(0);
  useEffect(() => {
    if (wave) energyRef.current = 1;
  }, [wave]);
  return (
    <Canvas
      aria-hidden="true"
      frameloop={visible && active ? "always" : "never"}
      dpr={[1, 1.35]}
      camera={{ position: [0, 1.1, 8.6], fov: 39 }}
    >
      <CameraMotion />
      <FirstFrame onReady={onReady} />
      <MascotReaction mascot={mascot} energyRef={energyRef} />
      <hemisphereLight args={["#fff5e8", "#514357", 2.2]} />
      <directionalLight position={[3, 5, 7]} color="#fff3dc" intensity={2.8} />
      <pointLight position={[-3, 2, -1]} color={dark ? "#e9a488" : "#ffe0a6"} intensity={16} />
      <mesh position={[0, -1.57, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.3, 48]} />
        <meshBasicMaterial color={dark ? "#3c3028" : "#d7bd9c"} />
      </mesh>
      <Float speed={1.35} floatIntensity={0.25} rotationIntensity={0.09}>
        <group
          ref={mascot}
          rotation={[0, -0.12, 0]}
          onClick={() => {
            energyRef.current = 1;
          }}
        >
          <mesh position={[0, 0.45, 0]} scale={[1, 1.09, 0.83]}>
            <sphereGeometry args={[0.72, 32, 24]} />
            <meshStandardMaterial color="#bc774e" />
          </mesh>
          <mesh position={[-0.05, 0.98, -0.09]} rotation={[0, 0, 0.18]} scale={[1, 0.51, 0.9]}>
            <sphereGeometry args={[0.73, 28, 20]} />
            <meshStandardMaterial color="#261c21" />
          </mesh>
          {[-0.24, 0.24].map((x) => (
            <mesh key={x} position={[x, 0.49, 0.605]} scale={[1, 1.25, 0.57]}>
              <sphereGeometry args={[0.06, 12, 12]} />
              <meshStandardMaterial color="#2b2023" />
            </mesh>
          ))}
          <mesh position={[0, 0.19, 0.56]} scale={[1, 0.38, 0.35]}>
            <sphereGeometry args={[0.16, 16, 12]} />
            <meshStandardMaterial color="#67372e" />
          </mesh>
          <RoundedBox args={[1.55, 1.22, 0.83]} radius={0.23} position={[0, -0.63, -0.05]}>
            <meshStandardMaterial color={clothing} />
          </RoundedBox>
          <RoundedBox
            args={[1.42, 0.86, 0.13]}
            radius={0.06}
            position={[0, -0.8, 0.79]}
            rotation={[-0.14, 0, 0]}
          >
            <meshStandardMaterial color={dark ? "#e3d7fd" : "#eedac1"} />
            <group position={[0, 0, -0.05]}>
              <Icon glyph="‹›" color="#3a2a44" />
            </group>
          </RoundedBox>
          <RoundedBox args={[1.5, 0.1, 0.89]} radius={0.045} position={[0, -1.22, 0.52]}>
            <meshStandardMaterial color="#746470" />
          </RoundedBox>
        </group>
      </Float>
      {tiles.map(({ glyph, color, panel, position }, index) => (
        <Float key={glyph} speed={1.1 + index * 0.25} floatIntensity={0.6} rotationIntensity={0.2}>
          <group
            position={[...position]}
            rotation={[0.1, 0.12 - index * 0.08, index % 2 ? 0.17 : -0.15]}
          >
            <RoundedBox args={[0.88, 0.88, 0.24]} radius={0.14}>
              <meshStandardMaterial color={panel} />
            </RoundedBox>
            {glyph === "♧" ? (
              <SceneErrorBoundary fallback={<Icon glyph={glyph} color={color} />}>
                <Suspense fallback={<Icon glyph={glyph} color={color} />}>
                  <WheatEmblem />
                </Suspense>
              </SceneErrorBoundary>
            ) : (
              <Icon glyph={glyph} color={color} />
            )}
          </group>
        </Float>
      ))}
      <Instances limit={18} range={18}>
        <icosahedronGeometry args={[0.035, 0]} />
        <meshStandardMaterial color={dark ? "#ead8ff" : "#815c45"} />
        {Array.from({ length: 18 }, (_, i) => (
          <Instance
            key={i}
            position={[Math.cos(i * 2.4) * 2.55, Math.sin(i * 2.4) * 1.98, Math.sin(i * 1.2) * 1.2]}
          />
        ))}
      </Instances>
    </Canvas>
  );
}
