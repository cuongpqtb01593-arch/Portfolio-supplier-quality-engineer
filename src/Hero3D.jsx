import React, { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, RoundedBox, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'

const C = {
  board: '#fbf7f1',
  blue: '#9cc5e8',
  blueDeep: '#5b8cc4',
  peach: '#f4b6a6',
  mint: '#a8d5ba',
  sand: '#f7d08a',
  white: '#ffffff',
  gray: '#d9d3cb',
}

// Dùng chung material để giảm cấp phát GPU
function useClayMaterials() {
  const mats = useMemo(() => {
    const m = {}
    for (const [k, color] of Object.entries(C)) {
      m[k] = new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0 })
    }
    m.lens = new THREE.MeshStandardMaterial({
      color: C.blue,
      transparent: true,
      opacity: 0.35,
      roughness: 0.2,
    })
    return m
  }, [])
  useEffect(() => () => {
    Object.values(mats).forEach((m) => m.dispose())
  }, [mats])
  return mats
}

// Bánh răng (chi tiết kim loại)
function Gear({ position, mat, boardMat, speed = 0.4, size = 0.55 }) {
  const ref = useRef()
  useFrame((_, d) => {
    if (!speed || !ref.current) return
    ref.current.rotation.z += Math.min(d, 0.05) * speed
  })
  const teeth = 10
  return (
    <group ref={ref} position={position}>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={mat}>
        <cylinderGeometry args={[size, size, 0.22, 24]} />
      </mesh>
      {Array.from({ length: teeth }).map((_, i) => {
        const a = (i / teeth) * Math.PI * 2
        return (
          <RoundedBox
            key={i}
            args={[0.18, 0.2, 0.22]}
            radius={0.05}
            smoothness={2}
            position={[Math.cos(a) * (size + 0.07), Math.sin(a) * (size + 0.07), 0]}
            rotation={[0, 0, a]}
            material={mat}
          />
        )
      })}
      <mesh position={[0, 0, 0.12]} rotation={[Math.PI / 2, 0, 0]} material={boardMat}>
        <cylinderGeometry args={[size * 0.32, size * 0.32, 0.05, 16]} />
      </mesh>
    </group>
  )
}

// Bảng checklist kiểm tra
function Checklist({ mats }) {
  const rows = [mats.mint, mats.mint, mats.sand]
  return (
    <group position={[-0.35, 0.1, 0]}>
      <RoundedBox args={[2.3, 2.8, 0.2]} radius={0.16} smoothness={3} material={mats.board} />
      <RoundedBox args={[0.9, 0.22, 0.12]} radius={0.06} smoothness={2} position={[0, 1.42, 0.08]} material={mats.blueDeep} />
      {rows.map((colMat, i) => (
        <group key={i} position={[0, 0.75 - i * 0.68, 0.12]}>
          <RoundedBox args={[0.38, 0.38, 0.1]} radius={0.09} smoothness={2} position={[-0.72, 0, 0]} material={colMat} />
          <RoundedBox args={[1.15, 0.14, 0.06]} radius={0.05} smoothness={2} position={[0.22, 0.07, 0]} material={mats.gray} />
          <RoundedBox args={[0.75, 0.12, 0.06]} radius={0.05} smoothness={2} position={[0.02, -0.11, 0]} material={mats.gray} />
        </group>
      ))}
    </group>
  )
}

// Kính lúp
function Magnifier({ mats, reduceMotion }) {
  return (
    <Float speed={reduceMotion ? 0 : 2.2} floatIntensity={reduceMotion ? 0 : 0.9} rotationIntensity={reduceMotion ? 0 : 0.25}>
      <group position={[1.2, -0.55, 0.7]} rotation={[0, 0, -0.6]}>
        <mesh material={mats.blueDeep}>
          <torusGeometry args={[0.42, 0.1, 14, 32]} />
        </mesh>
        <mesh material={mats.lens}>
          <circleGeometry args={[0.42, 24]} />
        </mesh>
        <RoundedBox args={[0.18, 0.75, 0.18]} radius={0.08} smoothness={2} position={[0, -0.85, 0]} material={mats.peach} />
      </group>
    </Float>
  )
}

