export const ICON_NAMES = [
  'interface',
  'architecture',
  'intelligence',
  'performance',
  'design-system',
  'scale',
  'arrow-right',
  'arrow-down',
  'menu',
  'close',
  'wifi-off',
  'search',
  'chevron-down',
  'copy',
  'check',
  'info',
] as const

export type IconName = (typeof ICON_NAMES)[number]
