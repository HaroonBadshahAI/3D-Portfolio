import React from 'react';
import { MiniMap } from './MiniMap';
import { MissionBanner } from './MissionBanner';
import { ElevatorHUD } from './ElevatorHUD';
import { Flashlight, Zap, Navigation } from 'lucide-react';
import { Mission } from '../types';

interface GameHUDProps {
  playerX: number;
  playerZ: number;
  playerRotationY: number;
  stamina: number;
  isSprinting: boolean;
  isFlashlightOn: boolean;
  activeMission: Mission;
  completedMissionsCount: number;
  totalMissions: number;
  interactionPrompt: string | null;
  currentLocationName: string;
  isNearElevator: boolean;
  elevatorFloor: number;
  isElevatorMoving: boolean;
  onOpenTerminal: () => void;
  onRideElevator: (targetFloor: 0 | 1) => void;
  isPointerLocked: boolean;
}

export const GameHUD: React.FC<GameHUDProps> = ({
  playerX,
  playerZ,
  playerRotationY,
  stamina,
  isSprinting,
  isFlashlightOn,
  activeMission,
  completedMissionsCount,
  totalMissions,
  interactionPrompt,
  currentLocationName,
  isNearElevator,
  elevatorFloor,
  isElevatorMoving,
  onOpenTerminal,
  onRideElevator,
  isPointerLocked
}) => {
  return (
    <div className="fixed inset-0 pointer-events-none z-20 select-none">
      {/* Top Right Mission Banner */}
      <MissionBanner
        mission={activeMission}
        completedCount={completedMissionsCount}
        totalMissions={totalMissions}
        interactionPrompt={interactionPrompt}
        onOpenTerminal={onOpenTerminal}
      />

      {/* Elevator Interactive Panel */}
      {isNearElevator && (
        <div className="pointer-events-auto">
          <ElevatorHUD
            currentFloor={elevatorFloor}
            isMoving={isElevatorMoving}
            onRideElevator={onRideElevator}
          />
        </div>
      )}

      {/* Bottom Left Geometric Radar + Stamina Meter */}
      <div className="fixed bottom-5 left-5 flex items-end space-x-3 pointer-events-auto">
        <MiniMap
          playerX={playerX}
          playerZ={playerZ}
          playerRotationY={playerRotationY}
          activeMission={activeMission}
        />

        {/* Stamina & Status Bars */}
        <div className="flex flex-col space-y-1.5 pb-1">
          {/* District Name Plate */}
          <div className="px-3 py-1 rounded-sm bg-zinc-950/90 backdrop-blur-md border border-zinc-800 text-xs font-mono font-bold text-orange-500 flex items-center gap-1.5 shadow-lg">
            <Navigation className="w-3 h-3 text-orange-500" />
            <span>{currentLocationName.toUpperCase()}</span>
          </div>

          {/* Stamina Meter */}
          <div className="w-36 bg-zinc-950/90 border border-zinc-800 rounded-sm p-1.5 backdrop-blur-md space-y-1 shadow-lg">
            <div className="flex justify-between text-[9px] font-mono font-bold">
              <span className="flex items-center gap-1 text-orange-500">
                <Zap className="w-2.5 h-2.5" /> STAMINA
              </span>
              <span className="text-zinc-400">{Math.round(stamina)}%</span>
            </div>
            <div className="w-full bg-zinc-800 h-1.5 rounded-sm overflow-hidden">
              <div
                className={`h-full rounded-sm transition-all duration-150 ${
                  isSprinting ? 'bg-orange-500' : 'bg-emerald-400'
                }`}
                style={{ width: `${stamina}%` }}
              />
            </div>
          </div>

          {/* Flashlight Indicator */}
          {isFlashlightOn && (
            <div className="px-2 py-0.5 rounded-sm bg-zinc-950/90 border border-orange-500/50 text-[10px] font-mono text-orange-400 flex items-center gap-1">
              <Flashlight className="w-2.5 h-2.5" /> LIGHT ACTIVE [F]
            </div>
          )}
        </div>
      </div>

      {/* Pointer Lock Helper Note */}
      {!isPointerLocked && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-10 px-4 py-1.5 rounded-sm bg-zinc-950/90 border border-zinc-800 text-xs font-mono text-zinc-300 backdrop-blur-sm shadow-xl hidden md:block">
          CLICK SCREEN TO CAPTURE MOUSE-LOOK // PRESS [ESC] TO RELEASE
        </div>
      )}
    </div>
  );
};

