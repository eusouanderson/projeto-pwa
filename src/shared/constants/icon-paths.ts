import type { IconName } from '../types/icon'

/** 24×24 stroke icons. Each entry is a list of SVG path `d` attributes. */
export const ICON_PATHS: Record<IconName, readonly string[]> = {
  interface: ['M3 5h18v12H3z', 'M8 21h8', 'M12 17v4', 'M7 10l2 2-2 2', 'M12 14h4'],
  architecture: ['M12 3l9 5-9 5-9-5z', 'M3 12l9 5 9-5', 'M3 16l9 5 9-5'],
  intelligence: [
    'M12 3a3 3 0 0 1 3 3v1a3 3 0 0 1 3 3 3 3 0 0 1-1 2.2A3 3 0 0 1 15 18h-1a2 2 0 0 1-2 2 2 2 0 0 1-2-2H9a3 3 0 0 1-2-5.8A3 3 0 0 1 6 10a3 3 0 0 1 3-3V6a3 3 0 0 1 3-3z',
    'M12 7v12',
    'M9 11h3',
    'M12 14h3',
  ],
  performance: ['M13 2L4 14h7l-1 8 9-12h-7z'],
  'design-system': [
    'M4 4h7v7H4z',
    'M13 4h7v7h-7z',
    'M4 13h7v7H4z',
    'M16.5 13l3.5 3.5-3.5 3.5-3.5-3.5z',
  ],
  scale: ['M4 20V10', 'M10 20V4', 'M16 20v-7', 'M22 20H2', 'M19 8l3-3', 'M19 5h3v3'],
  'arrow-right': ['M5 12h14', 'M13 6l6 6-6 6'],
  'arrow-down': ['M12 5v14', 'M6 13l6 6 6-6'],
  menu: ['M4 8h16', 'M4 16h16'],
  close: ['M6 6l12 12', 'M18 6L6 18'],
  'wifi-off': [
    'M2 2l20 20',
    'M8.5 16.4a5 5 0 0 1 7 0',
    'M5 12.9a10 10 0 0 1 5-2.7',
    'M19 12.9a10 10 0 0 0-2.4-1.8',
    'M12 20h.01',
  ],
  search: ['M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z', 'M20 20l-4-4'],
  'chevron-down': ['M6 9l6 6 6-6'],
  copy: ['M9 9h11v11H9z', 'M5 15V4h11'],
  check: ['M5 12.5l4.5 4.5L19 7.5'],
  info: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', 'M12 11v5', 'M12 8h.01'],
}
