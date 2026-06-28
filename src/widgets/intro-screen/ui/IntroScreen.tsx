"use client";

interface Props {
  onStart: () => void;
}

export default function IntroScreen({ onStart }: Props) {
  return (
    <div className="fixed inset-0 bg-black text-white flex flex-col items-center justify-center z-50">
      <h1 className="text-6xl font-bold mb-4">
        Corporate Values Simulator
      </h1>

      <p className="text-gray-400 mb-8">
        Интерактивное обучение сотрудников
      </p>

      <button
        onClick={onStart}
        className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded text-xl"
      >
        Начать игру
      </button>
    </div>
  );
}