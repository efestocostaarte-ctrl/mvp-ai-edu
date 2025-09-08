import { motion } from 'framer-motion';
import { useState } from 'react';

const levels = ["Junior", "Mid", "Senior", "Lead", "Mentor"];

export default function LevelBar({ xp }) {
  const maxXP = 500;
  const currentLevel = levels[Math.min(Math.floor(xp / 100), levels.length - 1)];
  const percent = Math.min((xp / maxXP) * 100, 100);
  return (
    <div className="w-full mb-4">
      <div className="flex justify-between items-center mb-1">
        <span className="font-bold text-accentPurple">Nivel: {currentLevel}</span>
        <span className="text-xs text-gray-400">{xp} XP</span>
      </div>
      <motion.div className="h-4 rounded-full bg-gray-800 overflow-hidden border border-purple-700">
        <motion.div initial={{ width: 0 }} animate={{ width: `${percent}%` }} transition={{ duration: 1 }} className="h-4 bg-gradient-to-r from-purple-700 via-orange-500 to-red-500" />
      </motion.div>
    </div>
  );
}
