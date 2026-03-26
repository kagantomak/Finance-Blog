'use client'

import { Canvas, useThree } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'

function FitCameraToModel({ object }: { object: THREE.Object3D }) {
  const { camera } = useThree()

  useEffect(() => {
    if (!object) return

    const box = new THREE.Box3().setFromObject(object)
    const size = new THREE.Vector3()
    const center = new THREE.Vector3()
    box.getSize(size)
    box.getCenter(center)

    const maxDim = Math.max(size.x, size.y, size.z)
    const fov = (camera as THREE.PerspectiveCamera).fov * (Math.PI / 180)
    let cameraZ = Math.abs(maxDim / (2 * Math.tan(fov / 2)))
    cameraZ *= 1.31 // give some padding

    // ✅ Position the camera in front of the model
    camera.position.set(center.x, center.y, cameraZ)

    // ✅ Look directly toward the center of the model
    camera.lookAt(center)
  }, [object, camera])

  return null
}

function LeverBoxesModel() {
  const { scene, animations } = useGLTF('/Rotating_Squares.glb', true) as any
  const modelRef = useRef<THREE.Group>(null)

  useEffect(() => {
    if (!scene) return

    // ✅ Rotate the model so that its "front" faces the camera
    // Blender → Three.js axis correction
    scene.rotation.y = -Math.PI / 2 // try flipping direction if still wrong

    if (animations && animations.length > 0) {
      const mixer = new THREE.AnimationMixer(scene)
      animations.forEach((clip: THREE.AnimationClip) => {
        const action = mixer.clipAction(clip)
        action.setLoop(THREE.LoopRepeat, Infinity)
        action.play()
      })
      const clock = new THREE.Clock()
      const animate = () => {
        mixer.update(clock.getDelta())
        requestAnimationFrame(animate)
      }
      animate()
    }
  }, [animations, scene])

  return (
    <>
      <primitive object={scene} ref={modelRef} />
      <FitCameraToModel object={scene} />
    </>
  )
}

export default function LeverBoxes() {
  return (
    <Canvas
      style={{ background: 'transparent', width: '100%', height: '100%' }}
      camera={{ fov: 45, near: 0.1, far: 100 }}
    >
      <ambientLight intensity={1.2} />
      <directionalLight position={[3, 3, 5]} intensity={1.4} />
      <LeverBoxesModel />
    </Canvas>
  )
}

useGLTF.preload('/Rotating_Squares.glb')
