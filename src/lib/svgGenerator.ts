import { BrailleText } from './brailleConverter';

export const generateSVG = (
  brailleData: BrailleText,
  offsetX: number,
  offsetY: number,
  dotSize: number = 2
): string => {
  const padding = 10;
  const width = brailleData.width + offsetX + padding * 2;
  const height = brailleData.height + offsetY + padding * 2;
  
  let svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}mm" height="${height}mm" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="white"/>
  <g id="braille-dots" fill="black">
`;
  
  brailleData.chars.forEach((char) => {
    char.dots.forEach((dot) => {
      const cx = offsetX + dot.x + padding;
      const cy = offsetY + dot.y + padding;
      svg += `    <circle cx="${cx}" cy="${cy}" r="${dotSize / 2}"/>\n`;
    });
  });
  
  svg += `  </g>
</svg>`;
  
  return svg;
};

export const downloadSVG = (svg: string, filename: string = 'braille.svg') => {
  const blob = new Blob([svg], { type: 'image/svg+xml' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
};
