import * as THREE from 'three';

export interface TrafficCar {
  mesh: THREE.Group;
  speed: number;
  routeAxis: 'x' | 'z';
  direction: 1 | -1;
  minLimit: number;
  maxLimit: number;
  wheels: THREE.Mesh[];
  headlights: THREE.SpotLight[];
}

export class TrafficManager {
  public group: THREE.Group;
  public cars: TrafficCar[] = [];

  constructor() {
    this.group = new THREE.Group();
    this.spawnDistrictVehicles();
  }

  private spawnDistrictVehicles() {
    // Road lanes:
    // South main avenue: Z = 28, moving along X axis (-35 to +35)
    // North main avenue: Z = -28, moving along X axis (+35 to -35)
    // East avenue: X = 32, moving along Z axis (-35 to +35)
    // West avenue: X = -32, moving along Z axis (+35 to -35)

    const vehicleConfigs = [
      { axis: 'x' as const, dir: 1 as const, y: 0.1, z: 28, min: -38, max: 38, speed: 12, color: 0x0284c7, type: 'sedan' },
      { axis: 'x' as const, dir: 1 as const, y: 0.1, z: 28, min: -38, max: 38, speed: 10, color: 0xe11d48, type: 'sports', offset: -24 },
      { axis: 'x' as const, dir: -1 as const, y: 0.1, z: -28, min: -38, max: 38, speed: 11, color: 0x10b981, type: 'van' },
      { axis: 'x' as const, dir: -1 as const, y: 0.1, z: -28, min: -38, max: 38, speed: 13, color: 0xf59e0b, type: 'sedan', offset: 20 },
      { axis: 'z' as const, dir: 1 as const, y: 0.1, x: 32, min: -38, max: 38, speed: 9, color: 0x6366f1, type: 'sedan' },
      { axis: 'z' as const, dir: -1 as const, y: 0.1, x: -32, min: -38, max: 38, speed: 11, color: 0x64748b, type: 'van' }
    ];

    vehicleConfigs.forEach((cfg) => {
      const { mesh, wheels, headlights } = this.createVehicleMesh(cfg.color, cfg.type);
      
      let initialPos = new THREE.Vector3(0, cfg.y, 0);
      if (cfg.axis === 'x') {
        initialPos.set((cfg.offset || 0) + (cfg.dir === 1 ? cfg.min : cfg.max), cfg.y, cfg.z);
        mesh.rotation.y = cfg.dir === 1 ? Math.PI / 2 : -Math.PI / 2;
      } else {
        initialPos.set(cfg.x || 0, cfg.y, (cfg.offset || 0) + (cfg.dir === 1 ? cfg.min : cfg.max));
        mesh.rotation.y = cfg.dir === 1 ? 0 : Math.PI;
      }

      mesh.position.copy(initialPos);
      this.group.add(mesh);

      this.cars.push({
        mesh,
        speed: cfg.speed,
        routeAxis: cfg.axis,
        direction: cfg.dir,
        minLimit: cfg.min,
        maxLimit: cfg.max,
        wheels,
        headlights
      });
    });
  }

