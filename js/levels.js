window.LEVELS = [
  {
    id: 1,
    name: 'Level 1: Großes Wohnzimmer-Regal',
    worldW: 46 * window.TILE,
    bgTop: '#0d1b18',
    bgMid: '#142924',
    bgBot: '#1a2f28',
    spawn: { x: 1.2 * window.TILE, y: 7 * window.TILE },
    tree: { x: 43.3 * window.TILE, y: 5.7 * window.TILE, w: 68, h: 112 },
    platforms: [
      { x: 0, y: 8 * window.TILE, w: 46 * window.TILE, h: 1 * window.TILE, type: 'solid' },
      { x: 2.3 * window.TILE, y: 6.3 * window.TILE, w: 2.1 * window.TILE, h: 18, type: 'solid' },
      { x: 5.2 * window.TILE, y: 5.3 * window.TILE, w: 2.2 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 9.8 * window.TILE, y: 7.65 * window.TILE, w: 1.35 * window.TILE, h: 16, type: 'spring', bounce: 0 },
      { x: 11.8 * window.TILE, y: 5.5 * window.TILE, w: 2.4 * window.TILE, h: 18, type: 'solid' },
      { x: 15.2 * window.TILE, y: 4.5 * window.TILE, w: 2.2 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 18.6 * window.TILE, y: 6.1 * window.TILE, w: 2.2 * window.TILE, h: 18, type: 'solid' },
      { x: 21.8 * window.TILE, y: 7.65 * window.TILE, w: 1.35 * window.TILE, h: 16, type: 'spring', bounce: 0 },
      { x: 22.8 * window.TILE, y: 5.2 * window.TILE, w: 2.1 * window.TILE, h: 18, type: 'solid' },
      { x: 25.8 * window.TILE, y: 4.2 * window.TILE, w: 2.1 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 28.8 * window.TILE, y: 5.8 * window.TILE, w: 2.3 * window.TILE, h: 18, type: 'solid' },
      { x: 33.4 * window.TILE, y: 7.65 * window.TILE, w: 1.35 * window.TILE, h: 16, type: 'spring', bounce: 0 },
      { x: 34.4 * window.TILE, y: 5.4 * window.TILE, w: 2.2 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 37.6 * window.TILE, y: 4.3 * window.TILE, w: 2.2 * window.TILE, h: 18, type: 'solid' },
      { x: 40.5 * window.TILE, y: 6.2 * window.TILE, w: 2.0 * window.TILE, h: 18, type: 'solid' }
    ],
    hazards: [
      { x: 7.9 * window.TILE, y: 7.72 * window.TILE, w: 1.3 * window.TILE, h: 14, kind: 'tea' },
      { x: 16.3 * window.TILE, y: 7.72 * window.TILE, w: 1.4 * window.TILE, h: 14, kind: 'tea' },
      { x: 20.4 * window.TILE, y: 7.62 * window.TILE, w: 1.15 * window.TILE, h: 18, kind: 'candle' },
      { x: 27.3 * window.TILE, y: 7.72 * window.TILE, w: 1.45 * window.TILE, h: 14, kind: 'tea' },
      { x: 31.6 * window.TILE, y: 7.62 * window.TILE, w: 1.15 * window.TILE, h: 18, kind: 'candle' },
      { x: 38.2 * window.TILE, y: 7.72 * window.TILE, w: 1.6 * window.TILE, h: 14, kind: 'tea' }
    ],
    items: [
      { id: 1, x: 3.35 * window.TILE, y: 5.3 * window.TILE, kind: 'bauble', color: '#e85d75', status: 'world', respawnTimer: 0 },
      { id: 2, x: 6.3 * window.TILE, y: 4.3 * window.TILE, kind: 'gift', color: '#f4c95d', status: 'world', respawnTimer: 0 },
      { id: 3, x: 13.0 * window.TILE, y: 4.5 * window.TILE, kind: 'bauble', color: '#56c2ff', status: 'world', respawnTimer: 0 },
      { id: 4, x: 16.3 * window.TILE, y: 3.5 * window.TILE, kind: 'gift', color: '#9be564', status: 'world', respawnTimer: 0 },
      { id: 5, x: 23.85 * window.TILE, y: 4.2 * window.TILE, kind: 'bauble', color: '#f4c95d', status: 'world', respawnTimer: 0 },
      { id: 6, x: 26.85 * window.TILE, y: 3.2 * window.TILE, kind: 'gift', color: '#ff8a5b', status: 'world', respawnTimer: 0 },
      { id: 7, x: 35.5 * window.TILE, y: 4.4 * window.TILE, kind: 'bauble', color: '#c77dff', status: 'world', respawnTimer: 0 },
      { id: 8, x: 38.7 * window.TILE, y: 3.3 * window.TILE, kind: 'gift', color: '#4cc9f0', status: 'world', respawnTimer: 0 }
    ],
    heartBoxes: [
      { id: 'hb1', x: 20.8 * window.TILE, y: 4.5 * window.TILE, w: 32, h: 32, opened: false, bump: 0 }
    ],
    movers: [
      { kind: 'mouse', x: 14.2 * window.TILE, y: 7.62 * window.TILE, w: 30, h: 18, minX: 12.2 * window.TILE, maxX: 16.0 * window.TILE, speed: 68, dir: 1, phase: 0 }
    ]
  },
  {
    id: 2,
    name: 'Level 2: Kamin-Galerie',
    worldW: 52 * window.TILE,
    bgTop: '#161118',
    bgMid: '#241824',
    bgBot: '#2e1d26',
    spawn: { x: 1.2 * window.TILE, y: 7 * window.TILE },
    tree: { x: 49.2 * window.TILE, y: 5.7 * window.TILE, w: 68, h: 112 },
    platforms: [
      { x: 0, y: 8 * window.TILE, w: 20.3 * window.TILE, h: 1 * window.TILE, type: 'solid' },
      { x: 22.1 * window.TILE, y: 8 * window.TILE, w: 29.9 * window.TILE, h: 1 * window.TILE, type: 'solid' },
      { x: 2.6 * window.TILE, y: 6.1 * window.TILE, w: 2.0 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 5.8 * window.TILE, y: 4.7 * window.TILE, w: 2.0 * window.TILE, h: 18, type: 'solid' },
      { x: 9.2 * window.TILE, y: 7.65 * window.TILE, w: 1.35 * window.TILE, h: 16, type: 'spring', bounce: 0 },
      { x: 11.6 * window.TILE, y: 5.2 * window.TILE, w: 1.9 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 14.8 * window.TILE, y: 3.9 * window.TILE, w: 2.2 * window.TILE, h: 18, type: 'solid' },
      { x: 18.6 * window.TILE, y: 5.8 * window.TILE, w: 2.0 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 22.4 * window.TILE, y: 7.65 * window.TILE, w: 1.35 * window.TILE, h: 16, type: 'spring', bounce: 0 },
      { x: 24.4 * window.TILE, y: 5.0 * window.TILE, w: 2.1 * window.TILE, h: 18, type: 'solid' },
      { x: 27.9 * window.TILE, y: 3.8 * window.TILE, w: 2.0 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 31.3 * window.TILE, y: 5.6 * window.TILE, w: 2.1 * window.TILE, h: 18, type: 'solid' },
      { x: 35.1 * window.TILE, y: 7.65 * window.TILE, w: 1.35 * window.TILE, h: 16, type: 'spring', bounce: 0 },
      { x: 37.1 * window.TILE, y: 4.8 * window.TILE, w: 2.0 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 40.4 * window.TILE, y: 3.7 * window.TILE, w: 2.2 * window.TILE, h: 18, type: 'solid' },
      { x: 44.0 * window.TILE, y: 5.4 * window.TILE, w: 1.9 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 46.6 * window.TILE, y: 6.4 * window.TILE, w: 1.9 * window.TILE, h: 18, type: 'solid' }
    ],
    hazards: [
      { x: 7.3 * window.TILE, y: 7.66 * window.TILE, w: 1.45 * window.TILE, h: 16, kind: 'ember' },
      { x: 13.3 * window.TILE, y: 7.72 * window.TILE, w: 1.6 * window.TILE, h: 14, kind: 'tea' },
      { x: 17.0 * window.TILE, y: 7.60 * window.TILE, w: 1.15 * window.TILE, h: 19, kind: 'candle' },
      { x: 26.4 * window.TILE, y: 7.72 * window.TILE, w: 1.6 * window.TILE, h: 14, kind: 'tea' },
      { x: 29.9 * window.TILE, y: 7.60 * window.TILE, w: 1.15 * window.TILE, h: 19, kind: 'candle' },
      { x: 33.5 * window.TILE, y: 7.66 * window.TILE, w: 1.3 * window.TILE, h: 16, kind: 'ember' },
      { x: 39.2 * window.TILE, y: 7.72 * window.TILE, w: 1.7 * window.TILE, h: 14, kind: 'tea' },
      { x: 42.7 * window.TILE, y: 7.66 * window.TILE, w: 1.4 * window.TILE, h: 16, kind: 'ember' }
    ],
    items: [
      { id: 201, x: 3.6 * window.TILE, y: 5.1 * window.TILE, kind: 'bauble', color: '#ff5d8f', status: 'world', respawnTimer: 0 },
      { id: 202, x: 6.8 * window.TILE, y: 3.7 * window.TILE, kind: 'gift', color: '#ffd166', status: 'world', respawnTimer: 0 },
      { id: 203, x: 12.55 * window.TILE, y: 4.2 * window.TILE, kind: 'bauble', color: '#06d6a0', status: 'world', respawnTimer: 0 },
      { id: 204, x: 15.9 * window.TILE, y: 2.9 * window.TILE, kind: 'gift', color: '#118ab2', status: 'world', respawnTimer: 0 },
      { id: 205, x: 25.45 * window.TILE, y: 4.0 * window.TILE, kind: 'bauble', color: '#f4c95d', status: 'world', respawnTimer: 0 },
      { id: 206, x: 28.9 * window.TILE, y: 2.8 * window.TILE, kind: 'gift', color: '#ef476f', status: 'world', respawnTimer: 0 },
      { id: 207, x: 38.1 * window.TILE, y: 3.8 * window.TILE, kind: 'bauble', color: '#9b5de5', status: 'world', respawnTimer: 0 },
      { id: 208, x: 41.5 * window.TILE, y: 2.7 * window.TILE, kind: 'gift', color: '#00bbf9', status: 'world', respawnTimer: 0 }
    ],
    heartBoxes: [
      { id: 'hb2', x: 21.1 * window.TILE, y: 4.5 * window.TILE, w: 32, h: 32, opened: false, bump: 0 }
    ],
    movers: [
      { kind: 'mouse', x: 24.5 * window.TILE, y: 7.62 * window.TILE, w: 30, h: 18, minX: 22.8 * window.TILE, maxX: 26.2 * window.TILE, speed: 82, dir: 1, phase: 1.2 },
      { kind: 'bird', x: 36.0 * window.TILE, y: 3.1 * window.TILE, w: 36, h: 22, minX: 33.5 * window.TILE, maxX: 40.5 * window.TILE, speed: 95, dir: -1, phase: 0.4 }
    ]
  },
  {
    id: 3,
    name: 'Level 3: Winterwald im Schnee',
    worldW: 56 * window.TILE,
    bgTop: '#0b192c',
    bgMid: '#183454',
    bgBot: '#294d72',
    spawn: { x: 1.2 * window.TILE, y: 7 * window.TILE },
    tree: { x: 52.8 * window.TILE, y: 5.7 * window.TILE, w: 68, h: 112 },
    platforms: [
      { x: 0, y: 8 * window.TILE, w: 18 * window.TILE, h: 1 * window.TILE, type: 'solid' },
      { x: 20.4 * window.TILE, y: 8 * window.TILE, w: 15.1 * window.TILE, h: 1 * window.TILE, type: 'solid' },
      { x: 38.2 * window.TILE, y: 8 * window.TILE, w: 17.8 * window.TILE, h: 1 * window.TILE, type: 'solid' },
      { x: 2.8 * window.TILE, y: 6.2 * window.TILE, w: 2.1 * window.TILE, h: 18, type: 'solid' },
      { x: 6.0 * window.TILE, y: 4.9 * window.TILE, w: 2.0 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 9.8 * window.TILE, y: 7.65 * window.TILE, w: 1.35 * window.TILE, h: 16, type: 'spring', bounce: 0 },
      { x: 12.2 * window.TILE, y: 5.1 * window.TILE, w: 2.1 * window.TILE, h: 18, type: 'solid' },
      { x: 15.6 * window.TILE, y: 4.4 * window.TILE, w: 2.0 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 18.2 * window.TILE, y: 6.2 * window.TILE, w: 1.9 * window.TILE, h: 18, type: 'solid' },
      { x: 22.8 * window.TILE, y: 7.65 * window.TILE, w: 1.35 * window.TILE, h: 16, type: 'spring', bounce: 0 },
      { x: 25.0 * window.TILE, y: 5.0 * window.TILE, w: 2.2 * window.TILE, h: 18, type: 'solid' },
      { x: 28.4 * window.TILE, y: 3.9 * window.TILE, w: 2.0 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 31.8 * window.TILE, y: 5.6 * window.TILE, w: 2.1 * window.TILE, h: 18, type: 'solid' },
      { x: 35.8 * window.TILE, y: 6.1 * window.TILE, w: 2.0 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 39.2 * window.TILE, y: 7.65 * window.TILE, w: 1.35 * window.TILE, h: 16, type: 'spring', bounce: 0 },
      { x: 41.4 * window.TILE, y: 4.7 * window.TILE, w: 2.2 * window.TILE, h: 18, type: 'solid' },
      { x: 45.0 * window.TILE, y: 3.8 * window.TILE, w: 2.0 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 48.2 * window.TILE, y: 5.6 * window.TILE, w: 2.1 * window.TILE, h: 18, type: 'solid' }
    ],
    hazards: [
      { x: 7.4 * window.TILE, y: 7.72 * window.TILE, w: 1.45 * window.TILE, h: 14, kind: 'ice' },
      { x: 14.0 * window.TILE, y: 7.62 * window.TILE, w: 1.15 * window.TILE, h: 18, kind: 'candle' },
      { x: 26.8 * window.TILE, y: 7.66 * window.TILE, w: 1.4 * window.TILE, h: 16, kind: 'ember' },
      { x: 30.2 * window.TILE, y: 7.72 * window.TILE, w: 1.4 * window.TILE, h: 14, kind: 'ice' },
      { x: 43.0 * window.TILE, y: 7.62 * window.TILE, w: 1.15 * window.TILE, h: 18, kind: 'candle' },
      { x: 46.8 * window.TILE, y: 7.66 * window.TILE, w: 1.45 * window.TILE, h: 16, kind: 'ember' }
    ],
    items: [
      { id: 301, x: 3.85 * window.TILE, y: 5.2 * window.TILE, kind: 'bauble', color: '#72efdd', status: 'world', respawnTimer: 0 },
      { id: 302, x: 7.0 * window.TILE, y: 3.9 * window.TILE, kind: 'gift', color: '#ffd166', status: 'world', respawnTimer: 0 },
      { id: 303, x: 13.25 * window.TILE, y: 4.1 * window.TILE, kind: 'bauble', color: '#ff5d8f', status: 'world', respawnTimer: 0 },
      { id: 304, x: 19.15 * window.TILE, y: 5.2 * window.TILE, kind: 'gift', color: '#4cc9f0', status: 'world', respawnTimer: 0 },
      { id: 305, x: 26.1 * window.TILE, y: 4.0 * window.TILE, kind: 'bauble', color: '#c77dff', status: 'world', respawnTimer: 0 },
      { id: 306, x: 29.4 * window.TILE, y: 2.9 * window.TILE, kind: 'gift', color: '#ff8a5b', status: 'world', respawnTimer: 0 },
      { id: 307, x: 36.8 * window.TILE, y: 5.1 * window.TILE, kind: 'bauble', color: '#f4c95d', status: 'world', respawnTimer: 0 },
      { id: 308, x: 46.0 * window.TILE, y: 2.8 * window.TILE, kind: 'gift', color: '#9be564', status: 'world', respawnTimer: 0 }
    ],
    heartBoxes: [
      { id: 'hb3', x: 31.8 * window.TILE, y: 3.4 * window.TILE, w: 32, h: 32, opened: false, bump: 0 }
    ],
    movers: [
      { kind: 'mouse', x: 11.2 * window.TILE, y: 7.62 * window.TILE, w: 30, h: 18, minX: 9.8 * window.TILE, maxX: 13.6 * window.TILE, speed: 86, dir: 1, phase: 0.7 },
      { kind: 'bird', x: 23.5 * window.TILE, y: 2.9 * window.TILE, w: 36, h: 22, minX: 19.5 * window.TILE, maxX: 28.5 * window.TILE, speed: 112, dir: 1, phase: 2.1 },
      { kind: 'bird', x: 42.0 * window.TILE, y: 2.7 * window.TILE, w: 36, h: 22, minX: 38.5 * window.TILE, maxX: 47.0 * window.TILE, speed: 118, dir: -1, phase: 1.5 }
    ]
  },
  {
    id: 4,
    name: 'Level 4: Dachboden & Spielzeugkiste',
    worldW: 54 * window.TILE,
    bgTop: '#16110d',
    bgMid: '#261c14',
    bgBot: '#332419',
    spawn: { x: 1.2 * window.TILE, y: 7 * window.TILE },
    tree: { x: 50.8 * window.TILE, y: 5.7 * window.TILE, w: 68, h: 112 },
    platforms: [
      { x: 0, y: 8 * window.TILE, w: 17.5 * window.TILE, h: 1 * window.TILE, type: 'solid' },
      { x: 20.0 * window.TILE, y: 8 * window.TILE, w: 15.0 * window.TILE, h: 1 * window.TILE, type: 'solid' },
      { x: 37.5 * window.TILE, y: 8 * window.TILE, w: 16.5 * window.TILE, h: 1 * window.TILE, type: 'solid' },
      { x: 2.8 * window.TILE, y: 6.3 * window.TILE, w: 2.1 * window.TILE, h: 18, type: 'solid' },
      { x: 5.6 * window.TILE, y: 7.65 * window.TILE, w: 1.35 * window.TILE, h: 16, type: 'spring', bounce: 0 },
      { x: 7.8 * window.TILE, y: 4.9 * window.TILE, w: 2.0 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 11.0 * window.TILE, y: 3.9 * window.TILE, w: 2.2 * window.TILE, h: 18, type: 'solid' },
      { x: 14.3 * window.TILE, y: 5.2 * window.TILE, w: 2.0 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 17.7 * window.TILE, y: 6.3 * window.TILE, w: 2.1 * window.TILE, h: 18, type: 'solid' },
      { x: 21.8 * window.TILE, y: 7.65 * window.TILE, w: 1.35 * window.TILE, h: 16, type: 'spring', bounce: 0 },
      { x: 24.0 * window.TILE, y: 4.8 * window.TILE, w: 2.1 * window.TILE, h: 18, type: 'solid' },
      { x: 27.3 * window.TILE, y: 3.8 * window.TILE, w: 2.0 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 30.6 * window.TILE, y: 5.1 * window.TILE, w: 2.2 * window.TILE, h: 18, type: 'solid' },
      { x: 33.4 * window.TILE, y: 7.65 * window.TILE, w: 1.35 * window.TILE, h: 16, type: 'spring', bounce: 0 },
      { x: 35.3 * window.TILE, y: 5.9 * window.TILE, w: 2.0 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 39.2 * window.TILE, y: 4.6 * window.TILE, w: 2.2 * window.TILE, h: 18, type: 'solid' },
      { x: 42.6 * window.TILE, y: 3.8 * window.TILE, w: 2.0 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 45.8 * window.TILE, y: 5.5 * window.TILE, w: 2.1 * window.TILE, h: 18, type: 'solid' },
      { x: 48.2 * window.TILE, y: 6.6 * window.TILE, w: 1.6 * window.TILE, h: 18, type: 'solid' }
    ],
    hazards: [
      { x: 8.6 * window.TILE, y: 7.72 * window.TILE, w: 1.45 * window.TILE, h: 14, kind: 'tea' },
      { x: 13.0 * window.TILE, y: 7.62 * window.TILE, w: 1.15 * window.TILE, h: 18, kind: 'candle' },
      { x: 25.8 * window.TILE, y: 7.66 * window.TILE, w: 1.4 * window.TILE, h: 16, kind: 'ember' },
      { x: 29.2 * window.TILE, y: 7.72 * window.TILE, w: 1.45 * window.TILE, h: 14, kind: 'tea' },
      { x: 41.0 * window.TILE, y: 7.62 * window.TILE, w: 1.15 * window.TILE, h: 18, kind: 'candle' },
      { x: 44.6 * window.TILE, y: 7.66 * window.TILE, w: 1.45 * window.TILE, h: 16, kind: 'ember' }
    ],
    items: [
      { id: 401, x: 3.85 * window.TILE, y: 5.3 * window.TILE, kind: 'bauble', color: '#f4c95d', status: 'world', respawnTimer: 0 },
      { id: 402, x: 8.8 * window.TILE, y: 3.9 * window.TILE, kind: 'gift', color: '#ff8a5b', status: 'world', respawnTimer: 0 },
      { id: 403, x: 12.1 * window.TILE, y: 2.9 * window.TILE, kind: 'bauble', color: '#56c2ff', status: 'world', respawnTimer: 0 },
      { id: 404, x: 18.75 * window.TILE, y: 5.3 * window.TILE, kind: 'gift', color: '#9be564', status: 'world', respawnTimer: 0 },
      { id: 405, x: 25.05 * window.TILE, y: 3.8 * window.TILE, kind: 'bauble', color: '#e85d75', status: 'world', respawnTimer: 0 },
      { id: 406, x: 28.3 * window.TILE, y: 2.8 * window.TILE, kind: 'gift', color: '#ffd166', status: 'world', respawnTimer: 0 },
      { id: 407, x: 36.3 * window.TILE, y: 4.9 * window.TILE, kind: 'bauble', color: '#c77dff', status: 'world', respawnTimer: 0 },
      { id: 408, x: 43.6 * window.TILE, y: 2.8 * window.TILE, kind: 'gift', color: '#4cc9f0', status: 'world', respawnTimer: 0 }
    ],
    heartBoxes: [
      { id: 'hb4', x: 31.4 * window.TILE, y: 3.1 * window.TILE, w: 32, h: 32, opened: false, bump: 0 }
    ],
    movers: [
      { kind: 'mouse', x: 10.2 * window.TILE, y: 7.62 * window.TILE, w: 30, h: 18, minX: 9.2 * window.TILE, maxX: 12.5 * window.TILE, speed: 90, dir: 1, phase: 0.4 },
      { kind: 'mouse', x: 22.8 * window.TILE, y: 7.62 * window.TILE, w: 30, h: 18, minX: 21.0 * window.TILE, maxX: 25.2 * window.TILE, speed: 94, dir: -1, phase: 1.8 },
      { kind: 'bat', x: 38.5 * window.TILE, y: 2.6 * window.TILE, w: 36, h: 22, minX: 35.5 * window.TILE, maxX: 46.5 * window.TILE, speed: 114, dir: 1, phase: 0.9 }
    ]
  },
  {
    id: 5,
    name: 'Level 5: Plätzchen-Werkstatt',
    worldW: 58 * window.TILE,
    bgTop: '#2a3d4c',
    bgMid: '#5a4335',
    bgBot: '#3d2a20',
    spawn: { x: 1.2 * window.TILE, y: 7 * window.TILE },
    tree: { x: 54.8 * window.TILE, y: 5.7 * window.TILE, w: 68, h: 112 },
    platforms: [
      { x: 0, y: 8 * window.TILE, w: 18.5 * window.TILE, h: 1 * window.TILE, type: 'solid' },
      { x: 21.2 * window.TILE, y: 8 * window.TILE, w: 16.0 * window.TILE, h: 1 * window.TILE, type: 'solid' },
      { x: 39.8 * window.TILE, y: 8 * window.TILE, w: 18.2 * window.TILE, h: 1 * window.TILE, type: 'solid' },
      { x: 2.8 * window.TILE, y: 6.2 * window.TILE, w: 2.1 * window.TILE, h: 18, type: 'solid' },
      { x: 6.0 * window.TILE, y: 4.8 * window.TILE, w: 2.1 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 9.6 * window.TILE, y: 7.65 * window.TILE, w: 1.35 * window.TILE, h: 16, type: 'spring', bounce: 0 },
      { x: 12.0 * window.TILE, y: 4.9 * window.TILE, w: 2.2 * window.TILE, h: 18, type: 'solid' },
      { x: 15.5 * window.TILE, y: 3.9 * window.TILE, w: 2.0 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 18.7 * window.TILE, y: 6.1 * window.TILE, w: 2.2 * window.TILE, h: 18, type: 'solid' },
      { x: 23.2 * window.TILE, y: 7.65 * window.TILE, w: 1.35 * window.TILE, h: 16, type: 'spring', bounce: 0 },
      { x: 25.4 * window.TILE, y: 4.8 * window.TILE, w: 2.1 * window.TILE, h: 18, type: 'solid' },
      { x: 28.8 * window.TILE, y: 3.7 * window.TILE, w: 2.0 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 32.2 * window.TILE, y: 5.2 * window.TILE, w: 2.2 * window.TILE, h: 18, type: 'solid' },
      { x: 35.2 * window.TILE, y: 7.65 * window.TILE, w: 1.35 * window.TILE, h: 16, type: 'spring', bounce: 0 },
      { x: 37.5 * window.TILE, y: 5.8 * window.TILE, w: 2.0 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 41.5 * window.TILE, y: 4.6 * window.TILE, w: 2.2 * window.TILE, h: 18, type: 'solid' },
      { x: 45.0 * window.TILE, y: 3.8 * window.TILE, w: 2.0 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 48.2 * window.TILE, y: 5.4 * window.TILE, w: 2.2 * window.TILE, h: 18, type: 'solid' },
      { x: 51.6 * window.TILE, y: 6.5 * window.TILE, w: 1.8 * window.TILE, h: 18, type: 'solid' }
    ],
    hazards: [
      { x: 7.8 * window.TILE, y: 7.72 * window.TILE, w: 1.5 * window.TILE, h: 14, kind: 'jam' },
      { x: 13.8 * window.TILE, y: 7.66 * window.TILE, w: 1.45 * window.TILE, h: 16, kind: 'ember' },
      { x: 26.8 * window.TILE, y: 7.72 * window.TILE, w: 1.55 * window.TILE, h: 14, kind: 'jam' },
      { x: 30.8 * window.TILE, y: 7.62 * window.TILE, w: 1.15 * window.TILE, h: 18, kind: 'candle' },
      { x: 42.8 * window.TILE, y: 7.72 * window.TILE, w: 1.55 * window.TILE, h: 14, kind: 'jam' },
      { x: 46.6 * window.TILE, y: 7.66 * window.TILE, w: 1.5 * window.TILE, h: 16, kind: 'ember' }
    ],
    items: [
      { id: 501, x: 3.85 * window.TILE, y: 5.2 * window.TILE, kind: 'bauble', color: '#ffd166', status: 'world', respawnTimer: 0 },
      { id: 502, x: 7.05 * window.TILE, y: 3.8 * window.TILE, kind: 'gift', color: '#ff5d8f', status: 'world', respawnTimer: 0 },
      { id: 503, x: 13.1 * window.TILE, y: 3.9 * window.TILE, kind: 'bauble', color: '#06d6a0', status: 'world', respawnTimer: 0 },
      { id: 504, x: 19.8 * window.TILE, y: 5.1 * window.TILE, kind: 'gift', color: '#56c2ff', status: 'world', respawnTimer: 0 },
      { id: 505, x: 26.45 * window.TILE, y: 3.8 * window.TILE, kind: 'bauble', color: '#f4c95d', status: 'world', respawnTimer: 0 },
      { id: 506, x: 29.8 * window.TILE, y: 2.7 * window.TILE, kind: 'gift', color: '#c77dff', status: 'world', respawnTimer: 0 },
      { id: 507, x: 38.5 * window.TILE, y: 4.8 * window.TILE, kind: 'bauble', color: '#ff8a5b', status: 'world', respawnTimer: 0 },
      { id: 508, x: 46.0 * window.TILE, y: 2.8 * window.TILE, kind: 'gift', color: '#4cc9f0', status: 'world', respawnTimer: 0 }
    ],
    heartBoxes: [
      { id: 'hb5', x: 33.2 * window.TILE, y: 3.2 * window.TILE, w: 32, h: 32, opened: false, bump: 0 }
    ],
    candyBoost: { x: 40.6 * window.TILE, y: 6.85 * window.TILE, taken: false },
    movers: [
      { kind: 'mouse', x: 11.4 * window.TILE, y: 7.62 * window.TILE, w: 30, h: 18, minX: 9.8 * window.TILE, maxX: 13.4 * window.TILE, speed: 92, dir: 1, phase: 0.5 },
      { kind: 'bat', x: 24.5 * window.TILE, y: 2.7 * window.TILE, w: 36, h: 22, minX: 21.8 * window.TILE, maxX: 30.5 * window.TILE, speed: 118, dir: -1, phase: 1.3 },
      { kind: 'bat', x: 43.5 * window.TILE, y: 2.6 * window.TILE, w: 36, h: 22, minX: 40.2 * window.TILE, maxX: 49.8 * window.TILE, speed: 126, dir: 1, phase: 2.2 }
    ]
  },
  {
    id: 6,
    name: 'Level 6: Weihnachtspost-Sortierhalle',
    worldW: 60 * window.TILE,
    bgTop: '#131d2b',
    bgMid: '#1f2f42',
    bgBot: '#182433',
    spawn: { x: 1.2 * window.TILE, y: 7 * window.TILE },
    tree: { x: 56.8 * window.TILE, y: 5.7 * window.TILE, w: 68, h: 112 },
    platforms: [
      { x: 0, y: 8 * window.TILE, w: 19.0 * window.TILE, h: 1 * window.TILE, type: 'solid' },
      { x: 22.8 * window.TILE, y: 8 * window.TILE, w: 16.5 * window.TILE, h: 1 * window.TILE, type: 'solid' },
      { x: 43.2 * window.TILE, y: 8 * window.TILE, w: 16.8 * window.TILE, h: 1 * window.TILE, type: 'solid' },
      { x: 19.0 * window.TILE, y: 7.45 * window.TILE, w: 3.8 * window.TILE, h: 16, type: 'solid', bridgeId: 'b6_1', active: false },
      { x: 3.0 * window.TILE, y: 6.2 * window.TILE, w: 2.4 * window.TILE, h: 18, type: 'solid' },
      { x: 6.8 * window.TILE, y: 4.9 * window.TILE, w: 2.2 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 10.6 * window.TILE, y: 7.65 * window.TILE, w: 1.35 * window.TILE, h: 16, type: 'spring', bounce: 0 },
      { x: 13.0 * window.TILE, y: 5.0 * window.TILE, w: 2.4 * window.TILE, h: 18, type: 'solid' },
      { x: 16.5 * window.TILE, y: 6.2 * window.TILE, w: 2.2 * window.TILE, h: 18, type: 'solid' },
      { x: 24.4 * window.TILE, y: 5.2 * window.TILE, w: 2.4 * window.TILE, h: 18, type: 'solid' },
      { x: 28.2 * window.TILE, y: 3.9 * window.TILE, w: 2.2 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 31.8 * window.TILE, y: 5.5 * window.TILE, w: 2.4 * window.TILE, h: 18, type: 'solid' },
      { x: 35.6 * window.TILE, y: 7.65 * window.TILE, w: 1.35 * window.TILE, h: 16, type: 'spring', bounce: 0 },
      { x: 38.2 * window.TILE, y: 5.0 * window.TILE, w: 2.4 * window.TILE, h: 18, type: 'solid' },
      { x: 42.0 * window.TILE, y: 4.1 * window.TILE, w: 2.2 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 46.2 * window.TILE, y: 5.3 * window.TILE, w: 2.4 * window.TILE, h: 18, type: 'solid' },
      { x: 50.0 * window.TILE, y: 4.2 * window.TILE, w: 2.2 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 53.2 * window.TILE, y: 6.3 * window.TILE, w: 2.0 * window.TILE, h: 18, type: 'solid' }
    ],
    windZones: [
      { x: 19.2 * window.TILE, y: 2.0 * window.TILE, w: 3.4 * window.TILE, h: 5.2 * window.TILE, fx: 165, fy: 0 },
      { x: 39.5 * window.TILE, y: 2.2 * window.TILE, w: 3.5 * window.TILE, h: 5.6 * window.TILE, fx: 145, fy: -110 }
    ],
    switches: [
      { id: 'sw6_1', bridgeId: 'b6_1', x: 17.5 * window.TILE, y: 5.35 * window.TILE, active: false }
    ],
    hazards: [
      { x: 8.2 * window.TILE, y: 7.72 * window.TILE, w: 1.5 * window.TILE, h: 14, kind: 'tea' },
      { x: 14.8 * window.TILE, y: 7.62 * window.TILE, w: 1.15 * window.TILE, h: 18, kind: 'candle' },
      { x: 26.8 * window.TILE, y: 7.66 * window.TILE, w: 1.5 * window.TILE, h: 16, kind: 'ember' },
      { x: 30.8 * window.TILE, y: 7.72 * window.TILE, w: 1.5 * window.TILE, h: 14, kind: 'jam' },
      { x: 44.8 * window.TILE, y: 7.62 * window.TILE, w: 1.15 * window.TILE, h: 18, kind: 'candle' },
      { x: 48.6 * window.TILE, y: 7.66 * window.TILE, w: 1.5 * window.TILE, h: 16, kind: 'ember' }
    ],
    items: [
      { id: 601, x: 4.2 * window.TILE, y: 5.2 * window.TILE, kind: 'bauble', color: '#f4c95d', status: 'world', respawnTimer: 0 },
      { id: 602, x: 7.9 * window.TILE, y: 3.9 * window.TILE, kind: 'gift', color: '#ff8a5b', status: 'world', respawnTimer: 0 },
      { id: 603, x: 14.2 * window.TILE, y: 4.0 * window.TILE, kind: 'bauble', color: '#56c2ff', status: 'world', respawnTimer: 0 },
      { id: 604, x: 25.6 * window.TILE, y: 4.2 * window.TILE, kind: 'gift', color: '#9be564', status: 'world', respawnTimer: 0 },
      { id: 605, x: 29.3 * window.TILE, y: 2.9 * window.TILE, kind: 'bauble', color: '#ff5d8f', status: 'world', respawnTimer: 0 },
      { id: 606, x: 33.0 * window.TILE, y: 4.5 * window.TILE, kind: 'gift', color: '#ffd166', status: 'world', respawnTimer: 0 },
      { id: 607, x: 43.1 * window.TILE, y: 3.1 * window.TILE, kind: 'bauble', color: '#c77dff', status: 'world', respawnTimer: 0 },
      { id: 608, x: 51.1 * window.TILE, y: 3.2 * window.TILE, kind: 'gift', color: '#4cc9f0', status: 'world', respawnTimer: 0 }
    ],
    heartBoxes: [
      { id: 'hb6', x: 32.6 * window.TILE, y: 3.4 * window.TILE, w: 32, h: 32, opened: false, bump: 0 }
    ],
    movers: [
      { kind: 'mouse', x: 12.2 * window.TILE, y: 7.62 * window.TILE, w: 30, h: 18, minX: 10.2 * window.TILE, maxX: 14.2 * window.TILE, speed: 96, dir: 1, phase: 0.4 },
      { kind: 'drone', x: 26.0 * window.TILE, y: 2.5 * window.TILE, w: 38, h: 20, minX: 23.0 * window.TILE, maxX: 33.0 * window.TILE, speed: 120, dir: 1, phase: 1.0 },
      { kind: 'drone', x: 45.0 * window.TILE, y: 2.3 * window.TILE, w: 38, h: 20, minX: 41.5 * window.TILE, maxX: 52.0 * window.TILE, speed: 128, dir: -1, phase: 2.4 }
    ]
  },
  {
    id: 7,
    name: 'Level 7: Sternwarte über den Wolken',
    worldW: 64 * window.TILE,
    bgTop: '#070b1a',
    bgMid: '#101d3b',
    bgBot: '#1a2d52',
    spawn: { x: 1.2 * window.TILE, y: 7 * window.TILE },
    tree: { x: 60.8 * window.TILE, y: 5.7 * window.TILE, w: 68, h: 112 },
    platforms: [
      { x: 0, y: 8 * window.TILE, w: 18.0 * window.TILE, h: 1 * window.TILE, type: 'solid' },
      { x: 22.0 * window.TILE, y: 8 * window.TILE, w: 16.0 * window.TILE, h: 1 * window.TILE, type: 'solid' },
      { x: 42.0 * window.TILE, y: 8 * window.TILE, w: 22.0 * window.TILE, h: 1 * window.TILE, type: 'solid' },
      { x: 18.0 * window.TILE, y: 7.45 * window.TILE, w: 4.0 * window.TILE, h: 16, type: 'solid', bridgeId: 'b7_1', active: false },
      { x: 3.0 * window.TILE, y: 6.2 * window.TILE, w: 2.2 * window.TILE, h: 18, type: 'solid' },
      { x: 6.4 * window.TILE, y: 4.8 * window.TILE, w: 2.1 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 10.2 * window.TILE, y: 7.65 * window.TILE, w: 1.35 * window.TILE, h: 16, type: 'spring', bounce: 0 },
      { x: 12.6 * window.TILE, y: 4.7 * window.TILE, w: 2.2 * window.TILE, h: 18, type: 'solid' },
      { x: 15.8 * window.TILE, y: 6.1 * window.TILE, w: 2.1 * window.TILE, h: 18, type: 'solid' },
      { x: 24.0 * window.TILE, y: 5.1 * window.TILE, w: 2.2 * window.TILE, h: 18, type: 'solid' },
      { x: 27.5 * window.TILE, y: 3.8 * window.TILE, w: 2.1 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 31.0 * window.TILE, y: 5.2 * window.TILE, w: 2.3 * window.TILE, h: 18, type: 'solid' },
      { x: 34.8 * window.TILE, y: 7.65 * window.TILE, w: 1.35 * window.TILE, h: 16, type: 'spring', bounce: 0 },
      { x: 37.5 * window.TILE, y: 4.7 * window.TILE, w: 2.3 * window.TILE, h: 18, type: 'solid' },
      { x: 41.2 * window.TILE, y: 3.6 * window.TILE, w: 2.1 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 44.8 * window.TILE, y: 5.2 * window.TILE, w: 2.2 * window.TILE, h: 18, type: 'solid' },
      { x: 48.2 * window.TILE, y: 4.0 * window.TILE, w: 2.1 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 51.8 * window.TILE, y: 5.0 * window.TILE, w: 2.2 * window.TILE, h: 18, type: 'solid' },
      { x: 55.2 * window.TILE, y: 6.2 * window.TILE, w: 2.2 * window.TILE, h: 18, type: 'solid' }
    ],
    windZones: [
      { x: 38.0 * window.TILE, y: 1.8 * window.TILE, w: 3.6 * window.TILE, h: 6.0 * window.TILE, fx: 130, fy: -160 }
    ],
    switches: [
      { id: 'sw7_1', bridgeId: 'b7_1', x: 16.8 * window.TILE, y: 5.25 * window.TILE, active: false }
    ],
    hazards: [
      { x: 7.8 * window.TILE, y: 7.72 * window.TILE, w: 1.5 * window.TILE, h: 14, kind: 'ice' },
      { x: 14.0 * window.TILE, y: 7.62 * window.TILE, w: 1.15 * window.TILE, h: 18, kind: 'candle' },
      { x: 26.2 * window.TILE, y: 7.72 * window.TILE, w: 1.5 * window.TILE, h: 14, kind: 'ice' },
      { x: 30.2 * window.TILE, y: 7.66 * window.TILE, w: 1.5 * window.TILE, h: 16, kind: 'ember' },
      { x: 43.8 * window.TILE, y: 7.72 * window.TILE, w: 1.5 * window.TILE, h: 14, kind: 'ice' },
      { x: 48.0 * window.TILE, y: 7.62 * window.TILE, w: 1.15 * window.TILE, h: 18, kind: 'candle' },
      { x: 53.0 * window.TILE, y: 7.72 * window.TILE, w: 1.5 * window.TILE, h: 14, kind: 'ice' }
    ],
    items: [
      { id: 701, x: 4.1 * window.TILE, y: 5.2 * window.TILE, kind: 'bauble', color: '#72efdd', status: 'world', respawnTimer: 0 },
      { id: 702, x: 7.45 * window.TILE, y: 3.8 * window.TILE, kind: 'gift', color: '#ffd166', status: 'world', respawnTimer: 0 },
      { id: 703, x: 13.7 * window.TILE, y: 3.7 * window.TILE, kind: 'bauble', color: '#ff5d8f', status: 'world', respawnTimer: 0 },
      { id: 704, x: 25.1 * window.TILE, y: 4.1 * window.TILE, kind: 'gift', color: '#56c2ff', status: 'world', respawnTimer: 0 },
      { id: 705, x: 28.55 * window.TILE, y: 2.8 * window.TILE, kind: 'bauble', color: '#f4c95d', status: 'world', respawnTimer: 0 },
      { id: 706, x: 32.15 * window.TILE, y: 4.2 * window.TILE, kind: 'gift', color: '#c77dff', status: 'world', respawnTimer: 0 },
      { id: 707, x: 38.65 * window.TILE, y: 3.7 * window.TILE, kind: 'bauble', color: '#06d6a0', status: 'world', respawnTimer: 0 },
      { id: 708, x: 42.25 * window.TILE, y: 2.6 * window.TILE, kind: 'gift', color: '#ff8a5b', status: 'world', respawnTimer: 0 },
      { id: 709, x: 49.25 * window.TILE, y: 3.0 * window.TILE, kind: 'bauble', color: '#4cc9f0', status: 'world', respawnTimer: 0 },
      { id: 710, x: 56.3 * window.TILE, y: 5.2 * window.TILE, kind: 'gift', color: '#9be564', status: 'world', respawnTimer: 0 }
    ],
    heartBoxes: [
      { id: 'hb7', x: 31.8 * window.TILE, y: 3.2 * window.TILE, w: 32, h: 32, opened: false, bump: 0 }
    ],
    candyBoost: { x: 45.9 * window.TILE, y: 4.15 * window.TILE, taken: false },
    movers: [
      { kind: 'bird', x: 22.8 * window.TILE, y: 2.6 * window.TILE, w: 36, h: 22, minX: 19.5 * window.TILE, maxX: 29.5 * window.TILE, speed: 122, dir: 1, phase: 0.6 },
      { kind: 'drone', x: 40.5 * window.TILE, y: 2.4 * window.TILE, w: 38, h: 20, minX: 37.5 * window.TILE, maxX: 47.0 * window.TILE, speed: 130, dir: -1, phase: 1.5 },
      { kind: 'bird', x: 50.5 * window.TILE, y: 2.5 * window.TILE, w: 36, h: 22, minX: 46.5 * window.TILE, maxX: 56.0 * window.TILE, speed: 126, dir: 1, phase: 2.0 }
    ]
  },
  {
    id: 8,
    name: 'Level 8: Uhrwerk-Glockenturm',
    worldW: 66 * window.TILE,
    bgTop: '#0d0a1a',
    bgMid: '#1f1636',
    bgBot: '#35244d',
    spawn: { x: 1.15 * window.TILE, y: 5.75 * window.TILE },
    tree: { x: 63.0 * window.TILE, y: 3.7 * window.TILE, w: 68, h: 112 },
    platforms: [
      { x: 0.2 * window.TILE, y: 6.7 * window.TILE, w: 2.8 * window.TILE, h: 18, type: 'solid' },
      { x: 4.4 * window.TILE, y: 6.2 * window.TILE, w: 2.3 * window.TILE, h: 16, type: 'moving', axis: 'x', minX: 4.1 * window.TILE, maxX: 8.1 * window.TILE, speed: 68, dir: 1 },
      { x: 9.4 * window.TILE, y: 5.5 * window.TILE, w: 2.3 * window.TILE, h: 18, type: 'solid' },
      { x: 13.0 * window.TILE, y: 5.8 * window.TILE, w: 2.2 * window.TILE, h: 16, type: 'moving', axis: 'y', minY: 3.3 * window.TILE, maxY: 6.5 * window.TILE, speed: 64, dir: -1 },
      { x: 16.5 * window.TILE, y: 3.9 * window.TILE, w: 2.4 * window.TILE, h: 18, type: 'solid' },
      { x: 20.4 * window.TILE, y: 4.5 * window.TILE, w: 2.1 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 24.0 * window.TILE, y: 5.0 * window.TILE, w: 2.4 * window.TILE, h: 16, type: 'moving', axis: 'x', minX: 23.6 * window.TILE, maxX: 28.4 * window.TILE, speed: 78, dir: 1 },
      { x: 29.8 * window.TILE, y: 5.2 * window.TILE, w: 3.2 * window.TILE, h: 18, type: 'solid' },
      { x: 34.4 * window.TILE, y: 6.1 * window.TILE, w: 2.2 * window.TILE, h: 16, type: 'moving', axis: 'y', minY: 3.4 * window.TILE, maxY: 6.7 * window.TILE, speed: 72, dir: -1 },
      { x: 37.9 * window.TILE, y: 5.6 * window.TILE, w: 1.5 * window.TILE, h: 16, type: 'spring', bounce: 0 },
      { x: 40.7 * window.TILE, y: 3.5 * window.TILE, w: 2.4 * window.TILE, h: 18, type: 'solid' },
      { x: 44.5 * window.TILE, y: 4.4 * window.TILE, w: 2.3 * window.TILE, h: 16, type: 'moving', axis: 'x', minX: 44.2 * window.TILE, maxX: 49.0 * window.TILE, speed: 84, dir: -1 },
      { x: 50.4 * window.TILE, y: 4.9 * window.TILE, w: 2.2 * window.TILE, h: 18, type: 'solid' },
      { x: 53.9 * window.TILE, y: 5.7 * window.TILE, w: 2.2 * window.TILE, h: 16, type: 'moving', axis: 'y', minY: 3.1 * window.TILE, maxY: 6.2 * window.TILE, speed: 76, dir: 1 },
      { x: 57.4 * window.TILE, y: 4.3 * window.TILE, w: 2.1 * window.TILE, h: 16, type: 'moving', axis: 'x', minX: 57.0 * window.TILE, maxX: 60.6 * window.TILE, speed: 74, dir: 1 },
      { x: 61.2 * window.TILE, y: 6.0 * window.TILE, w: 4.4 * window.TILE, h: 18, type: 'solid' }
    ],
    hazards: [],
    switches: [],
    items: [
      { id: 801, x: 5.55 * window.TILE, y: 5.2 * window.TILE, kind: 'bauble', color: '#ffd166', status: 'world', respawnTimer: 0 },
      { id: 802, x: 10.55 * window.TILE, y: 4.5 * window.TILE, kind: 'gift', color: '#ff5d8f', status: 'world', respawnTimer: 0 },
      { id: 803, x: 14.1 * window.TILE, y: 3.0 * window.TILE, kind: 'bauble', color: '#72efdd', status: 'world', respawnTimer: 0 },
      { id: 804, x: 17.7 * window.TILE, y: 2.9 * window.TILE, kind: 'gift', color: '#56c2ff', status: 'world', respawnTimer: 0 },
      { id: 805, x: 25.4 * window.TILE, y: 4.0 * window.TILE, kind: 'bauble', color: '#c77dff', status: 'world', respawnTimer: 0 },
      { id: 806, x: 31.4 * window.TILE, y: 4.2 * window.TILE, kind: 'gift', color: '#9be564', status: 'world', respawnTimer: 0 },
      { id: 807, x: 35.5 * window.TILE, y: 3.0 * window.TILE, kind: 'bauble', color: '#ff8a5b', status: 'world', respawnTimer: 0 },
      { id: 808, x: 41.9 * window.TILE, y: 2.5 * window.TILE, kind: 'gift', color: '#f4c95d', status: 'world', respawnTimer: 0 },
      { id: 809, x: 51.5 * window.TILE, y: 3.9 * window.TILE, kind: 'bauble', color: '#4cc9f0', status: 'world', respawnTimer: 0 },
      { id: 810, x: 58.4 * window.TILE, y: 3.2 * window.TILE, kind: 'gift', color: '#ef476f', status: 'world', respawnTimer: 0 }
    ],
    heartBoxes: [
      { id: 'hb8', x: 31.1 * window.TILE, y: 3.1 * window.TILE, w: 32, h: 32, opened: false, bump: 0 }
    ],
    candyBoost: { x: 41.5 * window.TILE, y: 2.95 * window.TILE, taken: false },
    movers: [
      { kind: 'bird', x: 21.0 * window.TILE, y: 2.2 * window.TILE, w: 36, h: 22, minX: 18.0 * window.TILE, maxX: 28.0 * window.TILE, speed: 120, dir: 1, phase: 0.4 },
      { kind: 'drone', x: 46.5 * window.TILE, y: 2.1 * window.TILE, w: 38, h: 20, minX: 43.0 * window.TILE, maxX: 52.5 * window.TILE, speed: 128, dir: -1, phase: 1.2 }
    ]
  },
  {
    id: 9,
    name: 'Level 9: Der uralte Wunschbaum',
    vertical: true,
    worldW: 20 * window.TILE,
    worldH: 26 * window.TILE,
    bgTop: '#081812',
    bgMid: '#122f22',
    bgBot: '#1d402f',
    spawn: { x: 9.6 * window.TILE, y: 23.8 * window.TILE },
    tree: { x: 9.3 * window.TILE, y: 1.3 * window.TILE, w: 68, h: 112 },
    platforms: [
      // Waldboden am Stammfuß
      { x: 0, y: 24.8 * window.TILE, w: 20 * window.TILE, h: 1.2 * window.TILE, type: 'solid', branch: false },
      // Aufstieg über Äste (mit oneWay: true von unten durchspringbar)
      { x: 4.5 * window.TILE, y: 23.1 * window.TILE, w: 4.2 * window.TILE, h: 16, type: 'solid', branch: true, oneWay: true },
      { x: 11.2 * window.TILE, y: 22.0 * window.TILE, w: 4.0 * window.TILE, h: 16, type: 'solid', branch: true, oneWay: true },
      { x: 6.2 * window.TILE, y: 20.6 * window.TILE, w: 4.2 * window.TILE, h: 16, type: 'solid', branch: true, oneWay: true },
      { x: 2.2 * window.TILE, y: 19.3 * window.TILE, w: 3.4 * window.TILE, h: 16, type: 'crumbly', branch: true, oneWay: true, state: 'idle', timer: 0 },
      { x: 11.0 * window.TILE, y: 19.1 * window.TILE, w: 1.5 * window.TILE, h: 16, type: 'spring', bounce: 0, branch: false, oneWay: true },
      { x: 7.0 * window.TILE, y: 17.5 * window.TILE, w: 4.6 * window.TILE, h: 16, type: 'solid', branch: true, oneWay: true },
      { x: 13.0 * window.TILE, y: 16.4 * window.TILE, w: 3.8 * window.TILE, h: 16, type: 'crumbly', branch: true, oneWay: true, state: 'idle', timer: 0 },
      // Mittlerer Hauptast (Checkpoint-Plattform)
      { x: 7.2 * window.TILE, y: 14.8 * window.TILE, w: 5.6 * window.TILE, h: 18, type: 'solid', branch: true, oneWay: true },
      { x: 2.4 * window.TILE, y: 13.5 * window.TILE, w: 3.6 * window.TILE, h: 16, type: 'solid', branch: true, oneWay: true },
      { x: 13.5 * window.TILE, y: 13.3 * window.TILE, w: 3.8 * window.TILE, h: 16, type: 'solid', branch: true, oneWay: true },
      { x: 6.4 * window.TILE, y: 11.9 * window.TILE, w: 4.0 * window.TILE, h: 16, type: 'crumbly', branch: true, oneWay: true, state: 'idle', timer: 0 },
      // Licht-Ranken-Brücke (per Glocke aktivierbar)
      { x: 10.6 * window.TILE, y: 11.4 * window.TILE, w: 3.8 * window.TILE, h: 16, type: 'solid', branch: true, oneWay: true, bridgeId: 'b9_1', active: false },
      { x: 12.2 * window.TILE, y: 9.8 * window.TILE, w: 1.5 * window.TILE, h: 16, type: 'spring', bounce: 0, branch: false, oneWay: true },
      { x: 7.0 * window.TILE, y: 8.6 * window.TILE, w: 4.2 * window.TILE, h: 16, type: 'solid', branch: true, oneWay: true },
      { x: 2.8 * window.TILE, y: 7.4 * window.TILE, w: 3.8 * window.TILE, h: 16, type: 'solid', branch: true, oneWay: true },
      { x: 12.8 * window.TILE, y: 6.8 * window.TILE, w: 4.0 * window.TILE, h: 16, type: 'solid', branch: true, oneWay: true },
      { x: 6.6 * window.TILE, y: 5.5 * window.TILE, w: 4.2 * window.TILE, h: 16, type: 'moving', axis: 'x', minX: 4.8 * window.TILE, maxX: 13.8 * window.TILE, speed: 62, dir: 1, oneWay: true },
      // Wipfel-Plattform für den Zielbaum
      { x: 6.8 * window.TILE, y: 3.63 * window.TILE, w: 6.4 * window.TILE, h: 18, type: 'solid', branch: true, oneWay: true }
    ],
    hazards: [],
    switches: [
      { id: 'sw9_1', bridgeId: 'b9_1', x: 3.8 * window.TILE, y: 12.4 * window.TILE, active: false }
    ],
    items: [
      { id: 901, x: 6.6 * window.TILE, y: 22.1 * window.TILE, kind: 'bauble', color: '#ffd166', status: 'world', respawnTimer: 0 },
      { id: 902, x: 13.2 * window.TILE, y: 21.0 * window.TILE, kind: 'gift', color: '#ff5d8f', status: 'world', respawnTimer: 0 },
      { id: 903, x: 3.8 * window.TILE, y: 18.2 * window.TILE, kind: 'bauble', color: '#72efdd', status: 'world', respawnTimer: 0 },
      { id: 904, x: 14.9 * window.TILE, y: 15.3 * window.TILE, kind: 'gift', color: '#56c2ff', status: 'world', respawnTimer: 0 },
      { id: 905, x: 15.2 * window.TILE, y: 12.2 * window.TILE, kind: 'bauble', color: '#c77dff', status: 'world', respawnTimer: 0 },
      { id: 906, x: 8.4 * window.TILE, y: 10.9 * window.TILE, kind: 'gift', color: '#9be564', status: 'world', respawnTimer: 0 },
      { id: 907, x: 4.6 * window.TILE, y: 6.3 * window.TILE, kind: 'bauble', color: '#ff8a5b', status: 'world', respawnTimer: 0 },
      { id: 908, x: 14.8 * window.TILE, y: 5.7 * window.TILE, kind: 'gift', color: '#4cc9f0', status: 'world', respawnTimer: 0 }
    ],
    heartBoxes: [
      { id: 'hb9', x: 9.7 * window.TILE, y: 13.0 * window.TILE, w: 32, h: 32, opened: false, bump: 0 }
    ],
    movers: [
      { kind: 'bird', x: 6.5 * window.TILE, y: 16.0 * window.TILE, w: 36, h: 22, minX: 2.0 * window.TILE, maxX: 16.5 * window.TILE, speed: 94, dir: 1, phase: 0.3 },
      { kind: 'bird', x: 12.0 * window.TILE, y: 9.0 * window.TILE, w: 36, h: 22, minX: 3.0 * window.TILE, maxX: 17.0 * window.TILE, speed: 106, dir: -1, phase: 1.5 }
    ]
  },
  {
    id: 10,
    name: 'Level 10: Schlitten-Dächer & Nordpol-Express',
    worldW: 68 * window.TILE,
    bgTop: '#060c1d',
    bgMid: '#122447',
    bgBot: '#1d3763',
    spawn: { x: 1.2 * window.TILE, y: 7 * window.TILE },
    tree: { x: 64.5 * window.TILE, y: 5.7 * window.TILE, w: 68, h: 112 },
    platforms: [
      { x: 0, y: 8 * window.TILE, w: 17.0 * window.TILE, h: 1 * window.TILE, type: 'solid' },
      { x: 20.5 * window.TILE, y: 8 * window.TILE, w: 16.5 * window.TILE, h: 1 * window.TILE, type: 'solid' },
      { x: 41.0 * window.TILE, y: 8 * window.TILE, w: 14.0 * window.TILE, h: 1 * window.TILE, type: 'solid' },
      { x: 58.2 * window.TILE, y: 8 * window.TILE, w: 9.8 * window.TILE, h: 1 * window.TILE, type: 'solid' },
      // Giebel- & Dachplattformen
      { x: 3.2 * window.TILE, y: 6.2 * window.TILE, w: 2.6 * window.TILE, h: 18, type: 'solid' },
      { x: 7.0 * window.TILE, y: 4.9 * window.TILE, w: 2.3 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 11.2 * window.TILE, y: 7.65 * window.TILE, w: 1.4 * window.TILE, h: 16, type: 'spring', bounce: 0 },
      { x: 13.4 * window.TILE, y: 5.0 * window.TILE, w: 2.6 * window.TILE, h: 18, type: 'solid' },
      { x: 17.4 * window.TILE, y: 6.0 * window.TILE, w: 2.4 * window.TILE, h: 16, type: 'moving', axis: 'x', minX: 17.1 * window.TILE, maxX: 20.4 * window.TILE, speed: 68, dir: 1 },
      { x: 23.0 * window.TILE, y: 5.1 * window.TILE, w: 2.6 * window.TILE, h: 18, type: 'solid' },
      { x: 26.8 * window.TILE, y: 3.8 * window.TILE, w: 2.2 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 30.8 * window.TILE, y: 5.3 * window.TILE, w: 2.6 * window.TILE, h: 18, type: 'solid' },
      { x: 34.4 * window.TILE, y: 7.65 * window.TILE, w: 1.4 * window.TILE, h: 16, type: 'spring', bounce: 0 },
      { x: 37.3 * window.TILE, y: 4.9 * window.TILE, w: 2.6 * window.TILE, h: 16, type: 'moving', axis: 'x', minX: 37.0 * window.TILE, maxX: 40.9 * window.TILE, speed: 78, dir: -1 },
      { x: 43.2 * window.TILE, y: 4.7 * window.TILE, w: 2.5 * window.TILE, h: 18, type: 'solid' },
      { x: 47.0 * window.TILE, y: 3.7 * window.TILE, w: 2.2 * window.TILE, h: 16, type: 'crumbly', state: 'idle', timer: 0 },
      { x: 50.8 * window.TILE, y: 5.0 * window.TILE, w: 2.6 * window.TILE, h: 18, type: 'solid' },
      { x: 55.2 * window.TILE, y: 6.1 * window.TILE, w: 2.4 * window.TILE, h: 16, type: 'moving', axis: 'y', minY: 4.1 * window.TILE, maxY: 6.6 * window.TILE, speed: 66, dir: -1 },
      { x: 59.6 * window.TILE, y: 6.2 * window.TILE, w: 2.4 * window.TILE, h: 18, type: 'solid' }
    ],
    windZones: [
      { x: 17.5 * window.TILE, y: 2.0 * window.TILE, w: 2.6 * window.TILE, h: 5.8 * window.TILE, fx: 95, fy: -135 },
      { x: 37.4 * window.TILE, y: 1.8 * window.TILE, w: 3.0 * window.TILE, h: 5.8 * window.TILE, fx: 120, fy: -155 }
    ],
    hazards: [
      { x: 8.6 * window.TILE, y: 7.72 * window.TILE, w: 1.5 * window.TILE, h: 14, kind: 'ice' },
      { x: 14.5 * window.TILE, y: 7.62 * window.TILE, w: 1.15 * window.TILE, h: 18, kind: 'candle' },
      { x: 25.4 * window.TILE, y: 7.66 * window.TILE, w: 1.5 * window.TILE, h: 16, kind: 'ember' },
      { x: 29.8 * window.TILE, y: 7.72 * window.TILE, w: 1.5 * window.TILE, h: 14, kind: 'ice' },
      { x: 44.8 * window.TILE, y: 7.62 * window.TILE, w: 1.15 * window.TILE, h: 18, kind: 'candle' },
      { x: 49.4 * window.TILE, y: 7.66 * window.TILE, w: 1.5 * window.TILE, h: 16, kind: 'ember' }
    ],
    items: [
      { id: 1001, x: 4.5 * window.TILE, y: 5.2 * window.TILE, kind: 'bauble', color: '#ffd166', status: 'world', respawnTimer: 0 },
      { id: 1002, x: 8.1 * window.TILE, y: 3.9 * window.TILE, kind: 'gift', color: '#ff5d8f', status: 'world', respawnTimer: 0 },
      { id: 1003, x: 14.7 * window.TILE, y: 4.0 * window.TILE, kind: 'bauble', color: '#72efdd', status: 'world', respawnTimer: 0 },
      { id: 1004, x: 24.3 * window.TILE, y: 4.1 * window.TILE, kind: 'gift', color: '#56c2ff', status: 'world', respawnTimer: 0 },
      { id: 1005, x: 27.9 * window.TILE, y: 2.8 * window.TILE, kind: 'bauble', color: '#c77dff', status: 'world', respawnTimer: 0 },
      { id: 1006, x: 32.1 * window.TILE, y: 4.3 * window.TILE, kind: 'gift', color: '#9be564', status: 'world', respawnTimer: 0 },
      { id: 1007, x: 44.4 * window.TILE, y: 3.7 * window.TILE, kind: 'bauble', color: '#ff8a5b', status: 'world', respawnTimer: 0 },
      { id: 1008, x: 48.1 * window.TILE, y: 2.7 * window.TILE, kind: 'gift', color: '#f4c95d', status: 'world', respawnTimer: 0 },
      { id: 1009, x: 52.1 * window.TILE, y: 4.0 * window.TILE, kind: 'bauble', color: '#4cc9f0', status: 'world', respawnTimer: 0 },
      { id: 1010, x: 60.8 * window.TILE, y: 5.2 * window.TILE, kind: 'gift', color: '#ef476f', status: 'world', respawnTimer: 0 }
    ],
    heartBoxes: [
      { id: 'hb10', x: 31.6 * window.TILE, y: 3.3 * window.TILE, w: 32, h: 32, opened: false, bump: 0 }
    ],
    candyBoost: { x: 43.8 * window.TILE, y: 3.7 * window.TILE, taken: false },
    movers: [
      { kind: 'drone', x: 24.0 * window.TILE, y: 2.4 * window.TILE, w: 38, h: 20, minX: 20.5 * window.TILE, maxX: 31.5 * window.TILE, speed: 122, dir: 1, phase: 0.4 },
      { kind: 'bird', x: 45.0 * window.TILE, y: 2.3 * window.TILE, w: 36, h: 22, minX: 41.5 * window.TILE, maxX: 52.5 * window.TILE, speed: 130, dir: -1, phase: 1.3 },
      { kind: 'drone', x: 60.5 * window.TILE, y: 2.5 * window.TILE, w: 38, h: 20, minX: 57.5 * window.TILE, maxX: 64.0 * window.TILE, speed: 126, dir: 1, phase: 2.1 }
    ]
  }
];
