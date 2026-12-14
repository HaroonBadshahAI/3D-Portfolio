import React from 'react';
import { Building2, ArrowUp, ArrowDown } from 'lucide-react';

interface ElevatorHUDProps {
  currentFloor: number; // 0: Ground, 1: Penthouse
  isMoving: boolean;
  onRideElevator: (targetFloor: 0 | 1) => void;
}

export const ElevatorHUD: React.FC<ElevatorHUDProps> = ({
  currentFloor,
  isMoving,
  onRideElevator
}) => {
  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-30 p-4 rounded-sm bg-zinc-950/95 border border-zinc-700 shadow-2xl text-zinc-100 backdrop-blur-md flex items-center space-x-4">
      <div className="flex items-center space-x-3">
        <div className="w-9 h-9 rounded-sm bg-zinc-900 border border-zinc-800 flex items-center justify-center">
          <Building2 className="w-5 h-5 text-orange-500" />
        </div>
        <div>
          <div className="text-[10px] font-mono text-zinc-400 font-bold tracking-wider">VANGUARD EXPRESS LIFT</div>
          <div className="text-sm font-game font-bold text-zinc-100">
            {isMoving ? (
              <span className="text-orange-500 animate-pulse">ELEVATOR TRANSITING...</span>
            ) : currentFloor === 0 ? (
              'GROUND LOBBY [LEVEL 0]'
            ) : (
              'SKYLINE PENTHOUSE [LEVEL 12]'
            )}
          </div>
        </div>
      </div>

      <div className="h-8 w-px bg-zinc-800" />

      {/* Button Controls */}
      <div className="flex items-center space-x-2">
        {currentFloor === 0 ? (
          <button
            disabled={isMoving}
            onClick={() => onRideElevator(1)}
            className="px-4 py-2 rounded-sm bg-orange-600 hover:bg-orange-500 disabled:opacity-50 text-black font-game font-bold text-xs flex items-center gap-1.5 transition-all shadow-md active:scale-95"
          >
            <ArrowUp className="w-4 h-4" /> ASCEND TO PENTHOUSE (FL 12)
          </button>
        ) : (
          <button
            disabled={isMoving}
            onClick={() => onRideElevator(0)}
            className="px-4 py-2 rounded-sm bg-orange-600 hover:bg-orange-500 disabled:opacity-50 text-black font-game font-bold text-xs flex items-center gap-1.5 transition-all shadow-md active:scale-95"
          >
            <ArrowDown className="w-4 h-4" /> DESCEND TO GROUND
          </button>
        )}
      </div>
    </div>
  );
};

