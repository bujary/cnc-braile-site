import { useRef, useEffect, useState } from 'react';
import { BrailleText } from '@/lib/brailleConverter';

interface BrailleCanvasProps {
  brailleData: BrailleText | null;
  paperWidth: number;
  paperHeight: number;
  offsetX: number;
  offsetY: number;
  onOffsetChange: (x: number, y: number) => void;
  dotSize: number;
}

export const BrailleCanvas = ({
  brailleData,
  paperWidth,
  paperHeight,
  offsetX,
  offsetY,
  onOffsetChange,
  dotSize
}: BrailleCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const scale = 3; // 3 pixels per mm for display

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = '#1a1f2e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw paper area
    ctx.fillStyle = '#2a3345';
    ctx.fillRect(0, 0, paperWidth * scale, paperHeight * scale);

    // Draw grid
    ctx.strokeStyle = '#3a4355';
    ctx.lineWidth = 1;
    
    // Vertical lines every 10mm
    for (let x = 0; x <= paperWidth; x += 10) {
      ctx.beginPath();
      ctx.moveTo(x * scale, 0);
      ctx.lineTo(x * scale, paperHeight * scale);
      ctx.stroke();
    }
    
    // Horizontal lines every 10mm
    for (let y = 0; y <= paperHeight; y += 10) {
      ctx.beginPath();
      ctx.moveTo(0, y * scale);
      ctx.lineTo(paperWidth * scale, y * scale);
      ctx.stroke();
    }

    // Draw braille dots
    if (brailleData) {
      ctx.fillStyle = '#4dd4e8';
      
      brailleData.chars.forEach((char) => {
        char.dots.forEach((dot) => {
          const x = (offsetX + dot.x) * scale;
          const y = (offsetY + dot.y) * scale;
          
          ctx.beginPath();
          ctx.arc(x, y, (dotSize / 2) * scale, 0, Math.PI * 2);
          ctx.fill();
        });
      });

      // Draw bounding box
      ctx.strokeStyle = '#ff8c42';
      ctx.lineWidth = 2;
      ctx.strokeRect(
        offsetX * scale - 5,
        offsetY * scale - 5,
        brailleData.width * scale + 10,
        brailleData.height * scale + 10
      );
    }
  }, [brailleData, paperWidth, paperHeight, offsetX, offsetY, dotSize, scale]);

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - offsetX * scale, y: e.clientY - offsetY * scale });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging || !brailleData) return;

    const newX = (e.clientX - dragStart.x) / scale;
    const newY = (e.clientY - dragStart.y) / scale;

    // Clamp values to keep text inside paper bounds
    const clampedX = Math.max(0, Math.min(newX, paperWidth - brailleData.width));
    const clampedY = Math.max(0, Math.min(newY, paperHeight - brailleData.height));

    onOffsetChange(clampedX, clampedY);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div className="relative bg-canvas-bg rounded-lg p-4 overflow-auto">
      <canvas
        ref={canvasRef}
        width={paperWidth * scale}
        height={paperHeight * scale}
        className="cursor-move border border-border rounded"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      />
      <div className="absolute top-6 left-6 bg-card/90 px-3 py-1.5 rounded text-xs font-mono text-muted-foreground">
        X: {offsetX.toFixed(1)}mm Y: {offsetY.toFixed(1)}mm
      </div>
    </div>
  );
};
