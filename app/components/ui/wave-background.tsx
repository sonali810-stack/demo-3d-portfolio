"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

interface WaveBackgroundProps {
  color?: string
  opacity?: number
}

export function WaveBackground({ 
  color = "#fb923c",
  opacity = 0.15
}: WaveBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<{
    renderer: THREE.WebGLRenderer
    scene: THREE.Scene
    camera: THREE.PerspectiveCamera
    mesh: THREE.Mesh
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
    camera.position.z = 5

    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true 
    })
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.setPixelRatio(window.devicePixelRatio)
    container.appendChild(renderer.domElement)

    // Create wave geometry
    const geometry = new THREE.PlaneGeometry(20, 20, 50, 50)
    const material = new THREE.MeshBasicMaterial({
      color: color,
      wireframe: true,
      transparent: true,
      opacity: opacity
    })

    const mesh = new THREE.Mesh(geometry, material)
    mesh.rotation.x = -Math.PI / 3
    scene.add(mesh)

    // Store original positions
    const positionAttribute = geometry.attributes.position
    const originalPositions = new Float32Array(positionAttribute.count * 3)
    for (let i = 0; i < positionAttribute.count; i++) {
      originalPositions[i * 3] = positionAttribute.getX(i)
      originalPositions[i * 3 + 1] = positionAttribute.getY(i)
      originalPositions[i * 3 + 2] = positionAttribute.getZ(i)
    }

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
    let time = 0
    const animate = () => {
      const animationId = requestAnimationFrame(animate)
      time += 0.02

      const positionAttribute = geometry.attributes.position

      for (let i = 0; i < positionAttribute.count; i++) {
        const x = originalPositions[i * 3]
        const y = originalPositions[i * 3 + 1]
        
        const wave1 = Math.sin(x * 0.5 + time) * 0.5
        const wave2 = Math.sin(y * 0.5 + time * 0.8) * 0.5
        const z = wave1 + wave2

        positionAttribute.setZ(i, z)
      }

      positionAttribute.needsUpdate = true
      mesh.rotation.z += 0.001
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
      mesh,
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
  }, [color, opacity])

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  )
}
