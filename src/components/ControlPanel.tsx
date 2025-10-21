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
    <div className="space-y-4">
      <Card className="p-4 bg-card border-border">
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <span className="w-1 h-4 bg-primary rounded"></span>
          Texto para Braille
        </h3>
        <Textarea
          value={text}
          onChange={(e) => onTextChange(e.target.value)}
          placeholder="Digite o texto aqui..."
          className="min-h-[100px] font-mono bg-secondary border-border text-foreground"
        />
      </Card>

      <Card className="p-4 bg-card border-border">
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <span className="w-1 h-4 bg-primary rounded"></span>
          Configurações do Papel
        </h3>
        <div className="space-y-3">
          <div>
            <Label htmlFor="paper-size" className="text-xs text-muted-foreground">Tamanho</Label>
            <Select
              value={paperSize.name}
              onValueChange={(value) => {
                const size = paperSizes.find(s => s.name === value);
                if (size) onPaperSizeChange(size);
              }}
            >
              <SelectTrigger id="paper-size" className="bg-secondary border-border">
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
                  className="bg-secondary border-border"
                />
              </div>
              <div>
                <Label htmlFor="custom-height" className="text-xs text-muted-foreground">Altura (mm)</Label>
                <Input
                  id="custom-height"
                  type="number"
                  value={customHeight}
                  onChange={(e) => onCustomSizeChange(customWidth, Number(e.target.value))}
                  className="bg-secondary border-border"
                />
              </div>
            </div>
          )}
        </div>
      </Card>

      <Card className="p-4 bg-card border-border">
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <span className="w-1 h-4 bg-warning rounded"></span>
          Comandos Z-Axis (GRBL 0.9j)
        </h3>
        <div className="space-y-3">
          <div>
            <Label htmlFor="z-down" className="text-xs text-muted-foreground">Comando Z Descer</Label>
            <Input
              id="z-down"
              value={zDownCommand}
              onChange={(e) => onZDownCommandChange(e.target.value)}
              placeholder="M3 S1000"
              className="font-mono bg-secondary border-border"
            />
          </div>
          <div>
            <Label htmlFor="z-up" className="text-xs text-muted-foreground">Comando Z Subir</Label>
            <Input
              id="z-up"
              value={zUpCommand}
              onChange={(e) => onZUpCommandChange(e.target.value)}
              placeholder="M3 S0"
              className="font-mono bg-secondary border-border"
            />
          </div>
          <div>
            <Label htmlFor="feedrate-xy" className="text-xs text-muted-foreground">Feed Rate XY (mm/min)</Label>
            <Input
              id="feedrate-xy"
              type="number"
              value={feedRateXY}
              onChange={(e) => onFeedRateXYChange(Number(e.target.value))}
              placeholder="1000"
              className="font-mono bg-secondary border-border"
            />
          </div>
          <div>
            <Label htmlFor="feedrate-z" className="text-xs text-muted-foreground">Feed Rate Z (mm/min)</Label>
            <Input
              id="feedrate-z"
              type="number"
              value={feedRateZ}
              onChange={(e) => onFeedRateZChange(Number(e.target.value))}
              placeholder="500"
              className="font-mono bg-secondary border-border"
            />
          </div>
        </div>
      </Card>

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
        </Button>
      </div>
    </div>
  );
};
