"use client";

import { Canvas } from "@react-three/fiber";

import {
  OrbitControls,
  Float,
  Text,
  Stars,
} from "@react-three/drei";

import { usePlayerStore } from "@/entities/player/store";

function MissionBox({
  position,
  color,
  text,
}: any) {
  return (
    <Float speed={2}>
      <mesh position={position}>
        <boxGeometry />

        <meshStandardMaterial
          color={color}
        />
      </mesh>

      <Text
        position={[
          position[0],
          position[1] + 1.5,
          position[2],
        ]}
        fontSize={0.4}
        color="white"
      >
        {text}
      </Text>
    </Float>
  );
}

export default function GameScene() {
  // ✅ Хук только внутри компонента
  const { x, z } =
    usePlayerStore();

  return (
    <div className="w-full h-screen bg-black">
      <Canvas camera={{ position: [0, 5, 12] }}>
        <ambientLight intensity={1} />

        <directionalLight
          position={[5, 5, 5]}
        />

        <Stars />

        <MissionBox
          position={[-4, 0, 0]}
          color="red"
          text="Ответственность"
        />

        <MissionBox
          position={[0, 0, 0]}
          color="blue"
          text="Прозрачность"
        />

        <MissionBox
          position={[4, 0, 0]}
          color="green"
          text="Скорость"
        />

        {/* Игрок */}
        <mesh position={[x, 0, z]}>
          <sphereGeometry args={[0.5]} />

          <meshStandardMaterial
            color="yellow"
          />
        </mesh>

        {/* Пол */}
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -1, 0]}
        >
          <planeGeometry args={[30, 30]} />

          <meshStandardMaterial
            color="#111"
          />
        </mesh>

        <OrbitControls />
      </Canvas>
    </div>
  );
}