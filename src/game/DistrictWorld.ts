import * as THREE from 'three';
import { LocationType, TimeOfDay } from '../types';
import { soundEngine } from '../audio/soundEngine';

export interface InteractiveObject {
  id: string;
  type: LocationType;
  title: string;
  prompt: string;
  position: THREE.Vector3;
  interactionRadius: number;
  highlightMesh?: THREE.Mesh;
}

export class DistrictWorld {
  public scene: THREE.Scene;
  public collisionBoxes: THREE.Box3[] = [];
  public interactiveObjects: InteractiveObject[] = [];
  
  // Lighting
  public dirLight: THREE.DirectionalLight;
  public hemiLight: THREE.HemisphereLight;
  public ambientLight: THREE.AmbientLight;
  public streetLights: THREE.SpotLight[] = [];
  public neonLights: THREE.PointLight[] = [];

  // Animated elements
  private automaticDoors: { left: THREE.Mesh; right: THREE.Mesh; triggerPos: THREE.Vector3; isOpen: boolean; openProgress: number }[] = [];
  private serverRackLEDs: THREE.Mesh[] = [];
  public elevatorCar: THREE.Group;
  public elevatorDoors: { left: THREE.Mesh; right: THREE.Mesh };
  public elevatorFloor: number = 0; // 0: Ground (y=0), 1: Penthouse (y=28)
  public isElevatorMoving: boolean = false;
  public elevatorY: number = 0;
  private ledTimer: number = 0;

  constructor(scene: THREE.Scene) {
    this.scene = scene;

    // 1. Setup Base Lighting & Sky Fog
    this.hemiLight = new THREE.HemisphereLight(0xffffff, 0x1e293b, 0.65);
    this.scene.add(this.hemiLight);

    this.ambientLight = new THREE.AmbientLight(0x0f172a, 0.45);
    this.scene.add(this.ambientLight);

    this.dirLight = new THREE.DirectionalLight(0xfff7ed, 1.8);
    this.dirLight.position.set(35, 50, 25);
    this.dirLight.castShadow = true;
    this.dirLight.shadow.mapSize.width = 2048;
    this.dirLight.shadow.mapSize.height = 2048;
    this.dirLight.shadow.camera.near = 0.5;
    this.dirLight.shadow.camera.far = 160;
    const d = 55;
    this.dirLight.shadow.camera.left = -d;
    this.dirLight.shadow.camera.right = d;
    this.dirLight.shadow.camera.top = d;
    this.dirLight.shadow.camera.bottom = -d;
    this.dirLight.shadow.bias = -0.0004;
    this.scene.add(this.dirLight);

    this.scene.fog = new THREE.FogExp2(0x090d16, 0.012);

    // 2. Build City District
    this.buildGroundAndRoads();
    this.buildNexusStudio();
    this.buildCyberCoreAILab();
    this.buildVanguardTower();
    this.buildTitanInfraFacility();
    this.buildSkylinePenthouse();
    this.buildStreetPropsAndLighting();
  }

  // Set Time of Day & Dynamic Lighting
  public setTimeOfDay(time: TimeOfDay) {
    if (time === 'day') {
      this.scene.fog!.color.setHex(0x94a3b8);
      this.hemiLight.color.setHex(0xffffff);
      this.hemiLight.groundColor.setHex(0x64748b);
      this.hemiLight.intensity = 0.8;
      this.dirLight.color.setHex(0xffffff);
      this.dirLight.intensity = 1.9;
      this.dirLight.position.set(30, 50, 20);
      this.streetLights.forEach(l => l.intensity = 0);
    } else if (time === 'golden') {
      this.scene.fog!.color.setHex(0x7c2d12);
      this.hemiLight.color.setHex(0xfde047);
      this.hemiLight.groundColor.setHex(0x431407);
      this.hemiLight.intensity = 0.7;
      this.dirLight.color.setHex(0xf97316);
      this.dirLight.intensity = 2.2;
      this.dirLight.position.set(45, 18, 30);
      this.streetLights.forEach(l => l.intensity = 8);
    } else if (time === 'night') {
      this.scene.fog!.color.setHex(0x020617);
      this.hemiLight.color.setHex(0x38bdf8);
      this.hemiLight.groundColor.setHex(0x020617);
      this.hemiLight.intensity = 0.3;
      this.dirLight.color.setHex(0x60a5fa);
      this.dirLight.intensity = 0.6;
      this.dirLight.position.set(-20, 35, -20);
      this.streetLights.forEach(l => l.intensity = 18);
    } else if (time === 'cyber') {
      this.scene.fog!.color.setHex(0x0f051d);
      this.hemiLight.color.setHex(0xa855f7);
      this.hemiLight.groundColor.setHex(0x06b6d4);
      this.hemiLight.intensity = 0.45;
      this.dirLight.color.setHex(0xec4899);
      this.dirLight.intensity = 0.8;
      this.dirLight.position.set(10, 30, -30);
      this.streetLights.forEach(l => l.intensity = 22);
    }
  }

