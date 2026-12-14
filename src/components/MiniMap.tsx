import React from 'react';
import { DISTRICT_MISSIONS } from '../data/portfolioData';
import { Mission } from '../types';

interface MiniMapProps {
  playerX: number;
  playerZ: number;
  playerRotationY: number;
  activeMission: Mission;
  onSelectMission?: (mission: Mission) => void;
}

export const MiniMap: React.FC<MiniMapProps> = ({
  playerX,
  playerZ,
  playerRotationY,
  activeMission
}) => {
  // Map world coordinate range [-40, 40] to radar canvas [0, 140]
  const radarSize = 140;
  const mapScale = 1.6; // Scale factor
  const centerX = radarSize / 2;
  const centerY = radarSize / 2;

  // Transform world coords to radar relative to player position
  const toRadar = (wx: number, wz: number) => {
    const relX = (wx - playerX) * mapScale;
    const relZ = (wz - playerZ) * mapScale;
    return {
      x: centerX + relX,
      y: centerY + relZ
    };
  };

  // Landmark locations
  const landmarks = [
    { name: 'NEXUS DEV', x: 18, z: -12, color: '#f97316' },
    { name: 'CYBER AI', x: -22, z: -14, color: '#a855f7' },
    { name: 'VANGUARD', x: 0, z: 8, color: '#38bdf8' },
    { name: 'TITAN CLOUD', x: -20, z: 24, color: '#10b981' }
  ];

  const targetCoords = activeMission ? toRadar(activeMission.coordinates[0], activeMission.coordinates[1]) : null;

  return (
    <div className="relative w-36 h-36 rounded-full border-2 border-zinc-700/60 bg-zinc-950/90 shadow-2xl ring-4 ring-black/60 overflow-hidden pointer-events-auto backdrop-blur-md">
      {/* Radar Background Grid */}
      <div className="absolute inset-0 radar-grid opacity-40" />

      {/* Radar Rings */}
      <div className="absolute inset-0 rounded-full border border-orange-500/20" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-20 h-20 rounded-full border border-orange-500/15" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border border-zinc-700/30" />
      </div>

      {/* Compass North Marker */}
      <div className="absolute top-1.5 left-1/2 -translate-x-1/2 text-[9px] font-mono font-bold text-orange-500">
        N
      </div>

      {/* Roads / City Street Lines on Radar */}
      <svg className="absolute inset-0 w-full h-full" viewBox={`0 0 ${radarSize} ${radarSize}`}>
        {/* South Road */}
        <line
          x1={toRadar(-40, 28).x}
          y1={toRadar(-40, 28).y}
          x2={toRadar(40, 28).x}
          y2={toRadar(40, 28).y}
          stroke="#27272a"
          strokeWidth="6"
          strokeOpacity="0.8"
        />
        {/* North Road */}
        <line
          x1={toRadar(-40, -28).x}
          y1={toRadar(-40, -28).y}
          x2={toRadar(40, -28).x}
          y2={toRadar(40, -28).y}
          stroke="#27272a"
          strokeWidth="6"
          strokeOpacity="0.8"
        />
        {/* East Road */}
        <line
          x1={toRadar(32, -40).x}
          y1={toRadar(32, -40).y}
          x2={toRadar(32, 40).x}
          y2={toRadar(32, 40).y}
          stroke="#27272a"
          strokeWidth="6"
          strokeOpacity="0.8"
        />
        {/* West Road */}
        <line
          x1={toRadar(-32, -40).x}
          y1={toRadar(-32, -40).y}
          x2={toRadar(-32, 40).x}
          y2={toRadar(-32, 40).y}
          stroke="#27272a"
          strokeWidth="6"
          strokeOpacity="0.8"
        />

        {/* GPS Waypoint Path to Target */}
        {targetCoords && (
          <line
            x1={centerX}
            y1={centerY}
            x2={targetCoords.x}
            y2={targetCoords.y}
            stroke="#ea580c"
            strokeWidth="2"
            strokeDasharray="4 3"
            strokeOpacity="0.9"
          />
        )}
      </svg>

      {/* Landmark Blips */}
      {landmarks.map((lm, i) => {
        const pt = toRadar(lm.x, lm.z);
        return (
          <div
            key={i}
            className="absolute w-2.5 h-2.5 -ml-1.25 -mt-1.25 rounded-sm shadow-sm"
            style={{
              left: `${pt.x}px`,
              top: `${pt.y}px`,
              backgroundColor: lm.color,
              boxShadow: `0 0 6px ${lm.color}`
            }}
            title={lm.name}
          />
        );
      })}

      {/* Active Objective Yellow GPS Marker */}
      {targetCoords && (
        <div
          className="absolute w-3.5 h-3.5 -ml-1.75 -mt-1.75 rounded-sm bg-orange-500 border border-white shadow-md flex items-center justify-center animate-bounce"
          style={{
            left: `${targetCoords.x}px`,
            top: `${targetCoords.y}px`
          }}
        >
          <div className="w-1.5 h-1.5 rounded-sm bg-black" />
        </div>
      )}

      {/* Player Center Marker: Geometric Diamond Direction Pointer */}
      <div
        className="absolute w-4 h-4 -ml-2 -mt-2 flex items-center justify-center"
        style={{
          left: `${centerX}px`,
          top: `${centerY}px`,
          transform: `rotate(${-(playerRotationY * 180) / Math.PI + 180}deg)`
        }}
      >
        <div className="w-2.5 h-2.5 bg-orange-600 border border-white rotate-45 shadow-[0_0_8px_#ea580c]" />
      </div>

      {/* District Label */}
      <div className="absolute bottom-1 left-0 right-0 text-center text-[8px] font-mono font-bold tracking-widest text-zinc-400 bg-zinc-950/90 py-0.5 border-t border-zinc-800">
        DISTRICT // HAROON
      </div>
    </div>
  );
};

