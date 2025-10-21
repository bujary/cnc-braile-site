import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Code2 } from 'lucide-react';

interface GCodePreviewProps {
  gcode: string;
}

export const GCodePreview = ({ gcode }: GCodePreviewProps) => {
  const lines = gcode.split('\n');
  
  return (
    <Card className="bg-card border-border p-3 sm:p-4">
      <h3 className="text-xs sm:text-sm font-semibold text-foreground mb-2 sm:mb-3 flex items-center gap-2 flex-wrap">
        <Code2 className="w-3 h-3 sm:w-4 sm:h-4 text-primary flex-shrink-0" />
        <span>Preview G-code</span>
        <span className="text-xs font-normal text-muted-foreground ml-auto whitespace-nowrap">
          {lines.length} linhas
        </span>
      </h3>
      <ScrollArea className="h-[150px] sm:h-[200px] w-full rounded border border-border bg-canvas-bg">
        <div className="p-2 sm:p-3 font-mono text-[10px] sm:text-xs">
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
              <span className="inline-block w-6 sm:w-12 text-muted-foreground select-none">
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
