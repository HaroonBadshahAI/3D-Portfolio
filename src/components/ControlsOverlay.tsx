import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Gamepad2 } from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';

interface ControlsOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ControlsOverlay: React.FC<ControlsOverlayProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const controls = [
    { key: 'W A S D / Arrows', desc: 'Walk forward, backward, strafe left/right' },
    { key: 'Mouse Movement', desc: 'Third-person camera orbit and pitch' },
    { key: 'Left Click', desc: 'Lock pointer for seamless mouse-look' },
    { key: 'Shift (Hold)', desc: 'Sprint / Run (Consumes stamina meter)' },
    { key: 'Spacebar', desc: 'Jump over obstacles & curbs' },
    { key: 'E / Click Prompt', desc: 'Interact with terminals, workstations & elevators' },
    { key: 'F', desc: 'Toggle shoulder flashlight beam' },
    { key: 'Tab', desc: 'Toggle Quick View (Direct Resume & Portfolio mode)' },
    { key: 'R', desc: 'Switch in-game GTA Radio station' }
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="relative w-full max-w-lg rounded-md bg-zinc-950 border border-zinc-800 shadow-2xl p-6 text-zinc-100 space-y-5"
        >
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
            <div className="flex items-center space-x-2.5 font-game font-bold text-base text-zinc-100 tracking-wide">
              <Gamepad2 className="w-5 h-5 text-orange-500" />
              <span>GAMEPLAY CONTROLS & NAVIGATION</span>
            </div>
            <button
              onClick={() => {
                soundEngine.playTerminalClick();
                onClose();
              }}
              className="p-1 rounded-sm bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-2.5 max-h-[60vh] overflow-y-auto pr-1">
            {controls.map((c, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-2.5 rounded-sm bg-zinc-900/70 border border-zinc-800/80 text-xs"
              >
                <span className="font-mono font-bold text-orange-400 px-2.5 py-1 rounded-sm bg-zinc-950 border border-zinc-800">
                  {c.key}
                </span>
                <span className="text-zinc-300 font-sans text-right max-w-xs">{c.desc}</span>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-zinc-800 flex justify-end">
            <button
              onClick={() => {
                soundEngine.playTerminalClick();
                onClose();
              }}
              className="px-5 py-2 rounded-sm bg-orange-600 hover:bg-orange-500 text-black font-game font-bold text-xs tracking-wider transition-all shadow-md active:scale-95"
            >
              RESUME GAMEPLAY
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

