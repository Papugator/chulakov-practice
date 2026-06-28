"use client";

import { useEffect } from "react";

import { usePlayerStore } from "@/entities/player/store";

export default function PlayerControls() {
  const move = usePlayerStore(
    (s) => s.move
  );

  useEffect(() => {
    const onKey = (
      e: KeyboardEvent
    ) => {
      if (e.key === "w")
        move(0, -0.5);

      if (e.key === "s")
        move(0, 0.5);

      if (e.key === "a")
        move(-0.5, 0);

      if (e.key === "d")
        move(0.5, 0);
    };

    window.addEventListener(
      "keydown",
      onKey
    );

    return () =>
      window.removeEventListener(
        "keydown",
        onKey
      );
  }, [move]);

  return null;
}