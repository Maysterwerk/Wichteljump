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
    bgTop: '#cfeaf2',
    bgMid: '#f4eadc',
    bgBot: '#e3ccb2',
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
  }
];
