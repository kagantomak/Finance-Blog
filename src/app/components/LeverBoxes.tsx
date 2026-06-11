'use client'

import { Canvas, useThree } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'

function FitCameraToModel({ object, multiplier = 3 }: { object: THREE.Object3D; multiplier?: number }) {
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
    cameraZ *= multiplier

    camera.position.set(center.x, center.y, cameraZ)
    camera.lookAt(center)
  }, [object, camera, multiplier])

  return null
}

function LeverBoxModel({ src, rotationY = -Math.PI / 2, multiplier = 3, scale = 1 }: {
  src: string; rotationY?: number; multiplier?: number; scale?: number
}) {
  const { scene: rawScene, animations } = useGLTF(src, true) as any
  const scene = rawScene.clone(true)  // ← clone it
  const modelRef = useRef<THREE.Group>(null)
  // ... rest stays the same

  useEffect(() => {
    if (!scene) return

    const debugBox = new THREE.Box3().setFromObject(scene)
    const debugSize = new THREE.Vector3()
    debugBox.getSize(debugSize)
    console.log(src, debugSize)

    scene.rotation.y = rotationY
    scene.scale.setScalar(scale)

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
  }, [animations, scene, rotationY, scale])

  return (
    <>
      <primitive object={scene} ref={modelRef} />
      <FitCameraToModel object={scene} multiplier={multiplier} />
    </>
  )
}

export default function LeverBoxes({ src, rotationY, multiplier, scale }: {
  src: string; rotationY?: number; multiplier?: number; scale?: number
}) {
  return (
    <Canvas
      style={{ background: 'transparent', width: '100%', height: '100%' }}
      camera={{ fov: 45, near: 0.1, far: 100 }}
    >
      <ambientLight intensity={1.2} />
      <directionalLight position={[3, 3, 5]} intensity={1.4} />
      <LeverBoxModel src={src} rotationY={rotationY} multiplier={multiplier} scale={scale} />
    </Canvas>
  )
}

useGLTF.preload('/LeverBox_red.glb')
useGLTF.preload('/LeverBox_blue.glb')
useGLTF.preload('/LeverBox_green.glb')