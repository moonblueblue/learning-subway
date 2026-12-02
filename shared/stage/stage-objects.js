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
  // icon: an icon's name drawn at the front of the plate (docs/stage-objects.md 2.1 T3), or alone on a round plate when
  // the board has no tab (its name is under its foot).
  function sheetTag(g, width, height, dx, text, tone = 'teal', iconName, who = 'sheet') {
    const [cx, cy] = P(dx / 14, SHEET.depth / 2, height), left = cx - width / 2 + 8;
    const edge = cy + .5 * (left - cx);
    if (iconName) return iconPill(g, left, edge - 8 - (text ? 11.5 : 13.5), text, iconName, who, {tone: Stage.tones[tone] ? tone : 'teal', size: 14.5, align: 'left'});
    pill(g, left, edge - 8 - 11.5, text, {tone: Stage.tones[tone] ? tone : 'teal', size: 14.5, align: 'left'});
  }
  // A word at (u, v) on a face (anchor: where u is on the word, its middle by default).
  const faceText = (sheet, holder, u, v, text, size, weight, fill, anchor = 'middle') => {
    make('text', {x: u.toFixed(1), y: v.toFixed(1), 'text-anchor': anchor, 'font-size': size, 'font-weight': weight, fill}, holder).textContent = text;
  };
  // A card's big icon on its face, left of its value (docs/stage-objects.md 2.3; blind gate 2 of 2026-12-02: cards told
  // apart only by the small icon in their tab read as the same card). scale: the icon's (a 26 box), gap: between it and
  // the words. The icon is the card's icon, or a padlock when the card is locked (a ciphertext, D8).
  const CARD_ICON = {scale: 1.25, gap: 8};
  const cardIcon = e => e.locked ? 'lock' : e.icon;
  const cardIconRoom = e => cardIcon(e) ? 26 * CARD_ICON.scale + CARD_ICON.gap : 0;
  // The width of the words under the value's middle: the value, and, beside an icon, the caption as well (it stands
  // under the value, off the card's middle, so it is measured; with no icon it is centred and left out as before).
  const cardWords = e => Math.max(Stage.textWidth(e.value ?? '', 24, 850), cardIcon(e) && e.caption ? Stage.textWidth(e.caption, 13.5, 700) : 0);
  // A card is as wide as its value needs (and its icon), at least 96, with room on both sides of the number.
  const cardWidth = e => e.w ?? Math.max(96, cardWords(e) + cardIconRoom(e) + 32, e.head ? Stage.textWidth(e.head, 13.5, 800) + 32 : 0);
  // A card with a header cell (head, D22) is that much taller.
  const CARD_HEAD = 28;
  const cardHeight = e => e.head ? 66 + CARD_HEAD : 66;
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
  // A folder's manila, as file managers and office folders have it (docs/stage-objects.md 2.2 D1).
  // Its saturation is the other things' (docs/stage-objects.md 2.3: the darkest face at most .35 HSV saturation).
  Stage.palette.folder = [['#f5e6c2', '#eedcb0'], ['#ddc89a', '#cdb88a']];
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
  // 'server'); it never draws its own. The set is Lucide (2026-12-02 decision): only the icons the pairing table
  // (docs/stage-objects/pairs.tsv, its Lucide column) gives to the concepts of the subject bundles made so far.
  // 'chip' is the stage's own chip icon, drawn before the set was chosen. The shared computer wears Lucide 'computer'
  // (2026-12-02), so it is told apart from the CPU's 'cpu' in the same scene. 'recycle' is no concept's icon: it is the
  // mark printed on the e-waste collection bin (a real thing, docs/stage-objects.md 2.3).
  const icons = {
    chip(g) {
      make('rect', {x: -9, y: -9, width: 18, height: 18, rx: 3, fill: '#f7fbff'}, g);
      make('rect', {x: -4, y: -4, width: 8, height: 8, rx: 1.5, fill: '#bed4ef'}, g);
      make('path', {d: 'M-4.5 -9V-13M0 -9V-13M4.5 -9V-13M-4.5 9V13M0 9V13M4.5 9V13M-9 -4.5H-13M-9 0H-13M-9 4.5H-13M9 -4.5H13M9 0H13M9 4.5H13'}, g);
    },
  };
  // Lucide icons, from the package lucide-static 1.86.0 (https://lucide.dev), ISC licence: its copyright and
  // permission notice are in LICENSE-lucide.txt beside this file. Each is the icon's own drawing in Lucide's 24 box
  // (circle, rect, line, polyline and polygon written as paths, nothing else changed), scaled by 26/24 into the
  // stage's 26 box with the stroke at 1.66, so it is 1.8 wide like the stage's own icons, with round ends and joins.
  // Each element of the icon is its own path ('|' between them); one starting with '*' is filled as well, as Lucide
  // fills it (a dot). Icons in no set (the pairing table's 'Lucide 판정' 없음) are drawn here in the same box and
  // stroke, and say so; subject 1 needs none.
  const LUCIDE = {
    'app-window': 'M4 4H20A2 2 0 0 1 22 6V18A2 2 0 0 1 20 20H4A2 2 0 0 1 2 18V6A2 2 0 0 1 4 4Z|M14 4v4|M18 4v4|M2 8h20',
    'archive': 'M3 3H21A1 1 0 0 1 22 4V7A1 1 0 0 1 21 8H3A1 1 0 0 1 2 7V4A1 1 0 0 1 3 3Z|M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8|M10 12h4',
    'arrow-down': 'M12 5v14|m19 12-7 7-7-7',
    'arrow-up': 'm5 12 7-7 7 7|M12 19V5',
    'binary': 'M16 14H16A2 2 0 0 1 18 16V18A2 2 0 0 1 16 20H16A2 2 0 0 1 14 18V16A2 2 0 0 1 16 14Z|M8 4H8A2 2 0 0 1 10 6V8A2 2 0 0 1 8 10H8A2 2 0 0 1 6 8V6A2 2 0 0 1 8 4Z|M6 20h4|M14 10h4|M6 14h2v6|M14 4h2v6',
    'bug': 'M12 20v-9|M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z|M14.12 3.88 16 2|M21 21a4 4 0 0 0-3.81-4|M21 5a4 4 0 0 1-3.55 3.97|M22 13h-4|M3 21a4 4 0 0 1 3.81-4|M3 5a4 4 0 0 0 3.55 3.97|M6 13H2|m8 2 1.88 1.88|M9 7.13V6a3 3 0 1 1 6 0v1.13',
    'clipboard-check': 'M9 2H15A1 1 0 0 1 16 3V5A1 1 0 0 1 15 6H9A1 1 0 0 1 8 5V3A1 1 0 0 1 9 2Z|M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2|m9 14 2 2 4-4',
    'clipboard-list': 'M9 2H15A1 1 0 0 1 16 3V5A1 1 0 0 1 15 6H9A1 1 0 0 1 8 5V3A1 1 0 0 1 9 2Z|M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2|M12 11h4|M12 16h4|M8 11h.01|M8 16h.01',
    'code': 'm16 18 6-6-6-6|m8 6-6 6 6 6',
    'cog': 'M11 10.27 7 3.34|m11 13.73-4 6.93|M12 22v-2|M12 2v2|M14 12h8|m17 20.66-1-1.73|m17 3.34-1 1.73|M2 12h2|m20.66 17-1.73-1|m20.66 7-1.73 1|m3.34 17 1.73-1|m3.34 7 1.73 1|M10 12A2 2 0 1 0 14 12A2 2 0 1 0 10 12Z|M4 12A8 8 0 1 0 20 12A8 8 0 1 0 4 12Z',
    'computer': 'M12 18h6|M6 18h.01|M8 6h1|M4 14H20A2 2 0 0 1 22 16V20A2 2 0 0 1 20 22H4A2 2 0 0 1 2 20V16A2 2 0 0 1 4 14Z|M6 2H18A2 2 0 0 1 20 4V12A2 2 0 0 1 18 14H6A2 2 0 0 1 4 12V4A2 2 0 0 1 6 2Z',
    'cpu': 'M12 20v2|M12 2v2|M17 20v2|M17 2v2|M2 12h2|M2 17h2|M2 7h2|M20 12h2|M20 17h2|M20 7h2|M7 20v2|M7 2v2|M6 4H18A2 2 0 0 1 20 6V18A2 2 0 0 1 18 20H6A2 2 0 0 1 4 18V6A2 2 0 0 1 6 4Z|M9 8H15A1 1 0 0 1 16 9V15A1 1 0 0 1 15 16H9A1 1 0 0 1 8 15V9A1 1 0 0 1 9 8Z',
    'file': 'M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z|M14 2v5a1 1 0 0 0 1 1h5',
    'file-code': 'M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z|M14 2v5a1 1 0 0 0 1 1h5|M10 12.5 8 15l2 2.5|m14 12.5 2 2.5-2 2.5',
    'file-lock': 'M4 9.8V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3|M14 2v5a1 1 0 0 0 1 1h5|M9 17v-2a2 2 0 0 0-4 0v2|M4 17H10A1 1 0 0 1 11 18V21A1 1 0 0 1 10 22H4A1 1 0 0 1 3 21V18A1 1 0 0 1 4 17Z',
    'file-text': 'M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z|M14 2v5a1 1 0 0 0 1 1h5|M10 9H8|M16 13H8|M16 17H8',
    'files': 'M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8|M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z|M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1',
    'film': 'M5 3H19A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3Z|M7 3v18|M3 7.5h4|M3 12h18|M3 16.5h4|M17 3v18|M17 7.5h4|M17 16.5h4',
    'folder': 'M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z',
    'globe': 'M2 12A10 10 0 1 0 22 12A10 10 0 1 0 2 12Z|M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20|M2 12h20',
    'grid': 'M5 3H19A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3Z|M3 9h18|M3 15h18|M9 3v18|M15 3v18',
    'handshake': 'm11 17 2 2a1 1 0 1 0 3-3|m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4|m21 3 1 11h-2|M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3|M3 4h8',
    'hard-drive': 'M10 16h.01|M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z|M21.946 12.013H2.054|M6 16h.01',
    'help-circle': 'M2 12A10 10 0 1 0 22 12A10 10 0 1 0 2 12Z|M9 9.5a3 2.5 0 016 0c0 2-2 2-3 3.5|M12 17h.01',
    'id-card': 'M13 19a4 4 0 00-8 0|M16 10h2|M16 14h2|M6 12A3 3 0 1 0 12 12A3 3 0 1 0 6 12Z|M4 5H20A2 2 0 0 1 22 7V17A2 2 0 0 1 20 19H4A2 2 0 0 1 2 17V7A2 2 0 0 1 4 5Z',
    'image': 'M5 3H19A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3Z|M7 9A2 2 0 1 0 11 9A2 2 0 1 0 7 9Z|m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21',
    'key': 'm2 21 9.6-9.6|m7.5 15.5 2.3 2.3a1 1 0 0 1 0 1.4l-2.1 2.1a1 1 0 0 1-1.4 0L4 19|M10 7.5A5.5 5.5 0 1 0 21 7.5A5.5 5.5 0 1 0 10 7.5Z',
    'key-round': 'M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z|*M16 7.5A0.5 0.5 0 1 0 17 7.5A0.5 0.5 0 1 0 16 7.5Z',
    'languages': 'm5 8 6 6|m4 14 6-6 2-3|M2 5h12|M7 2h1|m22 22-5-10-5 10|M14 18h6',
    'layout-grid': 'M4 3H9A1 1 0 0 1 10 4V9A1 1 0 0 1 9 10H4A1 1 0 0 1 3 9V4A1 1 0 0 1 4 3Z|M15 3H20A1 1 0 0 1 21 4V9A1 1 0 0 1 20 10H15A1 1 0 0 1 14 9V4A1 1 0 0 1 15 3Z|M15 14H20A1 1 0 0 1 21 15V20A1 1 0 0 1 20 21H15A1 1 0 0 1 14 20V15A1 1 0 0 1 15 14Z|M4 14H9A1 1 0 0 1 10 15V20A1 1 0 0 1 9 21H4A1 1 0 0 1 3 20V15A1 1 0 0 1 4 14Z',
    'list': 'M3 5h.01|M3 12h.01|M3 19h.01|M8 5h13|M8 12h13|M8 19h13',
    'lock': 'M5 11H19A2 2 0 0 1 21 13V20A2 2 0 0 1 19 22H5A2 2 0 0 1 3 20V13A2 2 0 0 1 5 11Z|M7 11V7a5 5 0 0 1 10 0v4',
    'mail': 'm22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7|M4 4H20A2 2 0 0 1 22 6V18A2 2 0 0 1 20 20H4A2 2 0 0 1 2 18V6A2 2 0 0 1 4 4Z',
    'map-pin': 'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0|M9 10A3 3 0 1 0 15 10A3 3 0 1 0 9 10Z',
    'memory-stick': 'M12 12v-2|M12 18v-2|M16 12v-2|M16 18v-2|M2 11h1.5|M20 18v-2|M20.5 11H22|M4 18v-2|M8 12v-2|M8 18v-2|M4 6H20A2 2 0 0 1 22 8V14A2 2 0 0 1 20 16H4A2 2 0 0 1 2 14V8A2 2 0 0 1 4 6Z',
    'message-square-text': 'M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z|M7 11h10|M7 15h6|M7 7h8',
    'monitor-smartphone': 'M10 14v4|M18 5a2 2 0 00-2-2H4a2 2 0 00-2 2v7a2 2 0 002 2h7|M7 18h4|M17 9H20A2 2 0 0 1 22 11V19A2 2 0 0 1 20 21H17A2 2 0 0 1 15 19V11A2 2 0 0 1 17 9Z',
    'network': 'M17 16H21A1 1 0 0 1 22 17V21A1 1 0 0 1 21 22H17A1 1 0 0 1 16 21V17A1 1 0 0 1 17 16Z|M3 16H7A1 1 0 0 1 8 17V21A1 1 0 0 1 7 22H3A1 1 0 0 1 2 21V17A1 1 0 0 1 3 16Z|M10 2H14A1 1 0 0 1 15 3V7A1 1 0 0 1 14 8H10A1 1 0 0 1 9 7V3A1 1 0 0 1 10 2Z|M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3|M12 12V8',
    'package': 'M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z|M12 22V12|M3.29 7L12 12L20.71 7|m7.5 4.27 9 5.15',
    'puzzle': 'M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z',
    'rectangle-ellipsis': 'M4 6H20A2 2 0 0 1 22 8V16A2 2 0 0 1 20 18H4A2 2 0 0 1 2 16V8A2 2 0 0 1 4 6Z|M12 12h.01|M17 12h.01|M7 12h.01',
    'recycle': 'M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5|M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12|m14 16-3 3 3 3|M8.293 13.596 7.196 9.5 3.1 10.598|m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843|m13.378 9.633 4.096 1.098 1.097-4.096',
    'scroll-text': 'M15 12h-5|M15 8h-5|M19 17V5a2 2 0 0 0-2-2H4|M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3',
    'server': 'M4 2H20A2 2 0 0 1 22 4V8A2 2 0 0 1 20 10H4A2 2 0 0 1 2 8V4A2 2 0 0 1 4 2Z|M4 14H20A2 2 0 0 1 22 16V20A2 2 0 0 1 20 22H4A2 2 0 0 1 2 20V16A2 2 0 0 1 4 14Z|M6 6L6.01 6|M6 18L6.01 18',
    'shapes': 'M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z|M4 14H9A1 1 0 0 1 10 15V20A1 1 0 0 1 9 21H4A1 1 0 0 1 3 20V15A1 1 0 0 1 4 14Z|M14 17.5A3.5 3.5 0 1 0 21 17.5A3.5 3.5 0 1 0 14 17.5Z',
    'square-dashed': 'M5 3a2 2 0 0 0-2 2|M19 3a2 2 0 0 1 2 2|M21 19a2 2 0 0 1-2 2|M5 21a2 2 0 0 1-2-2|M9 3h1|M9 21h1|M14 3h1|M14 21h1|M3 9v1|M21 9v1|M3 14v1|M21 14v1',
    'table': 'M12 3v18|M5 3H19A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3Z|M3 9h18|M3 15h18',
    'tag': 'M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z|*M7 7.5A0.5 0.5 0 1 0 8 7.5A0.5 0.5 0 1 0 7 7.5Z',
    'text-cursor-input': 'M12 20h-1a2 2 0 0 1-2-2 2 2 0 0 1-2 2H6|M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7|M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1|M6 4h1a2 2 0 0 1 2 2 2 2 0 0 1 2-2h1|M9 6v12',
    'toggle-left': 'M6 12A3 3 0 1 0 12 12A3 3 0 1 0 6 12Z|M9 5H15A7 7 0 0 1 22 12V12A7 7 0 0 1 15 19H9A7 7 0 0 1 2 12V12A7 7 0 0 1 9 5Z',
    'type': 'M12 4v16|M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2|M9 20h6',
    'user-round': 'M7 8A5 5 0 1 0 17 8A5 5 0 1 0 7 8Z|M20 21a8 8 0 0 0-16 0',
    'user-round-key': 'M19 11v6|M19 13h2|M2 21a8 8 0 0 1 12.868-6.349|M5 8A5 5 0 1 0 15 8A5 5 0 1 0 5 8Z|M17 19A2 2 0 1 0 21 19A2 2 0 1 0 17 19Z',
  };
  const LUCIDE_BOX = {transform: 'translate(-13 -13) scale(1.0833333)', 'stroke-width': 1.66, 'stroke-linejoin': 'round'};
  for (const [name, paths] of Object.entries(LUCIDE)) {
    icons[name] = g => {
      // A filled dot takes the colour of the lines (the stroke of the group the icon is drawn in).
      const art = make('g', {...LUCIDE_BOX, color: g.getAttribute('stroke') || INK}, g);
      for (const d of paths.split('|')) make('path', d.startsWith('*') ? {d: d.slice(1), fill: 'currentColor'} : {d}, art);
    };
  }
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

  // ---- Name plates with an icon -------------------------------------------------------------------------------
  // A standing object's icon is at the front of its tab (docs/stage-objects.md 2.1 T3): the plate of Stage.pill with
  // room on its left for the icon, 17 across. With no words, a round plate with the icon alone. The icon is drawn in
  // the plate's own group (not .cg-solid), so the checks read it as part of the plate.
  const PLATE_ICON = 17;
  function iconPill(parent, x, y, text, name, who, {tone = 'paper', size = 13.5, align = 'center'} = {}) {
    const [bg, fg] = Stage.tones[tone], draw = iconOf(name, who);
    const width = text ? Stage.textWidth(text, size, 750) + 22 + PLATE_ICON + 5 : 27, height = text ? 23 : 27;
    if (align === 'left') x += width / 2;
    if (align === 'right') x -= width / 2;
    const g = make('g', {class: 'cg-pill'}, parent);
    make('rect', {x: x - width / 2, y: y - height / 2 + 2, width, height, rx: height / 2, fill: INK}, g);
    make('rect', {x: x - width / 2, y: y - height / 2, width, height, rx: height / 2, fill: bg, stroke: INK, 'stroke-width': 1.2, class: 'cg-pill-box'}, g);
    const ix = text ? x - width / 2 + 7 + PLATE_ICON / 2 : x;
    const art = make('g', {transform: `translate(${ix.toFixed(1)} ${y.toFixed(1)}) scale(${(PLATE_ICON / 26).toFixed(3)})`, fill: 'none', stroke: fg, 'stroke-width': 1.8, 'stroke-linecap': 'round'}, g);
    draw(art);
    if (text) make('text', {x: x + (PLATE_ICON + 5) / 2, y: y + size * .36, 'text-anchor': 'middle', 'font-size': size, 'font-weight': 750, fill: fg}, g).textContent = text;
    return g;
  }

  // ---- Device boxes (the template of the shared computer) ---------------------------------------------------------
  // docs/stage-objects.md 2 장치 상자: the computer's block, in its colour (T1), its icon and name lying level on the
  // top (T3). small: the small box of a thing that works (an app, a function, D6), its top too small for words, so its
  // name is a plate beside it.
  // Three sizes, one per kind of thing (docs/stage-objects.md 2.3): normal, a whole machine (the computer, a server, a
  // computing device); part, a part inside a machine (a CPU, storage), its height 29 to the machine's 44 (1.5 times,
  // guide 5.6-12), so it reads as a part and not as a second machine (blind gate of 2026-12-02: a CPU as big as the
  // computer); small, a thing that works (an app, a function, D6). base: where the name's baseline lies under the top's
  // middle when it lies on the top, lift: how far the icon stands over the middle then (centred when the name is on a
  // plate).
  // icon: the icon's scale, as large as the top allows (docs/stage-objects.md 2.3; blind gate 2 of 2026-12-02: the icons
  // of .8, .72 and .62 were too small to tell a computer, a server and an app apart at lesson size). The top is a
  // diamond as tall as half its width: on the normal top the icon stands over the name, and its upper corners keep 4
  // clear of the top's edges; a part's and a small box's name is always a plate (T3), so the icon fills the top's middle.
  const DEVICE = {normal: {half: HALF, h: size.computer.h, r: 10, icon: 1.15, base: 18, lift: 11.5},
    part: {half: 1.75, h: 29, r: 8, icon: 1.3, base: 0, lift: 0}, small: {half: 1.5, h: 26, r: 7, icon: 1.1, base: 0, lift: 0}};
  const deviceSize = e => {
    if (e.size != null && !['part', 'small'].includes(e.size)) throw new Error(`Stage.objects.device: no size "${e.size}". Use 'part' or 'small', or leave it out.`);
    return DEVICE[e.size ?? 'normal'];
  };
  size.device = DEVICE;
  // Does a level word fit on a box's top (corners: the top's four corners on the screen) with 3 round its letters
  // (from 11 over its baseline to 3 under it)? '컴퓨터' fits where the shared computer writes it.
  const fitsOn = (corners, x, base, text) => {
    const half = Stage.textWidth(text, 13.5, 850) / 2 + 3;
    return [[-half, -14], [half, -14], [half, 3], [-half, 3]].every(([dx, dy]) => inPolygon([x + dx, base + dy], corners));
  };

  // The plates over a device box (the computer's too), at y: its role in the name plates' paper colour (D3: a role is
  // a name, docs/stage-objects.md 2.3), and over that its tag in a tone of guide 5.3 (a task amber, a state gray,
  // green or red). A tag alone stands where the role would.
  function rolePlates(g, e, x, y) {
    if (e.role) pill(g, x, y, e.role);
    if (e.tag) pill(g, x, y - (e.role ? 28 : 0), e.tag, {tone: e.tagTone ?? 'amber'});
  }

  // ---- Slot boards (the template of the shared switch row) --------------------------------------------------------
  // docs/stage-objects.md 2 칸 판: a low board in the switch row's colour with cells on it (T1: the same face colours as
  // switches, a cell white, green when marked). A value lies on its cell's top as a switch's digit does. Its icon lies
  // level at the board's front end (the lower left), on a cap of the board; its name is a plate past that end, as the
  // switch row's.
  const SLOT = {w: 2.6, d: 2.4, h: 7, pitch: 2.9, board: {h: 8, pad: .5, cap: 2.6}, label: 1.75};
  // A grid whose cells carry written values (a pixel's number) has wider cells (wide), so three digits fit.
  const GRID = {pitch: 2.1, tile: 1.85, wide: {pitch: 2.9, tile: 2.6}, board: {h: 7, pad: .45, cap: 2.4}};
  const gridCells = e => e.cells.some(row => row.some(cell => cell && typeof cell === 'object' && cell.value != null)) ? GRID.wide : GRID;
  size.slots = {row: SLOT, grid: GRID};
  // What a cell of a picture can be filled with (a pixel's colour is the value it holds, not a state).
  const PIXEL = {black: '#2b2f2e', white: '#fbfbf8', gray: '#9aa3a0', silver: '#d9dedb', red: '#e0604f', orange: '#f0a04b', yellow: '#f5d04e',
    green: '#6fbf73', blue: '#4f86c6', sky: '#a9d4f0', brown: '#a0703f', skin: '#f3c9a5', pink: '#f2a7b8', purple: '#9b7ad1'};
  // A flat square on a top face (topMatrix plane), u along x and v along -y, both in screen units.
  const tile = (holder, u, v, side, attrs) => make('rect', {x: (u - side / 2).toFixed(1), y: (v - side / 2).toFixed(1), width: side.toFixed(1), height: side.toFixed(1), rx: 3, ...attrs}, holder);
  // The cap at the board's front end with the icon on it, and the name plate past it.
  function boardIcon(g, e, who, x, y, z) { if (e.icon) icon(g, ...P(x, y, z), iconOf(e.icon, who), .66); }

  // ---- Real things (docs/stage-objects.md 2 실물) ------------------------------------------------------------------
  // Each is drawn after the thing itself, its parts as the thing has them, so it reads with its name hidden. They take
  // name (their name plate, the default name when left out, false for none), and those with a state show it in colour
  // and a mark (guide 5.3). tag, tagTone: a plate over the thing (its state, what it holds), reveal: true makes the tag
  // wait for the flowing value.
  // Their face colours are toned as the other things' (docs/stage-objects.md 2.3, blind gate of 2026-12-02: the wood,
  // brass and circuit green stood out): a colour that tells what the thing is (wood, brass, a board's green, a network
  // cable's blue) keeps its hue, at most .35 HSV saturation on its darkest face.
  Stage.palette.appliance = [['#ffffff', '#f1f3f2'], ['#e3e8e6', '#cfd6d3']];
  Stage.palette.charcoal = [['#66706c', '#555e5a'], ['#454d4a', '#363d3a']];
  Stage.palette.silver = [['#f2f4f6', '#dfe5e9'], ['#cbd3d9', '#b4bec6']];
  Stage.palette.wood = [['#ebdcc4', '#e2d0b3'], ['#c9b08c', '#b59c78']];
  Stage.palette.brass = [['#f0e5c4', '#e7d9b0'], ['#d4c194', '#c2ad80']];
  Stage.palette.wall = [['#f3f1ec', '#e9e5dc'], ['#d9d3c7', '#cbc3b4']];
  Stage.palette.circuit = [['#a9cdb7', '#98c0a8'], ['#7fa892', '#6e9783']];
  Stage.palette.bin = [['#b7c6be', '#a5b5ac'], ['#8a9c93', '#778a80']];
  // A recycling collection bin's green (e-waste).
  Stage.palette.recycling = [['#cfe3d3', '#bcd8c2'], ['#93bc9e', '#7eab8b']];
  // A network cable's blue (its boot), and the clear plastic of its plug.
  Stage.palette.lan = [['#d6e4f0', '#c6d9ea'], ['#a6c0d8', '#8fb0cd']];
  Stage.palette.clear = [['#f6fafc', '#eaf2f7'], ['#d8e6ee', '#c6d8e3']];
  function thingName(g, e, fallback, at, align = 'left') {
    const name = e.name ?? fallback;
    if (name) pill(g, ...at, name, {align});
  }
  function thingTag(g, e, at) {
    if (e.tag) pill(e.reveal ? Stage.result(g) : g, ...at, e.tag, {tone: e.tagTone ?? 'gray'});
  }
  // A flat shape on a front face (faceMatrix plane): ink outline, then fill.
  const onFace = (x, y, z, parent) => make('g', {class: 'cg-solid', transform: faceMatrix(x, y, z)}, parent);
  // A cable through floor points ([x, y], or [x, y, z] off the floor), drawn as a tube: an ink line and the cable's
  // colour in it.
  // stripe: a lighter colour dashed along the middle, the twist of a network cable's pairs.
  function cable(g, points, colour, width = 4.6, stripe = null) {
    const d = (() => { const screen = points.map(p => P(...p)); let path = `M${screen[0].map(n => n.toFixed(1)).join(' ')}`;
      for (let i = 1; i < screen.length; i++) {
        const [a, b] = [screen[i - 1], screen[i]], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        path += i === 1 ? ` L${m.map(n => n.toFixed(1)).join(' ')}` : ` Q${a.map(n => n.toFixed(1)).join(' ')} ${m.map(n => n.toFixed(1)).join(' ')}`;
      }
      return path + ` L${screen.at(-1).map(n => n.toFixed(1)).join(' ')}`; })();
    const tube = make('g', {class: 'cg-solid', fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round'}, g);
    make('path', {d, stroke: '#3d5248', opacity: .18, 'stroke-width': width + 6, transform: 'translate(0 3)', filter: 'url(#cg-shadow)'}, tube);
    make('path', {d, stroke: INK, 'stroke-width': width + 3.4, class: 'cg-outline'}, tube);
    make('path', {d, stroke: colour, 'stroke-width': width}, tube);
    if (stripe) make('path', {d, stroke: stripe, 'stroke-width': width * .42, 'stroke-dasharray': '3.2 3.6'}, tube);
  }
  // A dial on a stand (thermometers): a base, a neck and, level with the screen, a round face at height top.
  function standFoot(g, neck) {
    block(g, 0, 0, {w: 2.4, d: 2.4, h: 5, color: 'holder', r: 5});
    block(g, 0, 0, {w: .45, d: .45, h: neck, z: 5, color: 'stand', r: 1, shadow: false});
  }
  // A small red thermometer (bulb and tube), what tells a gauge is for temperature; (x, y) is the bulb's middle.
  function bulb(g, x, y, s = 1) {
    const t = make('g', {transform: `translate(${x} ${y}) scale(${s})`}, g);
    make('path', {d: 'M-3 -3V-17A3 3 0 0 1 3 -17V-3A5 5 0 1 1 -3 -3Z', fill: '#fff', stroke: INK, 'stroke-width': 1.4, 'stroke-linejoin': 'round'}, t);
    make('path', {d: 'M-1.2 -1V-11H1.2V-1A3.3 3.3 0 1 1 -1.2 -1Z', fill: '#d9493a'}, t);
  }
  // A phone on its stand (the tablet's way of standing, slimmer and shorter).
  const PHONE = {w: 2.5, d: .26, h: 58, lean: .85, leg: 2.4};
  size.smartphone = PHONE;
  // A camera's body (w, d, h; its lower band charcoal, the top silver) and its viewfinder hump (x: along the body).
  const CAMERA = {w: 4.4, d: 1.9, h: 36, band: 25, lens: .75, hump: {x: .75, w: 1.8, d: 1.3, h: 9}};
  size.camera = CAMERA;
  // The e-waste bin (w, d, h) and how far its heap stands over the rim.
  const EWASTE = {w: 4.4, d: 3.4, h: 40, over: 24, lid: {back: 1.4, up: 26}};
  size.ewaste = EWASTE;
  // A cable and the plug at its end, the plug standing on the floor with its tip up and the cable curling away from
  // under it to the right (docs/stage-objects.md 2.3: two plugs lying flat were too small to read, blind gate of
  // 2026-12-02). kind: 'power' (a white plug, its two round pins up), 'display' (HDMI: a black housing on a boot and
  // the wide metal tip, its trapezoid opening on top), 'network' (LAN: a clear plug on a blue boot, the eight coloured
  // wires seen through it, the gold contacts at its tip and the latch standing off its back; a thick cable with the
  // stripes of its twisted pairs). The plug stands at PLUG.at, so plug and cable together sit round (0, 0).
  const PLUG = {
    at: [-1.7, -.5],
    power: {cable: '#f4f5f2', width: 6, body: 'appliance', w: 2.6, d: 2.6, h: 36, r: 9, boot: 0, tip: 15},
    display: {cable: '#3b4340', width: 6.4, body: 'charcoal', w: 2.4, d: 1.2, h: 32, r: 4, boot: 14, tip: 12},
    network: {cable: '#8fb0cd', width: 7.6, body: 'clear', w: 2.2, d: 1.6, h: 44, r: 4, boot: 14, tip: 0},
  };
  size.plug = PLUG;
  const plugOutlines = (e, kind) => { const p = PLUG[kind]; return [boxOutline(e.x + PLUG.at[0], e.y + PLUG.at[1], p.w, p.d, p.boot + p.h + p.tip)]; };
  // The wires of a network plug, in the T568B order, light and dark of each pair.
  const WIRES = ['#efcfae', '#d99f72', '#c6e0bf', '#86a5cf', '#c4d3ec', '#85b690', '#dfcdb9', '#9d7f63'];
  function plugCable(g, e, kind, fallback) {
    const p = PLUG[kind], top = p.boot + p.h, at = make('g', {transform: `translate(${P(...PLUG.at).map(n => n.toFixed(1)).join(' ')})`}, g);
    const path = [[0, .4], [.7, 2.4], [2.7, 1.3], [3.8, 2.7], [5.2, 2]];
    cable(at, path, p.cable, p.width, kind === 'network' ? '#c3d5e5' : null);
    if (p.boot) block(at, 0, 0, {w: p.w * .72, d: p.d * .8, h: p.boot, color: kind === 'network' ? 'lan' : p.body, r: 4});
    if (kind === 'network') {
      // The latch on its back, seen past the plug's right side: a thin lever from near the tip down and away.
      const latch = make('g', {class: 'cg-solid', transform: `matrix(1 -.5 0 1 ${P(p.w / 2, 0, p.boot).map(n => n.toFixed(1)).join(' ')})`}, at);
      const back = p.d * 7;
      make('path', {d: `M${back - 1} ${-p.h + 4}L${back + 12} ${-12}L${back + 9} ${-8}L${back - 1} ${-p.h + 16}Z`, fill: Stage.palette.clear[1][0], stroke: INK, 'stroke-width': 1.4, 'stroke-linejoin': 'round'}, latch);
    }
    block(at, 0, 0, {w: p.w, d: p.d, h: p.h, z: p.boot, color: p.body, r: p.r, shadow: !p.boot});
    if (kind === 'power') {
      for (const dx of [-.7, .7]) block(at, dx, 0, {w: .44, d: .44, h: p.tip, z: top, color: 'silver', r: 2, shadow: false});
    } else if (kind === 'display') {
      block(at, 0, 0, {w: 1.95, d: .75, h: p.tip, z: top, color: 'silver', r: 1.5, shadow: false});
      const mouth = make('g', {class: 'cg-solid', transform: topMatrix(0, 0, top + p.tip)}, at);
      make('path', {d: 'M-11.5 -2.8H11.5L8.8 2.8H-8.8Z', fill: '#2f3a36', stroke: INK, 'stroke-width': .8, 'stroke-linejoin': 'round'}, mouth);
    } else {
      // Through the clear front: the eight wires up to the gold contacts at the tip; the tip's eight slots on top.
      const front = onFace(0, -p.d / 2, p.boot + p.h / 2, at), W = p.w * 14, half = p.h / 2;
      make('rect', {x: -W / 2 + 3.5, y: -half + 3, width: W - 7, height: p.h - 6, rx: 2, fill: 'none', stroke: '#b4c8d5', 'stroke-width': 1}, front);
      WIRES.forEach((colour, i) => {
        const u = (i - 3.5) * 2.9;
        make('path', {d: `M${u.toFixed(1)} ${half - 4}V${-half + 12}`, stroke: colour, 'stroke-width': 2, 'stroke-linecap': 'round'}, front);
        make('rect', {x: (u - 1).toFixed(1), y: -half + 2.5, width: 2, height: 8, rx: .6, fill: '#d6bd72', stroke: '#8a7438', 'stroke-width': .5}, front);
      });
      const tip = make('g', {class: 'cg-solid', transform: topMatrix(0, 0, top)}, at);
      for (let i = 0; i < 8; i++) make('path', {d: `M${((i - 3.5) * 2.9).toFixed(1)} 6.5V10.5`, stroke: '#8a7438', 'stroke-width': 1.1, 'stroke-linecap': 'round'}, tip);
    }
    thingName(at, e, fallback, plus(P(-p.w / 2, -p.d / 2), -8, 16), 'right');
    thingTag(at, e, plus(P(0, 0, top + p.tip), 0, -24));
  }

  return {
    size, picture, personColors, randomPersonColor, pickPersonColors, icons, pixels: PIXEL,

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

    // A computer: a large block with a computer icon and its name on top. tag: a short word on the pill just above it (what
    // it was asked to do); hidden: show '?' in gray instead. Leave tag out for a computer with no pill. role: what it is
    // to the others (D3: '클라이언트'), a paper plate over it, under the tag (docs/stage-objects.md 2.3).
    computer: {
      footprint: HALF * 2 + 1.2,
      outlines: e => [boxOutline(e.x, e.y, HALF * 2, HALF * 2, size.computer.h)],
      draw(g, e) {
        const {top: [cx, cy]} = block(g, 0, 0, {w: HALF * 2, d: HALF * 2, h: size.computer.h, color: 'computer', r: 10});
        // The icon and the name sit level on the block, like a label on it (as on the reference site); only writing on
        // a surface (a key's digit, a board's rows) follows the grid.
        // The same icon size and places as a device box's (docs/stage-objects.md 2.3).
        icon(g, cx, cy - DEVICE.normal.lift, icons.computer, DEVICE.normal.icon).classList.add('cg-icon');
        make('text', {x: cx, y: cy + DEVICE.normal.base, 'text-anchor': 'middle', 'font-size': 13.5, 'font-weight': 850, fill: INK}, g).textContent = '컴퓨터';
        // The pill has one colour in every step (gray while hidden), so colour carries one meaning.
        rolePlates(g, {role: e.role, tag: e.hidden ? '?' : e.tag, tagTone: e.hidden ? 'gray' : 'amber'}, cx, P(-HALF, HALF, size.computer.h)[1] - 20);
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
        if (e.tab || e.icon) sheetTag(g, w, h, dx, e.tab, e.tabTone, e.icon, 'sheet');
        if (e.name) sheetName(g, e, w, dx);
      },
    },

    // A small card standing on the floor: one big value and a caption under it (a price tag, a rule, a count).
    // Same paper and edges as a sheet. w: width (default: the value's width with room, at least 96); dx, name and
    // nameSide as for a sheet; reveal: the value shows only when a flowing value arrives; tab, tabTone: a name given
    // to the card itself, on a plate over the left end of its top edge, as for a sheet (tab or name, not both). The caption is name-plate
    // size (13.5), so it stays 11.5px on the screen wherever the plates do. icon: an icon's name (icons), small at the
    // front of the tab and big on the face left of the value (CARD_ICON), so cards are told apart by a picture too;
    // locked: true draws a padlock in the face icon's place (a locked note, a ciphertext).
    card: {
      footprint: 4,
      outlines: e => sheetOutline(e, cardWidth(e), cardHeight(e), e.dx ?? 0),
      draw(g, e) {
        oneName('card', e, ['tab', 'name']);
        const w = cardWidth(e), h = cardHeight(e), dx = e.dx ?? 0;
        const board = standingSheet(g, w, h, dx);
        // The header cell (D22): a band across the top with its words ('IP 머리글', '받는 곳: 서버'), the value under it.
        const down = e.head ? CARD_HEAD / 2 : 0;
        if (e.head) {
          make('rect', {x: -w / 2 + 6, y: -h / 2 + 6, width: w - 12, height: CARD_HEAD - 4, rx: 3, fill: '#fbe5bd'}, board.face);
          faceText(board, board.words, 0, -h / 2 + 6 + (CARD_HEAD - 4) / 2 + 4.8, e.head, 13.5, 800, '#6d4a0c');
        }
        const holder = e.reveal ? Stage.result(board.words) : board.words;
        // With an icon, the icon and the words stand side by side in the card's middle, the icon on the left.
        const room = cardIconRoom(e), words = cardWords(e), mid = room ? (room - CARD_ICON.gap) / 2 - (room + words) / 2 : 0;
        const u = room ? mid + room - (room - CARD_ICON.gap) / 2 + words / 2 : 0;
        if (room) icon(board.face, mid, down + (e.caption ? 5 : 0), iconOf(cardIcon(e), 'card'), CARD_ICON.scale).classList.add('cg-icon');
        faceText(board, holder, u, down + (e.caption ? 4 : 9), e.value ?? '', 24, 850, INK);
        if (e.caption) faceText(board, board.words, u, down + 24, e.caption, 13.5, 700, '#5b6f66');
        if (e.tab || e.icon) sheetTag(g, w, h, dx, e.tab, e.tabTone, e.icon, 'card');
        if (e.name) sheetName(g, e, w, dx);
      },
    },

    // A named floor zone that groups several of the same object (guide 5.1 개수: '웹 계층 · 서버 10대'). It lies flat
    // under everything; the objects in it are separate entities placed inside its area. w, d: its size in floor
    // units around (x, y); name: the zone's one name, beside its right corner; icon: an icon's name (icons) at the front
    // of that name plate, as a standing object's tab (2.1 T3), so two zones in one scene are told apart by more than
    // their words (blind gate of 2026-12-02: a network and the Internet read the same; the pairing table gives each its
    // icon, and the Internet, a network of networks, is drawn larger). Lines pass over it.
    zone: {
      layer: -1e5,
      outlines: () => [],
      draw(g, e) {
        const w = e.w ?? 8, d = e.d ?? 6;
        const corners = [P(-w / 2, -d / 2), P(w / 2, -d / 2), P(w / 2, d / 2), P(-w / 2, d / 2)];
        make('polygon', {points: corners.map(c => c.map(n => n.toFixed(1)).join(',')).join(' '), fill: 'rgba(15, 118, 110, .06)',
          stroke: '#5b8f86', 'stroke-width': 1.6, 'stroke-dasharray': '7 5', 'stroke-linejoin': 'round', class: 'cg-zone'}, g);
        if (e.name && e.icon) iconPill(g, ...plus(P(w / 2, 0), 14, 6), e.name, e.icon, 'zone', {align: 'left'});
        else if (e.name) pill(g, ...plus(P(w / 2, 0), 14, 6), e.name, {align: 'left', tone: 'paper'});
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

    // ---- Subject 1 bundle (docs/stage-objects.md 4절 3단계, 2026-12-02) ----------------------------------------

    // A device box (docs/stage-objects.md 2 장치 상자): the shared computer's block and colour, with the icon and name
    // the pairing table gives the concept (a server, storage, a CPU, a computing device, an app). icon: its icon's
    // name (icons), as large as the top allows (DEVICE); name: its name, level on the top under the icon when it fits
    // there with room round it, else on a plate beside its right side (T3; always a plate on a part or a small box); size: 'part' for a part inside a machine (a CPU, storage), 'small' for the
    // small box of a thing that works (an app, D6), left out for a whole machine (docs/stage-objects.md 2.3); role: the
    // plate of what it is to the others (D3: '클라이언트', '서버 역할'), in the name plates' paper colour over it; tag:
    // a plate of its task or state over that (guide 5.3: '더하기' amber, '고장' red), tagTone (amber by default, as the
    // computer's). Two of the same device look the same, and only their role or tag differs (guide 5.2).
    device: {
      footprint: e => deviceSize(e).half * 2 + 1.2,
      outlines: e => { const D = deviceSize(e); return [boxOutline(e.x, e.y, D.half * 2, D.half * 2, D.h)]; },
      draw(g, e) {
        const D = deviceSize(e), half = D.half;
        const {top: [cx, cy]} = block(g, 0, 0, {w: half * 2, d: half * 2, h: D.h, color: 'computer', r: D.r});
        const top = [P(-half, half, D.h), P(half, half, D.h), P(half, -half, D.h), P(-half, -half, D.h)];
        const base = cy + (e.icon ? D.base : 5), onTop = e.name && !e.size && fitsOn(top, cx, base, e.name);
        if (e.icon) icon(g, cx, cy - (onTop ? D.lift : 0), iconOf(e.icon, 'device'), D.icon).classList.add('cg-icon');
        if (onTop) make('text', {x: cx, y: base, 'text-anchor': 'middle', 'font-size': 13.5, 'font-weight': 850, fill: INK}, g).textContent = e.name;
        else if (e.name) pill(g, ...plus(P(half, half, D.h * .5), 10, 0), e.name, {align: 'left'});
        rolePlates(g, e, cx, P(-half, half, D.h)[1] - 20);
      },
    },

    // A row of slots (docs/stage-objects.md 2 칸 판): cells along the floor's y axis on a low board, the first at the
    // lower left, as the switch row's. Each cell holds a value on its top (memory, a row of readings). cells: the values,
    // one per cell (a number or a short word; '' an empty cell; null a missing value: no cell, a dashed square on the
    // board where it should be, the 결측값 of a table); marked: the indexes of cells marked green with a frame (the one
    // read or written, guide 5.3); labels: true numbers the cells 0, 1, 2 … in front of them (their place, an address),
    // or a list of the words to print there; reveal: the indexes of cells whose value waits for the flowing value; icon,
    // name: its icon on the board's front end and its name plate past that end; sub, tone: the plate's second line and
    // tone, as for a person. Still to make for later subjects: the window (D15), the head mark (D19), the lock (D4).
    'slots-row': {
      footprint: 7,
      outlines: e => {
        const n = e.cells.length, cap = e.icon ? SLOT.board.cap : 0, length = n * SLOT.pitch + SLOT.board.pad * 2 + cap;
        const bw = SLOT.w + SLOT.board.pad * 2 + (e.labels ? SLOT.label : 0);
        return [boxOutline(e.x, e.y - cap / 2, bw, length, SLOT.board.h),
          boxOutline(e.x - (e.labels ? SLOT.label / 2 : 0), e.y, SLOT.w, n * SLOT.pitch, SLOT.board.h + SLOT.h)];
      },
      draw(g, e) {
        const n = e.cells.length;
        if (!n || n > 12) throw new Error(`Stage.objects.slots-row: ${n} cells. Give 1 to 12.`);
        const cap = e.icon ? SLOT.board.cap : 0, length = n * SLOT.pitch + SLOT.board.pad * 2 + cap;
        const bw = SLOT.w + SLOT.board.pad * 2 + (e.labels ? SLOT.label : 0), cx = e.labels ? -SLOT.label / 2 : 0;
        block(g, 0, -cap / 2, {w: bw, d: length, h: SLOT.board.h, color: 'frame', r: 6});
        const at = i => (i - (n - 1) / 2) * SLOT.pitch;
        const marked = [].concat(e.marked ?? []), waits = [].concat(e.reveal ?? []);
        for (let i = n - 1; i >= 0; i--) {
          const value = e.cells[i], y = at(i);
          if (value === null) {
            const hole = make('g', {class: 'cg-solid', transform: topMatrix(cx, y, SLOT.board.h)}, g);
            tile(hole, 0, 0, SLOT.w * 14 * .82, {fill: '#f7f1e4', stroke: Stage.tones.gray[1], 'stroke-width': 1.6, 'stroke-dasharray': '4 3', 'data-answer': 'missing'});
          } else {
            const on = marked.includes(i);
            block(g, cx, y, {w: SLOT.w, d: SLOT.d, h: SLOT.h, z: SLOT.board.h, r: 4, color: on ? 'keyOn' : 'key', shadow: false});
            const top = make('g', {transform: topMatrix(cx, y, SLOT.board.h + SLOT.h)}, waits.includes(i) ? Stage.result(g) : g);
            if (value !== '') make('text', {x: 0, y: 6.5, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 850, fill: on ? Stage.tones.green[1] : INK, 'data-answer': 'value'}, top).textContent = String(value);
            if (on) make('rect', {x: -15, y: -14, width: 30, height: 28, rx: 4, fill: 'none', stroke: Stage.tones.green[1], 'stroke-width': 2, class: 'cg-mark'}, top);
          }
          if (e.labels) {
            const word = e.labels === true ? String(i) : e.labels[i];
            const print = make('g', {transform: topMatrix(cx + SLOT.w / 2 + SLOT.label / 2 + .05, y, SLOT.board.h)}, g);
            if (word != null) make('text', {x: 0, y: 5.5, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 800, fill: Stage.tones.gray[1]}, print).textContent = word;
          }
        }
        boardIcon(g, e, 'slots-row', 0, -n * SLOT.pitch / 2 - SLOT.board.pad - cap / 2 + .1, SLOT.board.h);
        if (e.name) pill(g, ...plus(P(-bw / 2, -length / 2 - cap / 2), -6, e.sub ? 30 : 22), e.name, {align: 'right', sub: e.sub, tone: e.tone ?? 'paper'});
      },
    },

    // A grid of slots (docs/stage-objects.md 2 칸 판): cells in rows and columns lying flat on a low board, row 0 at the
    // back and column 0 on the left, as a picture lying on a table is seen (a digital image's pixels, a pattern). cells:
    // the rows, each a list of its cells; a cell is a colour of the picture (a name in Stage.objects.pixels: 'black',
    // 'white', 'red' …), or {colour, value} with a value written on it (a pixel's number), or '' for a blank one;
    // marked: [[row, column], …] cells framed (the one pixel pointed at); reveal: true makes the colours wait for the
    // flowing value; icon, name, sub, tone as for the slot row (its icon on the board's front edge, its name past the
    // lower left corner). Still to make: the window (D15) and hidden empty cells (D19).
    'slots-grid': {
      footprint: e => Math.max(e.cells.length, e.cells[0].length) * gridCells(e).pitch + 1.6,
      outlines: e => {
        const rows = e.cells.length, cols = e.cells[0].length, cap = e.icon ? GRID.board.cap : 0, {pitch} = gridCells(e);
        return [boxOutline(e.x, e.y - cap / 2, cols * pitch + GRID.board.pad * 2, rows * pitch + GRID.board.pad * 2 + cap, GRID.board.h)];
      },
      draw(g, e) {
        const rows = e.cells.length, cols = e.cells[0].length;
        if (rows > 8 || cols > 8 || e.cells.some(r => r.length !== cols)) throw new Error('Stage.objects.slots-grid: give up to 8 rows of the same number of cells, up to 8.');
        const {pitch, tile: side} = gridCells(e);
        const cap = e.icon ? GRID.board.cap : 0, W = cols * pitch + GRID.board.pad * 2, D = rows * pitch + GRID.board.pad * 2 + cap;
        block(g, 0, -cap / 2, {w: W, d: D, h: GRID.board.h, color: 'frame', r: 6});
        const marked = (e.marked ?? []).map(([r, c]) => `${r},${c}`);
        const face = make('g', {class: 'cg-solid', transform: topMatrix(0, 0, GRID.board.h)}, g);
        const paint = e.reveal ? Stage.result(face) : face;
        // The top face's plane: u along x (a column to the right), v along -y (a row toward the front).
        const u = c => (c - (cols - 1) / 2) * pitch * 14, v = r => (r - (rows - 1) / 2) * pitch * 14;
        e.cells.forEach((row, r) => row.forEach((cell, c) => {
          const {colour, value} = typeof cell === 'object' && cell ? cell : {colour: cell};
          if (colour && !PIXEL[colour]) throw new Error(`Stage.objects.slots-grid: no colour "${colour}". Use one of ${Object.keys(PIXEL).join(', ')}.`);
          tile(face, u(c), v(r), side * 14, {fill: '#ffffff', stroke: INK, 'stroke-width': 1.1});
          if (colour) tile(paint, u(c), v(r), side * 14, {fill: PIXEL[colour], stroke: INK, 'stroke-width': 1.1, 'data-answer': 'pixel'});
          if (value != null) {
            const dark = ['black', 'blue', 'purple', 'brown', 'gray'].includes(colour);
            make('text', {x: u(c).toFixed(1), y: (v(r) + 5).toFixed(1), 'text-anchor': 'middle', 'font-size': 14.5, 'font-weight': 850, fill: dark ? '#fff' : INK, 'data-answer': 'value'}, paint).textContent = String(value);
          }
          if (marked.includes(`${r},${c}`)) {
            const s = side * 14 + 7;
            make('rect', {x: (u(c) - s / 2).toFixed(1), y: (v(r) - s / 2).toFixed(1), width: s.toFixed(1), height: s.toFixed(1), rx: 5, fill: 'none', stroke: Stage.tones.green[1], 'stroke-width': 2.6, class: 'cg-mark'}, face);
          }
        }));
        boardIcon(g, e, 'slots-grid', -W / 2 + 1.5, -D / 2 - cap / 2 + cap / 2 + .1, GRID.board.h);
        if (e.name) pill(g, ...plus(P(-W / 2, -D / 2 - cap / 2), -6, e.sub ? 30 : 22), e.name, {align: 'right', sub: e.sub, tone: e.tone ?? 'paper'});
      },
    },

    // A folder (docs/stage-objects.md 2.2 D1): a standing folder board, its tab up at the left of the back, a sheet
    // peeking out over the front, in the manila of a folder as file managers draw it. w, h: its size on the screen (110
    // by 74). Its name as a sheet's: tab (the plate over its left end, with icon at its front) or name (under its foot,
    // nameSide). A file tree places folders and sheets as a tree (T5, D1) and joins them with the stage's lines.
    folder: {
      footprint: 5,
      outlines: e => [boxOutline(e.x, e.y, (e.w ?? 110) / 14, .6, (e.h ?? 74) + 10)],
      draw(g, e) {
        oneName('folder', e, ['tab', 'name']);
        const w = e.w ?? 110, h = e.h ?? 74, W = w / 14, tab = Math.min(48, w * .4) / 14;
        // The back: its tab, then the back board over the tab's foot.
        block(g, -W / 2 + tab / 2 + .25, .15, {w: tab, d: .25, h: 12, z: h - 4, color: 'folder', r: 4, shadow: false});
        block(g, 0, .15, {w: W, d: .25, h, color: 'folder', r: 6});
        // A sheet of paper standing in it, over the front.
        block(g, .3, 0, {w: W - 1.4, d: .12, h: h - 4, color: 'paper', r: 3, shadow: false});
        const lines = make('g', {class: 'cg-solid', transform: faceMatrix(.3, -.06, h - 10)}, g);
        for (const k of [0, 1]) make('path', {d: `M${-(w - 40) / 2} ${k * 5}H${(w - 40) / 2 - k * 14}`, stroke: '#cfc6b4', 'stroke-width': 1.6, 'stroke-linecap': 'round'}, lines);
        // The front board, lower than the back.
        block(g, 0, -.15, {w: W, d: .25, h: h - 14, color: 'folder', r: 6, shadow: false});
        if (e.tab || e.icon) sheetTag(g, w, h + 12, 0, e.tab, e.tabTone, e.icon, 'folder');
        if (e.name) sheetName(g, e, w, 0);
      },
    },

    // A smartphone: a slim phone standing upright on a small stand, its glass showing the home screen's grid of apps,
    // the camera dot at the top, the home bar at the bottom. Smaller and slimmer than the tablet, which shows a plain
    // glass. name ('휴대폰'), tag, tagTone, reveal.
    smartphone: {
      footprint: 3.6,
      outlines: e => [boxOutline(e.x, e.y + PHONE.lean / 2, PHONE.w, PHONE.d + PHONE.lean, PHONE.h), boxOutline(e.x + PHONE.w / 2 - .3, e.y + PHONE.leg / 2, .3, PHONE.leg, PHONE.h * .55)],
      draw(g, e) {
        const W = PHONE.w * 14, H = PHONE.h, lean = PHONE.lean / H;
        const plane = (dy = 0) => { const [ox, oy] = P(0, dy, 0); return `matrix(1 .5 ${(-14 * lean).toFixed(3)} ${(1 + 7 * lean).toFixed(3)} ${ox.toFixed(1)} ${oy.toFixed(1)})`; };
        make('ellipse', {cx: (14 * PHONE.leg / 2).toFixed(1), cy: (-7 * PHONE.leg / 2 + 3).toFixed(1), rx: W / 2 + 10, ry: 9, fill: '#3d5248', opacity: .2, filter: 'url(#cg-shadow)'}, g);
        const sx = PHONE.w / 2 - .3, top = .55;
        const wedge = [P(sx, PHONE.d + PHONE.lean * top, H * top), P(sx, PHONE.leg, 0), P(sx, PHONE.d + .05, 0)];
        make('polygon', {points: wedge.map(c => c.map(n => n.toFixed(1)).join(',')).join(' '), fill: 'url(#cg-holder-side)', stroke: INK, 'stroke-width': 1.6, 'stroke-linejoin': 'round', class: 'cg-solid'}, g);
        const slab = make('g', {class: 'cg-solid'}, g), body = {x: -W / 2, y: -H, width: W, height: H, rx: 7};
        for (let k = 4; k >= 1; k--) make('rect', {...body, fill: 'url(#cg-stand-side)', stroke: INK, 'stroke-width': 1.8, transform: plane(PHONE.d * k / 4)}, slab);
        make('rect', {...body, fill: 'url(#cg-screen-side)', stroke: INK, 'stroke-width': 1.8, class: 'cg-outline', transform: plane()}, slab);
        const face = make('g', {transform: plane(), class: 'cg-face'}, g);
        const glass = {x: -W / 2 + 3, y: -H + 7, width: W - 6, height: H - 13};
        make('rect', {...glass, rx: 4, fill: 'url(#cg-glass)', class: 'cg-face-area'}, face);
        make('circle', {cx: 0, cy: -H + 3.6, r: 1.3, fill: Stage.palette.stand[0][0]}, face);
        make('path', {d: `M-6 ${-3.2} H6`, stroke: Stage.palette.stand[0][0], 'stroke-width': 1.6, 'stroke-linecap': 'round'}, face);
        // The home screen: three columns of app squares in four rows, in the colours of apps.
        const apps = ['#f5b83d', '#7fd18a', '#7fb6ee', '#f39a8a', '#c7a8f5', '#7fd6c9', '#f5d04e', '#b9c2be', '#f2a7b8', '#9ec3f0', '#93d886', '#f0a04b'];
        apps.forEach((fill, i) => {
          const c = i % 3, r = Math.floor(i / 3), s = 6.4;
          make('rect', {x: (-W / 2 + 6.4 + c * (s + 2.6)).toFixed(1), y: (-H + 12 + r * (s + 3.2)).toFixed(1), width: s, height: s, rx: 1.8, fill}, face);
        });
        thingName(g, e, '휴대폰', plus(P(PHONE.w / 2, 0), 12, 8));
        thingTag(g, e, plus(P(0, PHONE.lean, H), 0, -30));
      },
    },

    // A camera: a dark body with a silver top band, the big lens standing out of the middle of its front, the
    // viewfinder hump over the lens with the flash window on its front, the shutter button on the top over the grip at
    // the left of its front (blind gate 2 of 2026-12-02: a flat body with its lens low at one side and no
    // shutter button read as a projector). name ('카메라'), tag, tagTone, reveal.
    camera: {
      footprint: 5.6,
      outlines: e => [boxOutline(e.x, e.y, CAMERA.w, CAMERA.d, CAMERA.h), boxOutline(e.x + CAMERA.hump.x, e.y + .15, CAMERA.hump.w, CAMERA.hump.d, CAMERA.hump.h, CAMERA.h)],
      draw(g, e) {
        const {w: W, d: D, h: H, band, hump} = CAMERA;
        block(g, 0, 0, {w: W, d: D, h: band, color: 'charcoal', r: 6});
        block(g, 0, 0, {w: W, d: D, h: H - band, z: band, color: 'silver', r: 5, shadow: false});
        // The viewfinder hump over the lens, its flash window on its front.
        block(g, hump.x, .15, {w: hump.w, d: hump.d, h: hump.h, z: H, color: 'charcoal', r: 3, shadow: false});
        const flash = onFace(hump.x, .15 - hump.d / 2, H + hump.h / 2, g);
        make('rect', {x: -9.5, y: -3.5, width: 19, height: 7, rx: 1.5, fill: '#fbfbf6', stroke: INK, 'stroke-width': 1.1}, flash);
        // The shutter button on the top, at the grip's end (the left as the camera faces us), on a low collar.
        block(g, -1.4, -.1, {w: 1.1, d: 1.1, h: 2, z: H, color: 'charcoal', r: 3, shadow: false});
        block(g, -1.4, -.1, {w: .8, d: .8, h: 3.5, z: H + 2, color: 'silver', r: 2, shadow: false});
        // The grip on the front, at the left.
        block(g, -1.55, -D / 2 - .14, {w: .8, d: .28, h: band - 3, z: 1.5, color: 'charcoal', r: 3, shadow: false});
        // The lens stands out of the front, under the hump: its barrel (the far ring, then the near ring), the dark
        // glass in it, a light on the glass.
        const z = H * .45, lens = (dy, r, attrs) => make('circle', {cx: 0, cy: 0, r, ...attrs}, onFace(CAMERA.lens, -D / 2 - dy, z, g));
        lens(0, 14.5, {fill: 'url(#cg-silver-side)', stroke: INK, 'stroke-width': 1.6});
        lens(.45, 14.5, {fill: 'url(#cg-silver-side)', stroke: INK, 'stroke-width': 1.6});
        lens(.9, 14.5, {fill: 'url(#cg-silver-top)', stroke: INK, 'stroke-width': 1.6});
        lens(.9, 10, {fill: '#2a3134', stroke: INK, 'stroke-width': 1.2});
        lens(.9, 5.6, {fill: '#3e6681'});
        make('path', {d: 'M-4 -1.5A4.5 4.5 0 0 1 -.5 -4.6', fill: 'none', stroke: '#fff', 'stroke-opacity': .8, 'stroke-width': 1.4, 'stroke-linecap': 'round'}, onFace(CAMERA.lens, -D / 2 - .9, z, g));
        thingName(g, e, '카메라', plus(P(W / 2, D / 2), 12, -2));
        thingTag(g, e, plus(P(hump.x, .15, H + hump.h), 0, -24));
      },
    },

    // A microphone on a desk stand: a round foot, a thin stem, a U holder and the capsule with its grille, level with
    // the screen as a microphone is drawn everywhere. name ('마이크'), tag, tagTone, reveal.
    microphone: {
      footprint: 3.4,
      outlines: e => [boxOutline(e.x, e.y, 2.6, 2.6, 6), boxOutline(e.x, e.y, 1.6, .4, 78, 6)],
      draw(g, e) {
        block(g, 0, 0, {w: 2.6, d: 2.6, h: 5, color: 'charcoal', r: 6});
        block(g, 0, 0, {w: .4, d: .4, h: 26, z: 5, color: 'stand', r: 1, shadow: false});
        const [x, y] = P(0, 0, 31), head = make('g', {class: 'cg-solid'}, g);
        make('path', {d: `M${x} ${y}V${y - 8}`, stroke: INK, 'stroke-width': 3.2, 'stroke-linecap': 'round'}, head);
        make('path', {d: `M${x - 14} ${y - 30}V${y - 22}A14 14 0 0 0 ${x + 14} ${y - 22}V${y - 30}`, fill: 'none', stroke: INK, 'stroke-width': 5, 'stroke-linecap': 'round'}, head);
        make('path', {d: `M${x - 14} ${y - 30}V${y - 22}A14 14 0 0 0 ${x + 14} ${y - 22}V${y - 30}`, fill: 'none', stroke: '#8a9893', 'stroke-width': 2.2, 'stroke-linecap': 'round'}, head);
        make('rect', {x: x - 9, y: y - 50, width: 18, height: 34, rx: 9, fill: 'url(#cg-silver-side)', stroke: INK, 'stroke-width': 1.8, class: 'cg-outline'}, head);
        for (const k of [0, 1, 2, 3]) make('path', {d: `M${x - 6.5} ${y - 42 + k * 5}H${x + 6.5}`, stroke: '#7e8c95', 'stroke-width': 1.3, 'stroke-linecap': 'round'}, head);
        make('path', {d: `M${x - 5} ${y - 46}A6 6 0 0 1 ${x + 1} ${y - 48.5}`, fill: 'none', stroke: '#fff', 'stroke-opacity': .8, 'stroke-width': 1.4, 'stroke-linecap': 'round'}, head);
        thingName(g, e, '마이크', plus(P(1.3, 1.3), 12, -4));
        thingTag(g, e, [x, y - 68]);
      },
    },

    // A speaker: a tall wooden cabinet with a big round woofer (its cone and centre cap) and a small tweeter above it on
    // the front. name ('스피커'), tag, tagTone, reveal.
    speaker: {
      footprint: 4,
      outlines: e => [boxOutline(e.x, e.y, 3.2, 2.6, 54)],
      draw(g, e) {
        block(g, 0, 0, {w: 3.2, d: 2.6, h: 54, color: 'wood', r: 6});
        const front = onFace(0, -1.3, 27, g);
        const driver = (v, r) => {
          make('circle', {cx: 0, cy: v, r, fill: '#2f3634', stroke: INK, 'stroke-width': 1.4}, front);
          make('circle', {cx: 0, cy: v, r: r * .78, fill: '#4a524f'}, front);
          make('circle', {cx: 0, cy: v, r: r * .3, fill: '#6b7571', stroke: '#2f3634', 'stroke-width': 1}, front);
        };
        driver(9, 13);
        driver(-15, 6.5);
        thingName(g, e, '스피커', plus(P(1.6, 1.3), 12, -2));
        thingTag(g, e, plus(P(0, 1.3, 54), 0, -22));
      },
    },

    // A washing machine: a white front loader, its round door with the glass and the washing in it, the control strip
    // above it with a display and a dial. name ('세탁기'), tag, tagTone, reveal.
    'washing-machine': {
      footprint: 5.6,
      outlines: e => [boxOutline(e.x, e.y, 4.6, 4.2, 58)],
      draw(g, e) {
        block(g, 0, 0, {w: 4.6, d: 4.2, h: 58, color: 'appliance', r: 7});
        const front = onFace(0, -2.1, 29, g);
        make('path', {d: 'M-30 -16H30', stroke: '#b8c2bd', 'stroke-width': 1.4}, front);
        make('rect', {x: -24, y: -25, width: 18, height: 7, rx: 1.5, fill: '#2f3a36', stroke: INK, 'stroke-width': 1}, front);
        make('circle', {cx: 19, cy: -21.5, r: 4.2, fill: '#e3e8e6', stroke: INK, 'stroke-width': 1.3}, front);
        make('path', {d: 'M19 -21.5V-25', stroke: INK, 'stroke-width': 1.3, 'stroke-linecap': 'round'}, front);
        make('circle', {cx: 0, cy: 7, r: 18, fill: 'url(#cg-silver-side)', stroke: INK, 'stroke-width': 1.6}, front);
        make('circle', {cx: 0, cy: 7, r: 13, fill: '#9cc3d8', stroke: INK, 'stroke-width': 1.3}, front);
        make('path', {d: 'M-13 9Q-6 4 0 9T13 9V10A13 13 0 0 1 -13 10Z', fill: '#5f93b5'}, front);
        make('path', {d: 'M-8 1A9 9 0 0 1 -1 -4', fill: 'none', stroke: '#fff', 'stroke-opacity': .85, 'stroke-width': 1.6, 'stroke-linecap': 'round'}, front);
        thingName(g, e, '세탁기', plus(P(2.3, 2.1), 12, -2));
        thingTag(g, e, plus(P(0, 2.1, 58), 0, -22));
      },
    },

    // A light switch: a white switch plate with its rocker, on a piece of wall, the rocker large enough to see which
    // half is pressed (docs/stage-objects.md 2.3). on: true presses the rocker's top in and turns it green (guide 5.3),
    // false (the default) leaves it off, gray. name ('전등 스위치'), tag, tagTone, reveal.
    'light-switch': {
      footprint: 5.2,
      outlines: e => [boxOutline(e.x, e.y, 4.4, .5, 74)],
      draw(g, e) {
        block(g, 0, 0, {w: 4.4, d: .5, h: 74, color: 'wall', r: 4});
        block(g, 0, -.4, {w: 2.9, d: .3, h: 44, z: 15, color: 'appliance', r: 4, shadow: false});
        const plate = onFace(0, -.55, 37, g), on = Boolean(e.on);
        const rocker = {x: -10, y: -15, width: 20, height: 30, rx: 3.5};
        make('rect', {...rocker, fill: on ? Stage.palette.keyOn[1][0] : '#eef0ee', stroke: INK, 'stroke-width': 1.4, 'data-answer': 'switch'}, plate);
        // The pressed half is in shade: the top when on, the bottom when off.
        make('rect', {x: -8.5, y: on ? -13.5 : 0, width: 17, height: 13.5, rx: 2.5, fill: on ? Stage.palette.keyOn[1][1] : '#d3d9d5'}, plate);
        make('path', {d: 'M-10 0H10', stroke: INK, 'stroke-width': 1, 'stroke-opacity': .5}, plate);
        thingName(g, e, '전등 스위치', plus(P(2.2, .25), 12, -6));
        thingTag(g, e, plus(P(0, .25, 74), 0, -22));
      },
    },

    // A mechanical calculator (계산 기계): a dark metal case with its number keys on top, laid out as on every
    // calculator (7 8 9 at the back, 1 2 3 at the front, − + = beside them), and a brass result carriage at the back
    // showing its number in little windows. No crank: with a lever on its side it read as a slot machine (blind gate of
    // 2026-12-02). value: the number in the windows (up to 4 digits, '0' by default). name ('계산 기계'), tag, tagTone,
    // reveal.
    'mechanical-calculator': {
      footprint: 6.6,
      outlines: e => [boxOutline(e.x, e.y, 5.8, 4.8, 17), boxOutline(e.x, e.y + 1.85, 5.6, 1.1, 26, 14)],
      draw(g, e) {
        const value = String(e.value ?? 0);
        if (value.length > 4) throw new Error('Stage.objects.mechanical-calculator: up to 4 digits.');
        block(g, 0, 0, {w: 5.8, d: 4.8, h: 14, color: 'charcoal', r: 6});
        block(g, 0, 1.85, {w: 5.6, d: 1.1, h: 26, z: 14, color: 'brass', r: 4, shadow: false});
        const windows = onFace(0, 1.3, 28.5, g);
        value.padStart(4, '0').split('').forEach((digit, i) => {
          const u = (i - 1.5) * 17;
          make('rect', {x: u - 7.5, y: -9.5, width: 15, height: 19, rx: 2, fill: '#fffdf6', stroke: INK, 'stroke-width': 1.1}, windows);
          make('text', {x: u, y: 5.2, 'text-anchor': 'middle', 'font-size': 14.5, 'font-weight': 850, fill: INK, 'data-answer': 'value'}, windows).textContent = digit;
        });
        // The keys, from the back row to the front and left to right, so a nearer key is drawn over a farther one.
        [['7', '8', '9', '−'], ['4', '5', '6', '+'], ['1', '2', '3', '=']].forEach((row, r) => row.forEach((key, c) => {
          const kx = -2.05 + c * 1.3, ky = .7 - r * 1.2;
          block(g, kx, ky, {w: 1.15, d: 1.1, h: 3, z: 14, color: 'key', r: 3, shadow: false});
          const cap = make('g', {transform: topMatrix(kx, ky, 17)}, g);
          make('text', {x: 0, y: 4.3, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 850, fill: '#3d4a45'}, cap).textContent = key;
        }));
        thingName(g, e, '계산 기계', plus(P(-2.9, -2.4), -8, 16), 'right');
        thingTag(g, e, plus(P(0, 1.85, 40), 0, -22));
      },
    },

    // An abacus (a soroban): a wooden frame standing upright on two little feet, the beam across it, and on each of its
    // five rods one bead above the beam and four below, large enough that the beads read one by one (docs/stage-objects.md
    // 2.3). name ('주판'), tag, tagTone, reveal.
    abacus: {
      footprint: 7,
      outlines: e => [boxOutline(e.x, e.y, 7.6, .9, 72)],
      draw(g, e) {
        for (const x of [-3.2, 3.2]) block(g, x, 0, {w: .9, d: 1.4, h: 4, color: 'wood', r: 3});
        block(g, 0, 0, {w: 7.6, d: .5, h: 68, z: 4, color: 'wood', r: 5, shadow: false});
        const face = onFace(0, -.25, 38, g), W = 7.6 * 14 - 14, H = 68 - 14;
        // The open frame: the inside of the board, lighter, with the rods across it and the beads on them.
        make('rect', {x: -W / 2, y: -H / 2, width: W, height: H, rx: 3, fill: '#f4eee3', stroke: INK, 'stroke-width': 1.3}, face);
        const rods = 5, gap = W / rods, beam = -H / 2 + 15;
        for (let i = 0; i < rods; i++) {
          const u = -W / 2 + gap * (i + .5);
          make('path', {d: `M${u} ${-H / 2}V${H / 2}`, stroke: '#9b8b74', 'stroke-width': 1.4}, face);
          const bead = v => make('path', {d: `M${u - 7.5} ${v}L${u - 3.6} ${v - 3.6}H${u + 3.6}L${u + 7.5} ${v}L${u + 3.6} ${v + 3.6}H${u - 3.6}Z`, fill: '#6f5a4a', stroke: INK, 'stroke-width': 1, 'stroke-linejoin': 'round'}, face);
          bead(beam - 8.5);
          for (let k = 0; k < 4; k++) bead(H / 2 - 5 - k * 8);
        }
        make('rect', {x: -W / 2, y: beam - 1.8, width: W, height: 3.6, fill: '#b59c78', stroke: INK, 'stroke-width': 1}, face);
        thingName(g, e, '주판', plus(P(3.8, .45), 12, -6));
        thingTag(g, e, plus(P(0, .45, 72), 0, -22));
      },
    },

    // A dial thermometer (바늘 온도계): a round dial on a stand, its scale of ticks from -20 to 40 round the white face
    // and the numbers on the silver ring round it (out of the needle's way, wherever it points), °C at the bottom of the
    // ring, a small red thermometer under the hub, and a red needle. value: the temperature the needle points at (23 by
    // default; it reads anywhere along the scale, the dial's point in the analog-digital lesson). name ('바늘 온도계'),
    // tag, tagTone, reveal.
    'analog-thermometer': {
      footprint: 3.4,
      outlines: e => [boxOutline(e.x, e.y, 2.4, 2.4, 6), boxOutline(e.x, e.y, 7.6, .4, 132, 20)],
      draw(g, e) {
        standFoot(g, 16);
        const [x, y0] = P(0, 0, 21), R = 28, RIM = 54, y = y0 - RIM + 2, face = make('g', {class: 'cg-solid'}, g);
        make('circle', {cx: x, cy: y, r: RIM, fill: 'url(#cg-silver-top)', stroke: INK, 'stroke-width': 1.8, class: 'cg-outline'}, face);
        make('circle', {cx: x, cy: y, r: R, fill: '#fffdf8', stroke: INK, 'stroke-width': 1.2}, face);
        const min = -20, max = 40, from = 210, sweep = 240;
        const angle = t => (from - (t - min) / (max - min) * sweep) * Math.PI / 180;
        const at = (t, r) => [x + Math.cos(angle(t)) * r, y - Math.sin(angle(t)) * r];
        for (let t = min; t <= max; t += 5) {
          const [a, b] = [at(t, R - 2), at(t, t % 20 === 0 ? R - 8 : R - 5)];
          make('path', {d: `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`, stroke: INK, 'stroke-width': t % 20 === 0 ? 1.6 : 1, 'stroke-linecap': 'round'}, face);
        }
        for (const t of [-20, 0, 20, 40]) {
          const [tx, ty] = at(t, (R + RIM) / 2);
          make('text', {x: tx.toFixed(1), y: (ty + 4.7).toFixed(1), 'text-anchor': 'middle', 'font-size': 13.5, 'font-weight': 800, fill: INK}, face).textContent = String(t).replace('-', '−');
        }
        make('text', {x, y: y + (R + RIM) / 2 + 4.7, 'text-anchor': 'middle', 'font-size': 13.5, 'font-weight': 800, fill: INK}, face).textContent = '°C';
        bulb(face, x, y + 17, .55);
        const value = Math.max(min, Math.min(max, e.value ?? 23)), [nx, ny] = at(value, R - 4);
        make('path', {d: `M${x} ${y}L${nx.toFixed(1)} ${ny.toFixed(1)}`, stroke: '#c2412d', 'stroke-width': 2.6, 'stroke-linecap': 'round', 'data-answer': 'needle'}, face);
        make('circle', {cx: x, cy: y, r: 3.4, fill: INK}, face);
        thingName(g, e, '바늘 온도계', plus(P(1.2, 1.2), 12, -2));
        thingTag(g, e, [x, y - RIM - 20]);
      },
    },

    // A digital thermometer (숫자 온도계): the same stand, and on it a white body with a liquid crystal display showing
    // the temperature in digits and °C, a small red thermometer beside it. value: the number shown ('23.5' by default).
    // name ('숫자 온도계'), tag, tagTone, reveal.
    'digital-thermometer': {
      footprint: 3.4,
      outlines: e => [boxOutline(e.x, e.y, 2.4, 2.4, 6), boxOutline(e.x, e.y, 7.4, .4, 74, 20)],
      draw(g, e) {
        standFoot(g, 18);
        const [x, y0] = P(0, 0, 23), body = make('g', {class: 'cg-solid'}, g);
        const W = 112, H = 50, top = y0 - H;
        make('rect', {x: x - W / 2, y: top, width: W, height: H, rx: 10, fill: 'url(#cg-appliance-side)', stroke: INK, 'stroke-width': 1.8, class: 'cg-outline'}, body);
        bulb(body, x - W / 2 + 14, top + H / 2 + 9, .9);
        make('rect', {x: x - W / 2 + 26, y: top + 9, width: W - 34, height: H - 18, rx: 4, fill: '#c9d8c5', stroke: '#4f6a5d', 'stroke-width': 1.4}, body);
        const value = String(e.value ?? '23.5');
        make('text', {x: x + 13, y: top + H / 2 + 7, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 850, fill: '#1f2b27', 'data-answer': 'value'}, body).textContent = `${value}°C`;
        thingName(g, e, '숫자 온도계', plus(P(1.2, 1.2), 12, -2));
        thingTag(g, e, [x, top - 20]);
      },
    },

    // A power cable (전원 코드): a white cord lying on the floor and the wall plug at its end, standing with its two
    // round metal pins up, as a plug is drawn everywhere (plugCable). name ('전원 코드'), tag, tagTone, reveal.
    'power-cable': {
      footprint: 7,
      outlines: e => plugOutlines(e, 'power'),
      draw(g, e) { plugCable(g, e, 'power', '전원 코드'); },
    },

    // A display cable (화면 케이블, HDMI): a black cable on the floor and its plug standing up, a black housing and the
    // wide metal tip with the trapezoid opening of a display plug (plugCable). name ('화면 케이블'), tag, tagTone,
    // reveal.
    'display-cable': {
      footprint: 7,
      outlines: e => plugOutlines(e, 'display'),
      draw(g, e) { plugCable(g, e, 'display', '화면 케이블'); },
    },

    // A network cable (네트워크 선, LAN): a thick blue cable with the stripes of its twisted pairs and its clear plug
    // standing up, the coloured wires inside, the gold contacts at the tip and the latch on its back (plugCable).
    // name ('네트워크 선'), tag, tagTone, reveal.
    'network-cable': {
      footprint: 7,
      outlines: e => plugOutlines(e, 'network'),
      draw(g, e) { plugCable(g, e, 'network', '네트워크 선'); },
    },

    // A padlock: a brass body with its keyhole on the front and the steel shackle over it. open: true lifts the shackle
    // out of the body on one side (unlocked). name ('자물쇠'), tag, tagTone, reveal.
    padlock: {
      footprint: 4,
      outlines: e => [boxOutline(e.x, e.y, 3.3, 1.6, 62)],
      draw(g, e) {
        const lift = e.open ? 14 : 0, shackle = onFace(0, 0, 32 + lift, g);
        const loop = `M-13 ${e.open ? -7 : 12}V-15A13 13 0 0 1 13 -15V12`;
        make('path', {d: loop, fill: 'none', stroke: INK, 'stroke-width': 10, 'stroke-linecap': 'round', class: 'cg-outline'}, shackle);
        make('path', {d: loop, fill: 'none', stroke: '#cbd3d9', 'stroke-width': 6.2, 'stroke-linecap': 'round'}, shackle);
        block(g, 0, 0, {w: 3.3, d: 1.6, h: 32, color: 'brass', r: 6});
        const front = onFace(0, -.8, 15, g);
        make('circle', {cx: 0, cy: -2.5, r: 4, fill: '#3e3424'}, front);
        make('path', {d: 'M-2.1 0L-3.1 8.5H3.1L2.1 0Z', fill: '#3e3424'}, front);
        thingName(g, e, '자물쇠', plus(P(1.65, .8), 12, -2));
        thingTag(g, e, plus(P(0, .8, 62 + lift), 0, -20));
      },
    },

    // A trash bin: an open round bin, wider at the top, with ribs down its side, its rim, and crumpled paper inside.
    // name ('쓰레기통'), tag, tagTone, reveal.
    'trash-bin': {
      footprint: 4,
      outlines: e => [boxOutline(e.x, e.y, 3, 3, 52)],
      draw(g, e) {
        const T = -50, rt = [25, 12.5], rb = [19, 9.5], bin = make('g', {class: 'cg-solid'}, g);
        make('ellipse', {cx: 0, cy: 3, rx: 23, ry: 10, fill: '#3d5248', opacity: .22, filter: 'url(#cg-shadow)'}, bin);
        const side = `M${-rt[0]} ${T}L${-rb[0]} 0A${rb[0]} ${rb[1]} 0 0 0 ${rb[0]} 0L${rt[0]} ${T}A${rt[0]} ${rt[1]} 0 0 1 ${-rt[0]} ${T}Z`;
        make('path', {d: side, fill: 'url(#cg-bin-side)', class: 'cg-outline'}, bin);
        for (const k of [-.6, -.2, .2, .6]) {
          const xt = k * rt[0], xb = k * rb[0], yt = T + Math.sqrt(1 - k * k) * rt[1], yb = Math.sqrt(1 - k * k) * rb[1];
          make('path', {d: `M${xt.toFixed(1)} ${(yt + 4).toFixed(1)}L${xb.toFixed(1)} ${(yb - 4).toFixed(1)}`, stroke: '#6c7e77', 'stroke-width': 1.4, 'stroke-linecap': 'round'}, bin);
        }
        make('ellipse', {cx: 0, cy: T, rx: rt[0], ry: rt[1], fill: '#56645e'}, bin);
        // Crumpled paper in the bin, its top over the rim.
        make('path', {d: `M-12 ${T + 3}L-14 ${T - 6}L-8 ${T - 13}L0 ${T - 11}L6 ${T - 16}L13 ${T - 9}L11 ${T + 2}Z`, fill: '#fbfaf5', stroke: INK, 'stroke-width': 1.3, 'stroke-linejoin': 'round'}, bin);
        make('path', {d: `M-8 ${T - 6}L-2 ${T - 3}L4 ${T - 9}M2 ${T - 3}L7 ${T - 1}`, fill: 'none', stroke: '#b9b2a2', 'stroke-width': 1.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'}, bin);
        make('path', {d: `M${-rt[0]} ${T}A${rt[0]} ${rt[1]} 0 0 0 ${rt[0]} ${T}`, fill: 'none', stroke: '#a5b5ac', 'stroke-width': 3}, bin);
        make('path', {d: side, fill: 'none', stroke: INK, 'stroke-width': 1.8, 'stroke-linejoin': 'round'}, bin);
        make('ellipse', {cx: 0, cy: T, rx: rt[0], ry: rt[1], fill: 'none', stroke: INK, 'stroke-width': 1.8}, bin);
        thingName(g, e, '쓰레기통', [rt[0] + 10, -10]);
        thingTag(g, e, [0, T - 36]);
      },
    },

    // E-waste (전자 폐기물): a tall collection bin in a recycling bin's green with a big recycling mark on a white label on
    // its front, full to overflowing with thrown-away electronics standing out over its rim: an old phone with a cracked
    // glass, a circuit board with its chips, a piece of a keyboard, and a cable hanging over the rim to the floor (blind
    // gate 1 of 2026-12-02: a board, a phone and a cable lying apart read as a touchpad; gate 2: a low tray with a small
    // mark read as a toolbox or a parts box). The bin is the main thing, so it reads as one thing; its front and right
    // walls are drawn after what is in it, so the heap stands inside. name ('전자 폐기물'), tag, tagTone, reveal.
    'e-waste': {
      footprint: 6.4,
      outlines: e => [boxOutline(e.x, e.y, EWASTE.w, EWASTE.d, EWASTE.h), boxOutline(e.x, e.y + EWASTE.d / 2 + EWASTE.lid.back / 2, EWASTE.w, EWASTE.lid.back, EWASTE.lid.up, EWASTE.h)],
      draw(g, e) {
        const {w: W, d: D, h: H, over, lid: LID} = EWASTE, wall = .3;
        block(g, 0, 0, {w: W, d: D, h: H, color: 'recycling', r: 6});
        // The opening: the inside of the bin, in shade, inside the rim.
        const rim = [P(-W / 2 + wall, -D / 2 + wall, H), P(W / 2 - wall, -D / 2 + wall, H), P(W / 2 - wall, D / 2 - wall, H), P(-W / 2 + wall, D / 2 - wall, H)];
        make('polygon', {points: rim.map(c => c.map(n => n.toFixed(1)).join(',')).join(' '), fill: '#4f5d57', stroke: INK, 'stroke-width': 1.2, class: 'cg-solid'}, g);
        // Its lid, swung open on its back edge and leaning back: we see its underside.
        const lid = [P(-W / 2, D / 2, H), P(W / 2, D / 2, H), P(W / 2, D / 2 + LID.back, H + LID.up), P(-W / 2, D / 2 + LID.back, H + LID.up)];
        make('polygon', {points: lid.map(c => c.map(n => n.toFixed(1)).join(',')).join(' '), fill: Stage.palette.recycling[1][1], stroke: INK, 'stroke-width': 1.8, 'stroke-linejoin': 'round', class: 'cg-solid'}, g);
        // What is in it, from the back: the circuit board, the keyboard piece, the phone, each standing over the rim.
        block(g, -.75, .95, {w: 2.5, d: .22, h: H + 17, z: 4, color: 'circuit', r: 3, shadow: false});
        const board = onFace(-.75, .84, H + 9, g);
        for (const [u, v, w, h] of [[-15, -12, 12, 10], [3, -12, 10, 9]]) make('rect', {x: u, y: v, width: w, height: h, rx: 1.5, fill: '#2e3735', stroke: INK, 'stroke-width': 1}, board);
        make('path', {d: 'M-16 -15H-6M8 -3V2M-17 1H-12M13 1H17', stroke: '#e5d8a8', 'stroke-width': 1.4, 'stroke-linecap': 'round', fill: 'none'}, board);
        block(g, 1.05, .35, {w: 2.2, d: .3, h: H + 12, z: 4, color: 'base', r: 3, shadow: false});
        const keys = onFace(1.05, .2, H + 5, g);
        for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) make('rect', {x: -14 + c * 9.6 + (r ? 2 : 0), y: -6 + r * 8.6, width: 7.6, height: 7, rx: 1.4, fill: '#fffdf8', stroke: INK, 'stroke-width': .9}, keys);
        block(g, -.2, -.6, {w: 1.4, d: .24, h: H + over - 4, z: 4, color: 'charcoal', r: 3, shadow: false});
        const glass = onFace(-.2, -.72, H + 6, g);
        make('rect', {x: -7.5, y: -14, width: 15, height: 30, rx: 2, fill: '#2c3135'}, glass);
        make('path', {d: 'M-4.5 -12L0 -2L-4 6M0 -2L5.5 -7', fill: 'none', stroke: '#e9eef0', 'stroke-width': 1.3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'}, glass);
        // The bin's front and right walls over the lower part of the heap, and the recycling mark on a white label on
        // the front, as large as the front allows.
        block(g, 0, -D / 2 + wall / 2, {w: W, d: wall, h: H, color: 'recycling', r: 3, shadow: false});
        block(g, W / 2 - wall / 2, 0, {w: wall, d: D, h: H, color: 'recycling', r: 3, shadow: false});
        const label = onFace(-.35, -D / 2, H * .47, g);
        make('rect', {x: -20, y: -18, width: 40, height: 36, rx: 5, fill: '#fbfbf6', stroke: INK, 'stroke-width': 1.3}, label);
        const mark = make('g', {class: 'cg-solid', transform: `${faceMatrix(-.35, -D / 2, H * .47)} scale(1.2)`, fill: 'none', stroke: '#2f6a45'}, g);
        icons.recycle(mark);
        cable(g, [[1.35, -.5, H + 4], [1.9, -1.5, H + 1], [2.05, -1.95, H - 8], [2.5, -2.3, 2]], '#3b4340', 3.8);
        thingName(g, e, '전자 폐기물', plus(P(-W / 2, -D / 2), -8, 16), 'right');
        thingTag(g, e, plus(P(-.2, -.6, H + over), 0, -24));
      },
    },
  };
})();
