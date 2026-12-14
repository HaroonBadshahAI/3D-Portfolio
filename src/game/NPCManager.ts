import * as THREE from 'three';
import { DISTRICT_NPCS } from '../data/portfolioData';
import { NPCData } from '../types';

export interface ActiveNPC {
  data: NPCData;
  mesh: THREE.Group;
  position: THREE.Vector3;
  targetPos?: THREE.Vector3;
  isPedestrian?: boolean;
  walkTimer: number;
}

export class NPCManager {
  public group: THREE.Group;
  public npcs: ActiveNPC[] = [];

  constructor() {
    this.group = new THREE.Group();
    this.spawnPortfolioCharacters();
    this.spawnDistrictPedestrians();
  }

  private spawnPortfolioCharacters() {
    const locations: Record<string, THREE.Vector3> = {
      npc_sarah: new THREE.Vector3(14, 0, -10),
      npc_marcus: new THREE.Vector3(-18, 0, -12),
      npc_elena: new THREE.Vector3(-16, 0, 20),
      npc_receptionist: new THREE.Vector3(0, 0, 5)
    };

    DISTRICT_NPCS.forEach(npc => {
      const pos = locations[npc.id] || new THREE.Vector3(0, 0, 0);
      const mesh = this.createHumanoidMesh(npc.avatarColor, npc.name);
      mesh.position.copy(pos);
      this.group.add(mesh);

      this.npcs.push({
        data: npc,
        mesh,
        position: pos.clone(),
        walkTimer: Math.random() * 10
      });
    });
  }

  private spawnDistrictPedestrians() {
    // Procedural citizens walking the sidewalks
    const pedestrianColors = ['#f43f5e', '#8b5cf6', '#10b981', '#f59e0b', '#06b6d4'];
    const spawnPoints = [
      new THREE.Vector3(8, 0, 16),
      new THREE.Vector3(-12, 0, 16),
      new THREE.Vector3(22, 0, 4),
      new THREE.Vector3(-22, 0, 2),
      new THREE.Vector3(10, 0, -22)
    ];

    spawnPoints.forEach((pt, i) => {
      const color = pedestrianColors[i % pedestrianColors.length];
      const mesh = this.createHumanoidMesh(color, `Citizen #${i + 1}`);
      mesh.position.copy(pt);
      this.group.add(mesh);

      this.npcs.push({
        data: {
          id: `ped_${i}`,
          name: `District Citizen`,
          role: 'Tech District Resident',
          location: 'Sidewalk',
          avatarColor: color,
          dialogue: [
            "Nice day in the district! Haroon's studio is buzzing today.",
            "Did you see the new autonomous AI agent cluster in CyberCore?",
            "The penthouse view at Vanguard Tower is phenomenal."
          ]
        },
        mesh,
        position: pt.clone(),
        targetPos: new THREE.Vector3(pt.x + (Math.random() * 10 - 5), 0, pt.z + (Math.random() * 10 - 5)),
        isPedestrian: true,
        walkTimer: Math.random() * 5
      });
    });
  }

  private createHumanoidMesh(accentColorHex: string, label: string): THREE.Group {
    const group = new THREE.Group();
    const color = new THREE.Color(accentColorHex);

    const skinMat = new THREE.MeshStandardMaterial({ color: 0xd4a373, roughness: 0.7 });
    const clothesMat = new THREE.MeshStandardMaterial({ color, roughness: 0.6 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.8 });

    // Torso
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.65, 0.28), clothesMat);
    torso.position.y = 1.1;
    torso.castShadow = true;
    group.add(torso);

    // Head
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.32, 0.28), skinMat);
    head.position.y = 1.6;
    head.castShadow = true;
    group.add(head);

    // Legs
    const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.7, 0.2), pantsMat);
    leftLeg.position.set(-0.14, 0.4, 0);
    leftLeg.castShadow = true;
    group.add(leftLeg);

    const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.7, 0.2), pantsMat);
    rightLeg.position.set(0.14, 0.4, 0);
    rightLeg.castShadow = true;
    group.add(rightLeg);

    // Overhead role halo ring
    const ringGeo = new THREE.RingGeometry(0.22, 0.26, 16);
    const ringMat = new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 1.95;
    group.add(ring);

    return group;
  }

  public update(delta: number, playerPos: THREE.Vector3) {
    this.npcs.forEach(npc => {
      npc.walkTimer += delta;

      // Make NPC turn head/body towards Haroon if nearby
      const distToPlayer = npc.mesh.position.distanceTo(playerPos);
      if (distToPlayer < 4.5) {
        const dir = new THREE.Vector3().subVectors(playerPos, npc.mesh.position).normalize();
        const targetAngle = Math.atan2(dir.x, dir.z);
        npc.mesh.rotation.y = THREE.MathUtils.lerp(npc.mesh.rotation.y, targetAngle, 5 * delta);
      } else if (npc.isPedestrian && npc.targetPos) {
        // Pedestrian procedural movement
        const moveDir = new THREE.Vector3().subVectors(npc.targetPos, npc.mesh.position);
        if (moveDir.length() < 0.6) {
          // Pick new nearby target point on sidewalk
          npc.targetPos.set(
            npc.position.x + (Math.random() * 12 - 6),
            0,
            npc.position.z + (Math.random() * 12 - 6)
          );
        } else {
          moveDir.normalize();
          npc.mesh.position.addScaledVector(moveDir, 1.4 * delta);
          const walkAngle = Math.atan2(moveDir.x, moveDir.z);
          npc.mesh.rotation.y = THREE.MathUtils.lerp(npc.mesh.rotation.y, walkAngle, 4 * delta);
          npc.mesh.position.y = Math.abs(Math.sin(npc.walkTimer * 6)) * 0.04;
        }
      }
    });
  }

  public getNearbyNPC(playerPos: THREE.Vector3, threshold: number = 3.2): ActiveNPC | null {
    for (const npc of this.npcs) {
      if (npc.mesh.position.distanceTo(playerPos) <= threshold) {
        return npc;
      }
    }
    return null;
  }
}
