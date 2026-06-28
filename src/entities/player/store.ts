import { create } from "zustand";

interface PlayerState {
  score: number;
  level: number;

  x: number;
  z: number;

  completed: number[];

  move: (
    dx: number,
    dz: number
  ) => void;

  completeMission: (
    id: number
  ) => void;
}

export const usePlayerStore =
  create<PlayerState>((set) => ({
    score: 0,

    level: 1,

    x: 0,
    z: 5,

    completed: [],

    move: (dx, dz) =>
      set((state) => ({
        x: state.x + dx,
        z: state.z + dz,
      })),

    completeMission: (id) =>
      set((state) => ({
        completed: [
          ...state.completed,
          id,
        ],

        score: state.score + 10,

        level:
          state.score >= 20
            ? 2
            : 1,
      })),
  }));