  // Ground, Asphalt Roads, Zebra Crossings & Sidewalks
  private buildGroundAndRoads() {
    // 1. Base District Ground
    const groundGeo = new THREE.PlaneGeometry(140, 140);
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.9,
      metalness: 0.1
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.05;
    ground.receiveShadow = true;
    this.scene.add(ground);

    // 2. Asphalt Road Surfaces
    const roadMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.85,
      metalness: 0.2
    });

    // South Avenue (Z: 24 to 32)
    const southRoad = new THREE.Mesh(new THREE.PlaneGeometry(120, 8), roadMat);
    southRoad.rotation.x = -Math.PI / 2;
    southRoad.position.set(0, 0.01, 28);
    southRoad.receiveShadow = true;
    this.scene.add(southRoad);

    // North Avenue (Z: -24 to -32)
    const northRoad = new THREE.Mesh(new THREE.PlaneGeometry(120, 8), roadMat);
    northRoad.rotation.x = -Math.PI / 2;
    northRoad.position.set(0, 0.01, -28);
    northRoad.receiveShadow = true;
    this.scene.add(northRoad);

    // East Avenue (X: 28 to 36)
    const eastRoad = new THREE.Mesh(new THREE.PlaneGeometry(8, 64), roadMat);
    eastRoad.rotation.x = -Math.PI / 2;
    eastRoad.position.set(32, 0.01, 0);
    eastRoad.receiveShadow = true;
    this.scene.add(eastRoad);

    // West Avenue (X: -28 to -36)
    const westRoad = new THREE.Mesh(new THREE.PlaneGeometry(8, 64), roadMat);
    westRoad.rotation.x = -Math.PI / 2;
    westRoad.position.set(-32, 0.01, 0);
    westRoad.receiveShadow = true;
    this.scene.add(westRoad);

    // 3. Yellow Road Lane Divider Markings
    const stripeMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    for (let x = -50; x <= 50; x += 6) {
      const stripeSouth = new THREE.Mesh(new THREE.PlaneGeometry(3, 0.2), stripeMat);
      stripeSouth.rotation.x = -Math.PI / 2;
      stripeSouth.position.set(x, 0.02, 28);
      this.scene.add(stripeSouth);

      const stripeNorth = new THREE.Mesh(new THREE.PlaneGeometry(3, 0.2), stripeMat);
      stripeNorth.rotation.x = -Math.PI / 2;
      stripeNorth.position.set(x, 0.02, -28);
      this.scene.add(stripeNorth);
    }

    // 4. White Zebra Crosswalks
    const zebraMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
    [-15, 15].forEach(xPos => {
      for (let z = 24.5; z <= 31.5; z += 1.2) {
        const bar = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 3.5), zebraMat);
        bar.rotation.x = -Math.PI / 2;
        bar.position.set(xPos, 0.025, z);
        this.scene.add(bar);
      }
    });

    // 5. Central Plaza Concrete Paver Flooring
    const plazaGeo = new THREE.PlaneGeometry(56, 48);
    const plazaMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.7,
      metalness: 0.1
    });
    const plaza = new THREE.Mesh(plazaGeo, plazaMat);
    plaza.rotation.x = -Math.PI / 2;
    plaza.position.set(0, 0.03, 0);
    plaza.receiveShadow = true;
    this.scene.add(plaza);
  }

  // 1. NEXUS DEVELOPMENT STUDIO (Full Stack Skills & Architecture)
  private buildNexusStudio() {
    const origin = new THREE.Vector3(18, 0, -12);
    const width = 14;
    const depth = 12;
    const height = 5.5;

    // Building shell
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 });
    const floorMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.5 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.1, metalness: 0.9, transparent: true, opacity: 0.4 });

    // Floor
    const floor = new THREE.Mesh(new THREE.BoxGeometry(width, 0.1, depth), floorMat);
    floor.position.set(origin.x, 0.05, origin.y);
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Walls & Ceiling
    // Back Wall
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(width, height, 0.4), wallMat);
    backWall.position.set(origin.x, height / 2, origin.y - depth / 2);
    backWall.castShadow = true;
    backWall.receiveShadow = true;
    this.scene.add(backWall);
    this.collisionBoxes.push(new THREE.Box3().setFromObject(backWall));

    // Left Wall
    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, height, depth), wallMat);
    leftWall.position.set(origin.x - width / 2, height / 2, origin.y);
    leftWall.castShadow = true;
    this.scene.add(leftWall);
    this.collisionBoxes.push(new THREE.Box3().setFromObject(leftWall));

    // Right Wall
    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, height, depth), wallMat);
    rightWall.position.set(origin.x + width / 2, height / 2, origin.y);
    rightWall.castShadow = true;
    this.scene.add(rightWall);
    this.collisionBoxes.push(new THREE.Box3().setFromObject(rightWall));

    // Ceiling / Roof
    const roof = new THREE.Mesh(new THREE.BoxGeometry(width + 1, 0.6, depth + 1), wallMat);
    roof.position.set(origin.x, height + 0.3, origin.y);
    roof.castShadow = true;
    this.scene.add(roof);

    // Front Glass Wall with Door Gap
    const frontWallLeft = new THREE.Mesh(new THREE.BoxGeometry(4.5, height, 0.2), glassMat);
    frontWallLeft.position.set(origin.x - 4, height / 2, origin.y + depth / 2);
    this.scene.add(frontWallLeft);
    this.collisionBoxes.push(new THREE.Box3().setFromObject(frontWallLeft));

    const frontWallRight = new THREE.Mesh(new THREE.BoxGeometry(4.5, height, 0.2), glassMat);
    frontWallRight.position.set(origin.x + 4, height / 2, origin.y + depth / 2);
    this.scene.add(frontWallRight);
    this.collisionBoxes.push(new THREE.Box3().setFromObject(frontWallRight));

    // Automatic Sliding Glass Doors
    const doorMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.1, metalness: 0.8, transparent: true, opacity: 0.7 });
    const doorLeft = new THREE.Mesh(new THREE.BoxGeometry(1.6, 3.4, 0.08), doorMat);
    doorLeft.position.set(origin.x - 0.8, 1.7, origin.y + depth / 2);
    this.scene.add(doorLeft);

    const doorRight = new THREE.Mesh(new THREE.BoxGeometry(1.6, 3.4, 0.08), doorMat);
    doorRight.position.set(origin.x + 0.8, 1.7, origin.y + depth / 2);
    this.scene.add(doorRight);

    this.automaticDoors.push({
      left: doorLeft,
      right: doorRight,
      triggerPos: new THREE.Vector3(origin.x, 0, origin.y + depth / 2),
      isOpen: false,
      openProgress: 0
    });

    // Illuminated Neon Signboard: "NEXUS DEV STUDIO"
    const signBoard = new THREE.Mesh(
      new THREE.BoxGeometry(7, 1.2, 0.2),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 })
    );
    signBoard.position.set(origin.x, height + 0.2, origin.y + depth / 2 + 0.2);
    this.scene.add(signBoard);

    const signText = new THREE.Mesh(
      new THREE.BoxGeometry(6.2, 0.6, 0.05),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    signText.position.set(origin.x, height + 0.2, origin.y + depth / 2 + 0.32);
    this.scene.add(signText);

    // Warm Interior Point Light
    const studioLight = new THREE.PointLight(0x38bdf8, 18, 14);
    studioLight.position.set(origin.x, 3.8, origin.y);
    studioLight.castShadow = true;
    this.scene.add(studioLight);
    this.neonLights.push(studioLight);

    // INTERIOR PROPS: Development Desk Workstation
    const deskMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3, metalness: 0.7 });
    const desk = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.9, 1.4), deskMat);
    desk.position.set(origin.x, 0.45, origin.y - 1.5);
    desk.castShadow = true;
    this.scene.add(desk);
    this.collisionBoxes.push(new THREE.Box3().setFromObject(desk));

    // Dual Curved Ultra-Wide Monitors
    const monMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.5 });
    const screenMat = new THREE.MeshBasicMaterial({ color: 0x0284c7 });

    const mon1 = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.75, 0.06), screenMat);
    mon1.position.set(origin.x - 0.75, 1.35, origin.y - 1.4);
    mon1.rotation.y = 0.15;
    this.scene.add(mon1);

    const mon2 = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.75, 0.06), screenMat);
    mon2.position.set(origin.x + 0.75, 1.35, origin.y - 1.4);
    mon2.rotation.y = -0.15;
    this.scene.add(mon2);

    // Interactive Terminal Trigger Box
    this.interactiveObjects.push({
      id: 'term_nexus',
      type: 'nexus_studio',
      title: 'Nexus Full Stack Workstation',
      prompt: 'Access Full Stack Engineering Terminal',
      position: new THREE.Vector3(origin.x, 0, origin.y - 0.2),
      interactionRadius: 2.8
    });
  }

  // 2. CYBERCORE AI OPERATIONS & RESEARCH LAB (AI / RAG / MCP)
  private buildCyberCoreAILab() {
    const origin = new THREE.Vector3(-22, 0, -14);
    const width = 15;
    const depth = 14;
    const height = 6.0;

    const wallMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5, metalness: 0.4 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0xa855f7, roughness: 0.1, metalness: 0.9, transparent: true, opacity: 0.5 });

    // Floor
    const floor = new THREE.Mesh(new THREE.BoxGeometry(width, 0.1, depth), new THREE.MeshStandardMaterial({ color: 0x1e1b4b, roughness: 0.4 }));
    floor.position.set(origin.x, 0.05, origin.y);
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Walls
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(width, height, 0.4), wallMat);
    backWall.position.set(origin.x, height / 2, origin.y - depth / 2);
    backWall.castShadow = true;
    this.scene.add(backWall);
    this.collisionBoxes.push(new THREE.Box3().setFromObject(backWall));

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, height, depth), wallMat);
    leftWall.position.set(origin.x - width / 2, height / 2, origin.y);
    leftWall.castShadow = true;
    this.scene.add(leftWall);
    this.collisionBoxes.push(new THREE.Box3().setFromObject(leftWall));

    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, height, depth), wallMat);
    rightWall.position.set(origin.x + width / 2, height / 2, origin.y);
    rightWall.castShadow = true;
    this.scene.add(rightWall);
    this.collisionBoxes.push(new THREE.Box3().setFromObject(rightWall));

    // Roof
    const roof = new THREE.Mesh(new THREE.BoxGeometry(width + 1, 0.6, depth + 1), wallMat);
    roof.position.set(origin.x, height + 0.3, origin.y);
    this.scene.add(roof);

    // Front Glass Wall
    const frontWallLeft = new THREE.Mesh(new THREE.BoxGeometry(5.0, height, 0.2), glassMat);
    frontWallLeft.position.set(origin.x - 4.5, height / 2, origin.y + depth / 2);
    this.scene.add(frontWallLeft);
    this.collisionBoxes.push(new THREE.Box3().setFromObject(frontWallLeft));

    const frontWallRight = new THREE.Mesh(new THREE.BoxGeometry(5.0, height, 0.2), glassMat);
    frontWallRight.position.set(origin.x + 4.5, height / 2, origin.y + depth / 2);
    this.scene.add(frontWallRight);
    this.collisionBoxes.push(new THREE.Box3().setFromObject(frontWallRight));

    // Sliding Glass Doors
    const doorMat = new THREE.MeshStandardMaterial({ color: 0xc084fc, roughness: 0.1, metalness: 0.8, transparent: true, opacity: 0.75 });
    const doorLeft = new THREE.Mesh(new THREE.BoxGeometry(1.8, 3.6, 0.08), doorMat);
    doorLeft.position.set(origin.x - 0.9, 1.8, origin.y + depth / 2);
    this.scene.add(doorLeft);

    const doorRight = new THREE.Mesh(new THREE.BoxGeometry(1.8, 3.6, 0.08), doorMat);
    doorRight.position.set(origin.x + 0.9, 1.8, origin.y + depth / 2);
    this.scene.add(doorRight);

    this.automaticDoors.push({
      left: doorLeft,
      right: doorRight,
      triggerPos: new THREE.Vector3(origin.x, 0, origin.y + depth / 2),
      isOpen: false,
      openProgress: 0
    });

    // Neon Canopy: "CYBERCORE AI LABS"
    const signBoard = new THREE.Mesh(
      new THREE.BoxGeometry(8, 1.3, 0.2),
      new THREE.MeshStandardMaterial({ color: 0x0f172a })
    );
    signBoard.position.set(origin.x, height + 0.2, origin.y + depth / 2 + 0.2);
    this.scene.add(signBoard);

    const signText = new THREE.Mesh(
      new THREE.BoxGeometry(7.2, 0.65, 0.05),
      new THREE.MeshBasicMaterial({ color: 0xc084fc })
    );
    signText.position.set(origin.x, height + 0.2, origin.y + depth / 2 + 0.32);
    this.scene.add(signText);

    // Purple/Violet Lab Ambient Glow
    const labLight = new THREE.PointLight(0xa855f7, 22, 16);
    labLight.position.set(origin.x, 4.2, origin.y);
    labLight.castShadow = true;
    this.scene.add(labLight);
    this.neonLights.push(labLight);

    // INTERIOR PROPS: Central Hologram Core & Neural Console
    const corePedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(1.2, 1.4, 0.8, 16),
      new THREE.MeshStandardMaterial({ color: 0x1e1b4b, metalness: 0.9, roughness: 0.2 })
    );
    corePedestal.position.set(origin.x, 0.4, origin.y);
    corePedestal.castShadow = true;
    this.scene.add(corePedestal);
    this.collisionBoxes.push(new THREE.Box3().setFromObject(corePedestal));

    // Glowing Sphere (AI Agent Swarm Node)
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.65, 24, 24),
      new THREE.MeshStandardMaterial({
        color: 0xc084fc,
        roughness: 0.1,
        metalness: 0.8,
        emissive: 0xa855f7,
        emissiveIntensity: 0.6
      })
    );
    sphere.position.set(origin.x, 1.5, origin.y);
    this.scene.add(sphere);

    // Interactive Trigger
    this.interactiveObjects.push({
      id: 'term_ai_lab',
      type: 'ai_lab',
      title: 'CyberCore Neural Console',
      prompt: 'Launch AI Agents & RAG Workbench',
      position: new THREE.Vector3(origin.x, 0, origin.y + 1.8),
      interactionRadius: 2.8
    });
  }

  // 3. VANGUARD PROJECT TOWER & ELEVATOR HUB (Project Case Studies & Skyline Lift)
  private buildVanguardTower() {
    const origin = new THREE.Vector3(0, 0, 8);
    const width = 18;
    const depth = 16;
    const groundHeight = 6.5;
    const totalTowerHeight = 36;

    const towerMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.6 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.05, metalness: 0.95, transparent: true, opacity: 0.55 });

    // Tower Structure (Multi-Story Skyscraper)
    const towerShaft = new THREE.Mesh(new THREE.BoxGeometry(width, totalTowerHeight, depth), towerMat);
    towerShaft.position.set(origin.x, totalTowerHeight / 2, origin.y);
    towerShaft.castShadow = true;
    this.scene.add(towerShaft);

    // Ground Floor Lobby Interior Cutout
    // Front Glass Atrium
    const atrium = new THREE.Mesh(new THREE.BoxGeometry(width - 0.4, groundHeight, 0.2), glassMat);
    atrium.position.set(origin.x, groundHeight / 2, origin.y + depth / 2 + 0.1);
    this.scene.add(atrium);

    // Project Case Study Kiosks (4 Interactive Columns in the Lobby)
    const kioskCoords = [
      { x: origin.x - 5, z: origin.y + 2, title: 'Aegis AI Orchestrator', id: 'kiosk_aegis' },
      { x: origin.x - 2, z: origin.y + 2, title: 'OmniFlow ERP Suite', id: 'kiosk_omniflow' },
      { x: origin.x + 2, z: origin.y + 2, title: 'NeuroQuery RAG Engine', id: 'kiosk_neuroquery' },
      { x: origin.x + 5, z: origin.y + 2, title: 'HyperScale Cloud Fleet', id: 'kiosk_hyperscale' }
    ];

    kioskCoords.forEach((kiosk) => {
      const pedestal = new THREE.Mesh(
        new THREE.BoxGeometry(1.0, 1.1, 0.8),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.8, roughness: 0.2 })
      );
      pedestal.position.set(kiosk.x, 0.55, kiosk.z);
      pedestal.castShadow = true;
      this.scene.add(pedestal);
      this.collisionBoxes.push(new THREE.Box3().setFromObject(pedestal));

      // Display Screen
      const screen = new THREE.Mesh(
        new THREE.BoxGeometry(0.8, 0.55, 0.05),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
      );
      screen.position.set(kiosk.x, 1.25, kiosk.z + 0.35);
      screen.rotation.x = -0.25;
      this.scene.add(screen);
    });

    // Central Project Hub Interaction
    this.interactiveObjects.push({
      id: 'term_projects',
      type: 'project_tower',
      title: 'Vanguard Project Archives',
      prompt: 'Explore Production Case Studies & Demos',
      position: new THREE.Vector3(origin.x, 0, origin.y + 3.5),
      interactionRadius: 4.5
    });

    // Tower Sign: "VANGUARD TOWER"
    const towerSign = new THREE.Mesh(
      new THREE.BoxGeometry(10, 1.5, 0.2),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    towerSign.position.set(origin.x, groundHeight + 0.8, origin.y + depth / 2 + 0.2);
    this.scene.add(towerSign);

    // GLASS ELEVATOR SYSTEM
    // Glass elevator shaft along back-center of Vanguard Tower
    const shaftX = origin.x;
    const shaftZ = origin.y - depth / 2 + 2;

    const shaftFrameMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.8, roughness: 0.3 });
    const shaftGlassMat = new THREE.MeshStandardMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.35, roughness: 0.1 });

    // Shaft column
    const shaftGlass = new THREE.Mesh(new THREE.BoxGeometry(3.6, totalTowerHeight, 3.6), shaftGlassMat);
    shaftGlass.position.set(shaftX, totalTowerHeight / 2, shaftZ);
    this.scene.add(shaftGlass);

    // Elevator Carriage (Car)
    this.elevatorCar = new THREE.Group();
    this.elevatorCar.position.set(shaftX, 0, shaftZ);

    const carFloor = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.2, 3.2),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.9, roughness: 0.2 })
    );
    carFloor.position.y = 0.1;
    this.elevatorCar.add(carFloor);

    const carCeiling = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.2, 3.2),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.9, roughness: 0.2 })
    );
    carCeiling.position.y = 3.0;
    this.elevatorCar.add(carCeiling);

    // Interior Light in Elevator
    const carLight = new THREE.PointLight(0xffffff, 8, 6);
    carLight.position.set(0, 2.8, 0);
    this.elevatorCar.add(carLight);

    // Elevator Doors
    const eleDoorMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.1 });
    const eleDoorLeft = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.7, 0.05), eleDoorMat);
    eleDoorLeft.position.set(-0.6, 1.45, 1.55);
    this.elevatorCar.add(eleDoorLeft);

    const eleDoorRight = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.7, 0.05), eleDoorMat);
    eleDoorRight.position.set(0.6, 1.45, 1.55);
    this.elevatorCar.add(eleDoorRight);

    this.elevatorDoors = { left: eleDoorLeft, right: eleDoorRight };
    this.scene.add(this.elevatorCar);

    // Elevator Interaction Prompt at Ground and Top
    this.interactiveObjects.push({
      id: 'term_elevator_g',
      type: 'project_tower',
      title: 'Vanguard Express Elevator',
      prompt: 'Ride Glass Elevator to 12th Floor Penthouse',
      position: new THREE.Vector3(shaftX, 0, shaftZ + 2.2),
      interactionRadius: 2.5
    });

    this.interactiveObjects.push({
      id: 'term_elevator_ph',
      type: 'penthouse',
      title: 'Vanguard Express Elevator',
      prompt: 'Ride Elevator Down to Ground District',
      position: new THREE.Vector3(shaftX, 28, shaftZ + 2.2),
      interactionRadius: 2.5
    });
  }

  // 4. TITAN INFRASTRUCTURE FACILITY (Cloud, Kubernetes, Docker, CI/CD, AWS)
  private buildTitanInfraFacility() {
    const origin = new THREE.Vector3(-20, 0, 24);
    const width = 16;
    const depth = 12;
    const height = 5.5;

    const wallMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7, metalness: 0.3 });
    const floorMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6 });

    // Industrial Datacenter Shell
    const floor = new THREE.Mesh(new THREE.BoxGeometry(width, 0.1, depth), floorMat);
    floor.position.set(origin.x, 0.05, origin.y);
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Walls
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(width, height, 0.4), wallMat);
    backWall.position.set(origin.x, height / 2, origin.y - depth / 2);
    backWall.castShadow = true;
    this.scene.add(backWall);
    this.collisionBoxes.push(new THREE.Box3().setFromObject(backWall));

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, height, depth), wallMat);
    leftWall.position.set(origin.x - width / 2, height / 2, origin.y);
    this.scene.add(leftWall);
    this.collisionBoxes.push(new THREE.Box3().setFromObject(leftWall));

    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, height, depth), wallMat);
    rightWall.position.set(origin.x + width / 2, height / 2, origin.y);
    this.scene.add(rightWall);
    this.collisionBoxes.push(new THREE.Box3().setFromObject(rightWall));

    // Roof
    const roof = new THREE.Mesh(new THREE.BoxGeometry(width + 1, 0.6, depth + 1), wallMat);
    roof.position.set(origin.x, height + 0.3, origin.y);
    this.scene.add(roof);

    // Front Sliding Entrance Doors
    const doorMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.2, metalness: 0.8, transparent: true, opacity: 0.7 });
    const doorLeft = new THREE.Mesh(new THREE.BoxGeometry(1.6, 3.4, 0.08), doorMat);
    doorLeft.position.set(origin.x - 0.8, 1.7, origin.y + depth / 2);
    this.scene.add(doorLeft);

    const doorRight = new THREE.Mesh(new THREE.BoxGeometry(1.6, 3.4, 0.08), doorMat);
    doorRight.position.set(origin.x + 0.8, 1.7, origin.y + depth / 2);
    this.scene.add(doorRight);

    this.automaticDoors.push({
      left: doorLeft,
      right: doorRight,
      triggerPos: new THREE.Vector3(origin.x, 0, origin.y + depth / 2),
      isOpen: false,
      openProgress: 0
    });

    // Facility Signboard: "TITAN CLOUD & INFRA FACILITY"
    const signBoard = new THREE.Mesh(
      new THREE.BoxGeometry(8.5, 1.2, 0.2),
      new THREE.MeshBasicMaterial({ color: 0x10b981 })
    );
    signBoard.position.set(origin.x, height + 0.2, origin.y + depth / 2 + 0.2);
    this.scene.add(signBoard);

    // Green Datacenter Ambient Glow
    const infraLight = new THREE.PointLight(0x10b981, 16, 14);
    infraLight.position.set(origin.x, 3.8, origin.y);
    this.scene.add(infraLight);
    this.neonLights.push(infraLight);

    // 6 Server Rack Cabinets with Blinking Activity LEDs
    const rackMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.4, metalness: 0.8 });
    for (let r = 0; r < 6; r++) {
      const rx = origin.x - 5.5 + (r % 3) * 3.6;
      const rz = origin.y - 3 + Math.floor(r / 3) * 4;

      const rack = new THREE.Mesh(new THREE.BoxGeometry(1.6, 3.8, 1.2), rackMat);
      rack.position.set(rx, 1.9, rz);
      rack.castShadow = true;
      this.scene.add(rack);
      this.collisionBoxes.push(new THREE.Box3().setFromObject(rack));

      // LED Blinking Strips
      for (let l = 0; l < 4; l++) {
        const led = new THREE.Mesh(
          new THREE.BoxGeometry(1.2, 0.08, 0.05),
          new THREE.MeshBasicMaterial({ color: (r + l) % 2 === 0 ? 0x10b981 : 0x38bdf8 })
        );
        led.position.set(rx, 1.0 + l * 0.7, rz + 0.62);
        this.scene.add(led);
        this.serverRackLEDs.push(led);
      }
    }

    // Interactive Ops Desk
    this.interactiveObjects.push({
      id: 'term_infra',
      type: 'infra_facility',
      title: 'Titan Cloud & DevOps Ops Center',
      prompt: 'Access Kubernetes & CI/CD Telemetry',
      position: new THREE.Vector3(origin.x + 3.8, 0, origin.y + 2),
      interactionRadius: 2.8
    });
  }

  // 5. SKYLINE EXECUTIVE PENTHOUSE (Final Location — Contact / Hire Me)
  private buildSkylinePenthouse() {
    const origin = new THREE.Vector3(0, 28, 8); // At top of Vanguard Tower (Floor 12, y=28)
    const width = 16;
    const depth = 14;
    const height = 4.8;

    const floorMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.5 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.6 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.35, roughness: 0.05 });

    // Penthouse Floor & Open Balcony Deck
    const floor = new THREE.Mesh(new THREE.BoxGeometry(width, 0.2, depth), floorMat);
    floor.position.set(origin.x, origin.y + 0.1, origin.z);
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Panoramic Skyline Glass Walls
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(width, height, 0.2), glassMat);
    backWall.position.set(origin.x, origin.y + height / 2, origin.z - depth / 2);
    this.scene.add(backWall);

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.2, height, depth), glassMat);
    leftWall.position.set(origin.x - width / 2, origin.y + height / 2, origin.z);
    this.scene.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.2, height, depth), glassMat);
    rightWall.position.set(origin.x + width / 2, origin.y + height / 2, origin.z);
    this.scene.add(rightWall);

    // Executive Ceiling
    const roof = new THREE.Mesh(new THREE.BoxGeometry(width + 0.4, 0.4, depth + 0.4), floorMat);
    roof.position.set(origin.x, origin.y + height + 0.2, origin.z);
    this.scene.add(roof);

    // Warm Ambient Chandelier
    const chandeLight = new THREE.PointLight(0xfef08a, 14, 18);
    chandeLight.position.set(origin.x, origin.y + 3.8, origin.z);
    this.scene.add(chandeLight);

    // Executive Mahogany Desk & Laptop
    const desk = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.9, 1.6), woodMat);
    desk.position.set(origin.x, origin.y + 0.45, origin.z - 2);
    desk.castShadow = true;
    this.scene.add(desk);

    const laptop = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 0.4, 0.4),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    laptop.position.set(origin.x, origin.y + 1.05, origin.z - 2);
    this.scene.add(laptop);

    // Interactive Terminal for Contact / Hire Me
    this.interactiveObjects.push({
      id: 'term_penthouse',
      type: 'penthouse',
      title: 'Executive Hiring & Contact Suite',
      prompt: 'Open Hire Me & Direct Contact Dispatcher',
      position: new THREE.Vector3(origin.x, origin.y, origin.z - 0.6),
      interactionRadius: 2.8
    });
  }

  // Street Props, Street Lamps, Planters, Hydrants
  private buildStreetPropsAndLighting() {
    const lampPositions = [
      new THREE.Vector3(12, 0, 22),
      new THREE.Vector3(-12, 0, 22),
      new THREE.Vector3(12, 0, -22),
      new THREE.Vector3(-12, 0, -22),
      new THREE.Vector3(26, 0, 10),
      new THREE.Vector3(-26, 0, 10),
      new THREE.Vector3(26, 0, -10),
      new THREE.Vector3(-26, 0, -10)
    ];

    const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.8, roughness: 0.3 });

    lampPositions.forEach((pos) => {
      // Pole
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 5.2, 8), poleMat);
      pole.position.set(pos.x, 2.6, pos.z);
      pole.castShadow = true;
      this.scene.add(pole);
      this.collisionBoxes.push(new THREE.Box3().setFromObject(pole));

      // Overhang Arm
      const arm = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.1, 0.1), poleMat);
      arm.position.set(pos.x + 0.5, 5.1, pos.z);
      this.scene.add(arm);

      // Light Head Fixture
      const lightBulb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
      lightBulb.position.set(pos.x + 1.0, 5.0, pos.z);
      this.scene.add(lightBulb);

      // Spotlight cone pointing down to street
      const spot = new THREE.SpotLight(0xfef08a, 16, 18, Math.PI / 4, 0.5, 1.2);
      spot.position.set(pos.x + 1.0, 5.0, pos.z);
      const target = new THREE.Object3D();
      target.position.set(pos.x + 1.0, 0, pos.z);
      this.scene.add(target);
      spot.target = target;
      this.scene.add(spot);
      this.streetLights.push(spot);
    });

    // Planters with shrubs in Central Plaza
    const planterMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 });
    const shrubMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.9 });

    const planterCoords = [
      new THREE.Vector3(8, 0, 16),
      new THREE.Vector3(-8, 0, 16),
      new THREE.Vector3(8, 0, -2),
      new THREE.Vector3(-8, 0, -2)
    ];

    planterCoords.forEach(coord => {
      const box = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.6, 1.0), planterMat);
      box.position.set(coord.x, 0.3, coord.z);
      box.castShadow = true;
      this.scene.add(box);
      this.collisionBoxes.push(new THREE.Box3().setFromObject(box));

      const foliage = new THREE.Mesh(new THREE.DodecahedronGeometry(0.55), shrubMat);
      foliage.position.set(coord.x, 0.85, coord.z);
      foliage.castShadow = true;
      this.scene.add(foliage);
    });
  }

  // Elevator Ride Execution
  public triggerElevatorRide(targetFloor: 0 | 1, onArrival: () => void) {
    if (this.isElevatorMoving) return;
    this.isElevatorMoving = true;
    soundEngine.playDoorSlide();

    // Close doors first
    setTimeout(() => {
      soundEngine.playPromptBeep();
      const targetY = targetFloor === 1 ? 28 : 0;
      const startY = this.elevatorCar.position.y;
      const duration = 4000; // 4 seconds elevator ride
      const startTime = performance.now();

      const animateRide = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1.0, elapsed / duration);
        // Smooth easeInOut
        const ease = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;

        const currentY = startY + (targetY - startY) * ease;
        this.elevatorCar.position.y = currentY;
        this.elevatorY = currentY;

        if (progress < 1.0) {
          requestAnimationFrame(animateRide);
        } else {
          this.elevatorFloor = targetFloor;
          this.isElevatorMoving = false;
          soundEngine.playElevatorDing();
          soundEngine.playDoorSlide();
          onArrival();
        }
      };

      requestAnimationFrame(animateRide);
    }, 600);
  }

  // Update Dynamic World Animations (Automatic sliding doors, server LEDs, elevator)
  public update(delta: number, playerPos: THREE.Vector3) {
    // 1. Automatic Sliding Glass Doors sensor
    this.automaticDoors.forEach(door => {
      const dist = door.triggerPos.distanceTo(playerPos);
      const shouldOpen = dist < 3.8;

      if (shouldOpen && !door.isOpen) {
        door.isOpen = true;
        soundEngine.playDoorSlide();
      } else if (!shouldOpen && door.isOpen) {
        door.isOpen = false;
        soundEngine.playDoorSlide();
      }

      const targetProgress = door.isOpen ? 1.0 : 0.0;
      door.openProgress = THREE.MathUtils.lerp(door.openProgress, targetProgress, 6 * delta);

      // Slide left and right panels outwards
      const slideDist = 1.4;
      door.left.position.x = THREE.MathUtils.lerp(door.left.position.x, (door.triggerPos.x - 0.8) - (door.openProgress * slideDist), 8 * delta);
      door.right.position.x = THREE.MathUtils.lerp(door.right.position.x, (door.triggerPos.x + 0.8) + (door.openProgress * slideDist), 8 * delta);
    });

    // 2. Server Rack Activity LED Blinking
    this.ledTimer += delta * 12;
    if (this.ledTimer > 1.0) {
      this.ledTimer = 0;
      this.serverRackLEDs.forEach((led, idx) => {
        const mat = led.material as THREE.MeshBasicMaterial;
        mat.color.setHex(Math.random() > 0.3 ? (idx % 2 === 0 ? 0x10b981 : 0x38bdf8) : 0x0f172a);
      });
    }
  }

  // Check Nearest Interactive Terminal / Kiosk
  public getNearbyInteractiveObject(playerPos: THREE.Vector3): InteractiveObject | null {
    let nearest: InteractiveObject | null = null;
    let minDistance = Infinity;

    for (const obj of this.interactiveObjects) {
      const dist = obj.position.distanceTo(playerPos);
      if (dist <= obj.interactionRadius && dist < minDistance) {
        minDistance = dist;
        nearest = obj;
      }
    }
    return nearest;
  }
}
