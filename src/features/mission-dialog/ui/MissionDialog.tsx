"use client";

import { missions } from "@/entities/mission/model";

import { usePlayerStore } from "@/entities/player/store";

export default function MissionDialog() {
  const {
    x,
    z,
    completeMission,
    completed,
  } = usePlayerStore();

  const activeMission =
    missions.find((mission) => {
      const dx =
        mission.position.x - x;

      const dz =
        mission.position.z - z;

      const distance =
        Math.sqrt(
          dx * dx + dz * dz
        );

      return distance < 2;
    });

  if (!activeMission) {
    return (
      <div className="absolute top-20 left-5 bg-black/70 p-4 rounded text-white w-96 z-50">
        Подойди к одной из миссий
      </div>
    );
  }

  const isCompleted =
    completed.includes(
      activeMission.id
    );

  return (
    <div className="absolute top-20 left-5 bg-black/70 p-4 rounded text-white w-96">
      <h2 className="text-2xl mb-2">
        {activeMission.title}
      </h2>

      <p>
        {
          activeMission.description
        }
      </p>

      {!isCompleted ? (
        <button
          className="bg-green-500 px-3 py-2 rounded mt-4"
          onClick={() =>
            completeMission(
              activeMission.id
            )
          }
        >
          {
            activeMission.answer
          }
        </button>
      ) : (
        <div className="mt-4 text-green-400">
          Миссия выполнена
        </div>
      )}
    </div>
  );
}