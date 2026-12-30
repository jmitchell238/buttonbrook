// The doll rig: joints, draw order, colours. Doll space is 260 x 440, origin at the feet, bottom centre.
export const rig = {
  space: [260, 440],
  joints: {
    origin: [0, 0], body: [0, -120], head: [0, -215],
    armL: [-52, -200], armR: [52, -200], legL: [-30, -60], legR: [30, -60],
    handL: [-94, -114], handR: [94, -114], hat: [0, -370], eyes: [0, -300],
  },
  sizes: { little: .6, child: .78, grownup: 1 },
  // Tint values are a little brighter than the colour seen, because tinted pictures are near-white with shading.
  skin: ['#fff0dd', '#ffd9b8', '#f8c59a', '#e6ae85', '#d2976e', '#b98059', '#a26c4d', '#8b593c', '#724732', '#5e3b2c'],
  yarn: ['#5c3a34', '#3d343f', '#a26a40', '#f29a4e', '#fed57b', '#ca4c42', '#c4c8d2', '#8f70b5', '#e45d7c', '#5f9aa6'],
  cloth: ['#e25a79', '#8fb066', '#7ebdd0', '#ffc454', '#9b7ebd', '#ff8954', '#479089', '#90607a', '#ffffff'],
  // Multiply tint for the time of day. Dolls are tinted less than things and the room.
  light: {
    day: { things: '#ffffff', dolls: '#ffffff' },
    dusk: { things: '#ffd6bc', dolls: '#ffe8da' },
    night: { things: '#989fd8', dolls: '#c6c7ee' },
  },
  // Default joint, draw order and tint for each layer. A piece may override with `at: { layer: {...} }`.
  // `pair` layers are drawn for the left side; the engine mirrors them (scaleX -1) for the right joint.
  layers: {
    skin: { leg: { joint: 'legL', z: 30, pair: true, tint: true }, body: { joint: 'body', z: 40, tint: true }, arm: { joint: 'armL', z: 50, pair: true, tint: true } },
    head: { base: { joint: 'head', z: 70, tint: true }, detail: { joint: 'head', z: 72, tint: false } },
    face: { open: { joint: 'head', z: 80 }, closed: { joint: 'head', z: 80 }, mouth: { joint: 'head', z: 81 } },
    hair: { back: { joint: 'head', z: 20, tint: true }, front: { joint: 'head', z: 85, tint: true }, detail: { joint: 'head', z: 86, tint: false } },
    outfit: {
      under: { joint: 'body', z: 41, tint: false }, torso: { joint: 'body', z: 42, tint: true }, detail: { joint: 'body', z: 44, tint: false },
      sleeve: { joint: 'armL', z: 52, pair: true, tint: true }, sleeveDetail: { joint: 'armL', z: 54, pair: true, tint: false },
      leg: { joint: 'legL', z: 32, pair: true, tint: true }, legDetail: { joint: 'legL', z: 34, pair: true, tint: false },
    },
    shoes: { shoe: { joint: 'legL', z: 36, pair: true, tint: false } },
    hat: { main: { joint: 'head', z: 95, tint: false }, back: { joint: 'head', z: 19, tint: false } },
    extra: { back: { joint: 'body', z: 10, tint: false }, front: { joint: 'body', z: 66, tint: false } },
    fig: { tail: { joint: 'origin', z: 10 }, body: { joint: 'origin', z: 40 }, head: { joint: 'origin', z: 70 }, open: { joint: 'origin', z: 80 }, closed: { joint: 'origin', z: 80 }, mouth: { joint: 'origin', z: 81 } },
  },
};
export default rig;
