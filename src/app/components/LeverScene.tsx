'use client'

import * as React from 'react'
import * as THREE from 'three'
import { Canvas, ThreeEvent, useThree } from '@react-three/fiber'
import { OrbitControls, useAnimations, useGLTF, Environment, ContactShadows } from '@react-three/drei'

const MODEL_URL = '/penrose_triangle.glb'
const CLICK_SFX = '/click.mp3'

/** Fit an OrthographicCamera to an object, with optional padding. */
function useFitOrtho(object: THREE.Object3D | null, padding = 1.8) {
  const { camera, size } = useThree()
  React.useEffect(() => {
    if (!object || !(camera instanceof THREE.OrthographicCamera)) return
    object.updateWorldMatrix(true, true)

    const box = new THREE.Box3().setFromObject(object)
    const sz = new THREE.Vector3(), c = new THREE.Vector3()
    box.getSize(sz); box.getCenter(c)

    // normalize extreme model scales
    const maxDim = Math.max(sz.x, sz.y, sz.z)
    if (isFinite(maxDim) && maxDim !== 0 && (maxDim > 1000 || maxDim < 0.001)) {
      const s = 1 / maxDim
      object.scale.setScalar(s)
      object.updateWorldMatrix(true, true)
    }

    // recalc after potential rescale
    const box2 = new THREE.Box3().setFromObject(object)
    const sz2 = new THREE.Vector3(), c2 = new THREE.Vector3()
    box2.getSize(sz2); box2.getCenter(c2)

    // center at origin
    object.position.sub(c2)
    object.updateWorldMatrix(true, true)

    // fit
    const spanX = Math.sqrt(sz2.x * sz2.x + sz2.z * sz2.z)
    const zoomX = size.width / (Math.max(spanX, 0.0001) * padding)
    const zoomY = size.height / (Math.max(sz2.y, 0.0001) * padding)
    camera.zoom = Math.max(1, Math.min(zoomX, zoomY))
    camera.position.set(0, 0, 30)
    camera.near = 0.01
    camera.far = 5000
    camera.updateProjectionMatrix()
  }, [object, camera, size.width, size.height, padding])
}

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

function Model({ onLever }: { onLever?: (color: 'blue' | 'red' | 'green') => void }) {
  const group = React.useRef<THREE.Group>(null!)
  const [root, setRoot] = React.useState<THREE.Object3D | null>(null)
  const { scene, animations } = useGLTF(MODEL_URL) as any

  // material hygiene + realism tweaks
  React.useEffect(() => {
    const fixMat = (mat: any) => {
      if (!mat) return
      if ('side' in mat) mat.side = THREE.DoubleSide
      if ('transparent' in mat && mat.transparent) { mat.transparent = false; mat.opacity = 1 }
      if ('alphaTest' in mat) mat.alphaTest = 0
      // add just a touch of specular life
      if ('roughness' in mat) mat.roughness = Math.min(0.55, mat.roughness ?? 0.55)
      if ('metalness' in mat) mat.metalness = Math.max(0.05, mat.metalness ?? 0.05)
      mat.needsUpdate = true
    }
    scene.traverse((o: any) => {
      if (o.isMesh) {
        const m = o.material
        Array.isArray(m) ? m.forEach(fixMat) : fixMat(m)
        // make sure the model participates in shadows
        o.castShadow = true
        o.receiveShadow = true
      }
    })
  }, [scene])

  const { actions } = useAnimations(animations || [], group)
  const played = React.useRef<Set<'Blue' | 'Red' | 'Green'>>(new Set())
  const clickAudio = React.useMemo(() => (typeof window !== 'undefined' ? new Audio(CLICK_SFX) : null), [])

  // ensure meshes are raycastable
  React.useEffect(() => {
    scene.traverse(o => {
      if ((o as any).isMesh) (o as THREE.Mesh).raycast = THREE.Mesh.prototype.raycast
    })
  }, [scene])

  useFitOrtho(root, 0.975)

  const actionNameByColor: Record<'Blue' | 'Red' | 'Green', string> = {
    Blue: 'Blue Lever Action',
    Red: 'Red Lever Action',
    Green: 'Green Lever Action',
  }

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    const color = getLeverColorFromObject(e.object)
    if (!color || played.current.has(color)) return

    const act = actions[actionNameByColor[color]]
    if (act) {
      act.reset()
      act.setLoop(THREE.LoopOnce, 1)
      act.clampWhenFinished = true
      act.play()
    }
   played.current.add(color)

// notify parent (lowercase to match page.tsx)
const lc = color.toLowerCase() as 'blue' | 'red' | 'green'
onLever?.(lc)

if (clickAudio) { clickAudio.currentTime = 0; void clickAudio.play().catch(() => {}) }

  }

  return (
    <group ref={group}>
      <primitive object={scene} ref={setRoot as any} onClick={handleClick} />
    </group>
  )
}

