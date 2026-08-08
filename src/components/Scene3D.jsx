import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/* Scroll-reactive floating particles field */
function Particles({ scrollRef }) {
  const ref = useRef()
  const count = 1600

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 24
      arr[i * 3 + 1] = (Math.random() - 0.5) * 24
      arr[i * 3 + 2] = (Math.random() - 0.5) * 24
    }
    return arr
  }, [])

  const colors = useMemo(() => {
    const arr = new Float32Array(count * 3)
    const c1 = new THREE.Color('#8b5cf6')
    const c2 = new THREE.Color('#22d3ee')
    for (let i = 0; i < count; i++) {
      const c = Math.random() > 0.5 ? c1 : c2
      arr[i * 3] = c.r
      arr[i * 3 + 1] = c.g
      arr[i * 3 + 2] = c.b
    }
    return arr
  }, [])

  useFrame((state, delta) => {
    if (!ref.current) return
    const scroll = scrollRef.current
    ref.current.rotation.y += delta * 0.04
    ref.current.rotation.x = scroll * Math.PI * 0.6
    ref.current.position.z = scroll * 5
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/* Big wireframe torus knot that morphs with scroll */
function ScrollKnot({ scrollRef }) {
  const ref = useRef()
  const matRef = useRef()

  useFrame((state, delta) => {
    if (!ref.current) return
    const scroll = scrollRef.current
    ref.current.rotation.x += delta * 0.15
    ref.current.rotation.y += delta * 0.2
    ref.current.rotation.z = scroll * Math.PI * 2
    const s = 1 + scroll * 1.6
    ref.current.scale.set(s, s, s)
    ref.current.position.x = 3.4 - scroll * 7
    ref.current.position.y = -0.4 + Math.sin(state.clock.elapsedTime * 0.5) * 0.25
    if (matRef.current) {
      matRef.current.color.lerpColors(
        new THREE.Color('#8b5cf6'),
        new THREE.Color('#22d3ee'),
        scroll
      )
      matRef.current.opacity = 0.28 + scroll * 0.15
    }
  })

  return (
    <mesh ref={ref} position={[3.4, -0.4, -2]}>
      <torusKnotGeometry args={[1.15, 0.32, 180, 24]} />
      <meshBasicMaterial ref={matRef} wireframe transparent opacity={0.3} color="#8b5cf6" />
    </mesh>
  )
}

/* Icosahedron on the other side */
function ScrollIco({ scrollRef }) {
  const ref = useRef()

  useFrame((state, delta) => {
    if (!ref.current) return
    const scroll = scrollRef.current
    ref.current.rotation.x -= delta * 0.1
    ref.current.rotation.y += delta * 0.25
    ref.current.position.x = -4 + scroll * 8
    ref.current.position.y = 1.5 - scroll * 4
    const s = 0.8 + scroll * 0.8
    ref.current.scale.set(s, s, s)
  })

  return (
    <mesh ref={ref} position={[-4, 1.5, -3]}>
      <icosahedronGeometry args={[1.1, 1]} />
      <meshBasicMaterial wireframe transparent opacity={0.22} color="#ec4899" />
    </mesh>
  )
}

/* Floating glowing rings */
function Rings({ scrollRef }) {
  const group = useRef()
  useFrame((state, delta) => {
    if (!group.current) return
    const scroll = scrollRef.current
    group.current.rotation.z += delta * 0.08
    group.current.rotation.x = 0.4 + scroll * 1.2
    group.current.position.y = -3 + scroll * 6
  })
  return (
    <group ref={group} position={[0, -3, -5]}>
      {[2.2, 3.1, 4].map((r, i) => (
        <mesh key={i} rotation={[Math.PI / 2.2, 0, i]}>
          <torusGeometry args={[r, 0.012, 8, 120]} />
          <meshBasicMaterial
            transparent
            opacity={0.35 - i * 0.08}
            color={i % 2 ? '#22d3ee' : '#8b5cf6'}
          />
        </mesh>
      ))}
    </group>
  )
}

export default function Scene3D() {
  const scrollRef = useRef(0)

  React.useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      scrollRef.current = max > 0 ? window.scrollY / max : 0
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="canvas-bg">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.8]}
      >
        <Particles scrollRef={scrollRef} />
        <ScrollKnot scrollRef={scrollRef} />
        <ScrollIco scrollRef={scrollRef} />
        <Rings scrollRef={scrollRef} />
      </Canvas>
    </div>
  )
}
