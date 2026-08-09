import React, { useState, useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, PerspectiveCamera, Float } from '@react-three/drei';
import { PressTool3DModel } from './ProceduralToolModels';
import {
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Maximize,
  Play,
  Pause,
  Box,
  CheckCircle2,
  MousePointer,
  Maximize2,
  RefreshCw,
} from 'lucide-react';

export const Hero3DAssembly: React.FC = () => {
  const [autoRotate, setAutoRotate] = useState(true);
  const [isInteracting, setIsInteracting] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(5.2);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<any>(null);

  const handleReset = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
    setZoomLevel(5.2);
    setAutoRotate(true);
  };

  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.max(prev - 0.8, 2.0));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.min(prev + 0.8, 9.0));
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch((err) => console.error(err));
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch((err) => console.error(err));
      setIsFullscreen(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch ${
        isFullscreen ? 'fixed inset-0 z-50 bg-grp-black p-6 overflow-auto' : ''
      }`}
    >
      {/* 3D Canvas Canvas Container */}
      <div className="lg:col-span-8 relative w-full h-[400px] sm:h-[460px] lg:h-[520px] rounded-2xl overflow-hidden glass-panel border border-grp-steel/70 shadow-2xl group">
        {/* Background Industrial Lighting Vignette */}
        <div className="absolute inset-0 bg-gradient-to-tr from-grp-black via-transparent to-grp-red/10 pointer-events-none z-10" />

        {/* Floating 3D Badge */}
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-grp-black/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-grp-red/40 text-xs font-semibold text-white shadow-glow-red">
          <span className="w-2 h-2 rounded-full bg-grp-red animate-ping" />
          <span>INTERACTIVE 3D DIE ASSEMBLY</span>
        </div>

        {/* WebGL Canvas */}
        <Canvas shadows className="w-full h-full cursor-grab active:cursor-grabbing">
          <PerspectiveCamera makeDefault position={[3.8, 2.4, zoomLevel]} fov={38} />
          
          {/* Studio PBR Lighting */}
          <ambientLight intensity={1.4} />
          <directionalLight position={[12, 18, 12]} intensity={2.8} castShadow />
          <directionalLight position={[-12, -8, -12]} intensity={0.7} color="#3A4559" />
          <pointLight position={[0, 0, 4]} intensity={0.6} color="#DC2626" />

          <Suspense fallback={null}>
            <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.15}>
              <Stage environment="city" intensity={0.6} adjustCamera={false}>
                <PressTool3DModel autoRotate={autoRotate && !isInteracting} />
              </Stage>
            </Float>
          </Suspense>

          {/* TRUE UNRESTRICTED FULL 360° ROTATION (POLAR & AZIMUTHAL) */}
          <OrbitControls
            ref={controlsRef}
            enableZoom={true}
            enableRotate={true}
            rotateSpeed={1.0}
            zoomSpeed={1.2}
            enablePan={true}
            autoRotate={autoRotate && !isInteracting}
            autoRotateSpeed={1.8}
            minPolarAngle={0.001}
            maxPolarAngle={Math.PI - 0.001}
            minDistance={1.8}
            maxDistance={9.5}
            onStart={() => setIsInteracting(true)}
            onEnd={() => setTimeout(() => setIsInteracting(false), 3500)}
          />
        </Canvas>

        {/* Toolbar Controls Overlay at Bottom Left */}
        <div className="absolute bottom-4 left-4 z-20 flex items-center gap-1.5 bg-grp-black/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-grp-steel shadow-lg">
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`p-1.5 rounded-lg text-xs font-semibold transition-all ${
              autoRotate ? 'bg-grp-red text-white' : 'bg-grp-steel/50 text-gray-300'
            }`}
            title="Toggle Auto Rotation"
          >
            {autoRotate ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>

          <button
            onClick={handleReset}
            className="p-1.5 rounded-lg bg-grp-steel/50 hover:bg-grp-steel text-gray-200 hover:text-white transition-colors"
            title="Reset Camera"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={handleZoomOut}
            className="p-1.5 rounded-lg bg-grp-steel/50 hover:bg-grp-steel text-gray-200 hover:text-white transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          <button
            onClick={handleZoomIn}
            className="p-1.5 rounded-lg bg-grp-steel/50 hover:bg-grp-steel text-gray-200 hover:text-white transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          <button
            onClick={toggleFullscreen}
            className="p-1.5 rounded-lg bg-grp-steel/50 hover:bg-grp-steel text-gray-200 hover:text-white transition-colors"
            title="Fullscreen"
          >
            <Maximize className="w-4 h-4" />
          </button>
        </div>

        {/* Guidance Overlay at Bottom Right */}
        <div className="absolute bottom-4 right-4 z-20 text-[11px] text-gray-400 bg-grp-black/80 px-3 py-1 rounded-md border border-grp-steel/60 backdrop-blur-sm pointer-events-none">
          Rotate 360° • Drag to Rotate • Scroll / Pinch to Zoom
        </div>
      </div>

      {/* Right 360° Feature & Interactive Guidance Panel (Matching Image 1 Reference) */}
      <div className="lg:col-span-4 bg-grp-charcoal p-6 rounded-2xl border border-grp-steel flex flex-col justify-between space-y-6 shadow-industrial">
        <div className="space-y-4">
          <div className="border-b border-grp-steel pb-3">
            <h3 className="text-lg font-black text-white uppercase tracking-tight flex items-center gap-2">
              <span>FULL 360° ROTATION</span>
            </h3>
          </div>

          <div className="space-y-2 text-xs text-gray-300">
            {[
              'Drag to rotate freely in all directions',
              '360° horizontal rotation',
              '360° vertical rotation',
              'Zoom in / out',
              'Touch & mouse supported',
            ].map((feat, i) => (
              <div key={i} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="font-semibold text-gray-200">{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* HOW TO USE BOX */}
        <div className="bg-grp-black p-4 rounded-xl border border-grp-steel space-y-3">
          <span className="text-[11px] font-bold text-grp-red uppercase tracking-wider block">
            HOW TO USE
          </span>
          <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
            <div className="p-2 rounded-lg bg-grp-charcoal border border-grp-steel/60 space-y-1">
              <MousePointer className="w-4 h-4 text-grp-red mx-auto" />
              <span className="text-gray-300 block font-semibold">Drag to Rotate</span>
            </div>
            <div className="p-2 rounded-lg bg-grp-charcoal border border-grp-steel/60 space-y-1">
              <RefreshCw className="w-4 h-4 text-grp-red mx-auto" />
              <span className="text-gray-300 block font-semibold">Scroll to Zoom</span>
            </div>
            <div className="p-2 rounded-lg bg-grp-charcoal border border-grp-steel/60 space-y-1">
              <Maximize2 className="w-4 h-4 text-grp-red mx-auto" />
              <span className="text-gray-300 block font-semibold">Pinch to Zoom</span>
            </div>
          </div>
        </div>

        {/* 360° FULL ROTATION ENABLED BADGE */}
        <div className="text-center pt-2 border-t border-grp-steel/60">
          <div className="inline-flex items-center gap-2 text-emerald-400 bg-emerald-950/80 px-4 py-2 rounded-full border border-emerald-600/40 text-xs font-black uppercase tracking-wider">
            <RefreshCw className="w-4 h-4 animate-spin-slow" />
            <span>360° FULL ROTATION ENABLED</span>
          </div>
        </div>
      </div>
    </div>
  );
};
