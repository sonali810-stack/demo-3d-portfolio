"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

interface ParticlesBackgroundProps {
  particleCount?: number
  particleColor?: string
  speed?: number
}

export function ParticlesBackground({ 
  particleCount = 800, 
  particleColor = "#fb923c",
  speed = 0.5
}: ParticlesBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<{
    renderer: THREE.WebGLRenderer
    scene: THREE.Scene
    camera: THREE.PerspectiveCamera
    particles: THREE.Points
    animationId: number
  } | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const container = containerRef.current

    // Scene setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      75,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    )
    camera.position.z = 400

    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true 
    })
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.setPixelRatio(window.devicePixelRatio)
    container.appendChild(renderer.domElement)

    // Create particles
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    const velocities = new Float32Array(particleCount * 3)

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 1000
      positions[i + 1] = (Math.random() - 0.5) * 1000
      positions[i + 2] = (Math.random() - 0.5) * 1000

      velocities[i] = (Math.random() - 0.5) * speed
      velocities[i + 1] = (Math.random() - 0.5) * speed
      velocities[i + 2] = (Math.random() - 0.5) * speed
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('velocity', new THREE.BufferAttribute(velocities, 3))

    const material = new THREE.PointsMaterial({
      color: particleColor,
      size: 2,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    })

    const particles = new THREE.Points(geometry, material)
    scene.add(particles)

    // Handle resize
    const handleResize = () => {
      const width = container.clientWidth
      const height = container.clientHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }

    window.addEventListener('resize', handleResize)

    // Animation
    const animate = () => {
      const animationId = requestAnimationFrame(animate)

      const positions = geometry.attributes.position.array as Float32Array
      const velocities = geometry.attributes.velocity.array as Float32Array

      for (let i = 0; i < positions.length; i += 3) {
        positions[i] += velocities[i]
        positions[i + 1] += velocities[i + 1]
        positions[i + 2] += velocities[i + 2]

        // Wrap particles around
        if (positions[i] > 500) positions[i] = -500
        if (positions[i] < -500) positions[i] = 500
        if (positions[i + 1] > 500) positions[i + 1] = -500
        if (positions[i + 1] < -500) positions[i + 1] = 500
        if (positions[i + 2] > 500) positions[i + 2] = -500
        if (positions[i + 2] < -500) positions[i + 2] = 500
      }

      geometry.attributes.position.needsUpdate = true
      particles.rotation.y += 0.001
      renderer.render(scene, camera)

      if (sceneRef.current) {
        sceneRef.current.animationId = animationId
      }
    }

    animate()

    sceneRef.current = {
      renderer,
      scene,
      camera,
      particles,
      animationId: 0
    }

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize)
      if (sceneRef.current) {
        cancelAnimationFrame(sceneRef.current.animationId)
        sceneRef.current.renderer.dispose()
        sceneRef.current.scene.clear()
        if (container.contains(sceneRef.current.renderer.domElement)) {
          container.removeChild(sceneRef.current.renderer.domElement)
        }
      }
    }
  }, [particleCount, particleColor, speed])

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  )
}
