// Pixel sprites drawn by hand for the Flink site. One character per pixel; '.' is empty.
export const PALETTE = {
  L: '#B6DD4A', // lime
  G: '#8DB52E', // lime shade
  D: '#1F1F1F', // charcoal
  W: '#FFFFFF',
  C: '#EDEDF2', // cloud
  S: '#C9CCD6', // paper shadow
  P: '#491242', // plum
  R: '#84125A', // raspberry
  B: '#7A5230', // bark / soil
  M: '#5C5C63', // grey
}

// The Flink mascot from the game of the week: a lime blob.
export const BLOB = [
  '..LLLLLL..',
  '.LLLLLLLL.',
  'LLLLLLLLLL',
  'LLDLLLLDLL',
  'LLDLLLLDLL',
  'LLLLLLLLLL',
  'LLLDDDDLLL',
  'GLLLLLLLLG',
  '.GLLLLLLG.',
  '..D....D..',
]

export const BLOB_BLINK = [
  '..LLLLLL..',
  '.LLLLLLLL.',
  'LLLLLLLLLL',
  'LLLLLLLLLL',
  'LLDLLLLDLL',
  'LLLLLLLLLL',
  'LLLDDDDLLL',
  'GLLLLLLLLG',
  '.GLLLLLLG.',
  '..D....D..',
]

export const PLANE = [
  'WW......',
  'WWWW....',
  'WWWWWW..',
  'WWWWWWWW',
  '.SSSWW..',
  '..SW....',
]

export const CLOUD = [
  '...CCCC.....',
  '..CCCCCCC...',
  '.CCCCCCCCCC.',
  'CCCCCCCCCCCC',
]

// Our own office dinosaur: a round lime plate-back with plum plates, never without a coffee.
export const DINO = [
  '....P...P...P.......',
  '...PP..PP..PP.......',
  '..LLLLLLLLLLLL......',
  '.LLLLLLLLLLLLLL.....',
  'GLLLLLLLLLLLLLLLLL..',
  'GLLLLLLLLLLLLLLLDLL.',
  '.LLLLLLLLLLLLLLLLLLL',
  '..LLLLLLLLLLLLLLWW..',
  '..LLLLLLLLLLLL.WWWW.',
  '...LL..LL..LL..WW...',
  '...LL..LL..LL.......',
]

export const DINO_STEP = [
  '....P...P...P.......',
  '...PP..PP..PP.......',
  '..LLLLLLLLLLLL......',
  '.LLLLLLLLLLLLLL.....',
  'GLLLLLLLLLLLLLLLLL..',
  'GLLLLLLLLLLLLLLLDLL.',
  '.LLLLLLLLLLLLLLLLLLL',
  '..LLLLLLLLLLLLLLWW..',
  '..LLLLLLLLLLLL.WWWW.',
  '....LL..LL..LL.WW...',
  '...LL..LL..LL.......',
]

// A meeting block: the thing you jump over in Monday Run.
export const MEETING = [
  'DDDDDD',
  'DLLLLD',
  'DLDDLD',
  'DLLLLD',
  'DLDDLD',
  'DLLLLD',
  'DDDDDD',
]

export function drawSprite(ctx, sprite, x, y, scale = 1, flip = false) {
  const w = sprite[0].length
  for (let r = 0; r < sprite.length; r++) {
    const row = sprite[r]
    for (let c = 0; c < w; c++) {
      const ch = row[c]
      if (ch === '.') continue
      ctx.fillStyle = PALETTE[ch]
      const cx = flip ? w - 1 - c : c
      ctx.fillRect(Math.round(x + cx * scale), Math.round(y + r * scale), scale, scale)
    }
  }
}
