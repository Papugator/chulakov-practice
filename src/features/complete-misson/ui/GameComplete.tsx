"use client";

import { usePlayerStore } from "@/entities/player/store";

export default function GameComplete() {
  const { score } = usePlayerStore();

  if (score < 30) return null;

  return (
    <div className="fixed inset-0 bg-black/90 text-white flex items-center justify-center z-50">
      <div className="text-center">
        <h1 className="text-5xl mb-4">
          Обучение завершено
        </h1>

        <p className="text-xl">
          Ты освоил ценности компании
        </p>
      </div>
    </div>
  );
}