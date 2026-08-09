import React, { useState, useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, PerspectiveCamera } from '@react-three/drei';
import {
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Maximize,
  Play,
  Pause,
  Box,
  HelpCircle,
} from 'lucide-react';
import {
  PressTool3DModel,
  JigFixture3DModel,
  DrillingFixture3DModel,
  WeldingFixture3DModel,
  SheetMetal3DModel,
  MachineSpare3DModel,
} from './ProceduralToolModels';

interface InteractiveProductViewerProps {
  modelKey: string;
  productName: string;
  className?: string;
  glbUrl?: string; // Support for actual CAD GLB/GLTF models
}

export const InteractiveProductViewer: React.FC<InteractiveProductViewerProps> = ({
  modelKey,
  productName,
  className = '',
  glbUrl,
}) => {
  const [autoRotate, setAutoRotate] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(4.5);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<any>(null);

  const handleReset = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
    setZoomLevel(4.5);
    setAutoRotate(true);
  };

  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.max(prev - 0.8, 1.8));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.min(prev + 0.8, 8.5));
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

  const renderModel = () => {
    switch (modelKey) {
      case 'press-tool':
        return <PressTool3DModel autoRotate={autoRotate} />;
      case 'jig-fixture':
        return <JigFixture3DModel />;
      case 'drilling-fixture':
        return <DrillingFixture3DModel />;
      case 'welding-fixture':
        return <WeldingFixture3DModel />;
      case 'sheet-metal':
        return <SheetMetal3DModel />;
      case 'machine-spare':
        return <MachineSpare3DModel />;
      default:
        // Render null if no distinct model exists
        return null;
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-[420px] md:h-[500px] bg-grp-charcoal rounded-xl border border-grp-steel overflow-hidden shadow-2xl group transition-all duration-300 ${
        isFullscreen ? 'fixed inset-0 z-50 h-screen w-screen rounded-none' : ''
      } ${className}`}
    >
      {/* Top Header Badge */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-grp-black/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-grp-steel text-xs font-medium text-gray-200">
        <Box className="w-4 h-4 text-grp-red animate-pulse" />
        <span>360° Interactive 3D Model</span>
        <span className="bg-grp-steel text-gray-300 px-1.5 py-0.5 rounded text-[10px] uppercase tracking-wider font-semibold border border-grp-steel">
          WebGL PBR
        </span>
      </div>

      {/* Helper Prompt */}
      <div className="absolute top-4 right-4 z-10 hidden md:flex items-center gap-1.5 bg-grp-black/80 backdrop-blur-sm px-3 py-1 rounded-md text-[11px] text-gray-400 border border-grp-steel/50">
        <HelpCircle className="w-3.5 h-3.5 text-grp-red" />
        <span>Drag to rotate 360° • Scroll to zoom</span>
      </div>

      {/* WebGL Canvas */}
      <Canvas shadows className="w-full h-full cursor-grab active:cursor-grabbing">
        <PerspectiveCamera makeDefault position={[0, 1.5, zoomLevel]} fov={45} />
        
        {/* Lights */}
        <ambientLight intensity={1.3} />
        <directionalLight position={[10, 10, 10]} intensity={2.2} castShadow />
        <directionalLight position={[-10, 5, -10]} intensity={1.0} />
        <pointLight position={[0, -5, 5]} intensity={0.5} color="#DC2626" />

        <Suspense
          fallback={
            <mesh>
              <boxGeometry args={[1, 1, 1]} />
              <meshBasicMaterial color="#2A3241" wireframe />
            </mesh>
          }
        >
          <Stage environment="city" intensity={0.6} adjustCamera={false}>
            {renderModel()}
          </Stage>
        </Suspense>

        {/* TRUE UNRESTRICTED FULL 360° ROTATION (TOP, BOTTOM, FRONT, BACK, LEFT, RIGHT) */}
        <OrbitControls
          ref={controlsRef}
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          rotateSpeed={1.0}
          zoomSpeed={1.2}
          autoRotate={autoRotate}
          autoRotateSpeed={2.5}
          minPolarAngle={0.001}
          maxPolarAngle={Math.PI - 0.001}
          minDistance={1.8}
          maxDistance={9.0}
        />
      </Canvas>

      {/* Interactive Controls Bar */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 bg-grp-black/90 backdrop-blur-md px-4 py-2 rounded-xl border border-grp-steel shadow-lg">
        <button
          onClick={() => setAutoRotate(!autoRotate)}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            autoRotate
              ? 'bg-grp-red text-white shadow-glow-red'
              : 'bg-grp-steel/60 text-gray-300 hover:bg-grp-steel'
          }`}
          title="Toggle Auto Rotation"
        >
          {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span className="hidden sm:inline">AUTO ROTATE</span>
        </button>

        <div className="w-[1px] h-5 bg-grp-steel mx-1" />

        <button
          onClick={handleZoomIn}
          className="p-1.5 rounded-lg bg-grp-steel/50 hover:bg-grp-steel text-gray-200 hover:text-white transition-colors"
          title="Zoom In"
        >
          <ZoomIn className="w-4 h-4" />
        </button>

        <button
          onClick={handleZoomOut}
          className="p-1.5 rounded-lg bg-grp-steel/50 hover:bg-grp-steel text-gray-200 hover:text-white transition-colors"
          title="Zoom Out"
        >
          <ZoomOut className="w-4 h-4" />
        </button>

        <button
          onClick={handleReset}
          className="p-1.5 rounded-lg bg-grp-steel/50 hover:bg-grp-steel text-gray-200 hover:text-white transition-colors"
          title="Reset Camera View"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        <div className="w-[1px] h-5 bg-grp-steel mx-1" />

        <button
          onClick={toggleFullscreen}
          className="p-1.5 rounded-lg bg-grp-steel/50 hover:bg-grp-steel text-gray-200 hover:text-white transition-colors"
          title="Fullscreen Mode"
        >
          <Maximize className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
