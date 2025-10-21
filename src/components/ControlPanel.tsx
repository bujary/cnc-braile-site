import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Download, FileCode, FileImage } from 'lucide-react';

interface PaperSize {
  name: string;
  width: number;
  height: number;
}

const paperSizes: PaperSize[] = [
  { name: 'A4', width: 210, height: 297 },
  { name: 'A5', width: 148, height: 210 },
  { name: 'Letter', width: 216, height: 279 },
  { name: 'Custom', width: 200, height: 200 }
];

interface ControlPanelProps {
  text: string;
  onTextChange: (text: string) => void;
  paperSize: PaperSize;
  onPaperSizeChange: (size: PaperSize) => void;
  zUpCommand: string;
  onZUpCommandChange: (cmd: string) => void;
  zDownCommand: string;
  onZDownCommandChange: (cmd: string) => void;
  feedRateXY: number;
  onFeedRateXYChange: (rate: number) => void;
  feedRateZ: number;
  onFeedRateZChange: (rate: number) => void;
  onExportSVG: () => void;
  onExportGCode: () => void;
  customWidth?: number;
  customHeight?: number;
  onCustomSizeChange?: (width: number, height: number) => void;
}

export const ControlPanel = ({
  text,
  onTextChange,
  paperSize,
  onPaperSizeChange,
  zUpCommand,
  onZUpCommandChange,
  zDownCommand,
  onZDownCommandChange,
  feedRateXY,
  onFeedRateXYChange,
  feedRateZ,
  onFeedRateZChange,
  onExportSVG,
  onExportGCode,
  customWidth = 200,
  customHeight = 200,
  onCustomSizeChange
}: ControlPanelProps) => {
  return (
<<<<<<< HEAD
    <div className="space-y-3 sm:space-y-4">
      <Card className="p-3 sm:p-4 bg-card border-border">
        <h3 className="text-xs sm:text-sm font-semibold text-foreground mb-2 sm:mb-3 flex items-center gap-2">
          <span className="w-1 h-3 sm:h-4 bg-primary rounded flex-shrink-0"></span>
=======
    <div className="space-y-4">
      <Card className="p-4 bg-card border-border">
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <span className="w-1 h-4 bg-primary rounded"></span>
>>>>>>> origin/main
          Texto para Braille
        </h3>
        <Textarea
          value={text}
          onChange={(e) => onTextChange(e.target.value)}
          placeholder="Digite o texto aqui..."
<<<<<<< HEAD
          className="min-h-[80px] sm:min-h-[100px] text-xs sm:text-sm font-mono bg-secondary border-border text-foreground"
        />
      </Card>

      <Card className="p-3 sm:p-4 bg-card border-border">
        <h3 className="text-xs sm:text-sm font-semibold text-foreground mb-2 sm:mb-3 flex items-center gap-2">
          <span className="w-1 h-3 sm:h-4 bg-primary rounded flex-shrink-0"></span>
          Configurações do Papel
        </h3>
        <div className="space-y-2 sm:space-y-3">
=======
          className="min-h-[100px] font-mono bg-secondary border-border text-foreground"
        />
      </Card>

      <Card className="p-4 bg-card border-border">
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <span className="w-1 h-4 bg-primary rounded"></span>
          Configurações do Papel
        </h3>
        <div className="space-y-3">
>>>>>>> origin/main
          <div>
            <Label htmlFor="paper-size" className="text-xs text-muted-foreground">Tamanho</Label>
            <Select
              value={paperSize.name}
              onValueChange={(value) => {
                const size = paperSizes.find(s => s.name === value);
                if (size) onPaperSizeChange(size);
              }}
            >
<<<<<<< HEAD
              <SelectTrigger id="paper-size" className="bg-secondary border-border text-xs sm:text-sm">
=======
              <SelectTrigger id="paper-size" className="bg-secondary border-border">
>>>>>>> origin/main
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {paperSizes.map(size => (
                  <SelectItem key={size.name} value={size.name}>
                    {size.name} ({size.width}x{size.height}mm)
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {paperSize.name === 'Custom' && onCustomSizeChange && (
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label htmlFor="custom-width" className="text-xs text-muted-foreground">Largura (mm)</Label>
                <Input
                  id="custom-width"
                  type="number"
                  value={customWidth}
                  onChange={(e) => onCustomSizeChange(Number(e.target.value), customHeight)}
<<<<<<< HEAD
                  className="bg-secondary border-border text-xs sm:text-sm"
=======
                  className="bg-secondary border-border"
>>>>>>> origin/main
                />
              </div>
              <div>
                <Label htmlFor="custom-height" className="text-xs text-muted-foreground">Altura (mm)</Label>
                <Input
                  id="custom-height"
                  type="number"
                  value={customHeight}
                  onChange={(e) => onCustomSizeChange(customWidth, Number(e.target.value))}
<<<<<<< HEAD
                  className="bg-secondary border-border text-xs sm:text-sm"
=======
                  className="bg-secondary border-border"
>>>>>>> origin/main
                />
              </div>
            </div>
          )}
        </div>
      </Card>

<<<<<<< HEAD
      <Card className="p-3 sm:p-4 bg-card border-border">
        <h3 className="text-xs sm:text-sm font-semibold text-foreground mb-2 sm:mb-3 flex items-center gap-2">
          <span className="w-1 h-3 sm:h-4 bg-warning rounded flex-shrink-0"></span>
          Comandos Z-Axis
        </h3>
        <div className="space-y-2 sm:space-y-3">
=======
      <Card className="p-4 bg-card border-border">
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <span className="w-1 h-4 bg-warning rounded"></span>
          Comandos Z-Axis (GRBL 0.9j)
        </h3>
        <div className="space-y-3">
>>>>>>> origin/main
          <div>
            <Label htmlFor="z-down" className="text-xs text-muted-foreground">Comando Z Descer</Label>
            <Input
              id="z-down"
              value={zDownCommand}
              onChange={(e) => onZDownCommandChange(e.target.value)}
<<<<<<< HEAD
              placeholder="G0 Z0"
              className="font-mono bg-secondary border-border text-xs sm:text-sm"
=======
              placeholder="M3 S1000"
              className="font-mono bg-secondary border-border"
>>>>>>> origin/main
            />
          </div>
          <div>
            <Label htmlFor="z-up" className="text-xs text-muted-foreground">Comando Z Subir</Label>
            <Input
              id="z-up"
              value={zUpCommand}
              onChange={(e) => onZUpCommandChange(e.target.value)}
<<<<<<< HEAD
              placeholder="G0 Z10"
              className="font-mono bg-secondary border-border text-xs sm:text-sm"
            />
          </div>
          <div>
            <Label htmlFor="feedrate-xy" className="text-xs text-muted-foreground">Feed XY (mm/min)</Label>
=======
              placeholder="M3 S0"
              className="font-mono bg-secondary border-border"
            />
          </div>
          <div>
            <Label htmlFor="feedrate-xy" className="text-xs text-muted-foreground">Feed Rate XY (mm/min)</Label>
>>>>>>> origin/main
            <Input
              id="feedrate-xy"
              type="number"
              value={feedRateXY}
              onChange={(e) => onFeedRateXYChange(Number(e.target.value))}
              placeholder="1000"
<<<<<<< HEAD
              className="font-mono bg-secondary border-border text-xs sm:text-sm"
            />
          </div>
          <div>
            <Label htmlFor="feedrate-z" className="text-xs text-muted-foreground">Feed Z (mm/min)</Label>
=======
              className="font-mono bg-secondary border-border"
            />
          </div>
          <div>
            <Label htmlFor="feedrate-z" className="text-xs text-muted-foreground">Feed Rate Z (mm/min)</Label>
>>>>>>> origin/main
            <Input
              id="feedrate-z"
              type="number"
              value={feedRateZ}
              onChange={(e) => onFeedRateZChange(Number(e.target.value))}
              placeholder="500"
<<<<<<< HEAD
              className="font-mono bg-secondary border-border text-xs sm:text-sm"
=======
              className="font-mono bg-secondary border-border"
>>>>>>> origin/main
            />
          </div>
        </div>
      </Card>

<<<<<<< HEAD
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        <Button
          onClick={onExportSVG}
          className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs sm:text-sm py-1.5 sm:py-2"
          disabled={!text}
        >
          <FileImage className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
          <span className="hidden sm:inline">Exportar SVG</span>
          <span className="sm:hidden">SVG</span>
        </Button>
        <Button
          onClick={onExportGCode}
          className="bg-accent hover:bg-accent/90 text-accent-foreground text-xs sm:text-sm py-1.5 sm:py-2"
          disabled={!text}
        >
          <FileCode className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
          <span className="hidden sm:inline">Exportar G-code</span>
          <span className="sm:hidden">G-code</span>
=======
      <div className="grid grid-cols-2 gap-3">
        <Button
          onClick={onExportSVG}
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
          disabled={!text}
        >
          <FileImage className="w-4 h-4 mr-2" />
          Exportar SVG
        </Button>
        <Button
          onClick={onExportGCode}
          className="bg-accent hover:bg-accent/90 text-accent-foreground"
          disabled={!text}
        >
          <FileCode className="w-4 h-4 mr-2" />
          Exportar G-code
>>>>>>> origin/main
        </Button>
      </div>
    </div>
  );
};
