import React from 'react';
import { Target, CheckCircle, ChevronRight, Award } from 'lucide-react';
import { Mission } from '../types';

interface MissionBannerProps {
  mission: Mission;
  completedCount: number;
  totalMissions: number;
  interactionPrompt: string | null;
  onOpenTerminal?: () => void;
}

export const MissionBanner: React.FC<MissionBannerProps> = ({
  mission,
  completedCount,
  totalMissions,
  interactionPrompt,
  onOpenTerminal
}) => {
  return (
    <div className="fixed top-16 left-4 right-4 md:left-auto md:right-6 z-30 flex flex-col items-end space-y-2 pointer-events-none">
      {/* Geometric Balance Active Objective Card */}
      <div className="w-full md:w-84 p-4 rounded-sm bg-black/85 backdrop-blur-md border border-zinc-800 border-l-4 border-l-orange-600 shadow-2xl text-zinc-100 pointer-events-auto">
        <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
          <div className="flex items-center space-x-1.5 text-xs font-mono font-bold text-orange-500 tracking-wider">
            <Target className="w-3.5 h-3.5 text-orange-500" />
            <span>OBJECTIVE // ACTIVE</span>
          </div>
          <span className="text-[10px] font-mono text-zinc-400 bg-zinc-900 px-2 py-0.5 rounded-sm border border-zinc-800">
            {completedCount}/{totalMissions} COMPLETED
          </span>
        </div>

        <div className="mt-2.5 space-y-1">
          <h3 className="font-game font-bold text-sm text-zinc-100 tracking-wide">{mission.title}</h3>
          <span className="text-[11px] font-mono text-orange-400 block font-semibold">{mission.district}</span>
          <p className="text-xs text-zinc-300 leading-relaxed font-sans mt-1">
            {mission.description}
          </p>
        </div>

        <div className="mt-3 pt-2.5 border-t border-zinc-800 flex items-center justify-between text-[11px] font-mono text-zinc-400">
          <span className="flex items-center gap-1.5 text-orange-300 font-semibold">
            <Award className="w-3.5 h-3.5 text-orange-500" /> +{mission.xp} XP
          </span>
          <span className="text-zinc-500 text-[10px]">FOLLOW ORANGE RADAR</span>
        </div>
      </div>

      {/* In-Game Interaction Prompt Popup */}
      {interactionPrompt && (
        <div
          onClick={onOpenTerminal}
          className="w-full md:w-84 p-3 rounded-sm bg-zinc-900/95 backdrop-blur-md border border-orange-500/80 shadow-2xl shadow-orange-500/10 text-white pointer-events-auto cursor-pointer animate-pulse-ring"
        >
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-sm bg-orange-600 text-black font-game font-bold text-base flex items-center justify-center shrink-0 shadow-md">
              E
            </div>
            <div className="flex-1">
              <span className="text-[10px] font-mono text-orange-400 font-bold block uppercase tracking-wider">
                INTERACT AVAILABLE
              </span>
              <span className="text-xs font-game font-bold text-zinc-100 tracking-wide">
                {interactionPrompt}
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-orange-500" />
          </div>
        </div>
      )}
    </div>
  );
};

