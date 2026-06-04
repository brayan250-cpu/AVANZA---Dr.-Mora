import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'
import { useTier } from '@/context/DeviceTierContext'

function NodeNetwork({ count, connectionDist, color }) {
  const groupRef    = useRef()
  const meshRef     = useRef()
  const mouseRef    = useRef({ x: 0, y: 0 })

  const { positions, connections } = useMemo(() => {
    const pos = []
    for (let i = 0; i < count; i++) {
      pos.push(
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 5,
        (Math.random() - 0.5) * 4
      )
    }
    const pts = []
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = pos[i*3]   - pos[j*3]
        const dy = pos[i*3+1] - pos[j*3+1]
        const dz = pos[i*3+2] - pos[j*3+2]
        const d  = Math.sqrt(dx*dx + dy*dy + dz*dz)
        if (d < connectionDist) {
          pts.push(pos[i*3], pos[i*3+1], pos[i*3+2],
                   pos[j*3], pos[j*3+1], pos[j*3+2])
        }
      }
    }
    return {
      positions: new Float32Array(pos),
      connections: new Float32Array(pts),
    }
  }, [count, connectionDist])

  // Set instanced mesh matrices once after mount
  useEffect(() => {
    if (!meshRef.current) return
    const dummy = new THREE.Object3D()
    for (let i = 0; i < count; i++) {
      dummy.position.set(positions[i*3], positions[i*3+1], positions[i*3+2])
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    }
    meshRef.current.instanceMatrix.needsUpdate = true
  }, [count, positions])

  useFrame((state) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y  += 0.0008
    groupRef.current.rotation.x   = Math.sin(state.clock.elapsedTime * 0.2) * 0.05
    const mx = state.mouse.x * 0.3
    const my = state.mouse.y * 0.3
    mouseRef.current.x += (mx - mouseRef.current.x) * 0.05
    mouseRef.current.y += (my - mouseRef.current.y) * 0.05
    groupRef.current.rotation.y  += mouseRef.current.x * 0.003
  })

  const nodeColor = useMemo(() => new THREE.Color(color), [color])

  return (
    <group ref={groupRef}>
      {/* Nodes — single instanced draw call instead of `count` draw calls */}
      <instancedMesh ref={meshRef} args={[null, null, count]} frustumCulled={false}>
        <sphereGeometry args={[0.06, 7, 7]} />
        <meshStandardMaterial
          color={nodeColor}
          emissive={nodeColor}
          emissiveIntensity={0.9}
          roughness={0.2}
          metalness={0.1}
        />
      </instancedMesh>

      {/* Connections */}
      {connections.length > 0 && (
        <lineSegments frustumCulled={false}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[connections, 3]}
              count={connections.length / 3}
            />
          </bufferGeometry>
          <lineBasicMaterial color={color} transparent opacity={0.15} />
        </lineSegments>
      )}
    </group>
  )
}

export function HeroScene() {
  const tier = useTier()
  const nodeCount = tier === 'HIGH' ? 60 : 30

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#0057FF" />
      <pointLight position={[-5, -3, -2]} intensity={0.5} color="#38BDF8" />

      <NodeNetwork
        count={nodeCount}
        connectionDist={tier === 'HIGH' ? 2.2 : 1.8}
        color="#38BDF8"
      />

      {tier === 'HIGH' && (
        <EffectComposer>
          <Bloom luminanceThreshold={0.1} luminanceSmoothing={0.9} height={300} intensity={0.8} />
        </EffectComposer>
      )}
    </>
  )
}
