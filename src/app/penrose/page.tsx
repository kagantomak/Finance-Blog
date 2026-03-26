'use client'

import * as React from 'react'
import * as THREE from 'three'
import { Canvas, ThreeEvent, useThree } from '@react-three/fiber'
import { OrbitControls, useAnimations, useGLTF, Environment } from '@react-three/drei'

const MODEL_URL = '/penrose_triangle.glb'
const CLICK_SFX = '/click.mp3'

function useFitOrtho(object: THREE.Object3D | null, padding = 1.8) {
  const { camera, size } = useThree()
  React.useEffect(() => {
    if (!object || !(camera instanceof THREE.OrthographicCamera)) return

    object.updateWorldMatrix(true, true)
    const box = new THREE.Box3().setFromObject(object)
    const sz = new THREE.Vector3(), c = new THREE.Vector3()
    box.getSize(sz); box.getCenter(c)

    const maxDim = Math.max(sz.x, sz.y, sz.z)
    if (isFinite(maxDim) && maxDim !== 0 && (maxDim > 1000 || maxDim < 0.001)) {
      const s = 1 / maxDim
      object.scale.setScalar(s)
      object.updateWorldMatrix(true, true)
      box.setFromObject(object); box.getSize(sz); box.getCenter(c)
    }

    object.position.sub(c)
    object.updateWorldMatrix(true, true)

    const spanX = Math.sqrt(sz.x * sz.x + sz.z * sz.z)
    const zoomX = size.width / (Math.max(spanX, 0.0001) * padding)
    const zoomY = size.height / (Math.max(sz.y, 0.0001) * padding)
    camera.zoom = Math.max(1, Math.min(zoomX, zoomY))

    camera.position.set(0, 0, 30)
    camera.near = 0.01
    camera.far = 5000
    camera.updateProjectionMatrix()
  }, [object, camera, size.width, size.height, padding])
}

/** Identify which color branch (Blue/Red/Green) an object belongs to. */
function getLeverColorFromObject(obj: THREE.Object3D | null): 'Blue' | 'Red' | 'Green' | null {
  let cur: THREE.Object3D | null = obj
  while (cur) {
    const n = (cur.name || '').toLowerCase()
    if (n.includes('blue')) return 'Blue'
    if (n.includes('red')) return 'Red'
    if (n.includes('green')) return 'Green'
    cur = cur.parent ?? null
  }
  return null
}

function Model() {
  const group = React.useRef<THREE.Group>(null!)
  const [root, setRoot] = React.useState<THREE.Object3D | null>(null)
  const { scene, animations } = useGLTF(MODEL_URL) as any

  React.useEffect(() => {
    const fixMat = (mat: any) => {
      if (!mat) return
      if ('side' in mat) mat.side = THREE.DoubleSide
      if ('transparent' in mat && mat.transparent) { mat.transparent = false; mat.opacity = 1 }
      if ('alphaTest' in mat) mat.alphaTest = 0
      mat.needsUpdate = true
    }
    scene.traverse((o: any) => {
      if (o.isMesh) {
        const m = o.material
        Array.isArray(m) ? m.forEach(fixMat) : fixMat(m)
      }
    })
  }, [scene])

  const { actions } = useAnimations(animations || [], group)

  // one-time locks per color
  const played = React.useRef<Set<'Blue' | 'Red' | 'Green'>>(new Set())
  const clickAudio = React.useMemo(() => (typeof window !== 'undefined' ? new Audio(CLICK_SFX) : null), [])

  // ensure meshes are raycastable
  React.useEffect(() => {
    scene.traverse(o => {
      if ((o as any).isMesh) (o as THREE.Mesh).raycast = THREE.Mesh.prototype.raycast
    })
  }, [scene])

  useFitOrtho(root, 1.8)

  const actionNameByColor: Record<'Blue' | 'Red' | 'Green', string> = {
    Blue: 'Blue Lever Action',
    Red: 'Red Lever Action',
    Green: 'Green Lever Action',
  }

  // click anywhere under Blue/Red/Green → trigger that color’s clip once
  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    const color = getLeverColorFromObject(e.object)
    if (!color) return
    if (played.current.has(color)) return

    const act = actions[actionNameByColor[color]]
    if (act) {
      act.reset()
      act.setLoop(THREE.LoopOnce, 1)
      act.clampWhenFinished = true
      act.play()
    }

    played.current.add(color)
    if (clickAudio) { clickAudio.currentTime = 0; void clickAudio.play().catch(() => {}) }
  }

  return (
    <group ref={group}>
      <primitive object={scene} ref={setRoot as any} onClick={handleClick} />
    </group>
  )
}

export default function Page() {
  return (
    <main className="min-h-screen w-full" style={{ background: '#0b0b0b' }}>
      <section style={{ width: '100vw', marginLeft: 'calc(50% - 50vw)', marginRight: 'calc(50% - 50vw)' }}>
        <div className="relative w-screen h-[86vh] overflow-hidden border border-neutral-800 rounded-2xl">
          <Canvas
            orthographic
            camera={{ position: [0, 0, 30], zoom: 50, near: 0.01, far: 5000 }}
            gl={{ antialias: true, alpha: true }}
            onCreated={({ gl }) => {
              gl.outputColorSpace = THREE.SRGBColorSpace
              gl.toneMapping = THREE.ACESFilmicToneMapping
              gl.toneMappingExposure = 1.35
            }}
            style={{ background: 'transparent' }}
          >
            <Environment preset="studio" background={false} blur={0.3} />

            <ambientLight intensity={0.25} />
            <hemisphereLight intensity={0.4} groundColor={'#222'} />
            <directionalLight position={[4, 6, 10]} intensity={0.9} />

            <Model />

            <OrbitControls
              enablePan={false}
              enableZoom={false}
              minPolarAngle={Math.PI / 2}
              maxPolarAngle={Math.PI / 2}
              target={[0, 0, 0]}
              rotateSpeed={0.6}
            />
          </Canvas>
        </div>
      </section>
    </main>
  )
}

useGLTF.preload(MODEL_URL)
