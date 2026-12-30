export default {
  id: 'tiny_room', name: 'Tiny room', width: 2000, sets: ['tiny'], theme: 'day', ambient: 'indoor',
  lights: [[1000, 400, 300, '#ffd27a']],
  backdrop: (f, time) => f.flat(f.d.rect(0, 0, 2000, 1200), '#f6e3c5') + f.wash(2000, 1200, time, [[1000, 400, 300, '#ffd27a']]),
  patch: f => f.rect(10, 10, 200, 200, 30, '#f6e3c5'),
  place: [{ item: 'tiny_chest', x: 900, y: 1000, has: ['tiny_bell'] }, { item: 'tiny_drum', x: 1100, y: 1000 }],
  dolls: [],
};
