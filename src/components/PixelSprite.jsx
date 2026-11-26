import { memo } from 'react'
import { PALETTE } from '../game/sprites.js'

/** Renders a sprite as crisp SVG rects so it scales without blur. */
function PixelSprite({ sprite, className = '', title }) {
  const w = sprite[0].length
  const h = sprite.length
  const rects = []
  sprite.forEach((row, y) => {
    for (let x = 0; x < w; x++) {
      const ch = row[x]
      if (ch !== '.') rects.push(<rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill={PALETTE[ch]} />)
    }
  })
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className} shapeRendering="crispEdges" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      {rects}
    </svg>
  )
}
export default memo(PixelSprite)
