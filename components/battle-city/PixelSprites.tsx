import type { BattleCitySpriteId } from '~/data/battleCityNav'

interface TankSpriteProps {
  treadFrame?: 0 | 1
  size?: number
  className?: string
  barrelTipColor?: string
}

/**
 * Iconic 1985 Battle City 1P Golden Tank (16x16 pixel grid, facing LEFT).
 */
export function TankSprite({
  treadFrame = 0,
  size = 64,
  className,
  barrelTipColor = '#F4F1E8',
}: TankSpriteProps) {
  const isAlt = treadFrame === 1
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      {/* Top tread */}
      <rect x="3" y="1" width="11" height="3" fill="#B5811E" />
      {isAlt ? (
        <g fill="#F2BE42">
          <rect x="3" y="1" width="1" height="2" />
          <rect x="5" y="1" width="1" height="2" />
          <rect x="7" y="1" width="1" height="2" />
          <rect x="9" y="1" width="1" height="2" />
          <rect x="11" y="1" width="1" height="2" />
          <rect x="13" y="1" width="1" height="2" />
        </g>
      ) : (
        <g fill="#F2BE42">
          <rect x="4" y="1" width="1" height="2" />
          <rect x="6" y="1" width="1" height="2" />
          <rect x="8" y="1" width="1" height="2" />
          <rect x="10" y="1" width="1" height="2" />
          <rect x="12" y="1" width="1" height="2" />
        </g>
      )}

      {/* Bottom tread */}
      <rect x="3" y="12" width="11" height="3" fill="#B5811E" />
      {isAlt ? (
        <g fill="#F2BE42">
          <rect x="3" y="13" width="1" height="2" />
          <rect x="5" y="13" width="1" height="2" />
          <rect x="7" y="13" width="1" height="2" />
          <rect x="9" y="13" width="1" height="2" />
          <rect x="11" y="13" width="1" height="2" />
          <rect x="13" y="13" width="1" height="2" />
        </g>
      ) : (
        <g fill="#F2BE42">
          <rect x="4" y="13" width="1" height="2" />
          <rect x="6" y="13" width="1" height="2" />
          <rect x="8" y="13" width="1" height="2" />
          <rect x="10" y="13" width="1" height="2" />
          <rect x="12" y="13" width="1" height="2" />
        </g>
      )}

      {/* Hull */}
      <rect x="5" y="4" width="8" height="8" fill="#F2BE42" />
      <rect x="12" y="5" width="2" height="6" fill="#B5811E" />
      {/* Turret */}
      <rect x="6" y="5" width="5" height="6" fill="#FCE08B" />
      <rect x="7" y="6" width="3" height="4" fill="#F2BE42" />
      {/* Cannon facing left */}
      <rect x="0" y="7" width="6" height="2" fill="#FCE08B" />
      <rect x="0" y="7" width="1" height="2" fill={barrelTipColor} />
    </svg>
  )
}

export function ChannelSprite({
  sprite,
  className = 'w-4 h-4 shrink-0',
}: {
  sprite: BattleCitySpriteId
  className?: string
}) {
  switch (sprite) {
    case 'brick':
      return (
        <svg
          viewBox="0 0 12 12"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className={className}
        >
          <rect x="1" y="1" width="5" height="4" fill="#C44D32" />
          <rect x="7" y="1" width="4" height="4" fill="#C44D32" />
          <rect x="1" y="6" width="3" height="4" fill="#C44D32" />
          <rect x="5" y="6" width="6" height="4" fill="#C44D32" />
        </svg>
      )
    case 'terrain':
      return (
        <svg
          viewBox="0 0 12 12"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className={className}
        >
          <rect x="1" y="1" width="4" height="4" fill="#6AA84F" />
          <rect x="7" y="1" width="4" height="4" fill="#8C99A8" />
          <rect x="1" y="7" width="4" height="4" fill="#4A8FE7" />
          <rect x="7" y="7" width="4" height="4" fill="#C44D32" />
        </svg>
      )
    case 'helmet':
      return (
        <svg
          viewBox="0 0 12 12"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className={className}
        >
          <rect x="3" y="2" width="6" height="2" fill="#9DA7B3" />
          <rect x="2" y="4" width="8" height="4" fill="#9DA7B3" />
          <rect x="1" y="8" width="10" height="2" fill="#D5DAE0" />
          <rect x="4" y="4" width="2" height="2" fill="#FFFFFF" />
        </svg>
      )
    case 'eagle':
      return (
        <svg
          viewBox="0 0 12 12"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className={className}
        >
          <rect x="5" y="1" width="2" height="3" fill="#F2BE42" />
          <rect x="1" y="4" width="10" height="3" fill="#F2BE42" />
          <rect x="3" y="7" width="6" height="2" fill="#F2BE42" />
          <rect x="4" y="9" width="4" height="2" fill="#C44D32" />
        </svg>
      )
    case 'star':
      return (
        <svg
          viewBox="0 0 12 12"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className={className}
        >
          <rect x="5" y="1" width="2" height="10" fill="#F2BE42" />
          <rect x="1" y="5" width="10" height="2" fill="#F2BE42" />
          <rect x="3" y="3" width="6" height="6" fill="#F2BE42" />
          <rect x="5" y="5" width="2" height="2" fill="#FFF7D6" />
        </svg>
      )
    case 'broken':
      return (
        <svg
          viewBox="0 0 12 12"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className={className}
        >
          <rect x="1" y="2" width="4" height="3" fill="#C44D32" />
          <rect x="7" y="1" width="4" height="3" fill="#C44D32" />
          <rect x="2" y="7" width="4" height="3" fill="#161922" />
          <rect x="8" y="8" width="3" height="3" fill="#F2BE42" />
        </svg>
      )
  }
}

