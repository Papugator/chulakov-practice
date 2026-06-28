"use client";

import { useState } from "react";

import GameScene from "@/widgets/game-scene/ui/GameScene";
import Hud from "@/widgets/hud/ui/Hud";
import MissionDialog from "@/features/mission-dialog/ui/MissionDialog";
import IntroScreen from "@/widgets/intro-screen/ui/IntroScreen";
import Minimap from "@/widgets/minimap/ui/Minimap";
import NpcPanel from "@/features/npc-interaction/ui/NpcPanel";
import GameComplete from "@/features/complete-misson/ui/GameComplete";
import PlayerControls from "@/features/player-controls/ui/PlayerControls";

export default function GameProcess() {
  const [started, setStarted] =
    useState(false);

  if (!started) {
    return (
      <IntroScreen
        onStart={() => setStarted(true)}
      />
    );
  }

  return (
    <main className="relative w-full h-screen overflow-hidden">

      {/* Three.js */}
      <div className="absolute inset-0 z-0">
        <GameScene />
      </div>

      {/* UI */}
      <div className="absolute inset-0 z-50">

        <Hud />

        <MissionDialog />

        <NpcPanel />

        <Minimap />

        <GameComplete />

      </div>

      {/* Controls */}
      <PlayerControls />

    </main>
  );
}