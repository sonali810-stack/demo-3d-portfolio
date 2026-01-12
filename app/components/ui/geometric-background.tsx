"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

interface GeometricBackgroundProps {
  shapeCount?: number
  color?: string
}

export function GeometricBackground({ 
  shapeCount = 30,
  color = "#fb923c"
}: GeometricBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<{
    renderer: THREE.WebGLRenderer
    scene: THREE.Scene
    camera: THREE.PerspectiveCamera
    shapes: THREE.Mesh[]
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
    camera.position.z = 30

    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true 
    })
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.setPixelRatio(window.devicePixelRatio)
    container.appendChild(renderer.domElement)

    // Create geometric shapes
    const shapes: THREE.Mesh[] = []
    const geometries = [
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.TetrahedronGeometry(0.7),
      new THREE.OctahedronGeometry(0.7),
      new THREE.IcosahedronGeometry(0.7),
    ]

    for (let i = 0; i < shapeCount; i++) {
      const geometry = geometries[Math.floor(Math.random() * geometries.length)]
      const material = new THREE.MeshBasicMaterial({
        color: color,
        wireframe: true,
        transparent: true,
        opacity: 0.3
      })

      const mesh = new THREE.Mesh(geometry, material)
      
      // Random position
      mesh.position.x = (Math.random() - 0.5) * 50
      mesh.position.y = (Math.random() - 0.5) * 50
      mesh.position.z = (Math.random() - 0.5) * 50

      // Random rotation
      mesh.rotation.x = Math.random() * Math.PI
      mesh.rotation.y = Math.random() * Math.PI

      // Random scale
      const scale = Math.random() * 2 + 0.5
      mesh.scale.set(scale, scale, scale)

      // Store velocity for animation
      mesh.userData = {
        velocity: {
          x: (Math.random() - 0.5) * 0.02,
          y: (Math.random() - 0.5) * 0.02,
          z: (Math.random() - 0.5) * 0.02
        },
        rotation: {
          x: (Math.random() - 0.5) * 0.02,
          y: (Math.random() - 0.5) * 0.02,
          z: (Math.random() - 0.5) * 0.02
        }
      }

      scene.add(mesh)
      shapes.push(mesh)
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
    const animate = () => {
      const animationId = requestAnimationFrame(animate)

      shapes.forEach((shape) => {
        // Move shapes
        shape.position.x += shape.userData.velocity.x
        shape.position.y += shape.userData.velocity.y
        shape.position.z += shape.userData.velocity.z

        // Rotate shapes
        shape.rotation.x += shape.userData.rotation.x
        shape.rotation.y += shape.userData.rotation.y
        shape.rotation.z += shape.userData.rotation.z

        // Wrap around
        if (shape.position.x > 25) shape.position.x = -25
        if (shape.position.x < -25) shape.position.x = 25
        if (shape.position.y > 25) shape.position.y = -25
        if (shape.position.y < -25) shape.position.y = 25
        if (shape.position.z > 25) shape.position.z = -25
        if (shape.position.z < -25) shape.position.z = 25
      })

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
      shapes,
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
  }, [shapeCount, color])

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  )
}