  private createVehicleMesh(bodyColorHex: number, type: string) {
    const group = new THREE.Group();
    const wheels: THREE.Mesh[] = [];
    const headlights: THREE.SpotLight[] = [];

    const bodyMat = new THREE.MeshStandardMaterial({
      color: bodyColorHex,
      roughness: 0.25,
      metalness: 0.8
    });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.1,
      metalness: 0.9,
      transparent: true,
      opacity: 0.8
    });
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.9 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.2 });

    const isVan = type === 'van';
    const isSports = type === 'sports';

    // Lower chassis
    const bodyLength = isVan ? 4.8 : (isSports ? 4.4 : 4.2);
    const bodyWidth = 1.9;
    const bodyHeight = isVan ? 1.4 : (isSports ? 0.65 : 0.8);

    const bodyGeo = new THREE.BoxGeometry(bodyWidth, bodyHeight, bodyLength);
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    bodyMesh.position.y = bodyHeight / 2 + 0.35;
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    group.add(bodyMesh);

    // Cabin / Roof
    const cabinLength = isVan ? 3.0 : 2.2;
    const cabinHeight = isVan ? 0.9 : 0.7;
    const cabinWidth = 1.6;
    const cabinGeo = new THREE.BoxGeometry(cabinWidth, cabinHeight, cabinLength);
    const cabinMesh = new THREE.Mesh(cabinGeo, glassMat);
    cabinMesh.position.set(0, bodyMesh.position.y + bodyHeight / 2 + cabinHeight / 2 - 0.05, isVan ? -0.4 : -0.2);
    cabinMesh.castShadow = true;
    group.add(cabinMesh);

    // Wheels (4)
    const wheelPositions = [
      { x: -bodyWidth / 2 - 0.05, z: bodyLength / 2 - 0.9 },
      { x: bodyWidth / 2 + 0.05, z: bodyLength / 2 - 0.9 },
      { x: -bodyWidth / 2 - 0.05, z: -bodyLength / 2 + 0.9 },
      { x: bodyWidth / 2 + 0.05, z: -bodyLength / 2 + 0.9 }
    ];

    const wheelGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.24, 16);
    wheelGeo.rotateZ(Math.PI / 2);

    wheelPositions.forEach(pos => {
      const wheel = new THREE.Mesh(wheelGeo, wheelMat);
      wheel.position.set(pos.x, 0.36, pos.z);
      wheel.castShadow = true;

      // Rim
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.26, 8), rimMat);
      rim.rotateZ(Math.PI / 2);
      wheel.add(rim);

      group.add(wheel);
      wheels.push(wheel);
    });

    // Front Headlights
    const lightZ = bodyLength / 2 + 0.1;
    [-0.6, 0.6].forEach(x => {
      const light = new THREE.SpotLight(0xfffbeb, 8, 22, Math.PI / 4, 0.5, 1.5);
      light.position.set(x, 0.6, lightZ);
      const target = new THREE.Object3D();
      target.position.set(x, 0, lightZ + 12);
      group.add(target);
      light.target = target;
      group.add(light);
      headlights.push(light);

      // Light bulb emitter
      const bulb = new THREE.Mesh(
        new THREE.BoxGeometry(0.3, 0.12, 0.05),
        new THREE.MeshBasicMaterial({ color: 0xfffbeb })
      );
      bulb.position.set(x, 0.6, lightZ);
      group.add(bulb);
    });

    // Rear Taillights
    const tailZ = -bodyLength / 2 - 0.05;
    [-0.6, 0.6].forEach(x => {
      const tail = new THREE.Mesh(
        new THREE.BoxGeometry(0.35, 0.12, 0.05),
        new THREE.MeshBasicMaterial({ color: 0xef4444 })
      );
      tail.position.set(x, 0.65, tailZ);
      group.add(tail);
    });

    return { mesh: group, wheels, headlights };
  }

  public update(delta: number) {
    this.cars.forEach(car => {
      const moveDist = car.speed * car.direction * delta;

      if (car.routeAxis === 'x') {
        car.mesh.position.x += moveDist;
        if (car.direction === 1 && car.mesh.position.x > car.maxLimit) {
          car.mesh.position.x = car.minLimit;
        } else if (car.direction === -1 && car.mesh.position.x < car.minLimit) {
          car.mesh.position.x = car.maxLimit;
        }
      } else {
        car.mesh.position.z += moveDist;
        if (car.direction === 1 && car.mesh.position.z > car.maxLimit) {
          car.mesh.position.z = car.minLimit;
        } else if (car.direction === -1 && car.mesh.position.z < car.minLimit) {
          car.mesh.position.z = car.maxLimit;
        }
      }

      // Rotate wheels
      car.wheels.forEach(w => {
        w.rotation.x += car.speed * delta * 2.5;
      });
    });
  }
}
