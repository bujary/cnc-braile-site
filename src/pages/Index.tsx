import { useState, useEffect, useMemo } from 'react';
import { BrailleCanvas } from '@/components/BrailleCanvas';
import { ControlPanel } from '@/components/ControlPanel';
import { GCodePreview } from '@/components/GCodePreview';
import { getBrailleDots, BrailleText } from '@/lib/brailleConverter';
import { generateGCode, downloadGCode } from '@/lib/gcodeGenerator';
import { generateSVG, downloadSVG } from '@/lib/svgGenerator';
import { toast } from 'sonner';

interface PaperSize {
  name: string;
  width: number;
  height: number;
}

const Index = () => {
  const [text, setText] = useState('');
  const [brailleData, setBrailleData] = useState<BrailleText | null>(null);
  const [paperSize, setPaperSize] = useState<PaperSize>({ name: 'A4', width: 210, height: 297 });
  const [customWidth, setCustomWidth] = useState(200);
  const [customHeight, setCustomHeight] = useState(200);
  const [offsetX, setOffsetX] = useState(10);
  const [offsetY, setOffsetY] = useState(10);
  const [zUpCommand, setZUpCommand] = useState('M3 S0');
  const [zDownCommand, setZDownCommand] = useState('M3 S1000');
  const [feedRateXY, setFeedRateXY] = useState(1000);
  const [feedRateZ, setFeedRateZ] = useState(500);
  const dotSize = 2;

  useEffect(() => {
    if (text.trim()) {
      const data = getBrailleDots(text, dotSize);
      setBrailleData(data);
      
      // Adjust offset if text goes out of bounds
      const currentPaper = paperSize.name === 'Custom' 
        ? { ...paperSize, width: customWidth, height: customHeight }
        : paperSize;
      
      if (offsetX + data.width > currentPaper.width) {
        setOffsetX(Math.max(0, currentPaper.width - data.width));
      }
      if (offsetY + data.height > currentPaper.height) {
        setOffsetY(Math.max(0, currentPaper.height - data.height));
      }
    } else {
      setBrailleData(null);
    }
  }, [text, paperSize, customWidth, customHeight]);

  const gcode = useMemo(() => {
    if (!brailleData) return '';
    
    return generateGCode(brailleData, offsetX, offsetY, {
      zUpCommand,
      zDownCommand,
      feedRateXY,
      feedRateZ,
      dotDepth: 0.5,
      safetyHeight: 5
    });
  }, [brailleData, offsetX, offsetY, zUpCommand, zDownCommand, feedRateXY, feedRateZ]);

  const handleExportSVG = () => {
    if (!brailleData) {
      toast.error('Digite algum texto primeiro');
      return;
    }

    const svg = generateSVG(brailleData, offsetX, offsetY, dotSize);
    downloadSVG(svg);
    toast.success('SVG exportado com sucesso!');
  };

  const handleExportGCode = () => {
    if (!gcode) {
      toast.error('Digite algum texto primeiro');
      return;
    }

    downloadGCode(gcode);
    toast.success('G-code exportado com sucesso!');
  };

  const handleOffsetChange = (x: number, y: number) => {
    setOffsetX(x);
    setOffsetY(y);
  };

  const handleCustomSizeChange = (width: number, height: number) => {
    setCustomWidth(width);
    setCustomHeight(height);
    setPaperSize({ name: 'Custom', width, height });
  };

  const currentPaperSize = paperSize.name === 'Custom' 
    ? { ...paperSize, width: customWidth, height: customHeight }
    : paperSize;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold">B</span>
            </div>
            Conversor Braile CNC
            <span className="text-xs font-mono text-muted-foreground ml-2 px-2 py-1 bg-secondary rounded">
              GRBL 0.9j
            </span>
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Exportação SVG e G-code para CNC · by Miguel Bujary
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-[1fr,350px] gap-6">
          <div className="space-y-4">
            <div className="bg-card border border-border rounded-lg p-4">
              <h2 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                <span className="w-1 h-4 bg-primary rounded"></span>
                Preview do Papel
                <span className="text-xs font-normal text-muted-foreground ml-auto">
                  Arraste para posicionar
                </span>
              </h2>
              <BrailleCanvas
                brailleData={brailleData}
                paperWidth={currentPaperSize.width}
                paperHeight={currentPaperSize.height}
                offsetX={offsetX}
                offsetY={offsetY}
                onOffsetChange={handleOffsetChange}
                dotSize={dotSize}
              />
            </div>

            {brailleData && (
              <div className="bg-card border border-border rounded-lg p-4">
                <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                  <span className="w-1 h-4 bg-primary rounded"></span>
                  Informações
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                  <div className="bg-secondary p-2 rounded">
                    <div className="text-muted-foreground">Caracteres</div>
                    <div className="text-lg font-bold text-foreground">{brailleData.chars.length}</div>
                  </div>
                  <div className="bg-secondary p-2 rounded">
                    <div className="text-muted-foreground">Largura</div>
                    <div className="text-lg font-bold text-foreground">{brailleData.width.toFixed(1)}mm</div>
                  </div>
                  <div className="bg-secondary p-2 rounded">
                    <div className="text-muted-foreground">Altura</div>
                    <div className="text-lg font-bold text-foreground">{brailleData.height.toFixed(1)}mm</div>
                  </div>
                  <div className="bg-secondary p-2 rounded">
                    <div className="text-muted-foreground">Total Pontos</div>
                    <div className="text-lg font-bold text-foreground">
                      {brailleData.chars.reduce((sum, char) => sum + char.dots.length, 0)}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-4">
            <ControlPanel
              text={text}
              onTextChange={setText}
              paperSize={currentPaperSize}
              onPaperSizeChange={setPaperSize}
              zUpCommand={zUpCommand}
              onZUpCommandChange={setZUpCommand}
              zDownCommand={zDownCommand}
              onZDownCommandChange={setZDownCommand}
              feedRateXY={feedRateXY}
              onFeedRateXYChange={setFeedRateXY}
              feedRateZ={feedRateZ}
              onFeedRateZChange={setFeedRateZ}
              onExportSVG={handleExportSVG}
              onExportGCode={handleExportGCode}
              customWidth={customWidth}
              customHeight={customHeight}
              onCustomSizeChange={handleCustomSizeChange}
            />
            
            {gcode && <GCodePreview gcode={gcode} />}
          </aside>
        </div>
      </main>

      <footer className="border-t border-border bg-card mt-auto">
        <div className="container mx-auto px-4 py-4">
          <p className="text-xs text-center text-muted-foreground">
            © 2025 Miguel Bujary · Todos os direitos reservados
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
