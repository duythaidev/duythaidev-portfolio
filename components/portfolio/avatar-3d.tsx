"use client";

import { OrbitControls, useAnimations, useFBX, useGLTF } from "@react-three/drei";
import { Canvas, useFrame, useGraph, useThree } from "@react-three/fiber";
import React, { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { type GLTF, SkeletonUtils } from "three-stdlib";

const LOOK_AT = new THREE.Vector3(0.02, 1.35, 0.02);

const VISEMES = [
  "viseme_aa",
  "viseme_E",
  "viseme_I",
  "viseme_O",
  "viseme_U",
  "viseme_PP",
  "viseme_FF",
  "viseme_DD",
  "viseme_SS",
  "viseme_TH",
  "viseme_CH",
  "viseme_kk",
  "viseme_nn",
  "viseme_RR",
];

const VISEME_POOL = [
  "viseme_aa",
  "viseme_aa",
  "viseme_E",
  "viseme_E",
  "viseme_I",
  "viseme_O",
  "viseme_O",
  "viseme_U",
  "viseme_PP",
  "viseme_FF",
  "viseme_DD",
  "viseme_SS",
  "viseme_TH",
  "viseme_CH",
  "viseme_kk",
  "viseme_nn",
  "viseme_RR",
];

type GLTFResult = GLTF & {
  nodes: Record<string, THREE.SkinnedMesh | THREE.Bone> & {
    AvatarHead: THREE.SkinnedMesh;
    AvatarTeethLower: THREE.SkinnedMesh;
    AvatarTeethUpper: THREE.SkinnedMesh;
    Hips: THREE.Bone;
  };
  materials: Record<string, THREE.MeshStandardMaterial>;
};

function AvatarModel({
  speaking,
  gesture,
  onReady,
}: {
  speaking: boolean;
  gesture: "idle" | "wave";
  onReady?: () => void;
}) {
  const { scene } = useGLTF("/models/duythaidev.glb");
  const clone = useMemo(() => SkeletonUtils.clone(scene), [scene]);
  const { nodes, materials } = useGraph(clone) as unknown as GLTFResult;

  const modelRef = useRef<THREE.Group | null>(null);
  const swayRef = useRef<THREE.Group | null>(null);

  const { animations: idleRaw } = useFBX("/animations/idle.fbx");
  const { animations: waveRaw } = useFBX("/animations/wave.fbx");

  const idle = useMemo(() => {
    if (!idleRaw?.[0]) return [];
    const clip = idleRaw[0].clone();
    clip.name = "Idle";
    return [clip];
  }, [idleRaw]);

  const wave = useMemo(() => {
    if (!waveRaw?.[0]) return [];
    const clip = waveRaw[0].clone();
    clip.name = "Wave";
    return [clip];
  }, [waveRaw]);

  const clips = useMemo(() => [...idle, ...wave], [idle, wave]);
  const { actions, mixer } = useAnimations(clips, modelRef);
  const wavePlayedFor = useRef<typeof actions | null>(null);

  useEffect(() => {
    onReady?.();
  }, [onReady]);

  useEffect(() => {
    const idleAction = actions.Idle;
    if (!idleAction) return;
    idleAction.reset().fadeIn(0.4).play();
    return () => {
      idleAction.fadeOut(0.4);
    };
  }, [actions]);

  useEffect(() => {
    const idleAction = actions.Idle;
    const waveAction = actions.Wave;
    if (!idleAction || !waveAction) return;

    if (gesture === "wave") {
      if (wavePlayedFor.current === actions && waveAction.isRunning()) return;
      wavePlayedFor.current = actions;
      waveAction.reset();

      waveAction.setLoop(THREE.LoopRepeat, Infinity);
      waveAction.clampWhenFinished = false;
      waveAction.setEffectiveWeight(1);
      waveAction.fadeIn(0.15).play();
      idleAction.fadeOut(0.15);
    } else {
      wavePlayedFor.current = null;
      waveAction.fadeOut(0.3);
      idleAction.reset().fadeIn(0.35).play();
    }
  }, [gesture, actions]);

  const lips = useRef({ active: "viseme_sil", timer: 0, weight: 0 });
  const clock = useRef(0);

  useFrame((_, delta) => {
    clock.current += delta;

    const state = lips.current;
    state.timer -= delta;
    if (speaking) {
      if (state.timer <= 0) {
        state.active =
          Math.random() < 0.14
            ? "viseme_sil"
            : VISEME_POOL[Math.floor(Math.random() * VISEME_POOL.length)];
        state.timer = 0.07 + Math.random() * 0.07;
        state.weight = 0.7 + Math.random() * 0.3;
      }
    } else if (state.active !== "viseme_sil") {
      state.active = "viseme_sil";
      state.timer = 0.08;
      state.weight = 1;
    }

    const meshes = [nodes.AvatarHead, nodes.AvatarTeethLower, nodes.AvatarTeethUpper];
    const k = 1 - 0.0001 ** delta;

    meshes.forEach((mesh) => {
      if (!mesh || !mesh.morphTargetDictionary || !mesh.morphTargetInfluences) return;
      const dict = mesh.morphTargetDictionary;
      const infl = mesh.morphTargetInfluences;
      VISEMES.forEach((name) => {
        const idx = dict[name];
        if (idx === undefined) return;
        const target = name === state.active ? state.weight : 0;
        infl[idx] = THREE.MathUtils.lerp(infl[idx], target, k);
      });
    });

    const sway = swayRef.current;
    if (sway) {
      const t = clock.current;
      const talk = speaking ? 1 : 0;
      sway.rotation.y = Math.sin(t * 0.7) * 0.05;
      sway.rotation.x = talk * Math.sin(t * 2.1) * 0.018;
      sway.rotation.z = talk * Math.sin(t * 1.3) * 0.012;
      sway.position.y = Math.sin(t * 1.4) * 0.006 + talk * Math.sin(t * 2.6) * 0.004;
    }
  });

  return (
    <group ref={swayRef}>
      <group ref={modelRef} dispose={null}>
        <group name="AvatarRoot">
          <primitive object={nodes.Hips} />
          {Object.entries(materials).map(([name, material]) => {
            const mesh = nodes[name] as THREE.SkinnedMesh | undefined;
            if (!mesh || !mesh.geometry) return null;
            return (
              <skinnedMesh
                key={name}
                name={name}
                geometry={mesh.geometry}
                material={material}
                skeleton={mesh.skeleton}
                morphTargetDictionary={mesh.morphTargetDictionary}
                morphTargetInfluences={mesh.morphTargetInfluences}
              />
            );
          })}
        </group>
        <group position={[0, 1.559, 0.14]}>
          {nodes["MCH-eyes_parent"] ? <primitive object={nodes["MCH-eyes_parent"]} /> : null}
          {nodes["DEF-face"] ? <primitive object={nodes["DEF-face"]} /> : null}
        </group>
      </group>
    </group>
  );
}

function CameraRig() {
  const { camera } = useThree();
  useEffect(() => {
    camera.lookAt(LOOK_AT);
    camera.updateProjectionMatrix();
  }, [camera]);
  return null;
}

export function Avatar3D({
  speaking,
  gesture = "idle",
  onReady,
}: {
  speaking: boolean;
  gesture?: "idle" | "wave";
  onReady?: () => void;
}) {
  return (
    <Canvas
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        background: "transparent",
      }}
      camera={{ position: [0.54, 1.68, 2.15], fov: 30 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      dpr={[1, 1.5]}
    >
      <CameraRig />
      <ambientLight intensity={1.3} />
      <directionalLight position={[2, 4, 3]} intensity={2.2} />
      <directionalLight position={[-2, 2.5, -1]} intensity={0.8} />
      <OrbitControls
        enableDamping
        enablePan={false}
        enableZoom={false}
        target={LOOK_AT}
        minPolarAngle={1.15}
        maxPolarAngle={1.7}
        minAzimuthAngle={-0.6}
        maxAzimuthAngle={0.6}
      />
      <Suspense fallback={null}>
        <AvatarModel speaking={speaking} gesture={gesture} onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}

useGLTF.preload("/models/duythaidev.glb");