// Huy hiệu đạt chuẩn (dấu tick)
function Badge({ mats, reduceMotion }) {
  return (
    <Float speed={reduceMotion ? 0 : 1.8} floatIntensity={reduceMotion ? 0 : 1.0}>
      <group position={[1.1, 1.25, 0.4]}>
        <mesh material={mats.mint}>
          <sphereGeometry args={[0.4, 20, 20]} />
        </mesh>
        <RoundedBox args={[0.1, 0.3, 0.08]} radius={0.035} smoothness={2} position={[-0.07, -0.04, 0.38]} rotation={[0, 0, 0.8]} material={mats.white} />
        <RoundedBox args={[0.1, 0.52, 0.08]} radius={0.035} smoothness={2} position={[0.09, 0.04, 0.38]} rotation={[0, 0, -0.7]} material={mats.white} />
      </group>
    </Float>
  )
}

// Chi tiết nhựa (khối bo tròn có lỗ)
function PlasticPart({ mats, reduceMotion }) {
  return (
    <Float speed={reduceMotion ? 0 : 1.6} floatIntensity={reduceMotion ? 0 : 0.8} rotationIntensity={reduceMotion ? 0 : 0.5}>
      <group position={[-1.65, -1.1, 0.6]} rotation={[0.4, 0.5, 0.2]}>
        <RoundedBox args={[0.75, 0.5, 0.3]} radius={0.14} smoothness={2} material={mats.peach} />
        <mesh position={[0, 0, 0.16]} material={mats.white}>
          <torusGeometry args={[0.12, 0.05, 12, 24]} />
        </mesh>
      </group>
    </Float>
  )
}

function Scene({ reduceMotion }) {
  const group = useRef()
  const mats = useClayMaterials()
  const { viewport } = useThree()

  // Tự động co giãn theo tỉ lệ khung hình để không bị cắt mép trên mọi màn hình
  const scale = Math.min(1, viewport.width / 5.1, viewport.height / 4.8)

  useFrame((state, delta) => {
    if (reduceMotion || !group.current) return
    const dt = Math.min(delta, 0.05)
    const k = 1 - Math.exp(-4 * dt)
    const { x, y } = state.pointer
    group.current.rotation.y += (x * 0.4 - group.current.rotation.y) * k
    group.current.rotation.x += (-y * 0.2 - group.current.rotation.x) * k
  })

  return (
    <group ref={group} scale={scale} position={[0.15 * scale, 0, 0]}>
      <Float speed={reduceMotion ? 0 : 1.4} floatIntensity={reduceMotion ? 0 : 0.45} rotationIntensity={reduceMotion ? 0 : 0.12}>
        <Checklist mats={mats} />
      </Float>
      <Gear position={[-1.6, 1.15, 0.3]} mat={mats.gray} boardMat={mats.board} speed={reduceMotion ? 0 : 0.5} />
      <Gear position={[-1.0, 1.75, 0.1]} size={0.3} mat={mats.sand} boardMat={mats.board} speed={reduceMotion ? 0 : -0.9} />
      <Magnifier mats={mats} reduceMotion={reduceMotion} />
      <Badge mats={mats} reduceMotion={reduceMotion} />
      <PlasticPart mats={mats} reduceMotion={reduceMotion} />
    </group>
  )
}

export default function Hero3D({ reduceMotion = false, paused = false }) {
  return (
    <Canvas
      frameloop={paused || reduceMotion ? 'demand' : 'always'}
      camera={{ position: [0, 0, 7.6], fov: 40 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, powerPreference: 'low-power' }}
    >
      <hemisphereLight args={['#ffffff', '#e8ddd0', 1.1]} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 5, 4]} intensity={1.3} />
      <directionalLight position={[-4, -2, 3]} intensity={0.35} />
      <Scene reduceMotion={reduceMotion} />
      {/* frames={1} + resolution={256}: chỉ bake bóng 1 lần thay vì render lại mỗi frame */}
      <ContactShadows position={[0, -2.1, 0]} opacity={0.22} scale={8} blur={2} frames={1} resolution={256} />
    </Canvas>
  )
}
