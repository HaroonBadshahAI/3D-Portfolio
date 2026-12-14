import React from 'react';
import {
  Radio,
  Sun,
  Sunset,
  Moon,
  Zap,
  Volume2,
  VolumeX,
  Layers,
  HelpCircle,
  Activity,
  Maximize2
} from 'lucide-react';
import { TimeOfDay } from '../types';
import { soundEngine } from '../audio/soundEngine';

interface PixelStreamingHeaderProps {
  timeOfDay: TimeOfDay;
  onSetTimeOfDay: (time: TimeOfDay) => void;
  fps: number;
  radioStation: number;
  onSetRadioStation: (station: number) => void;
  isMuted: boolean;
  onToggleMute: () => void;
  onOpenQuickView: () => void;
  onToggleHelp: () => void;
}

export const PixelStreamingHeader: React.FC<PixelStreamingHeaderProps> = ({
  timeOfDay,
  onSetTimeOfDay,
  fps,
  radioStation,
  onSetRadioStation,
  isMuted,
  onToggleMute,
  onOpenQuickView,
  onToggleHelp
}) => {
  const radioStations = [
    { id: 1, name: '98.4 SYNTHWAVE' },
    { id: 2, name: '104.2 CYBER BEATS' },
    { id: 3, name: '88.1 CHILL LO-FI' },
    { id: 0, name: 'RADIO OFF' }
  ];

  const handleNextRadio = () => {
    soundEngine.playTerminalClick();
    const next = (radioStation + 1) % radioStations.length;
    onSetRadioStation(next);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-14 px-4 sm:px-6 flex items-center justify-between bg-zinc-900/90 backdrop-blur-md border-b border-zinc-800 text-zinc-100 select-none">
      {/* Left: Brand Identity & Unreal Pixel Streaming Telemetry */}
      <div className="flex items-center space-x-3.5">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-orange-600 rounded-sm flex items-center justify-center font-game font-bold text-black text-sm shadow-md">
            HB
          </div>
          <div>
            <div className="font-game font-bold text-sm text-zinc-100 tracking-wider flex items-center gap-1.5">
              <span>HAROON BADSHAH</span>
              <span className="hidden lg:inline text-[10px] font-mono font-normal text-zinc-400 bg-zinc-800/80 px-1.5 py-0.5 rounded-sm border border-zinc-700">
                FULL STACK & AI
              </span>
            </div>
            <div className="text-[10px] font-mono text-zinc-400 tracking-tight flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>UE5 PIXEL STREAMING v5.4</span>
            </div>
          </div>
        </div>

        {/* Telemetry Chips */}
        <div className="hidden xl:flex items-center space-x-2 text-[11px] font-mono">
          <div className="flex items-center space-x-1.5 bg-zinc-950 px-2.5 py-1 rounded-sm border border-zinc-800 text-emerald-400">
            <Activity className="w-3.5 h-3.5" />
            <span className="font-bold">{Math.round(fps)} FPS</span>
          </div>
          <div className="bg-zinc-950 px-2.5 py-1 rounded-sm border border-zinc-800 text-zinc-400">
            RTT: <span className="text-zinc-200 font-semibold">8ms</span>
          </div>
          <div className="bg-zinc-950 px-2.5 py-1 rounded-sm border border-zinc-800 text-orange-400">
            LUMEN: <span className="text-orange-300 font-semibold">ACTIVE</span>
          </div>
        </div>
      </div>

      {/* Center: District Time of Day Lighting Controller */}
      <div className="flex items-center space-x-1 bg-zinc-950 p-1 rounded-sm border border-zinc-800">
        <button
          onClick={() => {
            soundEngine.playTerminalClick();
            onSetTimeOfDay('day');
          }}
          className={`px-2.5 py-1 rounded-sm text-[11px] font-game flex items-center gap-1 transition-all ${
            timeOfDay === 'day'
              ? 'bg-orange-600 text-black font-bold shadow-sm'
              : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/60'
          }`}
          title="Daylight (Lumen Sun)"
        >
          <Sun className="w-3.5 h-3.5" />
          <span className="hidden md:inline">DAY</span>
        </button>

        <button
          onClick={() => {
            soundEngine.playTerminalClick();
            onSetTimeOfDay('golden');
          }}
          className={`px-2.5 py-1 rounded-sm text-[11px] font-game flex items-center gap-1 transition-all ${
            timeOfDay === 'golden'
              ? 'bg-orange-600 text-black font-bold shadow-sm'
              : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/60'
          }`}
          title="Golden Hour Dusk"
        >
          <Sunset className="w-3.5 h-3.5" />
          <span className="hidden md:inline">DUSK</span>
        </button>

        <button
          onClick={() => {
            soundEngine.playTerminalClick();
            onSetTimeOfDay('night');
          }}
          className={`px-2.5 py-1 rounded-sm text-[11px] font-game flex items-center gap-1 transition-all ${
            timeOfDay === 'night'
              ? 'bg-orange-600 text-black font-bold shadow-sm'
              : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/60'
          }`}
          title="Night City"
        >
          <Moon className="w-3.5 h-3.5" />
          <span className="hidden md:inline">NIGHT</span>
        </button>

        <button
          onClick={() => {
            soundEngine.playTerminalClick();
            onSetTimeOfDay('cyber');
          }}
          className={`px-2.5 py-1 rounded-sm text-[11px] font-game flex items-center gap-1 transition-all ${
            timeOfDay === 'cyber'
              ? 'bg-purple-600 text-white font-bold shadow-sm'
              : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/60'
          }`}
          title="Cyber Neon"
        >
          <Zap className="w-3.5 h-3.5" />
          <span className="hidden md:inline">CYBER</span>
        </button>
      </div>

      {/* Right Controls: Radio, Sound, Quick View, Help */}
      <div className="flex items-center space-x-2">
        {/* GTA Radio Player Button */}
        <button
          onClick={handleNextRadio}
          className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-sm bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-xs font-mono text-zinc-300 transition-colors"
          title="Switch GTA Radio Station"
        >
          <Radio className="w-3.5 h-3.5 text-orange-500" />
          <span className="font-semibold text-[11px]">{radioStations.find(r => r.id === radioStation)?.name}</span>
        </button>

        {/* Sound Toggle */}
        <button
          onClick={() => {
            soundEngine.playTerminalClick();
            onToggleMute();
          }}
          className={`p-2 rounded-sm border transition-colors ${
            isMuted
              ? 'bg-rose-950/40 border-rose-800/60 text-rose-400'
              : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700'
          }`}
          title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>

        {/* Quick View Button (Instant Portfolio Mode) */}
        <button
          onClick={() => {
            soundEngine.playTerminalClick();
            onOpenQuickView();
          }}
          className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-sm bg-orange-600 hover:bg-orange-500 text-black font-game font-bold text-xs tracking-wider transition-all shadow-md active:scale-95"
          title="Open Quick View (Resume & Portfolio Dossier)"
        >
          <Layers className="w-4 h-4" />
          <span className="hidden md:inline">QUICK VIEW [TAB]</span>
          <span className="md:hidden">DOSSIER</span>
        </button>

        {/* Controls Help Toggle */}
        <button
          onClick={() => {
            soundEngine.playTerminalClick();
            onToggleHelp();
          }}
          className="p-2 rounded-sm bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
          title="Controls Guide"
        >
          <HelpCircle className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};

