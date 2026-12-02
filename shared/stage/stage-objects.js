// Objects shared by stage lessons (guide: docs/stage-lesson-guide.md, 7절). A lesson picks the ones it needs:
//   const {keyboard, computer, screen} = Stage.objects;
//   Stage.create({steps: lesson.steps, scene: sceneOf, types: {keyboard, computer, screen}});
// Every object a lesson uses is here; a lesson never draws its own (docs/stage-objects.md).
// One drawing per object, so the same thing looks the same in every lesson. Changing a shape here changes every
// lesson that uses it: say so before you do, and check those lessons again.
// What each object reads from its scene entry (besides type, x, y) is listed above it.
Stage.objects = (() => {
  const {P, plus, block, pill, faceMatrix, topMatrix, icon, boxOutline, make, INK, orderMark} = Stage;
  // Where cell i of a switch row of n cells stands along y, in floor units from the row's middle: 2.3 apart, with a
  // small gap between groups of four counted from the right (the 1 end), as bytes are written ('0000 1001').
  const switchSlot = (i, n = 8) => (i - (n - 1) / 2) * 2.3 + ((Math.ceil(n / 4) - 1) / 2 - Math.floor((n - 1 - i) / 4)) * .5;
  const LAYER_STEP = 126;
  // Sizes in floor units (heights in screen units), for lessons that place labels beside these objects.
  // switches: the board (w, h), a switch on it (key: x across the board, w, d, h), where the place values are printed
  // across the board (print), slot(i, n) as above and length(n), the board's length along y (from the first switch's
  // outer side to the last one's, and .6 more at each end).
  // keyboard: the board (w, d, h), the key pitch across (key, floor units per key unit) and between rows (row), a key's
  // height on the board (cap). person: step, how far apart two people stand along x or y so their name plates keep
  // clear of each other (a plate is 23 tall; 4 units put the next plate 28 higher on the screen).
  const size = {keyboard: {w: 10.9, d: 6.3, h: 6, key: 1.38, row: 1.45, cap: 5}, photo: {half: 2.1}, computer: {half: 2.3, h: 44}, screen: {stand: 1.1},
    person: {base: 1.8, h: 52, step: 4},
    switches: {w: 5.6, h: 10, key: {x: -1.4, w: 2.2, d: 2, h: 12}, print: 1.4, slot: switchSlot,
      length: (n = 8) => switchSlot(n - 1, n) - switchSlot(0, n) + 2 + 1.2},
    box: {w: 2.8, h: 24},
    // tablet: the slab (w floor units across, d thick, h screen units tall, its top lean floor units back) and the stand
    // behind it, which reaches the floor leg units behind the slab's foot.
    tablet: {w: 3.6, d: .32, h: 64, lean: 1.05, leg: 3},
    router: {w: 5, d: 3.4, h: 15, antenna: 41},
    // printer: the body (w, d, h), the paper tray leaning back from its top (feed: how high it rises) and the output
    // tray sticking out of its front (out: how far, floor units).
    printer: {w: 5.4, d: 3.8, h: 20, feed: 28, out: 1.7},
    // layer: a plate (w along x, d along y, h tall); step: the height from one layer of a stack to the next; z(i): the
    // height of the i-th layer from the bottom. On the screen a plate's top reaches 14 d (70) above its back corner, so
    // two stacked plates stand step - h - 70 = 32 apart (29 across their slanted edges): about 25 px in a stack of three
    // at a lesson's size (656 by 404), over the 20 px every two objects keep (check-measure gap_min). h holds two lines
    // at one corner 15 apart, 14 px on the screen, over the 12 px two line ends keep (Stage.vertical: enter .82,
    // leave .18).
    layer: {w: 8, d: 5, h: 24, step: LAYER_STEP, z: i => i * LAYER_STEP},
    // node: a disc of radius r floor units (42 by 21 on the screen), as low as a coin (h), so it reads as the circle of
    // a textbook graph and not as a cylinder (a database, a disk).
    node: {r: 1.06, h: 3},
    // A screen turned to face the reader: its glass (w, h), the frame round it, the height of the neck under it, and its
    // foot (half its depth, its height, the neck's width), all in screen units. The foot's width follows the frame's.
    facing: {w: 340, h: 190, bezel: 9, rim: 6, neck: 26, foot: {depth: 11, h: 5, neck: 10}}};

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
  const SHEET = {title: 30, row: 24, field: 27, pad: 10, depth: .5, cellPad: 10, edge: 3};
  // A table on a board along x leans with it: a word half a board to the right stands a quarter of the board lower, more
  // than a row (blind gate of 2026-12-02: the header '물' read as a row below '시간'). Upright the board keeps its lines,
  // so a table is laid out with each of its rows as a column: the header runs down the left column and each row of the
  // data stands in a column of its own, so the words that belong together stand one over the other, and a value's
  // header is level with it along the board (a table read across, as in a textbook's table of two quantities).
  const isTable = e => Array.isArray(e.rows?.[0]) || Boolean(e.head);
  function tableColumns(e) {
    const columns = [];
    if (e.head) columns.push({cells: e.head, head: true});
    (e.rows ?? []).forEach((row, i) => columns.push({cells: [].concat(row), record: i}));
    for (const c of columns) c.width = Math.max(...c.cells.map(t => Stage.textWidth(String(t), c.head ? 13.5 : 14.5, c.head ? 800 : 750))) + SHEET.cellPad * 2;
    return columns;
  }
  // The board's width and height: a table as wide as its columns (or w, when wider: the room left goes to the columns
  // evenly); lines w wide (124 by default).
  function sheetSize(e) {
    const top = e.title ? SHEET.title : 0;
    if (!isTable(e)) return {w: e.w ?? 124, h: top + (e.rows?.length ?? 0) * SHEET.row + SHEET.pad};
    const columns = tableColumns(e), fields = Math.max(...columns.map(c => c.cells.length));
    const need = columns.reduce((sum, c) => sum + c.width, 0) + SHEET.edge * 2;
    return {w: Math.max(e.w ?? 0, need), h: top + fields * SHEET.field + SHEET.pad, columns, fields, spare: Math.max(0, (e.w ?? 0) - need) / columns.length};
  }
  // One name for a board (guide 5.2: a title on it and a plate outside do not name it twice).
  function oneName(who, e, keys) {
    const given = keys.filter(k => e[k]);
    if (given.length > 1) throw new Error(`Stage.objects.${who}: ${given.join(' and ')} both name it (guide 5.2: name it once). Give it one of ${keys.join(', ')}.`);
  }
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
  // The keyboard's rows from the back: each key is [width in key units, the digit printed on it or none]. Every row
  // is 7.5 units across; the wider keys at the ends (backspace, tab, caps lock, the space bar's neighbours) stagger the
  // rows as on a real keyboard.
  const KEYROWS = [
    [[1, 1], [1, 2], [1, 3], [1, 4], [1, 5], [1, 6], [1.5]],
    [[1.5], [1], [1], [1], [1], [1], [1]],
    [[1.75], [1], [1], [1], [1], [1.75]],
    [[1.25], [1], [4], [1.25]],
  ];

  // The sample photo (two people in front of hills), centred on the origin, `height` screen units tall.
  function picture(parent, height, {gray = false} = {}) {
    const s = height / 56;
    const g = make('g', {transform: `translate(${(-48 * s).toFixed(2)} ${(-28 * s).toFixed(2)}) scale(${s.toFixed(4)})`, style: gray ? 'filter: grayscale(1)' : null, 'data-answer': 'picture'}, parent);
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
  Stage.palette.holder = [['#e4e8e6', '#d5dbd8'], ['#bcc4c0', '#a7b0ab']];   // a stand that holds a device (neutral gray, guide 5.2)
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
      make('polygon', {points, fill: Stage.palette.star[0][1], stroke: INK, 'stroke-width': 1.4, 'stroke-linejoin': 'round', 'data-answer': 'picture'}, parent);
    },
  };
  function showPicture(parent, kind, r) {
    if (!pictures[kind]) throw new Error(`Stage.objects: no picture "${kind}". Use one of ${Object.keys(pictures).join(', ')}.`);
    pictures[kind](parent, r);
  }
  // Which parts of an object wait for the flowing value (reveal: a part's name or a list of them).
  const waits = (e, part) => [].concat(e.reveal ?? []).includes(part);

  // ---- Icons --------------------------------------------------------------------------------------------------
  // Outline icons for the tops of objects made from one template (docs/stage-objects.md 2.1 T2, T3): drawn in a
  // 26-unit box centred on (0, 0), ink strokes with round ends, as Stage.icon draws them. A lesson names one (icon:
  // 'chip'); it never draws its own. The icon set is not chosen yet: icons are added here, with their licence, when
  // it is.
  const icons = {
    chip(g) {
      make('rect', {x: -9, y: -9, width: 18, height: 18, rx: 3, fill: '#f7fbff'}, g);
      make('rect', {x: -4, y: -4, width: 8, height: 8, rx: 1.5, fill: '#bed4ef'}, g);
      make('path', {d: 'M-4.5 -9V-13M0 -9V-13M4.5 -9V-13M-4.5 9V13M0 9V13M4.5 9V13M-9 -4.5H-13M-9 0H-13M-9 4.5H-13M9 -4.5H13M9 0H13M9 4.5H13'}, g);
    },
  };
  function iconOf(name, who) {
    if (!icons[name]) throw new Error(`Stage.objects.${who}: no icon "${name}". Use one of ${Object.keys(icons).join(', ')}.`);
    return icons[name];
  }

  // ---- Layer plates and graph nodes ---------------------------------------------------------------------------
  // One face colour per template, whatever the object is (T1): what it is shows in its icon and name, colour is
  // for state only (guide 5.3).
  Stage.palette.layer = [['#f3f5f8', '#e5e9ef'], ['#d3dae3', '#bfc8d3']];
  Stage.palette.node = [['#f6f7f9', '#e8ebf0'], ['#d6dce4', '#c2cad5']];
  const LAYER = size.layer, NODE = size.node;
  const inPolygon = ([px, py], polygon) => {
    let hit = false;
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
      const [xi, yi] = polygon[i], [xj, yj] = polygon[j];
      if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi) + xi) hit = !hit;
    }
    return hit;
  };
  // The node's silhouette on the screen around (0, 0): the far half of its top rim and the near half of its foot.
  const NODE_RX = NODE.r * 14 * Math.SQRT2, NODE_RY = NODE.r * 7 * Math.SQRT2;
  const discOutline = (X, Y) => Array.from({length: 18}, (_, i) => {
    const top = i < 9, a = Math.PI * (top ? 1 + i / 8 : (i - 9) / 8);
    return [X + NODE_RX * Math.cos(a), Y + NODE_RY * Math.sin(a) - (top ? NODE.h : 0)];
  });

  // ---- A plot on a screen turned to the reader ----------------------------------------------------------------
  // docs/stage-objects.md 2.1 T4, guide 3.1 좌표 평면: amounts (lengths, angles, heights, overlaps) are drawn face on,
  // on the glass of a screen turned to the reader, so axes and curves do not lean. Everything is in screen units on the
  // glass; every word is name-plate size (13.5), so it keeps 11.5px on the screen wherever the plates do.
  const FACING = size.facing;
  // Words and lines on the glass (Stage.GLASS, near black): light grey, the zero line a dimmer grey.
  const ON_GLASS = {ink: '#e2e6e9', zero: '#8a9399', title: '#f4f1ea'};
  // Series look different in shape and colour (and in grey): the first a solid line with round marks, the second a
  // dashed line with square marks, the third a dotted line with diamond marks. tone: the colour of a series' marks
  // and line, from the site's tones (guide 5.3) or 'sky', a colour with no meaning kept for telling series apart.
  const SERIES = [{tone: 'amber', dash: null, mark: 'round'}, {tone: 'sky', dash: '8 5', mark: 'square'}, {tone: 'violet', dash: '2 5', mark: 'diamond'}];
  const LINE = {amber: '#f5b83d', sky: '#b9e1fb', violet: '#c7a8f5', green: '#93d886', teal: '#7fd6c9', gray: '#b9c2be', red: '#f39a8a', paper: '#f4f1ea'};
  const MARK = {...Stage.tones, sky: ['#d9effd', '#174a66']};
  // Figure words carry no superscript or subscript letters (guide 3.1): write them out ('제곱미터', 'x 제곱').
  const SCRIPT = /[²³¹⁰-₟ᴬ-ᵪ]/;
  const plain = (text, where) => {
    const words = String(text);
    if (SCRIPT.test(words)) throw new Error(`Stage.objects.screen: "${words}" (${where}) has a superscript or subscript letter. Write it out in words.`);
    return words;
  };
  // A number as the figure writes it: no float noise, a real minus sign.
  const number = v => { const s = String(+(+v).toFixed(6)); return s.startsWith('-') ? '−' + s.slice(1) : s; };
  const axisName = a => a?.name ? (a.unit ? `${a.name} (${a.unit})` : a.name) : '';
  function ticksOf(a) {
    if (Array.isArray(a.ticks)) return a.ticks;
    const range = a.max - a.min;
    if (!(range > 0)) return [a.min];
    const raw = range / 4, base = 10 ** Math.floor(Math.log10(raw));
    const step = [1, 2, 2.5, 5, 10].map(k => k * base).find(s => range / s <= 5) ?? base * 10;
    const out = [];
    for (let v = Math.ceil(a.min / step - 1e-9) * step; v <= a.max + 1e-9; v += step) out.push(+v.toFixed(9));
    return out;
  }
  // What a tick says: labels as a function or a {value: words} map (then only those ticks are named), else the number.
  const tickWords = (a, v) => typeof a.labels === 'function' ? a.labels(v) : a.labels ? a.labels[v] : number(v);
  // A series' points [[x, y], …]: values (y at x.min, x.min + step, …), points, or fn sampled across the x axis.
  function seriesPoints(s, x) {
    if (s.points) return s.points;
    if (s.values) return s.values.map((y, i) => [x.min + i * (x.step ?? 1), y]);
    if (s.fn) {
      const from = s.from ?? x.min, to = s.to ?? x.max, n = s.samples ?? 64;
      return Array.from({length: n + 1}, (_, i) => { const v = from + (to - from) * i / n; return [v, s.fn(v)]; });
    }
    return [];
  }
  const valueAt = (s, points, v) => s.fn ? s.fn(v) : points.find(([px]) => Math.abs(px - v) < 1e-9)?.[1];
  // A line through screen points: straight, or smooth through every point (Catmull-Rom).
  function curve(pts, smooth) {
    let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const b = pts[i], c = pts[i + 1];
      if (!smooth) { d += ` L${c[0].toFixed(1)} ${c[1].toFixed(1)}`; continue; }
      const a = pts[Math.max(0, i - 1)], n = pts[Math.min(pts.length - 1, i + 2)];
      const c1 = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6], c2 = [c[0] - (n[0] - b[0]) / 6, c[1] - (n[1] - b[1]) / 6];
      d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`;
    }
    return d;
  }
  // A mark of a series at (X, Y): round, square or diamond, filled with the tone; words: the value written in it.
  // A mark with words grows to hold them; one without is 16 across, so a mark that is the answer keeps 14px on the
  // screen (guide 5.2). reach: how far it reaches up and down from Y.
  const markHalf = words => words ? Math.max(10.5, Stage.textWidth(words, 13.5, 800) / 2 + 3.5) : 8;
  const reach = (shape, words) => markHalf(words) * (shape === 'diamond' ? 1.35 : 1);
  function mark(g, X, Y, shape, tone, words) {
    const [fill, ink] = MARK[tone], half = markHalf(words), r = reach(shape, words);
    const style = {fill, stroke: INK, 'stroke-width': 1.4, 'data-answer': 'mark'};
    if (shape === 'square') make('rect', {x: (X - half).toFixed(1), y: (Y - half).toFixed(1), width: (half * 2).toFixed(1), height: (half * 2).toFixed(1), rx: words ? 3 : 1.5, ...style}, g);
    else if (shape === 'diamond') make('polygon', {points: [[X, Y - r], [X + r, Y], [X, Y + r], [X - r, Y]].map(p => p.map(n => n.toFixed(1)).join(',')).join(' '), ...style}, g);
    else make('circle', {cx: X.toFixed(1), cy: Y.toFixed(1), r: half.toFixed(1), ...style}, g);
    if (words) make('text', {x: X.toFixed(1), y: (Y + 4.7).toFixed(1), 'text-anchor': 'middle', 'font-size': 13.5, 'font-weight': 800, fill: ink}, g).textContent = words;
  }
  const words = (g, x, y, text, {anchor = 'middle', weight = 700, fill = ON_GLASS.ink} = {}) =>
    (make('text', {x: x.toFixed(1), y: y.toFixed(1), 'text-anchor': anchor, 'font-size': 13.5, 'font-weight': weight, fill}, g).textContent = text);

  // The plot on the glass (gx, gy, gw, gh). spec: {title, titleTone, x, y, series, gaps, reveal} (see the screen).
  function plot(face, spec, gx, gy, gw, gh) {
    const x = {min: 0, max: 10, ...spec.x}, y = {min: 0, max: 10, ...spec.y};
    const series = (spec.series ?? []).map((s, i) => ({...SERIES[i % SERIES.length], ...s, index: i}));
    for (const s of series) if (!LINE[s.tone]) throw new Error(`Stage.objects.screen: no tone "${s.tone}" for a series. Use one of ${Object.keys(LINE).join(', ')}.`);
    const named = series.filter(s => s.name);
    const PAD = 10, ROW = 22;
    const xTicks = x.ticks === false ? [] : ticksOf(x), yTicks = y.ticks === false ? [] : ticksOf(y);
    const xWords = xTicks.map(v => tickWords(x, v)), yWords = yTicks.map(v => tickWords(y, v));
    const xName = plain(axisName(x), 'x axis'), yName = plain(axisName(y), 'y axis');
    [...xWords, ...yWords].forEach(t => t != null && plain(t, 'tick'));
    const gaps = spec.gaps ?? [];
    // Rows from the top: the title and the series' names, the y axis's name; from the bottom: the x ticks' words, and
    // under them a row for the gaps along x (never the ticks' row: words there read as a place on the axis, as
    // '0.001초' did in the blind gate of 2026-12-02). Columns: the y ticks' words on the left, the x axis's name on the
    // right.
    let top = gy + PAD;
    const head = spec.title || named.length;
    if (head) top += ROW;
    if (yName) top += ROW - 2;
    const yWidth = Math.max(0, ...yWords.filter(t => t != null).map(t => Stage.textWidth(t, 13.5, 700)));
    const left = gx + PAD + (yWidth ? yWidth + 9 : 0) + 2;
    const right = gx + gw - PAD - (xName ? Stage.textWidth(xName, 13.5, 700) + 10 : 0);
    const bars = series.filter(s => s.kind === 'bar');
    const step = x.step ?? 1;
    // Bars stand in slots, so the axis runs half a slot past the first and last.
    const [x0, x1] = bars.length ? [x.min - step / 2, x.max + step / 2] : [x.min, x.max];
    const X = v => left + 6 + (v - x0) / ((x1 - x0) || 1) * (right - left - 12);
    const labelled = xWords.some(t => t != null);
    const gapRow = gaps.some(gap => (gap.axis ?? 'x') === 'x');
    let bottom = gy + gh - PAD;
    if (gapRow) bottom -= 34;
    if (labelled) bottom -= 21;
    const plotTop = top + 8;
    const Y = v => bottom - (v - y.min) / ((y.max - y.min) || 1) * (bottom - plotTop);
    const g = make('g', {class: 'cg-solid cg-plot'}, face);
    // Axes, the zero line, ticks and their words.
    make('path', {d: `M${left} ${plotTop}V${bottom}H${right}`, fill: 'none', stroke: ON_GLASS.ink, 'stroke-width': 1.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'}, g);
    if (y.min < 0 && y.max > 0 && y.zero !== false) make('path', {d: `M${left} ${Y(0).toFixed(1)}H${right}`, fill: 'none', stroke: ON_GLASS.zero, 'stroke-width': 1.2, 'stroke-dasharray': '4 4'}, g);
    yTicks.forEach((v, i) => {
      make('path', {d: `M${left - 5} ${Y(v).toFixed(1)}H${left}`, fill: 'none', stroke: ON_GLASS.ink, 'stroke-width': 1.4}, g);
      if (yWords[i] != null) words(g, left - 8, Y(v) + 4.7, yWords[i], {anchor: 'end'});
    });
    xTicks.forEach((v, i) => {
      make('path', {d: `M${X(v).toFixed(1)} ${bottom}V${bottom + 5}`, fill: 'none', stroke: ON_GLASS.ink, 'stroke-width': 1.4}, g);
      if (xWords[i] != null) words(g, X(v), bottom + 19, xWords[i]);
    });
    if (yName) words(g, gx + PAD, top - 7, yName, {anchor: 'start', weight: 750});
    if (xName) words(g, right + 10, bottom + 4.7, xName, {anchor: 'start', weight: 750});
    // The title top left (docs/stage-objects.md: a plot's name is on the glass, top left); the series' names top right.
    if (spec.title) {
      const title = plain(spec.title, 'title');
      if (spec.titleTone) pill(g, gx + PAD, gy + PAD + 10, title, {tone: spec.titleTone, align: 'left'});
      else words(g, gx + PAD, gy + PAD + 15, title, {anchor: 'start', weight: 800, fill: ON_GLASS.title});
    }
    let legend = gx + gw - PAD;
    for (const s of [...named].reverse()) {
      const name = plain(s.name, 'series'), wide = Stage.textWidth(name, 13.5, 700);
      words(g, legend, gy + PAD + 15, name, {anchor: 'end'});
      legend -= wide + 8;
      const ly = gy + PAD + 10;
      make('path', {d: `M${(legend - 26).toFixed(1)} ${ly}H${legend.toFixed(1)}`, fill: 'none', stroke: LINE[s.tone], 'stroke-width': 2.4, 'stroke-dasharray': s.kind === 'bar' ? null : s.dash, 'stroke-linecap': 'round'}, g);
      mark(g, legend - 13, ly, s.mark, s.tone);
      legend -= 26 + 14;
    }
    // Each series, in its own group (in Stage.result when it waits for the flowing value).
    const holderOf = item => item.reveal || spec.reveal ? Stage.result(g) : g;
    const base = y.min <= 0 && y.max >= 0 ? 0 : y.min;
    for (const s of series) {
      const points = seriesPoints(s, x), holder = holderOf(s), stroke = LINE[s.tone];
      if (s.kind === 'bar') {
        const width = (X(x.min + step) - X(x.min)) * .72 / bars.length, k = bars.indexOf(s);
        points.forEach(([v, h]) => {
          const bx = X(v) - width * bars.length / 2 + width * k, barTop = Math.min(Y(h), Y(base)), height = Math.abs(Y(h) - Y(base));
          make('rect', {x: bx.toFixed(1), y: barTop.toFixed(1), width: width.toFixed(1), height: height.toFixed(1), rx: 2, fill: stroke, stroke: INK, 'stroke-width': 1.2, 'data-answer': 'bar'}, holder);
          if (s.label) words(holder, bx + width / 2, barTop - 6, plain(number(h), 'bar'), {weight: 800, fill: stroke});
        });
        continue;
      }
      const screen = points.map(([v, h]) => [X(v), Y(h)]);
      if (s.kind !== 'dots' && screen.length > 1) make('path', {d: curve(screen, s.kind === 'smooth'), fill: 'none', stroke, 'stroke-width': 2.4, 'stroke-dasharray': s.dash, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'}, holder);
      const marks = s.marks === true || (s.kind === 'dots' && s.marks == null) ? points.map(([v]) => v) : s.marks ?? [];
      marks.forEach((v, i) => {
        const h = valueAt(s, points, v);
        if (h == null) throw new Error(`Stage.objects.screen: the series "${s.name ?? s.index}" has no point at x = ${v}.`);
        const mx = X(v), my = Y(h), said = s.label ? plain(number(h), 'mark') : null, out = reach(s.mark, said);
        // Dashed drops from the mark to the x axis and to the y axis, stopping at the mark's edge.
        const drop = s.drop === true ? 'x' : s.drop;
        const dash = {fill: 'none', stroke, 'stroke-width': 1.3, 'stroke-dasharray': '3 3'};
        if ((drop === 'x' || drop === 'both') && Math.abs(bottom - my) > out) make('path', {d: `M${mx.toFixed(1)} ${bottom}V${(my + (my < bottom ? out : -out)).toFixed(1)}`, ...dash}, holder);
        if ((drop === 'y' || drop === 'both') && mx - left > out) make('path', {d: `M${left} ${my.toFixed(1)}H${(mx - out).toFixed(1)}`, ...dash}, holder);
        mark(holder, mx, my, s.mark, s.tone, said);
        // Order numbers (1, 2, 3) above the marks, the stage's one mark for order: only when the axis does not
        // already show the order.
        if (s.order) orderMark(holder, mx, my - out - 15, i + 1);
      });
    }
    // Gaps: a bracket between two places on an axis, with its words (along x under the ticks' words, along y beside
    // x = at). Along x the bracket stands in its own row with its words right under it, and faint lines join its ends
    // to the axis where no tick's words stand in the way, like the lines of a measurement on a drawing.
    for (const gap of gaps) {
      const holder = holderOf(gap), color = LINE[gap.tone ?? 'amber'], said = plain(gap.text ?? '', 'gap');
      const line = {fill: 'none', stroke: color, 'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'};
      if ((gap.axis ?? 'x') === 'x') {
        const at = bottom + (labelled ? 21 : 0) + 10, a = X(gap.from), b = X(gap.to);
        for (const [v, end] of [[gap.from, a], [gap.to, b]]) {
          const named = xTicks.some((t, i) => xWords[i] != null && Math.abs(t - v) < 1e-9);
          if (!named && at - 4 - (bottom + 6) > 2) make('path', {d: `M${end.toFixed(1)} ${bottom + 6}V${at - 4}`, fill: 'none', stroke: color, 'stroke-width': 1.2, 'stroke-dasharray': '2 3', opacity: .8}, holder);
        }
        make('path', {d: `M${a.toFixed(1)} ${at - 4}V${at}H${b.toFixed(1)}V${at - 4}`, ...line}, holder);
        if (said) words(holder, (a + b) / 2, at + 16, said, {weight: 800, fill: color});
      } else {
        const bx = X(gap.at ?? x.max) + 10, a = Y(gap.from), b = Y(gap.to);
        make('path', {d: `M${bx - 4} ${a.toFixed(1)}H${bx}V${b.toFixed(1)}H${bx - 4}`, ...line}, holder);
        if (said) words(holder, bx + 6, (a + b) / 2 + 4.7, said, {anchor: 'start', weight: 800, fill: color});
      }
    }
    return g;
  }

  // The screen turned to the reader: the shared screen's parts in its materials, a flat foot, a thin neck and the
  // frame, its glass a level rectangle. It stands along the floor's diagonal, so its front face and the tops of its
  // foot and frame are rectangles on the screen, and nothing on it leans. The foot is a low plate under the neck, as on
  // the shared screen and on a real monitor: a taller box there read as a separate machine (a speaker, a recorder) in
  // the blind gate of 2026-12-02, and a line reaching it as sound coming out of it.
  function facingSize(e) {
    const w = e.w ?? FACING.w, h = e.h ?? FACING.h, W = w + FACING.bezel * 2;
    // The foot is about a third of the frame's width, as a monitor's foot is.
    const foot = Math.round(Math.min(130, Math.max(60, W * .3)) / 2);
    return {w, h, W, H: h + FACING.bezel * 2, top: -FACING.neck - h - FACING.bezel * 2, foot};
  }
  function facingOutlines(e) {
    const [X, Y] = P(e.x, e.y), {W, top, foot} = facingSize(e), F = FACING.foot;
    const rect = (l, t, r, b) => [[X + l, Y + t], [X + r, Y + t], [X + r, Y + b], [X + l, Y + b]];
    return [rect(-foot, -F.depth - F.h, foot, F.depth), rect(-F.neck / 2, -FACING.neck - 2, F.neck / 2, -F.h), rect(-W / 2, top - FACING.rim, W / 2, -FACING.neck)];
  }
  function facingScreen(g, e) {
    const {w, h, W, H, top, foot} = facingSize(e), F = FACING.foot, rim = FACING.rim;
    make('rect', {x: -foot - 2, y: -F.depth + 3, width: foot * 2 + 4, height: F.depth * 2, rx: 10, fill: '#3d5248', opacity: .22, filter: 'url(#cg-shadow)'}, g);
    // The stand, in the stand colour of the shared screen: the foot (its top and its front edge), then the neck on it.
    const stand = make('g', {class: 'cg-solid'}, g);
    make('rect', {x: -foot, y: -F.depth - F.h, width: foot * 2, height: F.depth * 2 + F.h, rx: 8, fill: 'url(#cg-stand-side)', class: 'cg-outline'}, stand);
    make('rect', {x: -foot + .9, y: -F.depth - F.h + .9, width: foot * 2 - 1.8, height: F.depth * 2 - 1.8, rx: 7, fill: 'url(#cg-stand-top)'}, stand);
    make('path', {d: `M${-foot + 6} ${F.depth - F.h + .4}H${foot - 6}`, fill: 'none', stroke: '#fff', 'stroke-opacity': .5, 'stroke-width': 1.2, 'stroke-linecap': 'round'}, stand);
    make('rect', {x: -foot, y: -F.depth - F.h, width: foot * 2, height: F.depth * 2 + F.h, rx: 8, fill: 'none', stroke: INK, 'stroke-width': 1.8}, stand);
    make('rect', {x: -F.neck / 2, y: -FACING.neck - 2, width: F.neck, height: FACING.neck - F.h + 2, rx: 2, fill: 'url(#cg-stand-side)', stroke: INK, 'stroke-width': 1.6, class: 'cg-outline'}, stand);
    // The frame: its top (a light band) and its front, in the screen colour; the glass inside the bezel.
    const frame = make('g', {class: 'cg-solid'}, g);
    make('rect', {x: -W / 2, y: top - rim, width: W, height: H + rim, rx: 8, fill: 'url(#cg-screen-side)', class: 'cg-outline'}, frame);
    make('rect', {x: -W / 2 + 1, y: top - rim + 1, width: W - 2, height: rim + 4, rx: 6, fill: 'url(#cg-screen-top)'}, frame);
    make('path', {d: `M${-W / 2 + 6} ${top + .8}H${W / 2 - 6}`, fill: 'none', stroke: '#fff', 'stroke-opacity': .35, 'stroke-width': 1.2}, frame);
    make('rect', {x: -W / 2, y: top - rim, width: W, height: H + rim, rx: 8, fill: 'none', stroke: INK, 'stroke-width': 1.8}, frame);
    const gx = -w / 2, gy = top + FACING.bezel;
    const face = make('g', {class: 'cg-face'}, g);
    make('rect', {x: gx, y: gy, width: w, height: h, rx: 4, fill: 'url(#cg-glass)', class: 'cg-face-area'}, face);
    if (e.plot) plot(face, e.plot, gx, gy, w, h);
    else if (e.result !== undefined && e.result !== null) {
      const holder = e.revealOnArrival === false ? face : Stage.result(face);
      make('text', {x: 0, y: gy + h / 2 + 11, 'text-anchor': 'middle', 'font-size': 32, 'font-weight': 850, fill: '#fff'}, holder).textContent = plain(e.result, 'result');
    }
    // Its name beside the foot, as on the shared screen (not on the glass: the glass holds the plot's own name).
    if (e.name) {
      if (e.nameSide === 'left') pill(g, -foot - 12, -3, e.name, {align: 'right'});
      else pill(g, foot + 12, -3, e.name, {align: 'left'});
    }
  }

  return {
    size, picture, personColors, randomPersonColor, pickPersonColors, icons,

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

    // A keyboard: a wide board with four rows of keys, the number keys 1–6 at the back, two rows of letter keys and a
    // long space bar at the front, the rows staggered by their wider end keys as on a real keyboard (blind gate of
    // 2026-12-02: two rows of three read as a keypad or a die). typed: the numbers typed (their keys are green and
    // framed, the same height as the rest). The name plate stands off the front edge, clear of the board.
    keyboard: {
      footprint: KEYBOARD.w + 1,
      outlines: e => [boxOutline(e.x, e.y, KEYBOARD.w, KEYBOARD.d, KEYBOARD.h + KEYBOARD.cap)],
      draw(g, e) {
        block(g, 0, 0, {w: KEYBOARD.w, d: KEYBOARD.d, h: KEYBOARD.h, color: 'base', r: 7});
        const across = KEYROWS[0].reduce((sum, [u]) => sum + u, 0) * KEYBOARD.key;
        // From the back row to the front, and left to right, so a nearer key is drawn over a farther one.
        KEYROWS.forEach((row, r) => {
          const ky = (1.5 - r) * KEYBOARD.row;
          let left = -across / 2;
          for (const [u, number] of row) {
            const kx = left + u * KEYBOARD.key / 2;
            left += u * KEYBOARD.key;
            const typed = number != null && (e.typed ?? []).includes(number);
            block(g, kx, ky, {w: u * KEYBOARD.key - .2, d: KEYBOARD.row - .2, h: KEYBOARD.cap, z: KEYBOARD.h, r: 4, color: typed ? 'keyOn' : 'key', shadow: false});
            if (number == null) continue;
            // The digit is printed on the key's top face, so it lies flat on the grid with the key.
            const cap = make('g', {transform: topMatrix(kx, ky, KEYBOARD.h + KEYBOARD.cap)}, g);
            make('text', {x: 0, y: 5, 'text-anchor': 'middle', 'font-size': 14.5, 'font-weight': 850, fill: typed ? '#24521c' : '#6b7a74', 'data-answer': 'key'}, cap).textContent = number;
            // A pressed key is green and framed (a ring on its top face around the digit): the state reads without colour
            // too (guide 5.3). A ring, not an underline: on a top face 'under' runs aslant and a bar reads as a digit.
            if (typed) make('rect', {x: -7.5, y: -7.6, width: 15, height: 15, rx: 3.5, fill: 'none', stroke: '#24521c', 'stroke-width': 1.8, class: 'cg-mark'}, cap);
          }
        });
        // The name plate right of the middle of the front edge, below it, its corner clear of the edge.
        pill(g, ...plus(P(-KEYBOARD.w * .12, -KEYBOARD.d / 2), -6, 20), '키보드', {align: 'right'});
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
        icon(g, cx, cy - 7, icons.chip);
        make('text', {x: cx, y: cy + 19, 'text-anchor': 'middle', 'font-size': 13.5, 'font-weight': 850, fill: INK}, g).textContent = '컴퓨터';
        // The pill has one colour in every step (gray while hidden), so colour carries one meaning.
        if (e.hidden || e.tag) pill(g, cx, P(-HALF, HALF, size.computer.h)[1] - 20, e.hidden ? '?' : e.tag, {tone: e.hidden ? 'gray' : 'amber'});
      },
    },

    // A monitor on a stand. result: the text it shows; photo: {scale, gray} shows the sample photo instead.
    // Shown content waits for the flowing value. A source screen sets revealOnArrival: false to keep its copy visible.
    // name: its name pill right of the stand's right corner ('화면'); a lone screen is named (guide 5.2).
    // facing: 'viewer' turns it to face the reader (docs/stage-objects.md 2.1 T4, guide 3.1 좌표 평면): the same flat
    // foot, thin neck and frame, a level glass w by h (screen units, 340 by 190), and on it a plot drawn face on, or
    // result in big words. Its name is beside its foot (nameSide: 'left' for the other side). A screen is where a flow
    // arrives: values come to it, its lines meet its foot from the front (the -y or +x side; behind it a line would
    // pass under the glass).
    // plot: {title, titleTone, x, y, series, gaps, reveal}
    //   title: the plot's name, top left on the glass (a level word; titleTone puts it on a pill of that tone).
    //   x, y: the axes, {name, unit, min, max, ticks, labels, step, zero}: name and unit are written 'name (unit)';
    //     ticks: the values with a tick (a list; false for none; a few round values when left out); labels: what the
    //     ticks say, a function of the value or a {value: words} map (only those ticks are named); step: the x
    //     distance between a series' values (1); zero: false hides the dashed zero line drawn when 0 is inside y.
    //   series: up to three, told apart by line, mark shape and colour: [{name, values | points | fn, kind, marks,
    //     label, drop, order, tone, reveal}]. values: y at x.min, x.min + step, …; points: [[x, y], …]; fn: x => y
    //     (with from, to, samples); kind: 'line' (straight, the default), 'smooth', 'bar' (bars in slots, side by side
    //     for two bar series), 'dots' (marks only); marks: the x values that get a mark, or true for every point;
    //     label: write each mark's value in it (or each bar's over it); drop: 'x' (or true), 'y' or 'both', a dashed
    //     line from each mark to that axis; order: number the marks 1, 2, 3 in the order given (only when the axis
    //     does not show the order); tone: its colour; name: its name, top right with a sample of its line and mark.
    //   gaps: brackets with words: {from, to, text} in a row of their own under the x ticks' words, the words right
    //     under the bracket (say what it is: '간격 0.001초'), or {axis: 'y', from, to, at, text} beside x = at; tone
    //     (amber).
    //   reveal: true on the plot, a series or a gap makes it wait for the flowing value (Stage.result).
    // No word in a plot has a superscript or subscript letter: the screen stops with an error naming it.
    screen: {
      footprint: e => e.facing === 'viewer' ? 4.6 : STAND * 2 + 1.4,
      outlines: e => e.facing === 'viewer' ? facingOutlines(e) : [boxOutline(e.x, e.y + .5, STAND * 2, STAND * 2, 5), boxOutline(e.x, e.y, 5, .45, 40, 26)],
      draw(g, e) {
        if (e.facing === 'viewer') return facingScreen(g, e);
        if (e.facing) throw new Error(`Stage.objects.screen: no facing "${e.facing}". Use 'viewer', or leave it out.`);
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
    // face (guide 5.2). It holds a title or plain lines (rows of words, centred, w wide: 124 by default), or a table:
    // head and rows (each row an array of cells), drawn with each row standing as a column (header column on the
    // left, see tableColumns), as wide as its words need or w if wider. dx: where the board stands along x from its
    // floor point (screen units; -w / 2 puts the point at the board's right end, w / 2 at its left end, so a line can
    // leave from an end); reveal: what shows only when a flowing value arrives — a row index for the whole row (a
    // table's column), or [row, cell] for one cell. Its one name (guide 5.2; two stop with an error): tab, on a plate
    // over the left end of its top edge (tabTone: a pill tone, teal by default; the place of a standing object's name,
    // docs/stage-objects.md 2.1 T3), name, under the foot or beside it with nameSide: 'left' | 'right' (when a line
    // comes in from below), or title, its first line.
    sheet: {
      footprint: 5,
      outlines: e => { const {w, h} = sheetSize(e); return sheetOutline(e, w, h, e.dx ?? 0); },
      draw(g, e) {
        oneName('sheet', e, ['title', 'tab', 'name']);
        for (const gone of ['cols', 'edge']) if (e[gone] != null) throw new Error(`Stage.objects.sheet: no ${gone} any more. A table sizes its columns by their words; give w for a wider board.`);
        const {w, h, columns, fields, spare} = sheetSize(e), dx = e.dx ?? 0, half = w / 2;
        const board = standingSheet(g, w, h, dx), {face, words} = board;
        let y = -h / 2;
        if (e.title) {
          faceText(board, words, 0, y + 20, e.title, 14, 800, INK);
          y += SHEET.title;
        }
        const reveal = e.reveal ?? [];
        const hidden = (i, c) => reveal.includes(i) || reveal.some(r => Array.isArray(r) && r[0] === i && r[1] === c);
        if (!isTable(e)) {
          (e.rows ?? []).forEach((line, i) => faceText(board, hidden(i, 0) ? Stage.result(words) : words, 0, y + 18 + i * SHEET.row, line, 14.5, 750, INK));
        } else {
          const body = fields * SHEET.field;
          // Under the words: the header column's fill, every other data column on a band (it ties a row of the data,
          // one word over the other), and a rule between the rows of the table across the data.
          let left = -half + SHEET.edge;
          const placed = columns.map(c => { const width = c.width + spare, at = {...c, left, width}; left += width; return at; });
          for (const c of placed) {
            if (c.head) make('rect', {x: c.left, y: y + 3, width: c.width, height: body - 2, rx: 3, fill: '#fbe5bd'}, face);
            else if (c.record % 2) make('rect', {x: c.left, y: y + 1, width: c.width, height: body + 2, fill: '#efe3cb', class: 'cg-band'}, face);
          }
          const data = placed.find(c => !c.head)?.left ?? -half;
          for (let k = 1; k < fields; k++) make('rect', {x: data, y: y + 1.5 + k * SHEET.field - .6, width: half - data, height: 1.2, fill: '#dccbaa', class: 'cg-band'}, face);
          for (const c of placed) c.cells.forEach((cell, k) => {
            const holder = !c.head && hidden(c.record, k) ? Stage.result(words) : words;
            faceText(board, holder, c.left + c.width / 2, y + 1.5 + k * SHEET.field + 18.5, cell, c.head ? 13.5 : 14.5, c.head ? 800 : 750, c.head ? '#6d4a0c' : INK);
          });
        }
        if (e.tab) sheetTag(g, w, h, dx, e.tab, e.tabTone);
        if (e.name) sheetName(g, e, w, dx);
      },
    },

    // A small card standing on the floor: one big value and a caption under it (a price tag, a rule, a count).
    // Same paper and edges as a sheet. w: width (default: the value's width with room, at least 96); dx, name and
    // nameSide as for a sheet; reveal: the value shows only when a flowing value arrives; tab, tabTone: a name given
    // to the card itself, on a plate over the left end of its top edge, as for a sheet (tab or name, not both). The caption is name-plate
    // size (13.5), so it stays 11.5px on the screen wherever the plates do.
    card: {
      footprint: 4,
      outlines: e => sheetOutline(e, cardWidth(e), 66, e.dx ?? 0),
      draw(g, e) {
        oneName('card', e, ['tab', 'name']);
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

    // A tablet: a thin slab standing upright (taller than wide, as a tablet is held), leaning back on a stand behind it,
    // with an even round bezel, the camera dot at the top and a round button at the bottom (blind gate of 2026-12-02:
    // a wide panel on a long foot read as a monitor or a sign). It has no neck and no foot, unlike the screen. name:
    // its name pill right of its foot ('태블릿' by default; false for none); picture: what its screen shows ('star');
    // tag: a pill over it (its state: '답 없음', '와이파이 꺼짐', a response that came back), tagTone: the pill's tone (gray
    // by default; green for a result); reveal: 'picture', 'tag' or both in a list show only when a flowing value
    // arrives. Its outline is the slab and the stand, two boxes.
    tablet: {
      footprint: 5,
      outlines: e => [boxOutline(e.x, e.y + TABLET.lean / 2, TABLET.w, TABLET.d + TABLET.lean, TABLET.h),
        boxOutline(e.x + TABLET.w / 2 - .35, e.y + TABLET.leg / 2, .3, TABLET.leg, TABLET.h * .6)],
      draw(g, e) {
        const W = TABLET.w * 14, H = TABLET.h, lean = TABLET.lean / H;
        // The slab's plane: u across (along x), v down it (it leans back lean units over its height), in screen units,
        // (0, 0) at the middle of its foot. Its back is d behind.
        const plane = (dy = 0) => { const [ox, oy] = P(0, dy, 0); return `matrix(1 .5 ${(-14 * lean).toFixed(3)} ${(1 + 7 * lean).toFixed(3)} ${ox.toFixed(1)} ${oy.toFixed(1)})`; };
        make('ellipse', {cx: (14 * TABLET.leg / 2).toFixed(1), cy: (-7 * TABLET.leg / 2 + 3).toFixed(1), rx: W / 2 + 14, ry: 12, fill: '#3d5248', opacity: .2, filter: 'url(#cg-shadow)'}, g);
        // The stand behind it: a wedge in a plane along y near its right side, from the slab's back down to the floor
        // behind it, as a tablet stand or a folded case holds one.
        const sx = TABLET.w / 2 - .35, top = .6;
        const wedge = [P(sx, TABLET.d + TABLET.lean * top, H * top), P(sx, TABLET.leg, 0), P(sx, TABLET.d + .05, 0)];
        make('polygon', {points: wedge.map(c => c.map(n => n.toFixed(1)).join(',')).join(' '), fill: 'url(#cg-holder-side)', stroke: INK, 'stroke-width': 1.6, 'stroke-linejoin': 'round', class: 'cg-solid'}, g);
        // The slab: its edge (the back, stepped forward to the front so the sides read as a thin edge), then its front.
        const slab = make('g', {class: 'cg-solid'}, g);
        const body = {x: -W / 2, y: -H, width: W, height: H, rx: 8};
        for (let k = 4; k >= 1; k--) make('rect', {...body, fill: 'url(#cg-stand-side)', stroke: INK, 'stroke-width': 1.8, transform: plane(TABLET.d * k / 4)}, slab);
        const front = make('g', {transform: plane()}, slab);
        make('rect', {...body, fill: 'url(#cg-screen-side)', stroke: INK, 'stroke-width': 1.8, class: 'cg-outline'}, front);
        const face = make('g', {transform: plane(), class: 'cg-face'}, g);
        const glass = {x: -W / 2 + 5, y: -H + 7.5, width: W - 10, height: H - 17};
        make('rect', {...glass, rx: 3, fill: 'url(#cg-glass)', class: 'cg-face-area'}, face);
        make('circle', {cx: 0, cy: -H + 3.8, r: 1.4, fill: Stage.palette.stand[0][0]}, face);   // the camera dot
        make('circle', {cx: 0, cy: -4.8, r: 2.6, fill: 'none', stroke: Stage.palette.stand[0][0], 'stroke-width': 1.2}, face);   // the button
        if (e.picture) {
          const at = make('g', {transform: `translate(0 ${(glass.y + glass.height / 2).toFixed(1)})`}, waits(e, 'picture') ? Stage.result(face) : face);
          showPicture(at, e.picture, 12);
        }
        const name = e.name ?? '태블릿';
        if (name) pill(g, ...plus(P(TABLET.w / 2, 0), 14, 9), name, {align: 'left'});
        if (e.tag) {
          const [tx, ty] = P(0, TABLET.lean, H);
          pill(waits(e, 'tag') ? Stage.result(g) : g, tx, ty - 34, e.tag, {tone: e.tagTone ?? 'gray'});
        }
      },
    },

    // A router: a flat box with two antennas at the back and three lights on its front. name: its name pill left of
    // it ('라우터' by default, the name in docs/glossary.md; false for none). Its outline is the box and the two antennas.
    router: {
      footprint: 6.6,
      outlines: e => [boxOutline(e.x, e.y, ROUTER.w, ROUTER.d, ROUTER.h), ...[-1.7, 1.7].map(x => boxOutline(e.x + x, e.y + 1, .5, .5, ROUTER.antenna))],
      draw(g, e) {
        [-1.7, 1.7].forEach(x => block(g, x, 1, {w: .4, d: .4, h: 28, z: 13, color: 'stand', r: 2, shadow: false}));
        block(g, 0, 0, {w: ROUTER.w, d: ROUTER.d, h: ROUTER.h, color: 'router', r: 6});
        const front = make('g', {transform: faceMatrix(0, -ROUTER.d / 2, ROUTER.h / 2)}, g);
        [-14, 0, 14].forEach(u => make('circle', {cx: u, cy: 0, r: 3, fill: Stage.palette.lamp[0][1], stroke: INK, 'stroke-width': 1}, front));
        const name = e.name ?? '라우터';
        if (name) pill(g, ...plus(P(-ROUTER.w / 2, 0), -30, -10), name, {align: 'right'});
      },
    },

    // A printer: a box with a tray of blank paper leaning back from its top, a slot across its front with an output
    // tray under it, and buttons and a small display on its top (blind gate of 2026-12-02: a slab with a page standing
    // on it read as a tray holding a card, a scale or an inbox). page: what is printed on the page that comes out
    // onto the output tray ('star'; leave it out for none); reveal: true shows the page only when a flowing value
    // arrives; name: its name pill right of it ('프린터' by default; false for none). Its outline is the box, the paper
    // tray and the output tray.
    printer: {
      footprint: 6.4,
      outlines: e => [boxOutline(e.x, e.y, PRINTER.w, PRINTER.d, PRINTER.h),
        boxOutline(e.x, e.y + PRINTER.d / 2 - .2, 3.8, 1.2, PRINTER.feed, PRINTER.h),
        boxOutline(e.x, e.y - PRINTER.d / 2 - PRINTER.out / 2, 3.9, PRINTER.out, 14)],
      draw(g, e) {
        const {w, d, h, feed, out} = PRINTER, poly = (points, attrs, holder = g) =>
          make('polygon', {points: points.map(c => c.map(n => n.toFixed(1)).join(',')).join(' '), stroke: INK, 'stroke-width': 1.6, 'stroke-linejoin': 'round', ...attrs}, holder);
        // The paper tray at the back: a dark support leaning back, and the blank paper standing in it.
        const back = d / 2 - .75, lean = .95;
        poly([P(-1.9, back, h), P(1.9, back, h), P(1.9, back + lean, h + feed), P(-1.9, back + lean, h + feed)], {fill: 'url(#cg-stand-side)', class: 'cg-solid'});
        block(g, 0, 0, {w, d, h, color: 'printer', r: 6});
        poly([P(-1.55, back - .12, h), P(1.55, back - .12, h), P(1.55, back - .12 + lean * .8, h + feed * .8), P(-1.55, back - .12 + lean * .8, h + feed * .8)], {fill: '#fffdf8', class: 'cg-solid'});
        // On the top, toward the front right: a small display and two buttons, lying flat.
        const panel = make('g', {class: 'cg-solid', transform: topMatrix(1.35, -1.05, h)}, g);
        make('rect', {x: -14, y: -5, width: 15, height: 10, rx: 2, fill: Stage.GLASS[0], stroke: INK, 'stroke-width': 1.2}, panel);
        make('circle', {cx: 8, cy: -2.5, r: 3, fill: Stage.palette.lamp[0][1], stroke: INK, 'stroke-width': 1.2}, panel);
        make('circle', {cx: 8, cy: 6, r: 3, fill: '#fffdf8', stroke: INK, 'stroke-width': 1.2}, panel);
        // The slot across the front, where the printed paper comes out, and the output tray under it.
        const front = make('g', {class: 'cg-solid', transform: faceMatrix(0, -d / 2, 13)}, g);
        make('rect', {x: -27, y: -2.2, width: 54, height: 4.4, rx: 2.2, fill: '#2f3a36'}, front);
        block(g, 0, -d / 2 - out / 2, {w: 3.9, d: out, h: 2.5, z: 5, color: 'printer', r: 3, shadow: false});
        if (e.page) {
          // The printed page comes out of the slot and lies on the tray, sloping down to its front edge; the picture is
          // on it, facing up.
          const holder = e.reveal ? Stage.result(g) : g;
          const from = 13, to = 8, y0 = -d / 2, y1 = -d / 2 - out + .1;
          poly([P(-1.5, y0, from), P(1.5, y0, from), P(1.5, y1, to), P(-1.5, y1, to)], {fill: '#fffdf8', 'stroke-width': 1.4, class: 'cg-solid'}, holder);
          const [ox, oy] = P(0, (y0 + y1) / 2, (from + to) / 2), [vx, vy] = P(0, -1, -(from - to) / (y0 - y1));
          const len = Math.hypot(vx, vy);
          showPicture(make('g', {transform: `matrix(1 .5 ${(vx / len).toFixed(3)} ${(vy / len).toFixed(3)} ${ox.toFixed(1)} ${oy.toFixed(1)})`}, holder), e.page, 9.5);
        }
        const name = e.name ?? '프린터';
        if (name) pill(g, ...plus(P(w / 2, d / 2), 12, 0), name, {align: 'left'});
      },
    },

    // A layer of a stack (network layers, software layers, storage tiers; guide 3.1 층 쌓기): a wide flat plate. Stack
    // layers by giving each one its height z in the scene entry (size.layer.z(i): the i-th from the bottom; the top is
    // the layer nearest the user). The stage lifts it and its outline. A line between two layers leaves one corner edge
    // level on the screen, goes up or down beside the stack and comes back level to the other layer's same corner
    // (via: Stage.vertical('left') or ('right')); other lines meet it at the middle of its side (lineZ, solid).
    // name: its name; icon: an icon's name (icons). Both lie level on the top face, the icon over the name, when the
    // name fits there with room round it; a longer name (English, often) goes on a name plate lying level on the top
    // instead, clear of both corners, where the lines between layers leave (Stage.vertical). nameSide: 'left' or
    // 'right' puts the plate beside that corner instead. w, d: its size in floor units (8 by 5). Every layer has the same face
    // colour (T1).
    layer: {
      footprint: e => Math.max(e.w ?? LAYER.w, e.d ?? LAYER.d) + 1.2,
      lineZ: () => LAYER.h / 2,
      // Its box in space, so a height line starts at the middle of the side it leaves (Stage: leaveSolid).
      solid: e => ({w: e.w ?? LAYER.w, d: e.d ?? LAYER.d, h: LAYER.h}),
      outlines: e => [boxOutline(e.x, e.y, e.w ?? LAYER.w, e.d ?? LAYER.d, LAYER.h)],
      draw(g, e) {
        const w = e.w ?? LAYER.w, d = e.d ?? LAYER.d, h = LAYER.h;
        block(g, 0, 0, {w, d, h, color: 'layer', r: 9});
        // The top is a slanted band along x: with an icon, the icon stands toward its upper-left end and the name below
        // it, toward the lower-right end, both level; without one, the name is in the middle.
        if (e.icon) icon(g, ...P(-w * .28, 0, h), iconOf(e.icon, 'layer'), .72);
        if (!e.name) return;
        // Does the name fit on the top with 6 round it? Its box: the name's width, from 10 over to 4 under its baseline.
        const top = [P(-w / 2, d / 2, h), P(w / 2, d / 2, h), P(w / 2, -d / 2, h), P(-w / 2, -d / 2, h)];
        const [nx, ny] = P(e.icon ? w * .15 : 0, 0, h), base = ny + 5, half = Stage.textWidth(e.name, 13.5, 850) / 2 + 6;
        const fits = [[-half, -16], [half, -16], [half, 10], [-half, 10]].every(([dx, dy]) => inPolygon([nx + dx, base + dy], top));
        if (fits) make('text', {x: nx.toFixed(1), y: base.toFixed(1), 'text-anchor': 'middle', 'font-size': 13.5, 'font-weight': 850, fill: INK}, g).textContent = e.name;
        else if (e.nameSide === 'left') pill(g, ...plus(P(-w / 2, -d / 2, h / 2), -12, 0), e.name, {align: 'right'});
        else if (e.nameSide === 'right') pill(g, ...plus(P(w / 2, d / 2, h / 2), 12, 0), e.name, {align: 'left'});
        else pill(g, nx, ny, e.name);
      },
    },

    // A node of a graph or a tree (a folder tree, a network, a layer of a neural network; guide 3.1 연결 그래프): a
    // small round disc on the floor; edges are the stage's lines. Place nodes by the screen, not the grid
    // (Stage.place(X, Y); docs/stage-objects.md 2.1 T5): a tree's same depth on one row with the root on top, a
    // layered graph's same layer in one column with the input on the left. A tree whose children sit on the floor axes
    // from their parent (one along x, one along -y) has straight edges. Several of the same node count as one object,
    // like a zone (guide 5.1).
    // icon: an icon's name on its top (icons); name: its name plate beside it (T3: the top is too small for words).
    // Names stand on one side, the right, for every node of a figure, so each name is found the same way; nameSide
    // ('left', or 'below' for a row of leaves) only where the right side meets something (blind gate, 2026-12-02: names
    // on three different sides sent the reader back to check which node each belonged to). The right plate stands
    // 16 off the disc, centred between the two edges a tree node has on its right: the edge in from a
    // parent up-right and the edge out to a child down-right. Every node has the same face colour (T1).
    node: {
      footprint: 3,
      outlines: e => [discOutline(...P(e.x, e.y))],
      draw(g, e) {
        const rx = NODE_RX, ry = NODE_RY, h = NODE.h;
        make('ellipse', {cx: 0, cy: 2, rx: rx + 2, ry: ry + 1, fill: '#3d5248', opacity: .16, filter: 'url(#cg-shadow)'}, g);
        const body = make('g', {class: 'cg-solid'}, g);
        const rim = `M${-rx.toFixed(1)} ${-h}A${rx.toFixed(1)} ${ry.toFixed(1)} 0 0 1 ${rx.toFixed(1)} ${-h}`;
        const silhouette = `${rim}L${rx.toFixed(1)} 0A${rx.toFixed(1)} ${ry.toFixed(1)} 0 0 1 ${-rx.toFixed(1)} 0Z`;
        make('path', {d: silhouette, fill: 'url(#cg-node-side)', class: 'cg-outline'}, body);
        make('ellipse', {cx: 0, cy: -h, rx, ry, fill: 'url(#cg-node-top)'}, body);
        const front = `M${-rx.toFixed(1)} ${-h}A${rx.toFixed(1)} ${ry.toFixed(1)} 0 0 0 ${rx.toFixed(1)} ${-h}`;
        make('path', {d: front, fill: 'none', stroke: INK, 'stroke-width': 1.2, 'stroke-opacity': .7}, body);
        make('path', {d: silhouette, fill: 'none', stroke: INK, 'stroke-width': 1.8, 'stroke-linejoin': 'round'}, body);
        if (e.icon) icon(g, 0, -h, iconOf(e.icon, 'node'), .5);
        if (!e.name) return;
        if (e.nameSide === 'below') pill(g, 0, ry + 16, e.name);
        else if (e.nameSide === 'left') pill(g, -rx - 16, -1, e.name, {align: 'right'});
        else pill(g, rx + 16, -1, e.name, {align: 'left'});
      },
    },
  };
})();
