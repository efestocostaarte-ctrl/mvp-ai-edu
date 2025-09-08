import { useState } from "react";

export default function XPBadge({ xp }) {
  const levels = [
    { name: "Starter", min: 0, color: "bg-green-700" },
    { name: "Pro", min: 100, color: "bg-blue-700" },
    { name: "Expert", min: 300, color: "bg-purple-700" },
  ];
  const level = levels.reverse().find(l => xp >= l.min) || levels[0];
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-bold text-white ${level.color}`}>{level.name} ({xp} XP)</span>
  );
}
