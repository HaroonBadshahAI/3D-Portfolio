import * as THREE from 'three';
import { soundEngine } from '../audio/soundEngine';

export interface CharacterInput {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  sprint: boolean;
  jump: boolean;
  interact: boolean;
  flashlight: boolean;
}

export class CharacterController {
  public mesh: THREE.Group;
  public camera: THREE.PerspectiveCamera;
  
  // Skeleton parts for procedural animation
  private head: THREE.Mesh;
  private torso: THREE.Mesh;
  private leftArm: THREE.Group;
  private rightArm: THREE.Group;
  private leftLeg: THREE.Group;
  private rightLeg: THREE.Group;
  private flashlightLight: THREE.SpotLight;
  private flashlightTarget: THREE.Object3D;

  // Physics & Movement state
  public position: THREE.Vector3 = new THREE.Vector3(0, 0, 18);
  public velocity: THREE.Vector3 = new THREE.Vector3(0, 0, 0);
  public rotationY: number = 0;
  public isGrounded: boolean = true;
  public stamina: number = 100;
  public isSprinting: boolean = false;
  public isFlashlightOn: boolean = false;
  
  // Camera Orbit / Spring Arm
  public cameraYaw: number = 0;
  public cameraPitch: number = 0.25; // radians
  public cameraDistance: number = 4.2;
  public minCameraPitch: number = -0.2;
  public maxCameraPitch: number = 1.1;

  // Animation timers
  private animTimer: number = 0;
  private footstepTimer: number = 0;

