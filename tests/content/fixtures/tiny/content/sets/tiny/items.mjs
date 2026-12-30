const item = (id, art, more = {}) => ({ id, name: id.replace(/_/g, ' '), size: [100, 80], art: { base: art }, tags: ['toy'], parts: {}, ...more });

export default [
  item('tiny_drum', f => f.rect(-50, -80, 100, 80, 14, f.PAL.berry, { stitch: true }), { tags: ['toy', 'music'] }),
  item('tiny_stick', f => f.rect(-50, -80, 100, 80, 30, f.PAL.wood)),
  item('tiny_hat', f => f.oval(0, -40, 50, 40, f.PAL.honey), { parts: { wear: 'hat' } }),
  item('tiny_chest', f => f.rect(-50, -80, 100, 80, 8, f.PAL.moss), {
    art: { base: f => f.rect(-50, -80, 100, 80, 8, f.PAL.moss), open: f => f.rect(-50, -40, 100, 40, 8, f.PAL.moss) },
    layers: { front: f => f.rect(-50, -40, 100, 40, 8, f.PAL.moss) },
    parts: { container: { slots: [[0, -20]], accepts: ['toy'], opens: true } },
  }),
  item('tiny_bell', f => f.circle(0, -40, 40, f.PAL.gold)),
];
