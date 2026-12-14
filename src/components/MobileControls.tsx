import React, { useRef, useState } from 'react';
import { ArrowUp, Zap, Flashlight } from 'lucide-react';
import { CharacterInput } from '../game/CharacterController';

interface MobileControlsProps {
  onInputChange: (fn: (prev: CharacterInput) => CharacterInput) => void;
  onInteract: () => void;
  onToggleFlashlight: () => void;
}

export const MobileControls: React.FC<MobileControlsProps> = ({
  onInputChange,
  onInteract,
  onToggleFlashlight
}) => {
  const joystickRef = useRef<HTMLDivElement>(null);
  const [knobPos, setKnobPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    handleTouchMove(e);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!joystickRef.current) return;
    const rect = joystickRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const touch = e.touches[0];
    const dx = touch.clientX - centerX;
    const dy = touch.clientY - centerY;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const maxRadius = rect.width / 2 - 10;

    let clampedX = dx;
    let clampedY = dy;
    if (dist > maxRadius) {
      clampedX = (dx / dist) * maxRadius;
      clampedY = (dy / dist) * maxRadius;
    }

    setKnobPos({ x: clampedX, y: clampedY });

    const normX = clampedX / maxRadius;
    const normY = clampedY / maxRadius;
    const threshold = 0.25;

    onInputChange(prev => ({
      ...prev,
      forward: normY < -threshold,
      backward: normY > threshold,
      left: normX < -threshold,
      right: normX > threshold
    }));
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    setKnobPos({ x: 0, y: 0 });
    onInputChange(prev => ({
      ...prev,
      forward: false,
      backward: false,
      left: false,
      right: false
    }));
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-30 flex items-end justify-between p-6 select-none md:hidden">
      {/* Left Virtual Joystick */}
      <div
        ref={joystickRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="w-32 h-32 rounded-full bg-zinc-950/80 border-2 border-zinc-700 backdrop-blur-sm pointer-events-auto relative flex items-center justify-center touch-none shadow-2xl"
      >
        <div className="w-12 h-12 rounded-full border border-orange-500/30" />
        <div
          className="w-12 h-12 rounded-full bg-orange-600/90 border border-white/60 absolute shadow-lg pointer-events-none transition-transform duration-75"
          style={{
            transform: `translate(${knobPos.x}px, ${knobPos.y}px)`
          }}
        />
      </div>

      {/* Right Action Buttons */}
      <div className="flex flex-col items-end space-y-3 pointer-events-auto">
        {/* Interact [E] */}
        <button
          onClick={onInteract}
          className="w-14 h-14 rounded-sm bg-orange-600 active:bg-orange-500 border border-white/40 text-black flex items-center justify-center font-game font-bold text-lg shadow-xl"
        >
          E
        </button>

        {/* Action Row */}
        <div className="flex items-center space-x-3">
          {/* Flashlight */}
          <button
            onClick={onToggleFlashlight}
            className="w-12 h-12 rounded-sm bg-zinc-900/90 active:bg-zinc-800 border border-zinc-700 text-zinc-200 flex items-center justify-center shadow-lg"
          >
            <Flashlight className="w-5 h-5 text-orange-400" />
          </button>

          {/* Jump */}
          <button
            onTouchStart={() => onInputChange(p => ({ ...p, jump: true }))}
            onTouchEnd={() => onInputChange(p => ({ ...p, jump: false }))}
            className="w-14 h-14 rounded-sm bg-zinc-900/90 active:bg-zinc-800 border border-zinc-700 text-white flex items-center justify-center shadow-lg font-bold"
          >
            <ArrowUp className="w-6 h-6 text-zinc-100" />
          </button>

          {/* Sprint */}
          <button
            onTouchStart={() => onInputChange(p => ({ ...p, sprint: true }))}
            onTouchEnd={() => onInputChange(p => ({ ...p, sprint: false }))}
            className="w-14 h-14 rounded-sm bg-orange-600 active:bg-orange-500 text-black flex items-center justify-center shadow-lg font-bold"
          >
            <Zap className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

