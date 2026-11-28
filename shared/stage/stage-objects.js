// Objects shared by stage lessons (guide: docs/stage-lesson-guide.md, 7절). A lesson picks the ones it needs:
//   const {keyboard, computer, screen} = Stage.objects;
//   Stage.create({steps: lesson.steps, scene: sceneOf, types: {keyboard, computer, screen, /* its own */}});
// One drawing per object, so the same thing looks the same in every lesson. Changing a shape here changes every
// lesson that uses it: say so before you do, and check those lessons again.
// What each object reads from its scene entry (besides type, x, y) is listed above it.
Stage.objects = (() => {
  const {P, plus, block, pill, faceMatrix, icon, boxOutline, make, INK} = Stage;
  // Sizes in floor units (heights in screen units), for lessons that place labels beside these objects.
  const size = {keyboard: {w: 6.6, d: 4.2, h: 6}, photo: {half: 2.1}, computer: {half: 2.3, h: 44}, screen: {stand: 1.1}};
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

  return {
    size, picture,

    // A number keyboard with keys 1–6. typed: the numbers typed (their keys are green, the same height as the rest).
    keyboard: {
      footprint: 7.6,
      outlines: e => [boxOutline(e.x, e.y, KEYBOARD.w, KEYBOARD.d, KEYBOARD.h + 7)],
      draw(g, e) {
        block(g, 0, 0, {...KEYBOARD, color: 'base', r: 6});
        KEYS.forEach((row, r) => row.forEach((number, c) => {
          const typed = (e.typed ?? []).includes(number);
          const {top} = block(g, (c - 1) * 2, r ? -.98 : .98, {w: 1.65, d: 1.5, h: 7, z: KEYBOARD.h, r: 5, color: typed ? 'keyOn' : 'key', shadow: false});
          make('text', {x: top[0], y: top[1] + 6, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 850, fill: typed ? '#24521c' : '#6b7a74'}, g).textContent = number;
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
      },
    },

    // A name laid over the scene (a region's name in a recap step). at: [X, Y] on the screen, text, sub (a second
    // line), align: which edge of the pill sits on X ('left' | 'right' | 'center'), tone (default teal).
    label: {
      overlay: true,
      draw: (g, e) => pill(g, e.at[0], e.at[1], e.text, {tone: e.tone ?? 'teal', sub: e.sub, size: 14.5, align: e.align}),
    },
  };
})();
