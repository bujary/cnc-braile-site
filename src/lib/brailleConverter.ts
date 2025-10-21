// Braille Unicode mapping for Portuguese characters
const brailleMap: { [key: string]: string } = {
  'a': '⠁', 'b': '⠃', 'c': '⠉', 'd': '⠙', 'e': '⠑', 'f': '⠋', 'g': '⠛',
  'h': '⠓', 'i': '⠊', 'j': '⠚', 'k': '⠅', 'l': '⠇', 'm': '⠍', 'n': '⠝',
  'o': '⠕', 'p': '⠏', 'q': '⠟', 'r': '⠗', 's': '⠎', 't': '⠞', 'u': '⠥',
  'v': '⠧', 'w': '⠺', 'x': '⠭', 'y': '⠽', 'z': '⠵',
  'á': '⠷', 'à': '⠈⠁', 'â': '⠡', 'ã': '⠩', 'ç': '⠯', 'é': '⠿', 'ê': '⠣',
  'í': '⠌', 'ó': '⠬', 'ô': '⠹', 'õ': '⠾', 'ú': '⠾',
  '1': '⠁', '2': '⠃', '3': '⠉', '4': '⠙', '5': '⠑',
  '6': '⠋', '7': '⠛', '8': '⠓', '9': '⠊', '0': '⠚',
  ' ': ' ', '.': '⠲', ',': '⠂', '?': '⠦', '!': '⠖',
  ':': '⠒', ';': '⠆', '-': '⠤', '(': '⠶', ')': '⠶'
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
  return text.toLowerCase().split('').map(char => brailleMap[char] || char).join('');
};

export const getBrailleDots = (
  text: string,
  dotSize: number = 2,
  dotSpacing: number = 2.5,
  charSpacing: number = 6
): BrailleText => {
  const brailleText = convertTextToBraille(text);
  const chars: BrailleChar[] = [];
  let currentX = 0;
  
  for (const brailleChar of brailleText) {
    if (brailleChar === ' ') {
      currentX += charSpacing * 2;
      continue;
    }
    
    if (brailleChar === '\n') {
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
        y: pos.row * dotSpacing
      });
    });
    
    chars.push({
      char: brailleChar,
      dots: charDots
    });
    
    currentX += charSpacing;
  }
  
  return {
    chars,
    width: currentX,
    height: dotSpacing * 3 + dotSize
  };
};
