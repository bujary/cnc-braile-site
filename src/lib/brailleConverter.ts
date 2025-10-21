// Braille Unicode mapping for Portuguese (PT-BR) characters
// Based on official Portuguese Braille standards
const brailleMap: { [key: string]: string } = {
  // Lowercase letters
  'a': '⠁', 'b': '⠃', 'c': '⠉', 'd': '⠙', 'e': '⠑', 'f': '⠋', 'g': '⠛',
  'h': '⠓', 'i': '⠊', 'j': '⠚', 'k': '⠅', 'l': '⠇', 'm': '⠍', 'n': '⠝',
  'o': '⠕', 'p': '⠏', 'q': '⠟', 'r': '⠗', 's': '⠎', 't': '⠞', 'u': '⠥',
  'v': '⠧', 'w': '⠺', 'x': '⠭', 'y': '⠽', 'z': '⠵',
  
  // Uppercase indicator + letter (capital sign is ⠨)
  'A': '⠨⠁', 'B': '⠨⠃', 'C': '⠨⠉', 'D': '⠨⠙', 'E': '⠨⠑', 'F': '⠨⠋', 'G': '⠨⠛',
  'H': '⠨⠓', 'I': '⠨⠊', 'J': '⠨⠚', 'K': '⠨⠅', 'L': '⠨⠇', 'M': '⠨⠍', 'N': '⠨⠝',
  'O': '⠨⠕', 'P': '⠨⠏', 'Q': '⠨⠟', 'R': '⠨⠗', 'S': '⠨⠎', 'T': '⠨⠞', 'U': '⠨⠥',
  'V': '⠨⠧', 'W': '⠨⠺', 'X': '⠨⠭', 'Y': '⠨⠽', 'Z': '⠨⠵',
  
  // Portuguese accented characters (lowercase)
  'á': '⠷', 'à': '⠷', 'â': '⠡', 'ã': '⠩', 
  'é': '⠮', 'ê': '⠣', 
  'í': '⠌', 
  'ó': '⠬', 'ô': '⠹', 'õ': '⠻',
  'ú': '⠾', 'ü': '⠳',
  'ç': '⠯',
  
  // Portuguese accented characters (uppercase)
  'Á': '⠨⠷', 'À': '⠨⠷', 'Â': '⠨⠡', 'Ã': '⠨⠩',
  'É': '⠨⠮', 'Ê': '⠨⠣',
  'Í': '⠨⠌',
  'Ó': '⠨⠬', 'Ô': '⠨⠹', 'Õ': '⠨⠻',
  'Ú': '⠨⠾', 'Ü': '⠨⠳',
  'Ç': '⠨⠯',
  
  // Numbers (with number sign ⠼)
  '1': '⠼⠁', '2': '⠼⠃', '3': '⠼⠉', '4': '⠼⠙', '5': '⠼⠑',
  '6': '⠼⠋', '7': '⠼⠛', '8': '⠼⠓', '9': '⠼⠊', '0': '⠼⠚',
  
  // Punctuation
  ' ': ' ',
  '.': '⠲', ',': '⠂', ';': '⠆', ':': '⠒',
  '?': '⠦', '!': '⠖', 
  '-': '⠤', '—': '⠤⠤',
  '(': '⠣', ')': '⠜',
  '[': '⠷', ']': '⠾',
  '«': '⠦', '»': '⠴',
  "'": '⠄',
  '/': '⠸⠌', '\\': '⠸⠡',
  '@': '⠈⠁',
  '#': '⠼⠸',
  '%': '⠚⠌',
  '&': '⠯⠯',
  '*': '⠐⠔',
  '+': '⠬',
  '=': '⠶',
  '<': '⠣⠔',
  '>': '⠜⠔',
  '\n': '\n'
};

// Convert Braille character to dot pattern (which dots are raised)
const brailleToDots = (char: string): number[] => {
  const code = char.charCodeAt(0);
  const offset = code - 0x2800;
  const dots: number[] = [];
  
  // Braille dots are numbered 1-8 in a specific pattern:
  // 1 4
  // 2 5
  // 3 6
  // 7 8
  
  if (offset & 0x01) dots.push(1);
  if (offset & 0x02) dots.push(2);
  if (offset & 0x04) dots.push(3);
  if (offset & 0x08) dots.push(4);
  if (offset & 0x10) dots.push(5);
  if (offset & 0x20) dots.push(6);
  if (offset & 0x40) dots.push(7);
  if (offset & 0x80) dots.push(8);
  
  return dots;
};

export interface BrailleDot {
  x: number;
  y: number;
}

export interface BrailleChar {
  char: string;
  dots: BrailleDot[];
}

export interface BrailleText {
  chars: BrailleChar[];
  width: number;
  height: number;
}

export const convertTextToBraille = (text: string): string => {
  return text.split('').map(char => {
    // Keep newlines as they are
    if (char === '\n') return '\n';
    // Map character or keep original if not found
    return brailleMap[char] || char;
  }).join('');
};

export const getBrailleDots = (
  text: string,
  dotSize: number = 2,
  dotSpacing: number = 2.5,
  charSpacing: number = 6,
  lineSpacing: number = 10
): BrailleText => {
  const brailleText = convertTextToBraille(text);
  const chars: BrailleChar[] = [];
  let currentX = 0;
  let currentY = 0;
  let maxWidth = 0;
  
  for (const brailleChar of brailleText) {
    // Handle newline
    if (brailleChar === '\n') {
      maxWidth = Math.max(maxWidth, currentX);
      currentX = 0;
      currentY += lineSpacing;
      continue;
    }
    
    // Handle space
    if (brailleChar === ' ') {
      currentX += charSpacing * 1.5; // Wider space between words
      continue;
    }
    
    const dotPattern = brailleToDots(brailleChar);
    const charDots: BrailleDot[] = [];
    
    // Position dots according to Braille cell layout
    const dotPositions: { [key: number]: { row: number; col: number } } = {
      1: { row: 0, col: 0 },
      2: { row: 1, col: 0 },
      3: { row: 2, col: 0 },
      4: { row: 0, col: 1 },
      5: { row: 1, col: 1 },
      6: { row: 2, col: 1 },
      7: { row: 3, col: 0 },
      8: { row: 3, col: 1 }
    };
    
    dotPattern.forEach(dotNum => {
      const pos = dotPositions[dotNum];
      charDots.push({
        x: currentX + pos.col * dotSpacing,
        y: currentY + pos.row * dotSpacing
      });
    });
    
    chars.push({
      char: brailleChar,
      dots: charDots
    });
    
    currentX += charSpacing;
  }
  
  maxWidth = Math.max(maxWidth, currentX);
  
  return {
    chars,
    width: maxWidth,
    height: currentY + dotSpacing * 3 + dotSize
  };
};
