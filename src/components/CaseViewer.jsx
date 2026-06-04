import { Suspense, useRef, useMemo, useEffect, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useGLTF, OrbitControls, Environment, ContactShadows, Center } from '@react-three/drei'
import * as THREE from 'three'

const IDLE_MS = 15000
const homePosRef    = { current: new THREE.Vector3(0, 0, 5) }
const homeTargetRef = { current: new THREE.Vector3(0, 0, 0) }

// ── Textura burel procedural ──────────────────────────────────────────────────
function createBurelTexture(color = '#7a7a72') {
  const size = 512
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  const base = hexToRgb(color)

  ctx.fillStyle = color
  ctx.fillRect(0, 0, size, size)

  const cellSize = 8
  for (let y = 0; y < size; y += cellSize) {
    for (let x = 0; x < size; x += cellSize) {
      const shift = Math.floor(y / cellSize) % 2
      const isWarp = ((Math.floor(x / cellSize) + shift) % 2 === 0)
      ctx.fillStyle = rgbScale(base, isWarp ? 1.12 : 0.88)
      ctx.fillRect(x + 1, y + 1, cellSize - 2, cellSize - 2)
    }
  }

  ctx.save()
  ctx.globalAlpha = 0.13
  ctx.strokeStyle = rgbScale(base, 0.5)
  ctx.lineWidth = 1.5
  for (let i = -size; i < size * 2; i += cellSize * 2) {
    ctx.beginPath()
    ctx.moveTo(i, 0)
    ctx.lineTo(i + size, size)
    ctx.stroke()
  }
  ctx.restore()

  const imgData = ctx.getImageData(0, 0, size, size)
  const data = imgData.data
  for (let i = 0; i < data.length; i += 4) {
    const n = (Math.random() - 0.5) * 18
    data[i]     = Math.min(255, Math.max(0, data[i]     + n))
    data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + n))
    data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + n))
  }
  ctx.putImageData(imgData, 0, 0)

  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(6, 6)
  return tex
}

function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16)
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }
}

function rgbScale({ r, g, b }, s) {
  return `rgb(${Math.min(255, Math.round(r * s))},${Math.min(255, Math.round(g * s))},${Math.min(255, Math.round(b * s))})`
}

// ── Auto-fit câmera ao modelo e guarda posição home ───────────────────────────
function AutoFit({ controlsRef }) {
  const { camera, scene } = useThree()
  const done = useRef(false)

  useFrame(() => {
    if (done.current || !controlsRef.current) return
    // Espera 1 frame para o modelo estar na cena
    const box = new THREE.Box3().setFromObject(scene)
    if (box.isEmpty()) return

    const size   = box.getSize(new THREE.Vector3())
    const center = box.getCenter(new THREE.Vector3())
    const maxDim = Math.max(size.x, size.y, size.z)
    const fov    = camera.fov * (Math.PI / 180)
    const dist   = (maxDim / 2) / Math.tan(fov / 2) * 1.8

    // Vista 3/4: ligeiramente à direita, ao nível do modelo
    camera.position.set(center.x + dist * 0.35, center.y, center.z + dist * 0.94)
    camera.near = dist * 0.01
    camera.far  = dist * 10
    camera.updateProjectionMatrix()
    camera.lookAt(center)

    controlsRef.current.target.copy(center)
    controlsRef.current.update()

    // Guarda como posição home
    homePosRef.current.copy(camera.position)
    homeTargetRef.current.copy(center)

    done.current = true
  })

  return null
}

// ── Retorno suave à posição home após inatividade ─────────────────────────────
function HomeController({ controlsRef, lastInteractionRef }) {
  const { camera } = useThree()

  useFrame((_, delta) => {
    if (!controlsRef.current) return
    if (Date.now() - lastInteractionRef.current <= IDLE_MS) return

    const speed = delta * 1.8
    camera.position.lerp(homePosRef.current, speed)
    controlsRef.current.target.lerp(homeTargetRef.current, speed)
    controlsRef.current.update()
  })

  return null
}

// ── Modelo 3D ─────────────────────────────────────────────────────────────────
function CaseModel({ burelColor }) {
  const corpo      = useGLTF('/models/Corpo3.glb')
  const componente = useGLTF('/models/Componente3.glb')

  const burelTex = useMemo(() => createBurelTexture(burelColor), [burelColor])

  const burelMat = useMemo(() => new THREE.MeshStandardMaterial({
    map:       burelTex,
    roughness: 0.92,
    metalness: 0.0,
    bumpMap:   burelTex,
    bumpScale: 0.4,
    side:      THREE.DoubleSide,   // corrige normais invertidas do STL
  }), [burelTex])

  const plasticMat = useMemo(() => new THREE.MeshStandardMaterial({
    color:     '#2a2a2a',
    roughness: 0.35,
    metalness: 0.15,
    side:      THREE.DoubleSide,
  }), [])

  useEffect(() => {
    corpo.scene.traverse(child => {
      if (child.isMesh) {
        child.geometry.computeVertexNormals()
        child.material = burelMat
        child.castShadow = true
      }
    })
    componente.scene.traverse(child => {
      if (child.isMesh) {
        child.geometry.computeVertexNormals()
        child.material = plasticMat
        child.castShadow = true
      }
    })
  }, [corpo, componente, burelMat, plasticMat])

  return (
    <Center>
      {/* GLB (glTF) já exporta Y-up; 180° em Y orienta a frente para a câmera */}
      <group rotation={[0, Math.PI, 0]}>
        <primitive object={corpo.scene} />
        <primitive object={componente.scene} />
      </group>
    </Center>
  )
}

// ── Componente principal ──────────────────────────────────────────────────────
export default function CaseViewer({ burelColor = '#7a7a72', label = 'Burel Cinza', maxWidth = 500 }) {
  const [hovered, setHovered]  = useState(false)
  const controlsRef            = useRef()
  const lastInteractionRef     = useRef(Date.now())

  return (
    <div
      style={{ width: '100%', maxWidth, aspectRatio: '3/4', position: 'relative' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Canvas
        camera={{ fov: 45, near: 0.01, far: 1000 }}
        style={{ borderRadius: 28, pointerEvents: hovered ? 'auto' : 'none' }}
        gl={{ antialias: true }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[3, 5, 3]}   intensity={1.4} />
        <directionalLight position={[-3, 3, -2]}  intensity={0.5} />
        <directionalLight position={[0, -3, 2]}   intensity={0.3} />

        <Suspense fallback={null}>
          <CaseModel burelColor={burelColor} />
          <Environment preset="studio" />
          <ContactShadows opacity={0.35} scale={10} blur={2} far={10} />
        </Suspense>

        <OrbitControls
          ref={controlsRef}
          enableZoom={false}
          enablePan={false}
          enableDamping={false}
          minPolarAngle={Math.PI / 2}
          maxPolarAngle={Math.PI / 2}
          onChange={() => { lastInteractionRef.current = Date.now() }}
        />

        <AutoFit        controlsRef={controlsRef} />
        <HomeController controlsRef={controlsRef} lastInteractionRef={lastInteractionRef} />
      </Canvas>

      <div style={{
        position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)',
        background: 'rgba(255,255,255,0.88)',
        backdropFilter: 'blur(8px)',
        borderRadius: 100,
        padding: '8px 20px',
        fontSize: 12, fontWeight: 700,
        letterSpacing: 1.5, textTransform: 'uppercase',
        color: '#1c1812',
        whiteSpace: 'nowrap',
        pointerEvents: 'none',
      }}>
        {label}
      </div>
    </div>
  )
}
