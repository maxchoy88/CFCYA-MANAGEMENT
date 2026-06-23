import { useState, useRef, useEffect, MouseEvent as ReactMouseEvent, TouchEvent as ReactTouchEvent } from "react";
import { ZoomIn, ZoomOut, RotateCw, Check, X, ShieldAlert } from "lucide-react";

interface CropperModalProps {
  src: string;
  onConfirm: (croppedDataUrl: string) => void;
  onCancel: () => void;
  title?: string;
  aspectRatio?: number; // width / height
  circular?: boolean;
}

export default function CropperModal({
  src,
  onConfirm,
  onCancel,
  title = "Crop Image",
  aspectRatio = 1,
  circular = false
}: CropperModalProps) {
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0); // in degrees: 0, 90, 180, 270
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const startDragRef = useRef({ x: 0, y: 0 });

  // Reset parameters when source changes
  useEffect(() => {
    setZoom(1);
    setRotation(0);
    setPosition({ x: 0, y: 0 });
  }, [src]);

  // Handle Drag Start (Mouse & Touch)
  const handleDragStart = (clientX: number, clientY: number) => {
    setIsDragging(true);
    startDragRef.current = {
      x: clientX - position.x,
      y: clientY - position.y
    };
  };

  const onMouseDown = (e: ReactMouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    handleDragStart(e.clientX, e.clientY);
  };

  const onTouchStart = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 1) {
      handleDragStart(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  // Handle Drag Move (Mouse & Touch)
  const handleDragMove = (clientX: number, clientY: number) => {
    if (!isDragging) return;
    setPosition({
      x: clientX - startDragRef.current.x,
      y: clientY - startDragRef.current.y
    });
  };

  const onMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    e.preventDefault();
    handleDragMove(e.clientX, e.clientY);
  };

  const onTouchMove = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    handleDragMove(e.touches[0].clientX, e.touches[0].clientY);
  };

  const onDragEnd = () => {
    setIsDragging(false);
  };

  // Rotate Right 90 Degrees
  const handleRotate = () => {
    setRotation((prev) => (prev + 90) % 360);
  };

  // Compute and Render Crop via Canvas
  const handleConfirm = () => {
    const img = imageRef.current;
    if (!img) return;

    const canvas = document.createElement("canvas");
    canvas.width = 400;
    canvas.height = 400;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Background color
    ctx.fillStyle = "#18181b"; // zinc-900 background for empty spaces
    ctx.fillRect(0, 0, 400, 400);

    // Apply circular clipping path if rendering a circle
    if (circular) {
      ctx.beginPath();
      ctx.arc(200, 200, 200, 0, Math.PI * 2);
      ctx.clip();
    }

    ctx.save();
    
    // Position center is 200,200
    ctx.translate(200, 200);
    
    // Rotation
    ctx.rotate((rotation * Math.PI) / 180);
    
    // Scale and Draw
    const drawScale = zoom;
    
    // Adjust drawing based on translation coordinates
    ctx.translate(position.x, position.y);
    
    // Find centered size maintaining original aspect ratio
    const imgWidth = img.naturalWidth || img.width;
    const imgHeight = img.naturalHeight || img.height;
    
    let drawWidth = 300;
    let drawHeight = drawWidth * (imgHeight / imgWidth);
    
    if (drawHeight < 300) {
      drawHeight = 300;
      drawWidth = drawHeight * (imgWidth / imgHeight);
    }

    ctx.drawImage(
      img,
      - (drawWidth * drawScale) / 2,
      - (drawHeight * drawScale) / 2,
      drawWidth * drawScale,
      drawHeight * drawScale
    );

    ctx.restore();

    // Export Base64 image
    const croppedDataUrl = canvas.toDataURL("image/jpeg", 0.85);
    onConfirm(croppedDataUrl);
  };

  return (
    <div className="fixed inset-0 z-[1000] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4 md:p-8 animate-fade-in">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col items-center shadow-2xl relative">
        
        {/* Header */}
        <div className="flex justify-between items-center w-full mb-6 pb-2 border-b border-zinc-800">
          <h3 className="text-white text-base font-black uppercase tracking-widest flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-yellow-500 animate-pulse" />
            {title}
          </h3>
          <button 
            onClick={onCancel}
            className="text-zinc-500 hover:text-white p-1 hover:bg-zinc-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Crop Area Container */}
        <div 
          ref={containerRef}
          className="relative w-72 h-72 rounded-2xl md:w-80 md:h-80 overflow-hidden cursor-move bg-zinc-950 border border-zinc-800 select-none shadow-inner"
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onDragEnd}
          onMouseLeave={onDragEnd}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onDragEnd}
        >
          {/* Cropper Viewport Helper Ring */}
          <div className={`absolute inset-0 border-2 pointer-events-none z-10 border-yellow-500/30 ${circular ? 'rounded-full' : 'rounded-lg'}`}></div>
          <div className={`absolute inset-4 border border-dashed pointer-events-none z-10 border-white/20 ${circular ? 'rounded-full' : 'rounded-lg'}`}></div>

          {/* Draggable & Scalable Image */}
          <img
            ref={imageRef}
            src={src}
            alt="To Crop"
            className="pointer-events-none absolute origin-center max-w-none transition-transform duration-75"
            style={{
              transform: `translate(${position.x}px, ${position.y}px) rotate(${rotation}deg) scale(${zoom})`,
              left: "50%",
              top: "50%",
              // Offset to center the image before translations
              transformOrigin: "center center",
              margin: "-150px 0 0 -150px",
              width: "300px",
              height: "auto",
              minHeight: "300px",
              objectFit: "contain"
            }}
          />
        </div>

        {/* Zoom & Rotation Controls */}
        <div className="w-full mt-6 space-y-4">
          <div className="flex items-center gap-3">
            <ZoomOut className="w-4 h-4 text-zinc-500" />
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.05"
              value={zoom}
              onChange={(e) => setZoom(parseFloat(e.target.value))}
              className="flex-1 accent-yellow-500 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
            />
            <ZoomIn className="w-4 h-4 text-zinc-500" />
          </div>

          <div className="flex justify-between items-center bg-zinc-950 px-4 py-2.5 rounded-2xl border border-zinc-800/80">
            <span className="text-[10px] uppercase font-black tracking-widest text-zinc-500">
              Transform Settings
            </span>
            <button
              onClick={handleRotate}
              className="flex items-center gap-1 text-[11px] font-black uppercase text-zinc-300 hover:text-yellow-500 transition-colors"
            >
              <RotateCw className="w-3.5 h-3.5" />
              Rotate 90°
            </button>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="w-full grid grid-cols-2 gap-3 mt-6">
          <button
            onClick={onCancel}
            className="py-3 px-4 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 font-bold rounded-2xl flex items-center justify-center gap-1 uppercase text-xs tracking-wider transition-colors"
          >
            <X className="w-4 h-4" />
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="py-3 px-4 bg-white hover:bg-zinc-100 text-black font-black rounded-2xl flex items-center justify-center gap-1 uppercase text-xs tracking-widest shadow-lg shadow-white/5 transition-colors"
          >
            <Check className="w-4 h-4" />
            Save Crop
          </button>
        </div>

      </div>
    </div>
  );
}
