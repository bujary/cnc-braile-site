import { BrailleText } from './brailleConverter';

export interface GCodeConfig {
  zUpCommand: string;
  zDownCommand: string;
  feedRateXY: number;
  feedRateZ: number;
  dotDepth: number;
  safetyHeight: number;
}

export const generateGCode = (
  brailleData: BrailleText,
  offsetX: number,
  offsetY: number,
  config: GCodeConfig
): string => {
  const lines: string[] = [];
  
  // Header comments
  lines.push('; Braille Canvas Craft by Miguel Bujary');
  lines.push('; Data: ' + new Date().toLocaleString('pt-BR'));
  lines.push('');
  
  // Initialize - Configuração de máquina
  lines.push('G21 ; Unidades em milímetros');
  lines.push('G90 ; Posicionamento absoluto');
  lines.push('G17 ; Plano XY');
  lines.push('G94 ; Taxa de avanço em mm/min');
  lines.push('');
  
  // Process each character
  brailleData.chars.forEach((char, charIndex) => {
    lines.push(`; *** Caractere ${charIndex + 1}: ${char.char} ***`);
    
    char.dots.forEach((dot, dotIndex) => {
      const x = (offsetX + dot.x).toFixed(3);
      const y = (offsetY + dot.y).toFixed(3);
      
      // Move to position (rapid)
      lines.push(`G00 X${x} Y${y} ; Posição ponto ${dotIndex + 1}`);
      
      // Lower tool
      lines.push(`${config.zDownCommand} ; Descer`);
      lines.push('G04 P0.1 ; Espera 0.1s (dwell)');
      
      // Raise tool
      lines.push(`${config.zUpCommand} ; Subir`);
    });
    
    lines.push('');
  });
  
  // End sequence
  lines.push('; *** Fim do programa ***');
  lines.push(`G00 Z${config.safetyHeight} ; Retornar para altura de segurança`);
  lines.push('G00 X0 Y0 ; Retornar para origem');
  lines.push('M02 ; Fim do programa');
  
  return lines.join('\n');
};

export const downloadGCode = (gcode: string, filename: string = 'braille.nc') => {
  const blob = new Blob([gcode], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
};
