import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import * as THREE from 'three'

const NEON = '#3DF58C'
const AMBER = '#FFC15E'

function randomSurfacePoint(radius) {
  const v = new THREE.Vector3().randomDirection()
  return v.multiplyScalar(radius)
}

// One "attack arc": a curved trace between two surface points with a pulse
// travelling along it. Kept as plain Line geometry — no shaders, no post.
function AttackArc({ radius, seed }) {
  const pulseRef = useRef(null)
  const { points, curve, color } = useMemo(() => {
    const a = randomSurfacePoint(radius)
    const b = randomSurfacePoint(radius)
    const mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(radius * 1.45)
    const curve = new THREE.QuadraticBezierCurve3(a, mid, b)
    return {
      curve,
      points: curve.getPoints(24),
      color: seed % 3 === 0 ? AMBER : NEON,
    }
  }, [radius, seed])

  useFrame(({ clock }) => {
    if (!pulseRef.current) return
    const t = (clock.elapsedTime * 0.25 + seed * 0.37) % 1
    pulseRef.current.position.copy(curve.getPoint(t))
  })

  return (
    <group>
      <Line points={points} color={color} transparent opacity={0.35} lineWidth={1} />
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.02, 6, 6]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  )
}

function Globe({ interactive }) {
  const group = useRef(null)
  const target = useRef({ x: 0, y: 0 })

  useFrame(({ pointer, clock }, delta) => {
    if (!group.current) return
    // slow auto-rotation
    group.current.rotation.y += delta * 0.12
    if (interactive) {
      // subtle mouse parallax, lerped
      target.current.x = THREE.MathUtils.lerp(target.current.x, pointer.y * -0.18, 0.05)
      target.current.y2 = THREE.MathUtils.lerp(target.current.y2 ?? 0, pointer.x * 0.25, 0.05)
      group.current.rotation.x = target.current.x + Math.sin(clock.elapsedTime * 0.3) * 0.03
      group.current.position.x = (target.current.y2 ?? 0) * 0.2
    }
  })

  const arcs = useMemo(() => Array.from({ length: 11 }, (_, i) => i), [])

  return (
    <group ref={group} rotation={[0.35, 0, -0.08]}>
      {/* wireframe sphere */}
      <mesh>
        <sphereGeometry args={[1.15, 20, 14]} />
        <meshBasicMaterial color={NEON} wireframe transparent opacity={0.22} />
      </mesh>
      {/* inner glow core */}
      <mesh>
        <sphereGeometry args={[1.13, 16, 12]} />
        <meshBasicMaterial color="#0A1410" transparent opacity={0.55} />
      </mesh>
      {/* equator ring */}
      <mesh rotation={[Math.PI / 2.3, 0, 0]}>
        <torusGeometry args={[1.5, 0.004, 8, 64]} />
        <meshBasicMaterial color={NEON} transparent opacity={0.4} />
      </mesh>
      {arcs.map((i) => (
        <AttackArc key={i} radius={1.15} seed={i + 1} />
      ))}
    </group>
  )
}

// Lightweight R3F scene: wireframe globe + attack-arc traces.
// Mount only on desktop + full-motion; use HeroFallback otherwise.
export default function HeroGlobe({ interactive = true }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 3.4], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      style={{ background: 'transparent' }}
    >
      <Suspense fallback={null}>
        <Globe interactive={interactive} />
      </Suspense>
    </Canvas>
  )
}
