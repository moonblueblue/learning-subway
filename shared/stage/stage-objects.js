// Objects shared by stage lessons (guide: docs/stage-lesson-guide.md, 7절). A lesson picks the ones it needs:
//   const {keyboard, computer, screen} = Stage.objects;
//   Stage.create({steps: lesson.steps, scene: sceneOf, types: {keyboard, computer, screen}});
// Every object a lesson uses is here; a lesson never draws its own (docs/stage-objects.md).
// One drawing per object, so the same thing looks the same in every lesson. Changing a shape here changes every
// lesson that uses it: say so before you do, and check those lessons again.
// What each object reads from its scene entry (besides type, x, y) is listed above it.
Stage.objects = (() => {
  const {P, plus, block, pill, faceMatrix, topMatrix, icon, boxOutline, make, INK} = Stage;
  // Where cell i of a switch row of n cells stands along y, in floor units from the row's middle: 2.3 apart, with a
  // small gap between groups of four counted from the right (the 1 end), as bytes are written ('0000 1001').
  const switchSlot = (i, n = 8) => (i - (n - 1) / 2) * 2.3 + ((Math.ceil(n / 4) - 1) / 2 - Math.floor((n - 1 - i) / 4)) * .5;
  // Sizes in floor units (heights in screen units), for lessons that place labels beside these objects.
  // switches: the board (w, h), a switch on it (key: x across the board, w, d, h), where the place values are printed
  // across the board (print), slot(i, n) as above and length(n), the board's length along y (from the first switch's
  // outer side to the last one's, and .6 more at each end).
  const size = {keyboard: {w: 6.6, d: 4.2, h: 6}, photo: {half: 2.1}, computer: {half: 2.3, h: 44}, screen: {stand: 1.1}, person: {base: 1.8, h: 52},
    switches: {w: 5.6, h: 10, key: {x: -1.4, w: 2.2, d: 2, h: 12}, print: 1.4, slot: switchSlot,
      length: (n = 8) => switchSlot(n - 1, n) - switchSlot(0, n) + 2 + 1.2},
    box: {w: 2.8, h: 24},
    tablet: {stand: {w: 4.2, d: 2.2}, w: 5.2, d: .45, h: 40, z: 5},
    router: {w: 5, d: 3.4, h: 15, antenna: 41},
    printer: {w: 4.8, d: 3.6, h: 18, page: 26}};

  // Person colours (block faces, like Stage.palette). Registered here, before any figure is drawn, as palette
  // 'person-<key>'. The Korean name is for a lesson that labels the colours.
  const personColors = {
    indigo:   {name: '남보라', faces: [['#b9c3ea', '#9eaadf'], ['#8f9cd6', '#6f7ec2']]},
    teal:     {name: '청록',   faces: [['#a9e0d6', '#8ad2c5'], ['#5fb8a8', '#3f9b8c']]},
    apricot:  {name: '살구',   faces: [['#ffd9b8', '#fcc795'], ['#f5ad72', '#e8915a']]},
    sky:      {name: '하늘',   faces: [['#c9e3f7', '#b0d4f1'], ['#8dbde6', '#6aa3d6']]},
    charcoal: {name: '차콜',   faces: [['#8a9893', '#77857f'], ['#66736e', '#525e59']]},
    green:    {name: '초록',   faces: [['#cfe9bf', '#b9dea4'], ['#98cb7d', '#7bb762']]},
  };
  for (const [key, {faces}] of Object.entries(personColors)) Stage.palette['person-' + key] = faces;
  // Random picks, for drafts and samples. Call once (at the top of the lesson script), not inside sceneOf: the
  // scene is drawn again on every step, so a pick made there would change the person's colour from step to step.
  const randomPersonColor = () => { const keys = Object.keys(personColors); return keys[Math.floor(Math.random() * keys.length)]; };
  function pickPersonColors(n) {
    const keys = Object.keys(personColors);
    for (let i = keys.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [keys[i], keys[j]] = [keys[j], keys[i]]; }
    return Array.from({length: n}, (_, i) => keys[i % keys.length]);
  }
  // Paper standing on the floor (sheet, card): a thin board along the floor's x axis, drawn like every other solid
  // (rounded silhouette, shaded faces, ground shadow), so it sits on the grid with the rest of the scene. Its writing
  // lies on the front face and follows the grid the way a screen's picture does in 0.1 (faceMatrix): a row of a table
  // slants with the board, so its cells read as one line. The face group is marked .cg-face for the checks.
  // w is the board's width on the screen; one floor unit along x is 14 screen units, so the board is w / 14 units long.
  Stage.palette.paper = [['#fffdf8', '#f6efe2'], ['#fffcf5', '#f4ecdd']];
  const SHEET = {title: 30, head: 28, row: 24, pad: 10, depth: .5};
  const sheetHeight = e => (e.title ? SHEET.title : 0) + (e.head ? SHEET.head : 0) + (e.rows?.length ?? 0) * SHEET.row + SHEET.pad;
  function standingSheet(g, width, height, dx) {
    const x = dx / 14;
    block(g, x, 0, {w: width / 14, d: SHEET.depth, h: height, color: 'paper', r: 6});
    // The face's own plane: (0, 0) is its middle, u runs across it and v down it, in screen units.
    const face = make('g', {class: 'cg-face', transform: faceMatrix(x, -SHEET.depth / 2, height / 2)}, g);
    // The face's area, unpainted: what the checks measure the writing's margins against.
    make('rect', {x: -width / 2, y: -height / 2, width, height, fill: 'none', class: 'cg-face-area'}, face);
    return {face, words: face};
  }
  // A name given to the board itself ('특징'): a plate level with the screen like every name plate, over the left
  // end of the board's top edge like a tab, so a longer name (English) grows over the board, not toward its
  // neighbours. The edge rises to the left (half a unit up per unit across), so the plate keeps 8 clear of the edge
  // under its left end, where the edge is highest.
  function sheetTag(g, width, height, dx, text, tone = 'teal') {
    const [cx, cy] = P(dx / 14, SHEET.depth / 2, height), left = cx - width / 2 + 8;
    const edge = cy + .5 * (left - cx);
    pill(g, left, edge - 8 - 11.5, text, {tone: Stage.tones[tone] ? tone : 'teal', size: 14.5, align: 'left'});
  }
  // A word at (u, v) on a face (anchor: where u is on the word, its middle by default).
  const faceText = (sheet, holder, u, v, text, size, weight, fill, anchor = 'middle') => {
    make('text', {x: u.toFixed(1), y: v.toFixed(1), 'text-anchor': anchor, 'font-size': size, 'font-weight': weight, fill}, holder).textContent = text;
  };
  // A card is as wide as its value needs, at least 96, with room on both sides of the number.
  const cardWidth = e => e.w ?? Math.max(96, Stage.textWidth(e.value ?? '', 24, 850) + 32);
  // A standing sheet's outline on the screen, for lines to keep clear of it.
  const sheetOutline = (e, width, height, dx) => [boxOutline(e.x + dx / 14, e.y, width / 14, SHEET.depth, height)];
  // Where a sheet's name stands: under the middle of its foot, or beside its left or right foot corner. Under the
  // middle, the level plate drops a quarter of its width more, since the foot runs down to the right under it.
  function sheetName(g, e, width, dx) {
    const half = width / 28, x = dx / 14;
    if (e.nameSide === 'left') pill(g, ...plus(P(x - half, -SHEET.depth / 2), -10, -12), e.name, {align: 'right'});
    else if (e.nameSide === 'right') pill(g, ...plus(P(x + half, SHEET.depth / 2), 10, -12), e.name, {align: 'left'});
    else pill(g, ...plus(P(x, -SHEET.depth / 2), 0, 26 + (Stage.textWidth(e.name, 13.5, 750) + 22) / 4), e.name);
  }

  const KEYBOARD = size.keyboard, BASE = size.photo.half, HALF = size.computer.half, STAND = size.screen.stand;
  const KEYS = [[1, 2, 3], [4, 5, 6]];  // back row, front row

  // The sample photo (two people in front of hills), centred on the origin, `height` screen units tall.
  function picture(parent, height, {gray = false} = {}) {
    const s = height / 56;
    const g = make('g', {transform: `translate(${(-48 * s).toFixed(2)} ${(-28 * s).toFixed(2)}) scale(${s.toFixed(4)})`, style: gray ? 'filter: grayscale(1)' : null}, parent);
    make('rect', {width: 96, height: 56, rx: 5, fill: '#bddff2'}, g);
    make('path', {d: 'M0 36 22 16 44 37 70 14 96 36V51Q96 56 91 56H5Q0 56 0 51Z', fill: '#4f875a'}, g);
    make('circle', {cx: 33, cy: 26, r: 6, fill: '#f6c9a1'}, g);
    make('path', {d: 'M24 49V42a9 9 0 1 1 18 0v7Z', fill: '#a93255'}, g);
    make('circle', {cx: 62, cy: 28, r: 6, fill: '#e6ad84'}, g);
    make('path', {d: 'M53 49V44a9 9 0 1 1 18 0v5Z', fill: '#275684'}, g);
    make('rect', {x: .5, y: .5, width: 95, height: 55, rx: 5, fill: 'none', stroke: '#496058'}, g);
    return g;
  }

  // Face colours of the numbered box's states, and of the devices (Stage.palette, like every block colour).
  Stage.palette.crate = [['#d9b98a', '#cfaa76'], ['#b88a52', '#a37743']];
  Stage.palette.dropped = [['#d3d8d5', '#c6ccc9'], ['#a9b1ad', '#98a09c']];
  Stage.palette.lost = [['#f6beb4', '#f0a698'], ['#dc7a69', '#c96453']];
  Stage.palette.router = [['#f7f9f8', '#e6ece9'], ['#d3dcd8', '#bcc7c2']];
  Stage.palette.printer = [['#e9eef6', '#d6deea'], ['#b9c5d6', '#9fadc2']];
  Stage.palette.star = [['#ffd84d', '#f5c518'], ['#f0b90b', '#d9a406']];
  Stage.palette.lamp = [['#7fd18a', '#5fbf6c'], ['#3fa24e', '#2f8a3d']];
  const BOX_FACE = {idle: 'crate', seen: 'orange', found: 'green', out: 'dropped', lost: 'lost'};
  const TABLET = size.tablet, ROUTER = size.router, PRINTER = size.printer, SWITCH = size.switches;

  // What a device's screen or printed page shows, centred on (0, 0) of a face, r screen units to its edge. 'star': a
  // five-pointed star (a drawing sent from one device to another).
  const pictures = {
    star(parent, r) {
      const points = Array.from({length: 10}, (_, i) => {
        const a = -Math.PI / 2 + i * Math.PI / 5, d = i % 2 ? r * .45 : r;
        return `${(Math.cos(a) * d).toFixed(1)},${(Math.sin(a) * d).toFixed(1)}`;
      }).join(' ');
      make('polygon', {points, fill: Stage.palette.star[0][1], stroke: INK, 'stroke-width': 1.4, 'stroke-linejoin': 'round'}, parent);
    },
  };
  function showPicture(parent, kind, r) {
    if (!pictures[kind]) throw new Error(`Stage.objects: no picture "${kind}". Use one of ${Object.keys(pictures).join(', ')}.`);
    pictures[kind](parent, r);
  }
  // Which parts of an object wait for the flowing value (reveal: a part's name or a list of them).
  const waits = (e, part) => [].concat(e.reveal ?? []).includes(part);

  return {
    size, picture, personColors, randomPersonColor, pickPersonColors,

    // A person: the common person icon (a round head over rounded shoulders) on a small light base, facing the
    // reader, with the gradient, ink outline and top highlight of the blocks. color: one of personColors' keys
    // (indigo by default). label: the pill over the head ('사람' by default; false for none). sub, tone: the pill's
    // second line and tone, for a recap step that names what the person does.
    person: {
      footprint: size.person.base + 1.6,
      outlines: e => [boxOutline(e.x, e.y, size.person.base + .4, size.person.base + .4, size.person.h)],
      draw(g, e) {
        const key = e.color ?? 'indigo';
        if (!personColors[key]) throw new Error(`Stage.objects.person: no colour "${key}". Use one of ${Object.keys(personColors).join(', ')}.`);
        const B = size.person.base;
        block(g, 0, 0, {w: B, d: B, h: 4, color: 'base', r: 4});
        const [x, y] = P(0, 0, 4);
        const body = make('g', {class: 'cg-solid', 'data-color': key}, g);
        // The shoulders are round, so their foot on the base is a circle seen on the grid: an ellipse half as tall as wide.
        const shoulders = `M${x - 20} ${y}V${y - 8}C${x - 20} ${y - 22} ${x - 10} ${y - 28} ${x} ${y - 28}C${x + 10} ${y - 28} ${x + 20} ${y - 22} ${x + 20} ${y - 8}V${y}A20 10 0 0 1 ${x - 20} ${y}Z`;
        const shine = {fill: 'none', stroke: '#fff', 'stroke-opacity': .7, 'stroke-width': 1.5, 'stroke-linecap': 'round'};
        make('path', {d: shoulders, fill: `url(#cg-person-${key}-side)`, stroke: INK, 'stroke-width': 1.8, 'stroke-linejoin': 'round'}, body);
        make('path', {d: `M${x - 15} ${y - 13}C${x - 13} ${y - 20} ${x - 7} ${y - 24} ${x} ${y - 24.5}`, ...shine}, body);
        make('circle', {cx: x, cy: y - 41, r: 11, fill: `url(#cg-person-${key}-top)`, stroke: INK, 'stroke-width': 1.8}, body);
        make('path', {d: `M${x - 7} ${y - 45}A7.5 7.5 0 0 1 ${x - 1} ${y - 48.5}`, ...shine}, body);
        const label = e.label ?? '사람';
        if (label) pill(g, x, y - (e.sub ? 75 : 68), label, {sub: e.sub, tone: e.tone ?? 'paper'});
      },
    },

    // A number keyboard with keys 1–6. typed: the numbers typed (their keys are green and framed, the same height as the rest).
    keyboard: {
      footprint: 7.6,
      outlines: e => [boxOutline(e.x, e.y, KEYBOARD.w, KEYBOARD.d, KEYBOARD.h + 7)],
      draw(g, e) {
        block(g, 0, 0, {...KEYBOARD, color: 'base', r: 6});
        KEYS.forEach((row, r) => row.forEach((number, c) => {
          const typed = (e.typed ?? []).includes(number);
          const kx = (c - 1) * 2, ky = r ? -.98 : .98;
          block(g, kx, ky, {w: 1.65, d: 1.5, h: 7, z: KEYBOARD.h, r: 5, color: typed ? 'keyOn' : 'key', shadow: false});
          // The digit is printed on the key's top face, so it lies flat on the grid with the key.
          const cap = make('g', {transform: topMatrix(kx, ky, KEYBOARD.h + 7)}, g);
          make('text', {x: 0, y: 5, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 850, fill: typed ? '#24521c' : '#6b7a74'}, cap).textContent = number;
          // A pressed key is green and framed (a ring on its top face around the digit): the state reads without colour
          // too (guide 5.3). A ring, not an underline: on a top face 'under' runs aslant and a bar reads as a digit.
          if (typed) make('rect', {x: -9, y: -9.5, width: 18, height: 18, rx: 4, fill: 'none', stroke: '#24521c', 'stroke-width': 2, class: 'cg-mark'}, cap);
        }));
        pill(g, ...plus(P(-KEYBOARD.w / 2, -KEYBOARD.d / 2), -4, 24), '키보드');
      },
    },

    // A framed photo standing on a base.
    photo: {
      footprint: BASE * 2 + 1.2,
      outlines: e => [boxOutline(e.x, e.y, BASE * 2, BASE * 2, 8), boxOutline(e.x, e.y, 3.4, .32, 34, 8)],
      draw(g) {
        block(g, 0, 0, {w: BASE * 2, d: BASE * 2, h: 8, color: 'base', r: 7});
        block(g, 0, 0, {w: 3.4, d: .32, h: 34, z: 8, r: 2, color: 'frame', shadow: false});
        picture(make('g', {transform: faceMatrix(0, -.16, 8 + 17)}, g), 23);
        pill(g, ...plus(P(-BASE, -BASE), -4, 26), '사진');
      },
    },

    // A computer: a large block with a chip and its name on top. tag: a short word on the pill just above it (what
    // it was asked to do); hidden: show '?' in gray instead. Leave tag out for a computer with no pill.
    computer: {
      footprint: HALF * 2 + 1.2,
      outlines: e => [boxOutline(e.x, e.y, HALF * 2, HALF * 2, size.computer.h)],
      draw(g, e) {
        const {top: [cx, cy]} = block(g, 0, 0, {w: HALF * 2, d: HALF * 2, h: size.computer.h, color: 'computer', r: 10});
        // The chip and the name sit level on the block, like a label on it (as on the reference site); only writing on
        // a surface (a key's digit, a board's rows) follows the grid.
        icon(g, cx, cy - 7, chip => {
          make('rect', {x: -9, y: -9, width: 18, height: 18, rx: 3, fill: '#f7fbff'}, chip);
          make('rect', {x: -4, y: -4, width: 8, height: 8, rx: 1.5, fill: '#bed4ef'}, chip);
          make('path', {d: 'M-4.5 -9V-13M0 -9V-13M4.5 -9V-13M-4.5 9V13M0 9V13M4.5 9V13M-9 -4.5H-13M-9 0H-13M-9 4.5H-13M9 -4.5H13M9 0H13M9 4.5H13'}, chip);
        });
        make('text', {x: cx, y: cy + 19, 'text-anchor': 'middle', 'font-size': 13.5, 'font-weight': 850, fill: INK}, g).textContent = '컴퓨터';
        // The pill has one colour in every step (gray while hidden), so colour carries one meaning.
        if (e.hidden || e.tag) pill(g, cx, P(-HALF, HALF, size.computer.h)[1] - 20, e.hidden ? '?' : e.tag, {tone: e.hidden ? 'gray' : 'amber'});
      },
    },

    // A monitor on a stand. result: the text it shows; photo: {scale, gray} shows the sample photo instead.
    // Shown content waits for the flowing value. A source screen sets revealOnArrival: false to keep its copy visible.
    // name: its name pill right of the stand's right corner ('화면'); a lone screen is named (guide 5.2).
    screen: {
      footprint: STAND * 2 + 1.4,
      outlines: e => [boxOutline(e.x, e.y + .5, STAND * 2, STAND * 2, 5), boxOutline(e.x, e.y, 5, .45, 40, 26)],
      draw(g, e) {
        block(g, 0, .5, {w: STAND * 2, d: STAND * 2, h: 5, color: 'stand', r: 4});
        block(g, 0, .5, {w: .5, d: .5, h: 24, z: 5, color: 'stand', r: 1, shadow: false});
        block(g, 0, 0, {w: 5, d: .45, h: 40, z: 26, color: 'screen', r: 4, shadow: false});
        const face = make('g', {transform: faceMatrix(0, -.225, 26 + 20)}, g);
        make('rect', {x: -30, y: -16, width: 60, height: 32, rx: 3, fill: 'url(#cg-glass)'}, face);
        make('path', {d: 'M-30 -16 H3 L-16 16 H-30 Z', fill: '#fff', opacity: .06}, face);
        const result = e.revealOnArrival === false ? face : Stage.result(face);
        if (e.photo) picture(result, 23 * e.photo.scale, {gray: e.photo.gray});
        else if (e.result !== undefined && e.result !== null) make('text', {x: 0, y: 9, 'text-anchor': 'middle', 'font-size': 24, 'font-weight': 850, fill: '#fff'}, result).textContent = e.result;
        if (e.name) pill(g, ...plus(P(STAND, .5 + STAND), 12, 2), e.name, {align: 'left'});
      },
    },

    // A name laid over the scene (a region's name in a recap step). at: [X, Y] on the screen, text, sub (a second
    // line), align: which edge of the pill sits on X ('left' | 'right' | 'center'), tone (default teal).
    label: {
      overlay: true,
      draw: (g, e) => pill(g, e.at[0], e.at[1], e.text, {tone: e.tone ?? 'teal', sub: e.sub, size: 14.5, align: e.align}),
    },

    // A sheet of paper standing right on the floor as a thin board along the grid's x axis, its writing on the front
    // face (guide 5.2). It holds a title, a header row and rows: plain lines or a
    // table (each row an array of cells, as many columns as the header). w: width in screen units (default 124);
    // dx: where the board stands along x from its floor point (screen units; -w / 2 puts the point at the board's right
    // end, w / 2 at its left end, so a line can leave from an end); name: its name under the foot, or beside it with
    // nameSide: 'left' | 'right' (when a line comes in from below); cols: relative column widths ([3, 2]: the first
    // column takes three fifths), equal when left out; edge: the first column flush left and the last flush right, this
    // many screen units in from the board's sides (centred when left out); reveal: what shows only when a flowing value arrives — a row
    // index for the whole row, or [row, column] for one cell; tab: a name given to the board itself, on a plate over the
    // left end of its top edge (tabTone: a pill tone, teal by default).
    sheet: {
      footprint: 5,
      outlines: e => sheetOutline(e, e.w ?? 124, sheetHeight(e), e.dx ?? 0),
      draw(g, e) {
        const w = e.w ?? 124, h = sheetHeight(e), dx = e.dx ?? 0, half = w / 2;
        const board = standingSheet(g, w, h, dx), {face, words} = board;
        let y = -h / 2;
        if (e.title) {
          faceText(board, words, 0, y + 20, e.title, 14, 800, INK);
          y += SHEET.title;
        }
        const columns = e.head?.length ?? (Array.isArray(e.rows?.[0]) ? e.rows[0].length : 1);
        const shares = e.cols?.length === columns ? e.cols : Array(columns).fill(1);
        const total = shares.reduce((a, b) => a + b, 0);
        const cellX = c => -half + w * (shares.slice(0, c).reduce((a, b) => a + b, 0) + shares[c] / 2) / total;
        // edge: the first column starts and the last column ends this far in from the board's sides (the rest stay
        // centred), so the words keep the same margin to both sides whatever their width.
        const edged = e.edge != null && columns > 1;
        const anchor = c => !edged ? 'middle' : c === 0 ? 'start' : c === columns - 1 ? 'end' : 'middle';
        const cellU = c => anchor(c) === 'start' ? -half + e.edge : anchor(c) === 'end' ? half - e.edge : cellX(c);
        const reveal = e.reveal ?? [];
        const hidden = (i, c) => reveal.includes(i) || reveal.some(r => Array.isArray(r) && r[0] === i && r[1] === c);
        if (e.head) {
          make('rect', {x: -half + 3, y: y + 3, width: w - 6, height: SHEET.head - 4, rx: 3, fill: '#fbe5bd'}, face);
          e.head.forEach((cell, c) => faceText(board, words, cellU(c), y + 19, cell, 13.5, 800, '#6d4a0c', anchor(c)));
          y += SHEET.head;
        }
        (e.rows ?? []).forEach((row, i) => {
          // Every other table row lies on a band across the whole face, centred on its words: a row's cells step down
          // with the board, and the band ties them into one line.
          if (i % 2 && Array.isArray(row)) make('rect', {x: -half, y: y + i * SHEET.row + 2, width: w, height: SHEET.row, fill: '#efe3cb', class: 'cg-band'}, face);
          [].concat(row).forEach((cell, c) => {
            const holder = hidden(i, c) ? Stage.result(words) : words;
            faceText(board, holder, Array.isArray(row) ? cellU(c) : 0, y + 18 + i * SHEET.row, cell, 14.5, 750, INK, Array.isArray(row) ? anchor(c) : 'middle');
          });
        });
        if (e.tab) sheetTag(g, w, h, dx, e.tab, e.tabTone);
        if (e.name) sheetName(g, e, w, dx);
      },
    },

    // A small card standing on the floor: one big value and a caption under it (a price tag, a rule, a count).
    // Same paper and edges as a sheet. w: width (default: the value's width with room, at least 96); dx, name and
    // nameSide as for a sheet; reveal: the value shows only when a flowing value arrives; tab, tabTone: a name given
    // to the card itself, on a plate over the left end of its top edge, as for a sheet. The caption is name-plate
    // size (13.5), so it stays 11.5px on the screen wherever the plates do.
    card: {
      footprint: 4,
      outlines: e => sheetOutline(e, cardWidth(e), 66, e.dx ?? 0),
      draw(g, e) {
        const w = cardWidth(e), dx = e.dx ?? 0;
        const board = standingSheet(g, w, 66, dx);
        const holder = e.reveal ? Stage.result(board.words) : board.words;
        faceText(board, holder, 0, e.caption ? 4 : 9, e.value ?? '', 24, 850, INK);
        if (e.caption) faceText(board, board.words, 0, 24, e.caption, 13.5, 700, '#5b6f66');
        if (e.tab) sheetTag(g, w, 66, dx, e.tab, e.tabTone);
        if (e.name) sheetName(g, e, w, dx);
      },
    },

    // A named floor zone that groups several of the same object (guide 5.1 개수: '웹 계층 · 서버 10대'). It lies flat
    // under everything; the objects in it are separate entities placed inside its area. w, d: its size in floor
    // units around (x, y); name: the zone's one name, beside its right corner. Lines pass over it.
    zone: {
      layer: -1e5,
      outlines: () => [],
      draw(g, e) {
        const w = e.w ?? 8, d = e.d ?? 6;
        const corners = [P(-w / 2, -d / 2), P(w / 2, -d / 2), P(w / 2, d / 2), P(-w / 2, d / 2)];
        make('polygon', {points: corners.map(c => c.map(n => n.toFixed(1)).join(',')).join(' '), fill: 'rgba(15, 118, 110, .06)',
          stroke: '#5b8f86', 'stroke-width': 1.6, 'stroke-dasharray': '7 5', 'stroke-linejoin': 'round', class: 'cg-zone'}, g);
        if (e.name) pill(g, ...plus(P(w / 2, 0), 14, 6), e.name, {align: 'left', tone: 'paper'});
      },
    },

    // A row of switches on a low board, along the floor's y axis: the first cell at the lower left, the last at the
    // upper right, in groups of four. Each switch stands on the back half of the board with its state on its top (1
    // green and framed when on, 0 gray when off); its place value is printed on the front half, in front of it.
    // bits: one character per cell, '1' on and '0' off ('00001001'; as many cells as characters, 16 at most);
    // places: true prints each cell's place value (1 at the right end, doubling to the left), an array prints those
    // values, false or left out prints a gray '?' (hidden); name: its name pill by the board's lower left end ('스위치
    // 줄' by default; false for none); sub, tone: the pill's second line and tone, for a recap step that names what the row
    // is ('바이트 · 비트 8개', teal), like a person's plate. Sizes, and where each cell stands (slot), are in Stage.objects.size.switches.
    // Its outline is two boxes, the board and the taller row of switches, so a line leaving the board's end starts at
    // the board (guide 7.2).
    switches: {
      footprint: 7,
      outlines: e => {
        const n = e.bits.length, K = SWITCH.key;
        return [boxOutline(e.x, e.y, SWITCH.w, SWITCH.length(n), SWITCH.h),
          boxOutline(e.x + K.x, e.y, K.w, SWITCH.slot(n - 1, n) - SWITCH.slot(0, n) + K.d, K.h, SWITCH.h)];
      },
      draw(g, e) {
        const n = e.bits.length, K = SWITCH.key, length = SWITCH.length(n);
        block(g, 0, 0, {w: SWITCH.w, d: length, h: SWITCH.h, color: 'frame', r: 6});
        // From the back (high y) to the front, so a nearer switch is drawn over a farther one.
        for (let i = n - 1; i >= 0; i--) {
          const y = SWITCH.slot(i, n), on = e.bits[i] === '1';
          block(g, K.x, y, {w: K.w, d: K.d, h: K.h, z: SWITCH.h, r: 4, color: on ? 'keyOn' : 'key', shadow: false});
          // The switch's state is printed on its top: 1 framed when on, 0 when off (guide 5.3: colour and a mark).
          const top = make('g', {transform: topMatrix(K.x, y, SWITCH.h + K.h)}, g);
          make('text', {x: 0, y: 7, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 850, fill: on ? Stage.tones.green[1] : Stage.tones.gray[1], 'data-answer': 'bit'}, top).textContent = on ? '1' : '0';
          if (on) make('rect', {x: -11, y: -11, width: 22, height: 22, rx: 4, fill: 'none', stroke: Stage.tones.green[1], 'stroke-width': 2, class: 'cg-mark'}, top);
          // The place value lies on the board in front of the switch: gray '?' while hidden.
          const place = e.places === true ? 2 ** (n - 1 - i) : Array.isArray(e.places) ? e.places[i] : '?';
          const print = make('g', {transform: topMatrix(SWITCH.print, y, SWITCH.h)}, g);
          make('text', {x: 0, y: 6, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 850, fill: e.places ? Stage.tones.amber[1] : Stage.tones.gray[1], 'data-answer': 'place'}, print).textContent = place;
        }
        const name = e.name ?? '스위치 줄';
        if (name) pill(g, ...plus(P(-SWITCH.w / 2, -length / 2), -6, e.sub ? 30 : 22), name, {align: 'right', sub: e.sub, tone: e.tone ?? 'paper'});
      },
    },

    // A numbered box: a cardboard box with its number printed on the lid (a value to look for, sort or count). value:
    // the number; state: 'idle' brown (not looked at yet), 'seen' orange (compared), 'found' green, 'out' gray (dropped
    // without a look, with a gray '✕ 버림' pill by its front corner), 'lost' red (dropped by mistake; flag: the words
    // of a red pill by its front corner, '84도 버려짐'); reveal: true shows the state only when a flowing value arrives
    // (brown until then); w: its width and depth in floor units (2.8), h: its height (24). The state never covers the
    // number (guide 5.3).
    box: {
      footprint: e => (e.w ?? size.box.w) + 1.2,
      outlines: e => { const w = e.w ?? size.box.w; return [boxOutline(e.x, e.y, w, w, e.h ?? size.box.h)]; },
      draw(g, e) {
        const w = e.w ?? size.box.w, h = e.h ?? size.box.h;
        const drawBox = (holder, state) => {
          block(holder, 0, 0, {w, d: w, h, color: BOX_FACE[state], r: 8});
          const lid = make('g', {transform: topMatrix(0, 0, h)}, holder);
          make('text', {x: 0, y: 8, 'text-anchor': 'middle', 'font-size': 24, 'font-weight': 850, fill: INK, 'data-answer': 'value'}, lid).textContent = String(e.value);
          if (state === 'out') pill(holder, ...plus(P(w / 2, -w / 2), 4, 20), '✕ 버림', {tone: 'gray', align: 'left'});
          if (state === 'lost' && e.flag) pill(holder, ...plus(P(w / 2, -w / 2), 10, 22), e.flag, {tone: 'red', align: 'left'});
        };
        const state = e.state ?? 'idle';
        if (!BOX_FACE[state]) throw new Error(`Stage.objects.box: no state "${state}". Use one of ${Object.keys(BOX_FACE).join(', ')}.`);
        if (!e.reveal) return drawBox(g, state);
        drawBox(g, 'idle');
        drawBox(Stage.result(g), state);
      },
    },

    // A tablet leaning on its stand, its screen facing the reader. name: its name pill right of the stand ('태블릿' by
    // default; false for none); picture: what its screen shows ('star'); tag: a pill over it (its state: '답 없음',
    // '와이파이 꺼짐', a response that came back), tagTone: the pill's tone (gray by default; green for a result);
    // reveal: 'picture', 'tag' or both in a list show only when a flowing value arrives. Its outline is the stand and
    // the panel, two boxes.
    tablet: {
      footprint: 5.6,
      outlines: e => [boxOutline(e.x, e.y, TABLET.stand.w, TABLET.stand.d, TABLET.z), boxOutline(e.x, e.y, TABLET.w, TABLET.d, TABLET.h, TABLET.z)],
      draw(g, e) {
        block(g, 0, 0, {w: TABLET.stand.w, d: TABLET.stand.d, h: TABLET.z, color: 'stand', r: 4});
        block(g, 0, 0, {w: TABLET.w, d: TABLET.d, h: TABLET.h, z: TABLET.z, color: 'screen', r: 5, shadow: false});
        const face = make('g', {transform: faceMatrix(0, -TABLET.d / 2, TABLET.z + TABLET.h / 2)}, g);
        make('rect', {x: -31, y: -15, width: 62, height: 30, rx: 3, fill: 'url(#cg-glass)'}, face);
        make('circle', {cx: 0, cy: -17.5, r: 1.3, fill: Stage.palette.stand[0][0]}, face);   // the camera dot on the bezel
        if (e.picture) showPicture(waits(e, 'picture') ? Stage.result(face) : face, e.picture, 11);
        const name = e.name ?? '태블릿';
        if (name) pill(g, ...plus(P(TABLET.w / 2, 1), 12, 4), name, {align: 'left'});
        if (e.tag) {
          const [tx, ty] = P(0, 0, TABLET.z + TABLET.h);
          pill(waits(e, 'tag') ? Stage.result(g) : g, tx, ty - 34, e.tag, {tone: e.tagTone ?? 'gray'});
        }
      },
    },

    // A router: a flat box with two antennas at the back and three lights on its front. name: its name pill left of
    // it ('공유기' by default; false for none). Its outline is the box and the two antennas.
    router: {
      footprint: 6.6,
      outlines: e => [boxOutline(e.x, e.y, ROUTER.w, ROUTER.d, ROUTER.h), ...[-1.7, 1.7].map(x => boxOutline(e.x + x, e.y + 1, .5, .5, ROUTER.antenna))],
      draw(g, e) {
        [-1.7, 1.7].forEach(x => block(g, x, 1, {w: .4, d: .4, h: 28, z: 13, color: 'stand', r: 2, shadow: false}));
        block(g, 0, 0, {w: ROUTER.w, d: ROUTER.d, h: ROUTER.h, color: 'router', r: 6});
        const front = make('g', {transform: faceMatrix(0, -ROUTER.d / 2, ROUTER.h / 2)}, g);
        [-14, 0, 14].forEach(u => make('circle', {cx: u, cy: 0, r: 3, fill: Stage.palette.lamp[0][1], stroke: INK, 'stroke-width': 1}, front));
        const name = e.name ?? '공유기';
        if (name) pill(g, ...plus(P(-ROUTER.w / 2, 0), -30, -10), name, {align: 'right'});
      },
    },

    // A printer: a box with a printed page rising from its top. page: what is printed on the page ('star'; leave it out
    // for no page); reveal: true shows the page only when a flowing value arrives; name: its name pill right of it
    // ('프린터' by default; false for none). Its outline is the box and, with a page, the page.
    printer: {
      footprint: 6,
      outlines: e => [boxOutline(e.x, e.y, PRINTER.w, PRINTER.d, PRINTER.h), ...(e.page ? [boxOutline(e.x, e.y + .6, 3.2, .3, PRINTER.page, PRINTER.h)] : [])],
      draw(g, e) {
        block(g, 0, 0, {w: PRINTER.w, d: PRINTER.d, h: PRINTER.h, color: 'printer', r: 6});
        if (e.page) {
          const holder = e.reveal ? Stage.result(g) : g;
          block(holder, 0, .6, {w: 3.2, d: .3, h: PRINTER.page, z: PRINTER.h, color: 'paper', r: 2, shadow: false});
          showPicture(make('g', {transform: faceMatrix(0, .45, PRINTER.h + PRINTER.page / 2)}, holder), e.page, 9);
        }
        const name = e.name ?? '프린터';
        if (name) pill(g, ...plus(P(PRINTER.w / 2, 1), 12, 4), name, {align: 'left'});
      },
    },
  };
})();
