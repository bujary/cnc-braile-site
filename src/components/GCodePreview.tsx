import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Code2 } from 'lucide-react';

interface GCodePreviewProps {
  gcode: string;
}

export const GCodePreview = ({ gcode }: GCodePreviewProps) => {
  const lines = gcode.split('\n');
  
  return (
    <Card className="bg-card border-border p-4">
      <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
        <Code2 className="w-4 h-4 text-primary" />
        Preview G-code
        <span className="text-xs font-normal text-muted-foreground ml-auto">
          {lines.length} linhas
        </span>
      </h3>
      <ScrollArea className="h-[200px] w-full rounded border border-border bg-canvas-bg">
        <div className="p-3 font-mono text-xs">
          {lines.map((line, index) => (
            <div
              key={index}
              className={`${
                line.startsWith(';')
                  ? 'text-muted-foreground italic'
                  : line.startsWith('G0')
                  ? 'text-primary'
                  : line.startsWith('G')
                  ? 'text-accent'
                  : line.startsWith('M')
                  ? 'text-warning'
                  : 'text-foreground'
              }`}
            >
              <span className="inline-block w-12 text-muted-foreground select-none">
                {index + 1}
              </span>
              {line || ' '}
            </div>
          ))}
        </div>
      </ScrollArea>
    </Card>
  );
};
