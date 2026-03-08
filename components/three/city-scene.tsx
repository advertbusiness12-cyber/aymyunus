'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Procedural Building Component
function Building({ position, scale, color }: { position: [number, number, number], scale: [number, number, number], color: string }) {
  const meshRef = useRef<THREE.Mesh>(null)
  
  // Random window pattern
  const windowTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 64
    canvas.height = 128
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = '#0a0a0a'
    ctx.fillRect(0, 0, 64, 128)
    
    // Draw windows
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 4; x++) {
        if (Math.random() > 0.3) {
          const brightness = Math.random() * 0.5 + 0.2
          ctx.fillStyle = `rgba(0, 212, 255, ${brightness})`
          ctx.fillRect(x * 16 + 2, y * 8 + 1, 12, 6)
        }
      }
    }
    
    const texture = new THREE.CanvasTexture(canvas)
    texture.wrapS = THREE.RepeatWrapping
    texture.wrapT = THREE.RepeatWrapping
    texture.repeat.set(1, scale[1] / 2)
    return texture
  }, [scale])
  
  return (
    <mesh ref={meshRef} position={position} castShadow receiveShadow>
      <boxGeometry args={scale} />
      <meshStandardMaterial 
        color={color} 
        map={windowTexture}
        emissive="#00d4ff"
        emissiveIntensity={0.05}
        roughness={0.8}
        metalness={0.2}
      />
    </mesh>
  )
}

// Neon Sign Component
function NeonSign({ position, text, color }: { position: [number, number, number], text: string, color: string }) {
  const lightRef = useRef<THREE.PointLight>(null)
  
  useFrame((state) => {
    if (lightRef.current) {
      lightRef.current.intensity = 2 + Math.sin(state.clock.elapsedTime * 3) * 0.5
    }
  })
  
  return (
    <group position={position}>
      <pointLight ref={lightRef} color={color} intensity={2} distance={15} />
      <mesh>
        <boxGeometry args={[2, 0.5, 0.1]} />
        <meshStandardMaterial 
          color={color} 
          emissive={color} 
          emissiveIntensity={2}
        />
      </mesh>
    </group>
  )
}

// Road Component
function Road({ position, rotation, length }: { position: [number, number, number], rotation?: [number, number, number], length: number }) {
  return (
    <group position={position} rotation={rotation || [0, 0, 0]}>
      {/* Main road */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8, length]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
      </mesh>
      {/* Road lines */}
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.2, length]} />
        <meshStandardMaterial color="#ffff00" emissive="#ffff00" emissiveIntensity={0.3} />
      </mesh>
    </group>
  )
}

// Street Light Component
function StreetLight({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Pole */}
      <mesh position={[0, 3, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 6, 8]} />
        <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Light fixture */}
      <mesh position={[0, 6, 0]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial 
          color="#00d4ff" 
          emissive="#00d4ff" 
          emissiveIntensity={2}
        />
      </mesh>
      <pointLight position={[0, 5.5, 0]} color="#00d4ff" intensity={1} distance={20} castShadow />
    </group>
  )
}

// Floating Particles
function Particles({ count = 200 }) {
  const meshRef = useRef<THREE.Points>(null)
  
  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 100
      positions[i * 3 + 1] = Math.random() * 50
      positions[i * 3 + 2] = (Math.random() - 0.5) * 200
    }
    return positions
  }, [count])
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.02
      const positions = meshRef.current.geometry.attributes.position.array as Float32Array
      for (let i = 0; i < count; i++) {
        positions[i * 3 + 1] += Math.sin(state.clock.elapsedTime + i) * 0.01
      }
      meshRef.current.geometry.attributes.position.needsUpdate = true
    }
  })
  
  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial 
        size={0.15} 
        color="#00d4ff" 
        transparent 
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}

// Main City Scene
export function CityScene() {
  // Generate buildings procedurally
  const buildings = useMemo(() => {
    const result: Array<{ position: [number, number, number], scale: [number, number, number], color: string }> = []
    const colors = ['#1a1a2e', '#16213e', '#0f3460', '#1a1a1a', '#2d2d44']
    
    // Left side buildings (along the path)
    for (let z = 0; z > -180; z -= 15) {
      const height = Math.random() * 15 + 8
      result.push({
        position: [-15 + Math.random() * 5, height / 2, z + Math.random() * 5],
        scale: [6 + Math.random() * 4, height, 6 + Math.random() * 4],
        color: colors[Math.floor(Math.random() * colors.length)]
      })
    }
    
    // Right side buildings
    for (let z = 0; z > -180; z -= 15) {
      const height = Math.random() * 15 + 8
      result.push({
        position: [15 + Math.random() * 5, height / 2, z + Math.random() * 5],
        scale: [6 + Math.random() * 4, height, 6 + Math.random() * 4],
        color: colors[Math.floor(Math.random() * colors.length)]
      })
    }
    
    // Additional background buildings
    for (let i = 0; i < 30; i++) {
      const height = Math.random() * 20 + 5
      const side = Math.random() > 0.5 ? 1 : -1
      result.push({
        position: [side * (25 + Math.random() * 20), height / 2, -Math.random() * 200],
        scale: [5 + Math.random() * 8, height, 5 + Math.random() * 8],
        color: colors[Math.floor(Math.random() * colors.length)]
      })
    }
    
    return result
  }, [])
  
  // Generate street lights
  const streetLights = useMemo(() => {
    const lights: Array<[number, number, number]> = []
    for (let z = 0; z > -180; z -= 20) {
      lights.push([-6, 0, z])
      lights.push([6, 0, z])
    }
    return lights
  }, [])
  
  // Generate neon signs
  const neonSigns = useMemo(() => [
    { position: [-12, 8, -20] as [number, number, number], text: 'WELCOME', color: '#ff00ff' },
    { position: [12, 10, -50] as [number, number, number], text: 'PROJECTS', color: '#00ffff' },
    { position: [-12, 12, -80] as [number, number, number], text: 'SKILLS', color: '#ff6600' },
    { position: [12, 9, -120] as [number, number, number], text: 'CONTACT', color: '#00ff66' },
  ], [])
  
  return (
    <group>
      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, -90]} receiveShadow>
        <planeGeometry args={[200, 250]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0.95} />
      </mesh>
      
      {/* Main road */}
      <Road position={[0, 0, -90]} length={200} />
      
      {/* Buildings */}
      {buildings.map((building, i) => (
        <Building key={i} {...building} />
      ))}
      
      {/* Street lights */}
      {streetLights.map((pos, i) => (
        <StreetLight key={i} position={pos} />
      ))}
      
      {/* Neon signs */}
      {neonSigns.map((sign, i) => (
        <NeonSign key={i} {...sign} />
      ))}
      
      {/* Floating particles */}
      <Particles count={300} />
      
      {/* Ambient fog light sources */}
      <pointLight position={[0, 20, 0]} color="#00d4ff" intensity={0.5} distance={100} />
      <pointLight position={[0, 20, -60]} color="#ff00ff" intensity={0.3} distance={80} />
      <pointLight position={[0, 20, -120]} color="#00ffff" intensity={0.3} distance={80} />
    </group>
  )
}
