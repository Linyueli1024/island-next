"use client";

import dynamic from "next/dynamic";

const PhaserGame = dynamic(() => import("@/components/game/PhaserGame"), {
  ssr: false,
});

export default function WorldPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-5xl px-6 py-8">
        <h1 className="mb-4 text-2xl font-bold">My Pixel World</h1>
        <div className="aspect-video w-full">
          <PhaserGame />
        </div>
      </div>
    </main>
  );
}