  constructor(camera: THREE.PerspectiveCamera) {
    this.camera = camera;
    this.mesh = new THREE.Group();
    this.mesh.position.copy(this.position);

    // Build Haroon Character Rig (Modern Unreal GTA-style protagonist)
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xc68b59, roughness: 0.6, metalness: 0.1 });
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.8 });
    const jacketMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7, metalness: 0.2 });
    const shirtMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.8 });
    const sneakerMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 });
    const sneakerAccentMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3 });

    // Torso
    const torsoGeo = new THREE.BoxGeometry(0.55, 0.7, 0.32);
    this.torso = new THREE.Mesh(torsoGeo, jacketMat);
    this.torso.position.y = 1.15;
    this.torso.castShadow = true;
    this.torso.receiveShadow = true;
    this.mesh.add(this.torso);

    // Inner Shirt trim
    const shirtGeo = new THREE.BoxGeometry(0.3, 0.4, 0.33);
    const shirtMesh = new THREE.Mesh(shirtGeo, shirtMat);
    shirtMesh.position.y = 1.15;
    shirtMesh.position.z = 0.01;
    this.mesh.add(shirtMesh);

    // Head & Hair
    const headGroup = new THREE.Group();
    headGroup.position.y = 1.68;
    const headGeo = new THREE.BoxGeometry(0.32, 0.36, 0.32);
    this.head = new THREE.Mesh(headGeo, skinMat);
    this.head.castShadow = true;
    headGroup.add(this.head);

    // Stylish Hair
    const hairGeo = new THREE.BoxGeometry(0.34, 0.14, 0.35);
    const hairMesh = new THREE.Mesh(hairGeo, hairMat);
    hairMesh.position.y = 0.16;
    headGroup.add(hairMesh);

    // Tech Glasses / Visor
    const visorGeo = new THREE.BoxGeometry(0.34, 0.08, 0.1);
    const visorMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.1, metalness: 0.9, transparent: true, opacity: 0.85 });
    const visorMesh = new THREE.Mesh(visorGeo, visorMat);
    visorMesh.position.set(0, 0.02, 0.16);
    headGroup.add(visorMesh);

    this.mesh.add(headGroup);

    // Arms
    const armGeo = new THREE.BoxGeometry(0.16, 0.6, 0.16);
    
    this.leftArm = new THREE.Group();
    this.leftArm.position.set(-0.38, 1.38, 0);
    const leftArmMesh = new THREE.Mesh(armGeo, jacketMat);
    leftArmMesh.position.y = -0.28;
    leftArmMesh.castShadow = true;
    this.leftArm.add(leftArmMesh);
    // Hand
    const handGeo = new THREE.BoxGeometry(0.12, 0.14, 0.12);
    const leftHand = new THREE.Mesh(handGeo, skinMat);
    leftHand.position.y = -0.62;
    this.leftArm.add(leftHand);
    this.mesh.add(this.leftArm);

    this.rightArm = new THREE.Group();
    this.rightArm.position.set(0.38, 1.38, 0);
    const rightArmMesh = new THREE.Mesh(armGeo, jacketMat);
    rightArmMesh.position.y = -0.28;
    rightArmMesh.castShadow = true;
    this.rightArm.add(rightArmMesh);
    // Hand
    const rightHand = new THREE.Mesh(handGeo, skinMat);
    rightHand.position.y = -0.62;
    this.rightArm.add(rightHand);
    this.mesh.add(this.rightArm);

    // Legs & Sneakers
    const legGeo = new THREE.BoxGeometry(0.2, 0.72, 0.22);

    this.leftLeg = new THREE.Group();
    this.leftLeg.position.set(-0.16, 0.75, 0);
    const leftLegMesh = new THREE.Mesh(legGeo, pantsMat);
    leftLegMesh.position.y = -0.34;
    leftLegMesh.castShadow = true;
    this.leftLeg.add(leftLegMesh);
    // Sneaker
    const sneakerGeo = new THREE.BoxGeometry(0.22, 0.14, 0.32);
    const leftSneaker = new THREE.Mesh(sneakerGeo, sneakerMat);
    leftSneaker.position.set(0, -0.68, 0.04);
    leftSneaker.castShadow = true;
    this.leftLeg.add(leftSneaker);
    this.mesh.add(this.leftLeg);

    this.rightLeg = new THREE.Group();
    this.rightLeg.position.set(0.16, 0.75, 0);
    const rightLegMesh = new THREE.Mesh(legGeo, pantsMat);
    rightLegMesh.position.y = -0.34;
    rightLegMesh.castShadow = true;
    this.rightLeg.add(rightLegMesh);
    // Sneaker
    const rightSneaker = new THREE.Mesh(sneakerGeo, sneakerMat);
    rightSneaker.position.set(0, -0.68, 0.04);
    rightSneaker.castShadow = true;
    this.rightLeg.add(rightSneaker);
    this.mesh.add(this.rightLeg);

    // Flashlight
    this.flashlightLight = new THREE.SpotLight(0xffffff, 0, 22, Math.PI / 5, 0.4, 1.2);
    this.flashlightLight.position.set(0, 1.4, 0.3);
    this.flashlightLight.castShadow = true;
    this.flashlightTarget = new THREE.Object3D();
    this.flashlightTarget.position.set(0, 1.4, 10);
    this.mesh.add(this.flashlightTarget);
    this.flashlightLight.target = this.flashlightTarget;
    this.mesh.add(this.flashlightLight);
  }

  public toggleFlashlight(): boolean {
    this.isFlashlightOn = !this.isFlashlightOn;
    this.flashlightLight.intensity = this.isFlashlightOn ? 18 : 0;
    soundEngine.playPromptBeep();
    return this.isFlashlightOn;
  }

  public update(
    delta: number,
    input: CharacterInput,
    collisionBoxes: THREE.Box3[],
    groundHeight: number = 0,
    activeLocationType: string = 'street'
  ) {
    // 1. Calculate camera-relative movement vectors
    const moveVector = new THREE.Vector3(0, 0, 0);
    if (input.forward) moveVector.z -= 1;
    if (input.backward) moveVector.z += 1;
    if (input.left) moveVector.x -= 1;
    if (input.right) moveVector.x += 1;

    const isMoving = moveVector.lengthSq() > 0.01;

    // Handle Sprinting & Stamina
    if (input.sprint && isMoving && this.stamina > 5) {
      this.isSprinting = true;
      this.stamina = Math.max(0, this.stamina - delta * 22);
    } else {
      this.isSprinting = false;
      this.stamina = Math.min(100, this.stamina + delta * 15);
    }

    const walkSpeed = 5.2;
    const sprintSpeed = 9.8;
    const currentSpeed = this.isSprinting ? sprintSpeed : walkSpeed;

    if (isMoving) {
      moveVector.normalize();

      // Rotate moveVector relative to camera horizontal yaw
      const forward = new THREE.Vector3(0, 0, -1).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.cameraYaw);
      const right = new THREE.Vector3(1, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.cameraYaw);

      const targetDirection = new THREE.Vector3()
        .addScaledVector(forward, -moveVector.z)
        .addScaledVector(right, moveVector.x)
        .normalize();

      // Smooth acceleration
      const accel = 25.0;
      this.velocity.x = THREE.MathUtils.lerp(this.velocity.x, targetDirection.x * currentSpeed, accel * delta);
      this.velocity.z = THREE.MathUtils.lerp(this.velocity.z, targetDirection.z * currentSpeed, accel * delta);

      // Smooth character mesh rotation towards direction of movement
      const targetAngle = Math.atan2(targetDirection.x, targetDirection.z);
      const angleDiff = Math.atan2(Math.sin(targetAngle - this.rotationY), Math.cos(targetAngle - this.rotationY));
      this.rotationY += angleDiff * Math.min(1.0, 14.0 * delta);
    } else {
      // Friction / Deceleration
      this.velocity.x = THREE.MathUtils.lerp(this.velocity.x, 0, 18.0 * delta);
      this.velocity.z = THREE.MathUtils.lerp(this.velocity.z, 0, 18.0 * delta);
    }

    // 2. Jumping and Gravity
    const gravity = -22.0;
    if (this.isGrounded) {
      if (input.jump) {
        this.velocity.y = 7.5;
        this.isGrounded = false;
        soundEngine.playJump();
      } else {
        this.velocity.y = 0;
      }
    } else {
      this.velocity.y += gravity * delta;
    }

    // 3. Collision Resolution with District Buildings & Props
    const nextPos = this.position.clone().addScaledVector(this.velocity, delta);

    // Check Ground floor
    if (nextPos.y <= groundHeight) {
      if (!this.isGrounded && this.velocity.y < -3) {
        soundEngine.playLand();
      }
      nextPos.y = groundHeight;
      this.isGrounded = true;
      this.velocity.y = 0;
    } else {
      this.isGrounded = false;
    }

    // Player bounding cylinder/box test
    const playerRadius = 0.35;
    const testBox = new THREE.Box3(
      new THREE.Vector3(nextPos.x - playerRadius, nextPos.y, nextPos.z - playerRadius),
      new THREE.Vector3(nextPos.x + playerRadius, nextPos.y + 1.8, nextPos.z + playerRadius)
    );

    let collisionX = false;
    let collisionZ = false;

    for (const box of collisionBoxes) {
      if (box.intersectsBox(testBox)) {
        // Test X axis separation
        const testBoxX = new THREE.Box3(
          new THREE.Vector3(nextPos.x - playerRadius, this.position.y, this.position.z - playerRadius),
          new THREE.Vector3(nextPos.x + playerRadius, this.position.y + 1.8, this.position.z + playerRadius)
        );
        if (box.intersectsBox(testBoxX)) {
          collisionX = true;
        }

        // Test Z axis separation
        const testBoxZ = new THREE.Box3(
          new THREE.Vector3(this.position.x - playerRadius, this.position.y, nextPos.z - playerRadius),
          new THREE.Vector3(this.position.x + playerRadius, this.position.y + 1.8, nextPos.z + playerRadius)
        );
        if (box.intersectsBox(testBoxZ)) {
          collisionZ = true;
        }
      }
    }

    if (!collisionX) this.position.x = nextPos.x;
    else this.velocity.x = 0;

    if (!collisionZ) this.position.z = nextPos.z;
    else this.velocity.z = 0;

    this.position.y = nextPos.y;

    // Apply to mesh
    this.mesh.position.copy(this.position);
    this.mesh.rotation.y = this.rotationY;

    // 4. Procedural Character Rig Animations (Motion Matching & IK vibes)
    const horizSpeed = Math.sqrt(this.velocity.x * this.velocity.x + this.velocity.z * this.velocity.z);
    if (horizSpeed > 0.4 && this.isGrounded) {
      const animSpeed = this.isSprinting ? 14 : 9;
      this.animTimer += delta * animSpeed;

      const swingAngle = Math.sin(this.animTimer) * (this.isSprinting ? 0.85 : 0.55);
      this.leftArm.rotation.x = -swingAngle;
      this.rightArm.rotation.x = swingAngle;
      this.leftLeg.rotation.x = swingAngle;
      this.rightLeg.rotation.x = -swingAngle;

      // Torso & head natural bounce
      this.torso.position.y = 1.15 + Math.abs(Math.sin(this.animTimer * 2)) * 0.05;

      // Footstep Sound Timing
      this.footstepTimer += delta * animSpeed;
      if (this.footstepTimer > Math.PI) {
        this.footstepTimer = 0;
        const matType = activeLocationType === 'penthouse' ? 'interior' : (activeLocationType === 'infra_facility' ? 'metal' : 'concrete');
        soundEngine.playFootstep(matType, this.isSprinting);
      }
    } else if (!this.isGrounded) {
      // In-air jump posture
      this.leftArm.rotation.x = -0.4;
      this.rightArm.rotation.x = -0.4;
      this.leftLeg.rotation.x = 0.3;
      this.rightLeg.rotation.x = -0.2;
      this.torso.position.y = 1.15;
    } else {
      // Idle breathing posture
      this.animTimer += delta * 2;
      this.leftArm.rotation.x = THREE.MathUtils.lerp(this.leftArm.rotation.x, 0, 8 * delta);
      this.rightArm.rotation.x = THREE.MathUtils.lerp(this.rightArm.rotation.x, 0, 8 * delta);
      this.leftLeg.rotation.x = THREE.MathUtils.lerp(this.leftLeg.rotation.x, 0, 8 * delta);
      this.rightLeg.rotation.x = THREE.MathUtils.lerp(this.rightLeg.rotation.x, 0, 8 * delta);
      this.torso.position.y = 1.15 + Math.sin(this.animTimer) * 0.015;
    }

    // 5. Update Camera (Third-Person Spring Arm)
    this.updateCamera(delta);
  }

  public rotateCamera(deltaX: number, deltaY: number) {
    const sensitivity = 0.0022;
    this.cameraYaw -= deltaX * sensitivity;
    this.cameraPitch += deltaY * sensitivity;
    this.cameraPitch = Math.max(this.minCameraPitch, Math.min(this.maxCameraPitch, this.cameraPitch));
  }

  private updateCamera(delta: number) {
    const targetOffset = new THREE.Vector3(0, 1.45, 0); // Focus on Haroon's shoulders
    const target = this.position.clone().add(targetOffset);

    // Calculate ideal camera position based on yaw, pitch, distance
    const cosPitch = Math.cos(this.cameraPitch);
    const sinPitch = Math.sin(this.cameraPitch);
    const sinYaw = Math.sin(this.cameraYaw);
    const cosYaw = Math.cos(this.cameraYaw);

    const cameraOffset = new THREE.Vector3(
      this.cameraDistance * cosPitch * sinYaw,
      this.cameraDistance * sinPitch,
      this.cameraDistance * cosPitch * cosYaw
    );

    const desiredCamPos = target.clone().add(cameraOffset);

    // Smooth camera catch-up
    this.camera.position.lerp(desiredCamPos, Math.min(1.0, 16.0 * delta));
    this.camera.lookAt(target.x, target.y + 0.15, target.z);
  }
}
