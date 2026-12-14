import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import confetti from 'canvas-confetti';
import { DistrictWorld, InteractiveObject } from './game/DistrictWorld';
import { CharacterController, CharacterInput } from './game/CharacterController';
import { NPCManager } from './game/NPCManager';
import { TrafficManager } from './game/TrafficManager';
import { soundEngine } from './audio/soundEngine';
import { PixelStreamingHeader } from './components/PixelStreamingHeader';
import { GameHUD } from './components/GameHUD';
import { TerminalModal } from './components/TerminalModal';
import { QuickViewModal } from './components/QuickViewModal';
import { ControlsOverlay } from './components/ControlsOverlay';
import { MobileControls } from './components/MobileControls';
import { DISTRICT_MISSIONS, DEVELOPER_PROFILE } from './data/portfolioData';
import { LocationType, TimeOfDay, Mission } from './types';

export default function App() {
  const mountRef = useRef<HTMLDivElement>(null);

  // Engine refs
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const worldRef = useRef<DistrictWorld | null>(null);
  const characterRef = useRef<CharacterController | null>(null);
  const npcManagerRef = useRef<NPCManager | null>(null);
  const trafficManagerRef = useRef<TrafficManager | null>(null);

  // Input states
  const inputRef = useRef<CharacterInput>({
    forward: false,
    backward: false,
    left: false,
    right: false,
    sprint: false,
    jump: false,
    interact: false,
    flashlight: false
  });

  // UI States
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>('golden');
  const [fps, setFps] = useState<number>(60);
  const [radioStation, setRadioStation] = useState<number>(1);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isPointerLocked, setIsPointerLocked] = useState<boolean>(false);
  const lastPointerLockExitRef = useRef<number>(0);

  // HUD & Game Loop States
  const [playerPos, setPlayerPos] = useState<{ x: number; y: number; z: number }>({ x: 0, y: 0, z: 18 });
  const [playerRotY, setPlayerRotY] = useState<number>(0);
  const [stamina, setStamina] = useState<number>(100);
  const [isSprinting, setIsSprinting] = useState<boolean>(false);
  const [isFlashlightOn, setIsFlashlightOn] = useState<boolean>(false);
  const [currentDistrictName, setCurrentDistrictName] = useState<string>('Central Tech Plaza');

  // Missions & Objectives
  const [missions, setMissions] = useState<Mission[]>(DISTRICT_MISSIONS);
  const [activeMissionIdx, setActiveMissionIdx] = useState<number>(0);

  // Interactivity
  const [nearbyInteractive, setNearbyInteractive] = useState<InteractiveObject | null>(null);
  const [isNearElevator, setIsNearElevator] = useState<boolean>(false);
  const [elevatorFloor, setElevatorFloor] = useState<number>(0);
  const [isElevatorMoving, setIsElevatorMoving] = useState<boolean>(false);

  // Modals
  const [activeTerminalType, setActiveTerminalType] = useState<LocationType | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState<boolean>(false);
  const [isControlsHelpOpen, setIsControlsHelpOpen] = useState<boolean>(false);

  // 1. Initialize Three.js Game World & Systems
  useEffect(() => {
    if (!mountRef.current) return;

    // A. Scene & Camera
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      250
    );
    camera.position.set(0, 3, 22);
    cameraRef.current = camera;

    // B. WebGL Renderer (Unreal Engine 5 PBR emulation)
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    rendererRef.current = renderer;

    mountRef.current.appendChild(renderer.domElement);

    // C. Initialize Game Modules
    const world = new DistrictWorld(scene);
    worldRef.current = world;
    world.setTimeOfDay(timeOfDay);

    const character = new CharacterController(camera);
    characterRef.current = character;
    scene.add(character.mesh);

    const npcManager = new NPCManager();
    npcManagerRef.current = npcManager;
    scene.add(npcManager.group);

    const trafficManager = new TrafficManager();
    trafficManagerRef.current = trafficManager;
    scene.add(trafficManager.group);

    // D. Window Resize Handler
    const handleResize = () => {
      if (!cameraRef.current || !rendererRef.current) return;
      cameraRef.current.aspect = window.innerWidth / window.innerHeight;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // E. Game Loop
    let animationFrameId: number;
    let lastTime = performance.now();
    let frameCount = 0;
    let lastFpsUpdate = performance.now();

    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const delta = Math.min(clock.getDelta(), 0.1);
      const now = performance.now();

      // FPS tracking
      frameCount++;
      if (now - lastFpsUpdate >= 1000) {
        setFps(frameCount);
        frameCount = 0;
        lastFpsUpdate = now;
      }

      if (characterRef.current && worldRef.current) {
        // Determine current district location
        const p = characterRef.current.position;
        let activeLocType = 'street';
        let districtLabel = 'Central Tech Plaza';

        if (p.x > 8 && p.z < 0) {
          activeLocType = 'nexus_studio';
          districtLabel = 'Nexus Development Studio';
        } else if (p.x < -10 && p.z < 0) {
          activeLocType = 'ai_lab';
          districtLabel = 'CyberCore AI Lab';
        } else if (p.x < -8 && p.z > 14) {
          activeLocType = 'infra_facility';
          districtLabel = 'Titan Datacenter';
        } else if (p.y > 15) {
          activeLocType = 'penthouse';
          districtLabel = 'Skyline Penthouse (Fl 12)';
        } else if (Math.abs(p.x) < 10 && p.z > 0 && p.z < 18) {
          activeLocType = 'project_tower';
          districtLabel = 'Vanguard Project Tower';
        }

        setCurrentDistrictName(districtLabel);

        // Character update
        const groundY = p.y > 15 ? 28 : 0;
        characterRef.current.update(
          delta,
          inputRef.current,
          worldRef.current.collisionBoxes,
          groundY,
          activeLocType
        );

        // Update local HUD sync states
        setPlayerPos({ x: p.x, y: p.y, z: p.z });
        setPlayerRotY(characterRef.current.rotationY);
        setStamina(characterRef.current.stamina);
        setIsSprinting(characterRef.current.isSprinting);

        // World dynamic updates
        worldRef.current.update(delta, p);
        setElevatorFloor(worldRef.current.elevatorFloor);
        setIsElevatorMoving(worldRef.current.isElevatorMoving);

        // NPC & Traffic updates
        if (npcManagerRef.current) {
          npcManagerRef.current.update(delta, p);
        }
        if (trafficManagerRef.current) {
          trafficManagerRef.current.update(delta);
        }

        // Check Proximity Interactivity
        const nearbyObj = worldRef.current.getNearbyInteractiveObject(p);
        setNearbyInteractive(nearbyObj);

        // Elevator Proximity Check
        const distToLiftGround = p.distanceTo(new THREE.Vector3(0, 0, 2));
        const distToLiftPenthouse = p.distanceTo(new THREE.Vector3(0, 28, 2));
        setIsNearElevator(distToLiftGround < 4.2 || distToLiftPenthouse < 4.2);

        // Check Mission Trigger by Location
        setMissions(prevMissions => {
          let updated = false;
          const nextMissions = prevMissions.map((m, idx) => {
            if (!m.completed && m.targetLocation === activeLocType) {
              updated = true;
              soundEngine.playMissionComplete();
              confetti({
                particleCount: 50,
                spread: 60,
                origin: { y: 0.8 }
              });
              return { ...m, completed: true };
            }
            return m;
          });
          return updated ? nextMissions : prevMissions;
        });
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (rendererRef.current && rendererRef.current.domElement) {
        rendererRef.current.domElement.remove();
        rendererRef.current.dispose();
      }
    };
  }, []);

  // 2. Handle Time of Day Changes
  const handleSetTimeOfDay = (tod: TimeOfDay) => {
    setTimeOfDay(tod);
    if (worldRef.current) {
      worldRef.current.setTimeOfDay(tod);
    }
  };

  // 3. Handle Radio Station Changes
  const handleSetRadioStation = (st: number) => {
    setRadioStation(st);
    soundEngine.setRadioStation(st);
  };

  // 4. Handle Audio Mute
  const handleToggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    soundEngine.setMuted(next);
  };

  // 5. Trigger In-Game Terminal Modal
  const handleOpenTerminal = (locType?: LocationType) => {
    soundEngine.playTerminalClick();
    const type = locType || (nearbyInteractive ? nearbyInteractive.type : 'nexus_studio');
    setActiveTerminalType(type);
  };

  // 6. Fast Teleport from Quick View
  const handleTeleport = (loc: LocationType) => {
    if (!characterRef.current) return;
    const teleportCoords: Record<LocationType, THREE.Vector3> = {
      nexus_studio: new THREE.Vector3(18, 0, -6),
      ai_lab: new THREE.Vector3(-22, 0, -8),
      project_tower: new THREE.Vector3(0, 0, 14),
      infra_facility: new THREE.Vector3(-20, 0, 18),
      penthouse: new THREE.Vector3(0, 28, 6),
      street: new THREE.Vector3(0, 0, 18)
    };

    const target = teleportCoords[loc] || new THREE.Vector3(0, 0, 18);
    characterRef.current.position.copy(target);
    characterRef.current.velocity.set(0, 0, 0);
    soundEngine.playPromptBeep();
  };

  // 7. Elevator Ride Execution
  const handleRideElevator = (targetFloor: 0 | 1) => {
    if (!worldRef.current || !characterRef.current) return;
    worldRef.current.triggerElevatorRide(targetFloor, () => {
      if (characterRef.current) {
        characterRef.current.position.y = targetFloor === 1 ? 28 : 0;
        characterRef.current.position.z = 6;
      }
    });
  };

  // 8. Keyboard & Mouse Input Listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      soundEngine.init();

      // Tab key toggles Quick View
      if (e.key === 'Tab') {
        e.preventDefault();
        setIsQuickViewOpen(prev => !prev);
        return;
      }

      // Escape key closes open modals
      if (e.key === 'Escape') {
        setActiveTerminalType(null);
        setIsQuickViewOpen(false);
        setIsControlsHelpOpen(false);
        return;
      }

      // E key interacts with nearby terminal / object
      if (e.key.toLowerCase() === 'e') {
        if (nearbyInteractive) {
          handleOpenTerminal(nearbyInteractive.type);
        } else if (isNearElevator) {
          handleRideElevator(elevatorFloor === 0 ? 1 : 0);
        }
        return;
      }

      // F key toggles Flashlight
      if (e.key.toLowerCase() === 'f') {
        if (characterRef.current) {
          const state = characterRef.current.toggleFlashlight();
          setIsFlashlightOn(state);
        }
        return;
      }

      // R key switches Radio station
      if (e.key.toLowerCase() === 'r') {
        handleSetRadioStation((radioStation + 1) % 4);
        return;
      }

      // H key opens Help
      if (e.key.toLowerCase() === 'h') {
        setIsControlsHelpOpen(prev => !prev);
        return;
      }

      // Movement keys
      if (e.key === 'w' || e.key === 'W' || e.key === 'ArrowUp') inputRef.current.forward = true;
      if (e.key === 's' || e.key === 'S' || e.key === 'ArrowDown') inputRef.current.backward = true;
      if (e.key === 'a' || e.key === 'A' || e.key === 'ArrowLeft') inputRef.current.left = true;
      if (e.key === 'd' || e.key === 'D' || e.key === 'ArrowRight') inputRef.current.right = true;
      if (e.key === 'Shift') inputRef.current.sprint = true;
      if (e.code === 'Space') inputRef.current.jump = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'w' || e.key === 'W' || e.key === 'ArrowUp') inputRef.current.forward = false;
      if (e.key === 's' || e.key === 'S' || e.key === 'ArrowDown') inputRef.current.backward = false;
      if (e.key === 'a' || e.key === 'A' || e.key === 'ArrowLeft') inputRef.current.left = false;
      if (e.key === 'd' || e.key === 'D' || e.key === 'ArrowRight') inputRef.current.right = false;
      if (e.key === 'Shift') inputRef.current.sprint = false;
      if (e.code === 'Space') inputRef.current.jump = false;
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (document.pointerLockElement && characterRef.current) {
        characterRef.current.rotateCamera(e.movementX, e.movementY);
      }
    };

    const handlePointerLockChange = () => {
      const locked = document.pointerLockElement !== null;
      setIsPointerLocked(locked);
      if (!locked) {
        lastPointerLockExitRef.current = performance.now();
      }
    };

    const handlePointerLockError = (e: Event) => {
      e.preventDefault?.();
      setIsPointerLocked(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('pointerlockchange', handlePointerLockChange);
    document.addEventListener('pointerlockerror', handlePointerLockError);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('pointerlockchange', handlePointerLockChange);
      document.removeEventListener('pointerlockerror', handlePointerLockError);
    };
  }, [nearbyInteractive, isNearElevator, elevatorFloor, radioStation]);

  // Release pointer lock automatically when any modal or overlay opens
  useEffect(() => {
    if ((activeTerminalType || isQuickViewOpen || isControlsHelpOpen) && document.pointerLockElement) {
      try {
        document.exitPointerLock?.();
      } catch {
        // Ignore exit errors
      }
    }
  }, [activeTerminalType, isQuickViewOpen, isControlsHelpOpen]);

  // Request Pointer Lock on Canvas Click
  const handleCanvasClick = () => {
    soundEngine.init();
    if (activeTerminalType || isQuickViewOpen || isControlsHelpOpen) return;
    if (!mountRef.current || document.pointerLockElement) return;

    // Avoid browser cooldown rejection when re-locking immediately after ESC / exit
    if (lastPointerLockExitRef.current > 0 && performance.now() - lastPointerLockExitRef.current < 1300) {
      return;
    }

    try {
      const lockPromise = mountRef.current.requestPointerLock?.() as unknown as Promise<void> | undefined;
      if (lockPromise && typeof lockPromise.catch === 'function') {
        lockPromise.catch(() => {
          // Ignore browser security/cooldown rejections on pointer lock acquisition
        });
      }
    } catch {
      // Ignore synchronous pointer lock errors
    }
  };

  // Find next uncompleted mission
  const activeMission = missions.find(m => !m.completed) || missions[missions.length - 1];
  const completedMissionsCount = missions.filter(m => m.completed).length;

  return (
    <div
      className="relative w-screen h-screen bg-neutral-950 overflow-hidden select-none font-sans"
      onClick={() => soundEngine.init()}
    >
      {/* 3D WebGL Canvas Container */}
      <div
        ref={mountRef}
        onClick={handleCanvasClick}
        className="absolute inset-0 w-full h-full cursor-crosshair"
      />

      {/* Unreal Pixel Streaming Header */}
      <PixelStreamingHeader
        timeOfDay={timeOfDay}
        onSetTimeOfDay={handleSetTimeOfDay}
        fps={fps}
        radioStation={radioStation}
        onSetRadioStation={handleSetRadioStation}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        onOpenQuickView={() => setIsQuickViewOpen(true)}
        onToggleHelp={() => setIsControlsHelpOpen(prev => !prev)}
      />

      {/* In-Game GTA HUD (MiniMap, Stamina, Mission, Interaction prompt) */}
      <GameHUD
        playerX={playerPos.x}
        playerZ={playerPos.z}
        playerRotationY={playerRotY}
        stamina={stamina}
        isSprinting={isSprinting}
        isFlashlightOn={isFlashlightOn}
        activeMission={activeMission}
        completedMissionsCount={completedMissionsCount}
        totalMissions={missions.length}
        interactionPrompt={nearbyInteractive ? nearbyInteractive.prompt : null}
        currentLocationName={currentDistrictName}
        isNearElevator={isNearElevator}
        elevatorFloor={elevatorFloor}
        isElevatorMoving={isElevatorMoving}
        onOpenTerminal={() => handleOpenTerminal()}
        onRideElevator={handleRideElevator}
        isPointerLocked={isPointerLocked}
      />

      {/* On-Screen Mobile / Touch Controls */}
      <MobileControls
        onInputChange={fn => {
          inputRef.current = fn(inputRef.current);
        }}
        onInteract={() => {
          if (nearbyInteractive) handleOpenTerminal(nearbyInteractive.type);
          else if (isNearElevator) handleRideElevator(elevatorFloor === 0 ? 1 : 0);
        }}
        onToggleFlashlight={() => {
          if (characterRef.current) {
            const state = characterRef.current.toggleFlashlight();
            setIsFlashlightOn(state);
          }
        }}
      />

      {/* Interactive Location Terminals Modal */}
      {activeTerminalType && (
        <TerminalModal
          locationType={activeTerminalType}
          onClose={() => setActiveTerminalType(null)}
        />
      )}

      {/* Quick View Executive Dossier Modal */}
      <QuickViewModal
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
        onTeleport={handleTeleport}
      />

      {/* Controls Overlay Guide */}
      <ControlsOverlay
        isOpen={isControlsHelpOpen}
        onClose={() => setIsControlsHelpOpen(false)}
      />
    </div>
  );
}