/** Apply envMapIntensity across all Standard/Physical materials. */
function EnvMapIntensity({ value = 1 }: { value?: number }) {
  const { scene } = useThree()
  React.useEffect(() => {
    scene.traverse(obj => {
      const m: any = (obj as any).material
      if (!m) return
      const apply = (mat: any) => {
        if ('envMapIntensity' in mat) {
          mat.envMapIntensity = value
          mat.needsUpdate = true
        }
      }
      Array.isArray(m) ? m.forEach(apply) : apply(m)
    })
  }, [scene, value])
  return null
}

export type LeverSceneProps = {
  hdr?: string
  envMapIntensity?: number
  exposure?: number
  blur?: number
  rotateSpeed?: number
  className?: string
  onLever?: (color: 'blue' | 'red' | 'green') => void
  style?: React.CSSProperties
}

/** Reusable scene that fills its parent, on a transparent background. */
/** Reusable scene that fills its parent, on a transparent background. */
export default function LeverScene({
  hdr = '/hdri/Model1.hdr',
  envMapIntensity = 1.0,
  exposure = 1.35,
  blur = 0.12,
  rotateSpeed = 0.6,
  className,
  style,
  onLever,
}: LeverSceneProps) {
  return (
    <div
      /* 👇 keep your className but add our "not-blurred-when-nav-open" + z layer */
      className={["not-blurred-when-nav-open z-[58]", className].filter(Boolean).join(" ")}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        borderRadius: 16,
        background: 'transparent',
        ...style,
      }}
    >
      <Canvas
        className="absolute inset-0"
        orthographic
        camera={{ position: [0, 0, 30], zoom: 50, near: 0.01, far: 5000 }}
        gl={{ antialias: true, alpha: true }}
        shadows
        onCreated={({ gl }) => {
          gl.outputColorSpace = THREE.SRGBColorSpace
          gl.toneMapping = THREE.ACESFilmicToneMapping
          gl.toneMappingExposure = exposure
          ;(gl as any).physicallyCorrectLights = true
          ;(gl as any).useLegacyLights = false
          gl.shadowMap.enabled = true
          gl.shadowMap.type = THREE.PCFSoftShadowMap
        }}
        style={{ background: 'transparent' }}
      >
        {/* Environment lighting */}
        <Environment files={hdr} background={false} blur={blur} />
        <EnvMapIntensity value={envMapIntensity} />

        {/* Fill + Key lights */}
        <hemisphereLight intensity={0.3} groundColor={'#222'} />
        <directionalLight
          position={[3, 5, 6]}
          intensity={2.2}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-bias={-0.0002}
        />

        {/* Model */}
        <Model onLever={onLever} />

        {/* Ground contact shadow */}
        <ContactShadows position={[0, -0.01, 0]} scale={20} opacity={0.22} blur={2.6} far={20} />

        {/* Controls */}
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          minPolarAngle={Math.PI / 2}
          maxPolarAngle={Math.PI / 2}
          target={[0, 0, 0]}
          rotateSpeed={rotateSpeed}
        />
      </Canvas>
    </div>
  )
}


useGLTF.preload(MODEL_URL)
