window.TILE = 48;
window.WORLD_H = 9 * window.TILE;
window.DIFFICULTIES = {
  very_easy: {
    label: 'Sehr einfach',
    maxLives: 5,
    extraHeartBoxes: 2,
    crumblyHold: 999,
    crumblyRespawn: 1.0,
    moverSpeedMult: 0,
    disableMovers: true,
    disableCrumbly: true,
    dropCap: 0,
    keepCarriedOnRespawn: true
  },
  easy: {
    label: 'Entspannt',
    maxLives: 5,
    extraHeartBoxes: 2,
    crumblyHold: 1.15,
    crumblyRespawn: 1.35,
    moverSpeedMult: 0.72,
    dropCap: 2
  },
  normal: {
    label: 'Normal',
    maxLives: 3,
    extraHeartBoxes: 0,
    crumblyHold: 0.6,
    crumblyRespawn: 2.0,
    moverSpeedMult: 1.0,
    dropCap: 99
  },
  hard: {
    label: 'Knackig',
    maxLives: 2,
    extraHeartBoxes: 0,
    crumblyHold: 0.36,
    crumblyRespawn: 2.6,
    moverSpeedMult: 1.28,
    dropCap: 99
  }
};
window.POWERUP_DUR = { shield: 6.0, jump: 7.5, magnet: 7.0, candy: 4.5 };
window.BAUBLE_SPOTS = [
  { dx: 34, dy: 28 },
  { dx: 22, dy: 52 },
  { dx: 46, dy: 64 },
  { dx: 34, dy: 78 }
];
window.GIFT_SPOTS = [
  { dx: 10, dy: 103 },
  { dx: 26, dy: 103 },
  { dx: 42, dy: 103 },
  { dx: 58, dy: 103 }
];
