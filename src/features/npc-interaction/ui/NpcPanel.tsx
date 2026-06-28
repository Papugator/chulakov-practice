"use client";

import { npcs } from "@/entities/npc/model";

export default function NpcPanel() {
  return (
    <div className="absolute bottom-5 left-5 bg-black/70 text-white p-4 rounded w-80 z-50">
      <h2 className="text-xl mb-2">
        NPC Диалоги
      </h2>

      {npcs.map((npc) => (
        <div
          key={npc.id}
          className="mb-3 border-b border-gray-600 pb-2"
        >
          <div className="font-bold">
            {npc.name}
          </div>

          <div className="text-sm text-gray-300">
            {npc.quote}
          </div>
        </div>
      ))}
    </div>
  );
}