/**
 * Restrained Battle City monochrome/2-tone section header illustration on Manual Sheet.
 */
export function SectionEmblem({
  sprite,
  className = 'w-20 h-14 shrink-0',
}: {
  sprite: BattleCitySpriteId
  className?: string
}) {
  switch (sprite) {
    case 'brick':
      return (
        <svg
          viewBox="0 0 28 18"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className={className}
        >
          <rect x="2" y="2" width="7" height="4" fill="#C44D32" />
          <rect x="11" y="2" width="7" height="4" fill="#C44D32" />
          <rect x="20" y="2" width="6" height="4" fill="#C44D32" />
          <rect x="2" y="8" width="4" height="4" fill="#C44D32" />
          <rect x="8" y="8" width="7" height="4" fill="#C44D32" />
          <rect x="17" y="8" width="9" height="4" fill="#C44D32" />
          <rect x="2" y="14" width="7" height="3" fill="#161922" />
          <rect x="11" y="14" width="7" height="3" fill="#161922" />
          <rect x="20" y="14" width="6" height="3" fill="#F2BE42" />
        </svg>
      )
    case 'terrain':
      return (
        <svg
          viewBox="0 0 28 18"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className={className}
        >
          <rect x="2" y="2" width="7" height="6" fill="#6AA84F" />
          <rect x="4" y="4" width="3" height="2" fill="#467A31" />
          <rect x="11" y="2" width="7" height="6" fill="#8C99A8" />
          <rect x="13" y="4" width="3" height="2" fill="#D5DAE0" />
          <rect x="20" y="2" width="6" height="6" fill="#C44D32" />
          <rect x="2" y="10" width="7" height="6" fill="#4A8FE7" />
          <rect x="4" y="12" width="3" height="1" fill="#A6CEFF" />
          <rect x="11" y="10" width="7" height="6" fill="#161922" />
          <rect x="13" y="12" width="3" height="2" fill="#F2BE42" />
          <rect x="20" y="10" width="6" height="6" fill="#8C99A8" />
        </svg>
      )
    case 'helmet':
      return (
        <svg
          viewBox="0 0 28 18"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className={className}
        >
          <rect x="8" y="2" width="12" height="3" fill="#161922" />
          <rect x="6" y="5" width="16" height="6" fill="#161922" />
          <rect x="9" y="5" width="4" height="3" fill="#F2BE42" />
          <rect x="4" y="11" width="20" height="3" fill="#C44D32" />
          <rect x="7" y="15" width="14" height="2" fill="#8C99A8" />
        </svg>
      )
    case 'eagle':
      return (
        <svg
          viewBox="0 0 28 18"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className={className}
        >
          {/* Brick fortification around base */}
          <rect x="2" y="6" width="3" height="10" fill="#C44D32" />
          <rect x="23" y="6" width="3" height="10" fill="#C44D32" />
          <rect x="2" y="2" width="24" height="3" fill="#C44D32" />
          {/* Base Eagle */}
          <rect x="12" y="6" width="4" height="3" fill="#161922" />
          <rect x="8" y="9" width="12" height="3" fill="#161922" />
          <rect x="10" y="12" width="8" height="2" fill="#F2BE42" />
          <rect x="11" y="14" width="6" height="2" fill="#161922" />
        </svg>
      )
    case 'star':
      return (
        <svg
          viewBox="0 0 28 18"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className={className}
        >
          <rect x="12" y="2" width="4" height="14" fill="#F2BE42" />
          <rect x="7" y="7" width="14" height="4" fill="#F2BE42" />
          <rect x="9" y="5" width="10" height="8" fill="#F2BE42" />
          <rect x="12" y="7" width="4" height="4" fill="#161922" />
        </svg>
      )
    case 'broken':
      return (
        <svg
          viewBox="0 0 28 18"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className={className}
        >
          <rect x="2" y="4" width="7" height="4" fill="#C44D32" />
          <rect x="19" y="2" width="7" height="4" fill="#C44D32" />
          <rect x="4" y="11" width="6" height="4" fill="#161922" />
          <rect x="13" y="8" width="3" height="3" fill="#F2BE42" />
          <rect x="18" y="12" width="7" height="4" fill="#C44D32" />
        </svg>
      )
  }
}
