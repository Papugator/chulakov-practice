"use client";

import { usePlayerStore } from "@/entities/player/store";

export default function Hud() {
  const { score, level } = usePlayerStore();

  return (
    <div className="absolute top-0 left-0 w-full p-4 flex justify-between text-white z-50">
      <div className="bg-black/60 p-3 rounded">
        <div>Уровень: {level}</div>
        <div>Очки: {score}</div>
      </div>

      <div className="bg-black/60 p-3 rounded">
        Corporate Training System
      </div>
    </div>
  );
}