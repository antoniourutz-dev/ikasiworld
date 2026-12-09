import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { NPCDefinition } from '../systems/NPCSystem';
import { WorldRuntimeState } from './RuntimeBridge';

interface NPCMeshProps {
  npc: NPCDefinition;
  runtimeRef: React.MutableRefObject<WorldRuntimeState>;
  contactShadowTex: THREE.CanvasTexture;
}

/**
 * Composite 3D NPC mentor or roaming historical pioneer character with grounded pivot,
 * smooth waypoint patrolling, animated walk cycle (legs/arms/stride bob), and attentive
 * stopping + greeting wave when the player approaches. Zero GC allocations inside useFrame.
 */
export const NPCMesh: React.FC<NPCMeshProps> = ({ npc, runtimeRef, contactShadowTex }) => {
  const groupRef = useRef<THREE.Group>(null);
  const upperRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const crestRef = useRef<THREE.Group>(null);

  // Mutable patrol state stored in refs for zero React re-renders
  const posRef = useRef({ x: npc.position[0], y: npc.position[1], z: npc.position[2] });
  const waypointIdxRef = useRef(0);
  const waitTimerRef = useRef(0.6);
  const walkPhaseRef = useRef(0);
  const walkBlendRef = useRef(0);

  const mats = useMemo(
    () => ({
      boots: new THREE.MeshStandardMaterial({ color: '#3b302a', roughness: 0.85 }),
      pants: new THREE.MeshStandardMaterial({
        color: npc.isPioneer ? npc.shirtColor : '#334155',
        roughness: 0.78,
      }),
      shirt: new THREE.MeshStandardMaterial({ color: npc.shirtColor, roughness: 0.62 }),
      scarf: new THREE.MeshStandardMaterial({ color: npc.scarfColor, roughness: 0.68 }),
      skin: new THREE.MeshStandardMaterial({ color: '#e6bda0', roughness: 0.62 }),
      hair: new THREE.MeshStandardMaterial({ color: npc.hairColor, roughness: 0.78 }),
      eyes: new THREE.MeshStandardMaterial({ color: '#18212b', roughness: 0.25 }),
      crest: new THREE.MeshStandardMaterial({
        color: npc.accentColor ?? '#fbbf24',
        emissive: npc.accentColor ?? '#f59e0b',
        emissiveIntensity: 1.1,
        roughness: 0.24,
        metalness: 0.55,
      }),
      collar: new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.6 }),
    }),
    [npc.shirtColor, npc.scarfColor, npc.hairColor, npc.isPioneer, npc.accentColor]
  );

  useEffect(() => {
    posRef.current.x = npc.position[0];
    posRef.current.y = npc.position[1];
    posRef.current.z = npc.position[2];
    const map = runtimeRef.current.npcPositions;
    if (!map[npc.id]) {
      map[npc.id] = { x: npc.position[0], y: npc.position[1], z: npc.position[2] };
    } else {
      map[npc.id].x = npc.position[0];
      map[npc.id].y = npc.position[1];
      map[npc.id].z = npc.position[2];
    }
    return () => {
      Object.values(mats).forEach((m) => m.dispose());
    };
  }, [mats, npc.id, npc.position, runtimeRef]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const p = runtimeRef.current.playerPos;
    const cur = posRef.current;

    const dxPlayer = p.x - cur.x;
    const dzPlayer = p.z - cur.z;
    const distSqPlayer = dxPlayer * dxPlayer + dzPlayer * dzPlayer;
    const isNearPlayer = distSqPlayer < 29; // ~5.4 m

    let isWalking = false;
    let targetYaw = npc.yaw;

    const waypoints = npc.patrolWaypoints;
    if (waypoints && waypoints.length > 1) {
      if (isNearPlayer) {
        // Pause politely to face & greet the player
        targetYaw = Math.atan2(dxPlayer, dzPlayer);
      } else if (waitTimerRef.current > 0) {
        waitTimerRef.current -= dt;
        const nextWp = waypoints[waypointIdxRef.current];
        targetYaw = Math.atan2(nextWp[0] - cur.x, nextWp[2] - cur.z);
      } else {
        const wp = waypoints[waypointIdxRef.current];
        const dxWp = wp[0] - cur.x;
        const dzWp = wp[2] - cur.z;
        const distWp = Math.hypot(dxWp, dzWp);
        const speed = npc.patrolSpeed ?? 1.5;

        if (distWp < 0.35) {
          waypointIdxRef.current = (waypointIdxRef.current + 1) % waypoints.length;
          waitTimerRef.current = 1.65;
        } else {
          const step = Math.min(distWp, speed * dt);
          cur.x += (dxWp / distWp) * step;
          cur.z += (dzWp / distWp) * step;
          targetYaw = Math.atan2(dxWp, dzWp);
          isWalking = true;
        }
      }
    } else if (distSqPlayer < 64) {
      targetYaw = Math.atan2(dxPlayer, dzPlayer);
    }

    // Write live coordinates to RuntimeBridge without allocating new objects
    const liveSlot = runtimeRef.current.npcPositions[npc.id];
    if (liveSlot) {
      liveSlot.x = cur.x;
      liveSlot.y = cur.y;
      liveSlot.z = cur.z;
    }

    if (groupRef.current) {
      groupRef.current.position.set(cur.x, cur.y, cur.z);
      let diff = (targetYaw - groupRef.current.rotation.y) % (Math.PI * 2);
      if (diff > Math.PI) diff -= Math.PI * 2;
      if (diff < -Math.PI) diff += Math.PI * 2;
      groupRef.current.rotation.y += diff * (1 - Math.exp(-5.5 * dt));
    }

    // Smooth blend between idle & walking gait
    walkBlendRef.current = THREE.MathUtils.damp(walkBlendRef.current, isWalking ? 1 : 0, 8, dt);
    if (isWalking) {
      walkPhaseRef.current += dt * 7.2;
    }
    const stride = Math.sin(walkPhaseRef.current) * 0.48 * walkBlendRef.current;

    if (leftLegRef.current) {
      leftLegRef.current.rotation.x = stride;
    }
    if (rightLegRef.current) {
      rightLegRef.current.rotation.x = -stride;
    }
    if (leftArmRef.current) {
      leftArmRef.current.rotation.x = -stride * 0.78;
    }

    if (upperRef.current) {
      const idleBob =
        Math.sin(t * (isNearPlayer ? 3.4 : 2.1) + npc.position[0]) * (isNearPlayer ? 0.032 : 0.02);
      const walkBob = Math.abs(Math.sin(walkPhaseRef.current)) * 0.055 * walkBlendRef.current;
      upperRef.current.position.y = idleBob + walkBob;
    }

    if (rightArmRef.current) {
      const targetArmZ = isNearPlayer ? -2.35 + Math.sin(t * 7.5) * 0.28 : -0.12;
      rightArmRef.current.rotation.z = THREE.MathUtils.damp(
        rightArmRef.current.rotation.z,
        targetArmZ,
        9,
        dt
      );
      rightArmRef.current.rotation.x = isNearPlayer ? 0 : stride * 0.78;
    }

    if (crestRef.current) {
      crestRef.current.rotation.y = t * 1.4;
      crestRef.current.position.y = 2.08 + Math.sin(t * 2.6 + npc.position[0]) * 0.05;
    }
  });

  return (
    <group
      ref={groupRef}
      position={npc.position}
      rotation={[0, npc.yaw, 0]}
      name={`npc-${npc.id}`}
    >
      {/* Ground contact shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <planeGeometry args={[1.25, 1.25]} />
        <meshBasicMaterial map={contactShadowTex} transparent depthWrite={false} opacity={0.65} />
      </mesh>

      {/* Left Leg pivoted at hip */}
      <group ref={leftLegRef} position={[-0.13, 0.72, 0]}>
        <mesh position={[0, -0.3, 0]} material={mats.pants} castShadow>
          <capsuleGeometry args={[0.088, 0.44, 5, 8]} />
        </mesh>
        <mesh position={[0, -0.63, 0.03]} material={mats.boots} castShadow>
          <boxGeometry args={[0.17, 0.16, 0.24]} />
        </mesh>
      </group>

      {/* Right Leg pivoted at hip */}
      <group ref={rightLegRef} position={[0.13, 0.72, 0]}>
        <mesh position={[0, -0.3, 0]} material={mats.pants} castShadow>
          <capsuleGeometry args={[0.088, 0.44, 5, 8]} />
        </mesh>
        <mesh position={[0, -0.63, 0.03]} material={mats.boots} castShadow>
          <boxGeometry args={[0.17, 0.16, 0.24]} />
        </mesh>
      </group>

      {/* Upper body */}
      <group ref={upperRef}>
        <mesh position={[0, 1.08, 0]} material={mats.shirt} castShadow>
          <cylinderGeometry args={[0.2, 0.24, 0.68, 12]} />
        </mesh>

        {/* Pioneer flared coat/skirt hem & crisp collar trim */}
        {npc.isPioneer && (
          <>
            <mesh position={[0, 0.62, 0]} material={mats.shirt} castShadow>
              <cylinderGeometry args={[0.23, 0.34, 0.44, 14]} />
            </mesh>
            <mesh position={[0, 1.43, 0.04]} material={mats.collar}>
              <cylinderGeometry args={[0.16, 0.2, 0.08, 10]} />
            </mesh>
          </>
        )}

        <mesh position={[0, 1.4, 0]} material={mats.scarf} castShadow>
          <torusGeometry args={[0.18, 0.055, 8, 14]} />
        </mesh>

        {/* Left arm pivoted at shoulder */}
        <group ref={leftArmRef} position={[-0.26, 1.32, 0]}>
          <mesh position={[-0.03, -0.24, 0]} rotation={[0, 0, 0.1]} material={mats.shirt} castShadow>
            <capsuleGeometry args={[0.072, 0.36, 5, 8]} />
          </mesh>
        </group>

        {/* Right arm pivoted at shoulder for greeting wave & walk swing */}
        <group ref={rightArmRef} position={[0.26, 1.32, 0]}>
          <mesh position={[0.03, -0.24, 0]} material={mats.shirt} castShadow>
            <capsuleGeometry args={[0.072, 0.36, 5, 8]} />
          </mesh>
        </group>

        {/* Head */}
        <group position={[0, 1.62, 0]}>
          <mesh material={mats.skin} castShadow>
            <sphereGeometry args={[0.21, 14, 14]} />
          </mesh>
          <mesh position={[0, 0.05, -0.02]} material={mats.hair} castShadow>
            <sphereGeometry args={[0.225, 14, 14, 0, Math.PI * 2, 0, Math.PI * 0.66]} />
          </mesh>
          {/* Classic sculpted updo/bun silhouette for Women Pioneers */}
          {npc.isPioneer && (
            <>
              <mesh position={[0, 0.14, -0.19]} material={mats.hair} castShadow>
                <sphereGeometry args={[0.105, 10, 10]} />
              </mesh>
              <mesh position={[0, 0.14, -0.13]} rotation={[0.4, 0, 0]} material={mats.scarf}>
                <torusGeometry args={[0.095, 0.024, 6, 12]} />
              </mesh>
            </>
          )}
          <mesh position={[-0.07, 0.02, 0.185]} material={mats.eyes}>
            <sphereGeometry args={[0.024, 8, 8]} />
          </mesh>
          <mesh position={[0.07, 0.02, 0.185]} material={mats.eyes}>
            <sphereGeometry args={[0.024, 8, 8]} />
          </mesh>
        </group>

        {/* Subtle golden-accent floating pioneer laurel emblem */}
        {npc.isPioneer && (
          <group ref={crestRef} position={[0, 2.08, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.crest}>
              <torusGeometry args={[0.26, 0.026, 8, 22]} />
            </mesh>
          </group>
        )}
      </group>
    </group>
  );
};
