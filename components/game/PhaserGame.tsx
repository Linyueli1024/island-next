"use client";

import { useEffect } from "react";
import { destroyGame, startGame } from "@/game/main";

export default function PhaserGame() {
  useEffect(() => {
    startGame();

    return () => {
      destroyGame();
    };
  }, []);

  return (
    <div className="w-full h-full flex items-center justify-center bg-slate-950">
      <div
        id="phaser-container"
        className="border border-slate-700 rounded-xl overflow-hidden"
      />
    </div>
  );
}