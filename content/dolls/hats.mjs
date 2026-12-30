// Hats sit on the hat seat (0,-370). Keep the front edge above y -322 so brows show. The first six are the sample's.
const hat = (id, name, art) => ({ type: 'hat', id, name, layers: { main: art } });
const five = [0, 72, 144, 216, 288];

export default [
  hat('sun_hat', 'Sun hat', f => f.path('M-58-348q0-52 58-52t58 52z', '#ecc97e') + f.oval(0, -345, 104, 19, '#f0d18a', 1) + f.line('M-57-360q57 14 114 0', f.PAL.berry, 12) + f.dot(44, -358, 12, f.PAL.cream) + f.dot(44, -358, 5, f.PAL.honey)),
  hat('bobble_hat', 'Bobble hat', f => f.path('M-74-334q-4-70 74-72q78 2 74 72z', f.PAL.blue) + f.rect(-80, -348, 160, 27, 13, '#5c93a3') + f.line('M-60-344v19M-36-344v19M-12-344v19M12-344v19M36-344v19M60-344v19', f.lite(f.PAL.blue, .35), 3) + f.lobe(0, -412, 21, 21, f.PAL.cream)),
  hat('flower_crown', 'Flower crown', f => f.line('M-70-342q70-30 140 0', f.PAL.moss, 9) + [[-64, -345, f.PAL.berry], [-34, -357, f.PAL.cream], [0, -362, f.PAL.honey], [34, -357, f.PAL.blue], [64, -345, '#e58bb0']].map(([x, y, c]) =>
    five.map(a => f.dot(+(x + 10 * Math.cos(a * .01745)).toFixed(1), +(y + 10 * Math.sin(a * .01745)).toFixed(1), 8, c)).join('') + f.dot(x, y, 6, c === f.PAL.honey ? f.PAL.cream : '#f4c64f')).join('')),
  hat('cap', 'Cap', f => f.path('M-68-336q-6-58 68-60q74 2 68 60z', f.PAL.berry) + f.path('M10-340q66-16 96 8q-40 14-96 6z', f.dark(f.PAL.berry, .9)) + f.line('M0-396v58', f.lite(f.PAL.berry, .3), 3) + f.oval(0, -397, 9, 7, f.PAL.cream)),
  hat('party_hat', 'Party hat', f => f.path('M-44-354L0-444l44 90q-44 16-88 0z', '#8a6fa8') + f.line('M-28-380q28 10 56 0M-15-408q15 6 30 0', f.PAL.honey, 7) + f.lobe(0, -446, 16, 16, f.PAL.berry)),
  hat('rain_hat', 'Rain hat', f => f.path('M-66-340q-4-62 66-64q70 2 66 64z', '#f2c14e') + f.path('M-106-322q22-30 40-28q66 18 132 0q18-2 40 28q-30 8-48-6q-58 14-116 0q-18 14-48 6z', '#f2c14e') + f.stitch('M-60-348q60 16 120 0', '#f2c14e')),
  hat('chef_hat', 'Chef hat', f => f.path('M-52-362C-92-364-92-420-48-418C-50-452 2-460 12-434C32-458 80-438 60-412C96-412 90-362 52-362Z', '#fbf8f2') + f.line('M-26-410q-6 20-2 38M24-414q8 22 2 40', '#ddd2ca', 3) +
    f.path('M-62-372q62-18 124 0l-4 32q-58-18-116 0z', '#fbf8f2') + f.stitch('M-52-348q52-14 104 0', '#e3d8cf')),
  hat('paper_crown', 'Paper crown', f => f.path('M-60-344l-10-72 34 30 36-52 36 52 34-30-10 72q-60-18-120 0z', '#f2c455') + f.heart(0, -374, 12, f.PAL.berry) + f.oval(-36, -366, 8, 8, f.PAL.blue) + f.oval(36, -366, 8, 8, f.PAL.moss) +
    [[-70, -418], [0, -440], [70, -418]].map(([x, y]) => f.oval(x, y, 8, 8, f.PAL.cream)).join('')),
  hat('kerchief', 'Kerchief', f => {
    const d = 'M-80-318q-6-66 80-68q86 2 80 68q-34-28-80-30q-46 2-80 30z';
    return f.path(d, '#c4453f') + f.dots(d, f.PAL.cream, { gap: 24, r: 3.5 }) + f.path('M70-330q26 6 30 30q-20 0-30-14z', '#c4453f') + f.path('M72-334q34-12 40 8q-16 14-38 4z', '#c4453f') + f.oval(73, -331, 11, 11, '#c4453f');
  }),
  hat('sleep_cap', 'Sleep cap', f => {
    const d = 'M-76-338q-6-78 78-78q58 0 92 40q22 30 20 80q-12 8-24 0q-4-42-20-54q4 8 4 20q-70-22-150-8z';
    return f.path(d, '#8fb8d0') + f.stripes(d, f.PAL.cream, { gap: 30, w: 10, angle: 40, opacity: .75 }) + f.tube('M-74-340q74-22 148 2', f.PAL.cream, 15) + f.lobe(102, -290, 18, 18, f.PAL.cream);
  }),
];
