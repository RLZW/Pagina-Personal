import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Stars, Float } from '@react-three/drei'
import * as THREE from 'three'

const FlutterLogo3D = () => {
  const groupRef = useRef<THREE.Group>(null)

  const { shape1, shape2 } = useMemo(() => {
    const s1 = new THREE.Shape()
    // Top Wing
    const p1 = [
      [14.314, 0],
      [2.3, 12],
      [6, 15.7],
      [21.684, 0]
    ]
    const scale = 0.25
    const offsetX = -12
    const offsetY = -12

    s1.moveTo((p1[0][0] + offsetX) * scale, -(p1[0][1] + offsetY) * scale)
    s1.lineTo((p1[1][0] + offsetX) * scale, -(p1[1][1] + offsetY) * scale)
    s1.lineTo((p1[2][0] + offsetX) * scale, -(p1[2][1] + offsetY) * scale)
    s1.lineTo((p1[3][0] + offsetX) * scale, -(p1[3][1] + offsetY) * scale)
    s1.lineTo((p1[0][0] + offsetX) * scale, -(p1[0][1] + offsetY) * scale)

    const s2 = new THREE.Shape()
    // Bottom Wing
    const p2 = [
      [14.328, 11.072],
      [7.857, 17.53],
      [14.327, 24],
      [21.7, 24],
      [15.24, 17.532],
      [21.7, 11.072]
    ]

    s2.moveTo((p2[0][0] + offsetX) * scale, -(p2[0][1] + offsetY) * scale)
    for (let i = 1; i < p2.length; i++) {
      s2.lineTo((p2[i][0] + offsetX) * scale, -(p2[i][1] + offsetY) * scale)
    }
    s2.lineTo((p2[0][0] + offsetX) * scale, -(p2[0][1] + offsetY) * scale)

    return { shape1: s1, shape2: s2 }
  }, [])

  const extrudeSettings = {
    depth: 0.4,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 2,
    bevelSize: 0.05,
    bevelThickness: 0.05,
  }

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={2}>
      <group ref={groupRef}>
        <mesh>
          <extrudeGeometry args={[shape1, extrudeSettings]} />
          <meshStandardMaterial color="#42A5F5" roughness={0.2} metalness={0.8} />
        </mesh>
        <mesh position={[0, 0, 0.1]}>
          <extrudeGeometry args={[shape2, extrudeSettings]} />
          <meshStandardMaterial color="#0D47A1" roughness={0.2} metalness={0.8} />
        </mesh>
      </group>
    </Float>
  )
}

export default function Scene() {
  return (
    <div className="fixed inset-0 z-0 opacity-80 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[10, 10, 10]} intensity={2} color="#ffffff" />
        <directionalLight position={[-10, -10, -5]} intensity={1} color="#42A5F5" />
        <pointLight position={[0, 0, 10]} intensity={1.5} color="#0D47A1" />
        
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        <FlutterLogo3D />
        
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  )
}