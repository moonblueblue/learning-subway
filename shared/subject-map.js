// One map per subject (dist/map.html?subject=<id>). A station is a lesson; a line is a chain of prerequisites.
// Positions come ready from scripts/subject_maps.py (dist/shared/subject-maps.js); this file only draws them.
(() => {
  const LEADING = 15, PADDING = 16, MIN_SCALE = .68, MAX_SCALE = 1.5;
  const NAME_SIZE = 12.5, MIN_NAME_PX = 10.05, MAX_NAME_SIZE = 14.5;
  const TRIP_RAIL_WIDTH = 6, TRIP_RING_WIDTH = 3.3;
  const INK = '#142620', MUTED = '#5b6f66', PANEL = '#eaf3eb';
  const subject = subjectMaps.find(map => map.id === new URLSearchParams(location.search).get('subject')) || subjectMaps[0];
  const trip = subject.layout === 'serpentine';
  const network = document.querySelector('.network');
  const scroll = document.querySelector('.map-scroll');
  const text = (ko, en) => courseI18n.lang === 'en' ? en : ko;
  const name = entry => text(entry.ko, entry.en);
  const flat = entry => name(entry).replace('\n', ' ');
  const endpointWord = station => station.endpoint === 'start' ? text('출발', 'Start') : text('도착', 'Finish');
  let done = new Set();
  try { done = new Set(JSON.parse(localStorage.getItem('learning-subway:done') || '[]')); } catch { /* storage unavailable */ }

  function svg(tag, attrs, label) {
    const element = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attrs || {})) element.setAttribute(key, value);
    if (label !== undefined) element.textContent = label;
    return element;
  }
  function html(tag, props, ...children) {
    const element = Object.assign(document.createElement(tag), props);
    element.append(...children);
    return element;
  }

  function mark(station) {
    const {x, y, color, kind} = station;
    const planned = kind === 'planned';
    const dash = planned ? {'stroke-dasharray': '3 3'} : {};
    const seen = station.ref && done.has(station.ref);
    if (kind === 'transfer') {
      return [svg('rect', {x: x - 9, y: y - 9, width: 18, height: 18, rx: 5, fill: '#fff', stroke: INK, 'stroke-width': 2.5}),
        svg('path', {d: `M${x - 3},${y - 4.5} L${x + 4},${y} L${x - 3},${y + 4.5} Z`, fill: INK})];
    }
    if (station.capsule) {
      return [svg('rect', {x: x - 14, y: y - 8.5, width: 28, height: 17, rx: 8.5, fill: seen ? '#d5efeb' : '#fff', stroke: INK, 'stroke-width': 2.5, ...dash})];
    }
    if (station.endpoint) {
      const flag = svg('g', {class: 'endpoint-flag', transform: `translate(${x} ${y})`, 'aria-hidden': 'true'});
      flag.setAttribute('stroke-width', TRIP_RAIL_WIDTH / 2);
      flag.append(svg('line', {x1: 0, y1: -61, x2: 0, y2: -6, stroke: color, 'stroke-linecap': 'round'}),
        svg('rect', {x: 0, y: -59, width: 41, height: 24, rx: 1.8,
          fill: '#fff', stroke: color}),
        svg('text', {x: 20.5, y: -47, dy: '.35em', 'text-anchor': 'middle'}, endpointWord(station)));
      return [flag, svg('circle', {cx: x, cy: y, r: 6.2, fill: '#fff',
          stroke: planned ? MUTED : color, 'stroke-width': TRIP_RING_WIDTH, ...dash})];
    }
    return [svg('circle', {cx: x, cy: y, r: trip ? 6.2 : 7, fill: trip ? '#fafcf7' : station.terminal || seen ? color : '#fff',
      stroke: planned ? MUTED : color, 'stroke-width': trip ? TRIP_RING_WIDTH : 3, ...dash})];
  }
  function label(station) {
    if (trip) {
      const above = station.side === 'above' && station !== currentStation;
      return [svg('text', {class: 'name', x: station.x, y: station.y + (above ? -15 : 25),
        'text-anchor': 'middle'}, (station.number ? station.number + ' ' : '') + flat(station))];
    }
    const rows = name(station).split('\n');
    return rows.map((row, i) => svg('text', {
      class: 'name', x: station.x, 'text-anchor': 'middle',
      y: station.side === 'below' ? station.y + 28 + LEADING * i : station.y - 18 - LEADING * (rows.length - 1 - i),
    }, row));
  }
  const waiting = () => text('준비 중', 'Coming soon');
  const leaving = station => text(station.ko.replace(/로$/, '') + ' 지도로', 'To the ' + station.en.replace(/^To /, '') + ' map');

  function lastLesson() {
    try {
      const here = JSON.parse(localStorage.getItem('learning-subway:here'));
      const key = 'learning-trip:here:' + subject.id;
      const matchesCourse = here?.roadmap === subject.roadmap && (!subject.aiLine || here.line === subject.aiLine);
      const latest = matchesCourse && here.ref && subject.stations.find(s => s.ref === here.ref);
      if (latest) {
        localStorage.setItem(key, latest.ref);
        return latest;
      }
      const saved = localStorage.getItem(key);
      return saved && subject.stations.find(s => s.ref === saved);
    } catch { /* progress is optional */ }
  }
  let currentStation = trip && (lastLesson() || subject.stations[0]);
  const pinShape = 'M0 0 C-2 -5 -9 -11 -9 -17 A9 9 0 1 1 9 -17 C9 -11 2 -5 0 0Z';
  function pin() {
    const group = svg('g', {'aria-hidden': 'true'});
    group.append(svg('path', {d: pinShape, fill: '#d7352d', stroke: '#fff', 'stroke-width': 1.6}),
      svg('circle', {cx: 0, cy: -17, r: 3.1, fill: '#fff'}));
    return group;
  }
  function tripMarkers(station, holder) {
    const {x, y} = station;
    if (station === currentStation) {
      const mark = pin();
      const pinY = y - (station.endpoint ? 4 : 9);
      const pinX = x + (station.endpoint ? 9 : 0);
      mark.setAttribute('transform', `translate(${pinX} ${pinY}) rotate(${station.endpoint ? 22 : 0})`);
      holder.append(mark, svg('text', {class: 'trip-here', x: pinX + 13, y: pinY - 20}, text('현재 위치', 'You are here')));
    }
  }
  function drawMap() {
    network.setAttribute('aria-label', text(subject.ko + ' 지도', subject.en + ' map'));
    const parts = [];
    for (const rail of subject.rails) {
      parts.push(svg('path', {d: rail.d, fill: 'none', stroke: rail.color, 'stroke-width': trip ? TRIP_RAIL_WIDTH : 8, 'stroke-linecap': trip ? 'butt' : 'round',
        'stroke-linejoin': 'round', 'aria-hidden': 'true', ...(rail.faded ? {opacity: .4} : {})}));
    }
    for (const rail of subject.rails) {
      if (!rail.arrow) continue;
      const [x, y, angle] = rail.arrow;
      parts.push(svg('path', {d: 'M-3.3 -2.4 L2.5 0 -3.3 2.4Z', fill: '#fff',
        transform: `translate(${x} ${y}) rotate(${angle})`, 'aria-hidden': 'true'}));
    }
    for (const badge of subject.badges) {
      const group = svg('g', {class: 'badge', 'aria-hidden': 'true'});
      group.append(svg('circle', {cx: badge.x, cy: badge.y, r: 10.5, fill: badge.color, stroke: PANEL, 'stroke-width': 2.5}),
        svg('text', {x: badge.x, y: badge.y + 4.3, 'text-anchor': 'middle'}, badge.num));
      parts.push(group);
    }
    for (const title of subject.labels) {
      parts.push(svg('text', {class: 'title', x: title.x, y: title.y, 'text-anchor': title.anchor, fill: title.color, 'aria-hidden': 'true'}, name(title)));
    }
    for (const station of subject.stations) {
      const line = subject.lines[station.line];
      const lineName = flat(line);
      let holder;
      if (station.href) {
        const described = station.kind === 'transfer' ? leaving(station) : flat(station) + ' · ' + lineName;
        holder = svg('a', {href: station.href, class: station.kind, 'aria-label': described});
        if (station.ref) holder.addEventListener('click', () => {
          try { localStorage.setItem('learning-trip:here:' + subject.id, station.ref); } catch { /* optional */ }
        });
        // A larger target than the 14 px mark.
        holder.append(svg('circle', {cx: station.x, cy: station.y, r: 15, fill: 'transparent'}));
      } else {
        const described = station.kind === 'planned' ? flat(station) + ' · ' + lineName + ' · ' + waiting() : flat(station);
        holder = svg('g', {class: station.kind, role: 'img', 'aria-label': described});
      }
      if (station.endpoint) holder.setAttribute('aria-label', endpointWord(station) + ' · ' + holder.getAttribute('aria-label'));
      if (station.ref) holder.dataset.ref = station.ref;
      holder.append(...mark(station), ...label(station));
      if (trip) tripMarkers(station, holder);
      parts.push(holder);
    }
    network.replaceChildren(...parts);
    fit();
  }

  function placeCurrentLabel() {
    const word = network.querySelector('.trip-here');
    if (!word) return;
    const {x, y, endpoint} = currentStation;
    const preferRight = endpoint || x < Math.max(...subject.stations.map(s => s.x));
    const boxes = [...network.querySelectorAll('.name, .endpoint-flag rect')].map(n => n.getBoundingClientRect());
    for (const lift of [0, 12, 20]) {
      for (const right of [preferRight, !preferRight]) {
        word.setAttribute('text-anchor', right ? 'start' : 'end');
        word.setAttribute('x', x + (right ? (endpoint ? 29 : 13) : -13));
        word.setAttribute('y', y - (endpoint ? 19 : 29) - lift);
        const r = word.getBoundingClientRect();
        if (boxes.every(b => r.right + 2 <= b.left || r.left >= b.right + 2 ||
                             r.bottom + 2 <= b.top || r.top >= b.bottom + 2)) return;
      }
    }
  }

  function fit() {
    const width = scroll.clientWidth, height = scroll.clientHeight;
    if (!width || !height || !network.hasChildNodes()) return;
    const paddedBounds = () => {
      const box = network.getBBox();
      return {x: box.x - PADDING, y: box.y - PADDING,
              w: box.width + PADDING * 2, h: box.height + PADDING * 2};
    };
    const scaleToFit = box => Math.min(width / box.w, height / box.h, MAX_SCALE);
    // Use the drawn rails and labels, rather than the map's nominal coordinate range, to balance its margins.
    network.style.removeProperty('--station-name-size');
    placeCurrentLabel();
    const natural = scaleToFit(paddedBounds());
    const nameSize = Math.max(NAME_SIZE, Math.min(trip ? 16 : MAX_NAME_SIZE, (MIN_NAME_PX + (trip ? .35 : 0)) / Math.max(MIN_SCALE, natural)));
    network.style.setProperty('--station-name-size', nameSize + 'px');
    placeCurrentLabel();
    const box = paddedBounds();
    const fitScale = scaleToFit(box);
    const scale = Math.max(MIN_SCALE, fitScale);
    scroll.classList.toggle('fits', fitScale >= MIN_SCALE);
    network.setAttribute('viewBox', `${box.x} ${box.y} ${box.w} ${box.h}`);
    network.setAttribute('width', Math.floor(box.w * scale));
    network.setAttribute('height', Math.floor(box.h * scale));
  }

  function drawChrome() {
    document.title = text(subject.ko + ' 지도 · Learning Subway', subject.en + ' map · Learning Subway');
    document.querySelector('#subject-name').replaceChildren(
      html('strong', {textContent: name(subject)}), html('span', {textContent: text(subject.question, subject.questionEn)}));

    const nav = document.querySelector('.subject-list');
    nav.setAttribute('aria-label', text('주제 지도', 'Subject maps'));
    const entries = [];
    let group;
    for (const map of subjectMaps) {
      // Like the hub's list: no group headings, one rule before the AI subjects.
      if (map.group === 'AI' && group && group !== 'AI') entries.push(document.createElement('hr'));
      group = map.group;
      const link = html('a', {href: './map.html?subject=' + map.id, textContent: name(map)});
      if (map === subject) link.setAttribute('aria-current', 'page');
      entries.push(link);
    }
    nav.replaceChildren(...entries);

    if (trip) {
      document.querySelector('.sheet').classList.add('trip-sheet');
      const key = html('div', {className: 'trip-key'});
      key.style.setProperty('--key-columns', Math.ceil(subject.lines.length / 2));
      for (const line of subject.lines) {
        const swatch = html('i', {});
        swatch.style.backgroundColor = line.color;
        const item = html('span', {}, swatch);
        if (line.num) item.append(html('b', {textContent: line.num}));
        item.append(line.num ? flat(line) : text('본선', 'Main line'));
        key.append(item);
      }
      const heading = html('div', {className: 'trip-heading'}, html('small', {textContent: 'Learning Trip'}),
        html('h2', {textContent: name(subject)}), key);
      document.querySelector('.trip-heading')?.remove();
      scroll.before(heading);
    }


    const icon = children => { const picture = svg('svg', {width: 30, height: 18, viewBox: '0 0 30 18', 'aria-hidden': 'true'}); picture.append(...children); return picture; };
    const legend = [
      [[svg('circle', {cx: 15, cy: 9, r: 6, fill: '#fff', stroke: INK, 'stroke-width': 3})], text('공개 레슨', 'Available lessons')],
      [[svg('circle', {cx: 15, cy: 9, r: 6, fill: '#fff', stroke: MUTED, 'stroke-width': 3, 'stroke-dasharray': '3 3'})], text('준비 중인 레슨', 'Planned lessons')],
      [[svg('rect', {x: 2, y: 1.5, width: 26, height: 15, rx: 7.5, fill: '#fff', stroke: INK, 'stroke-width': 2.5})], text('노선이 갈라지는 역', 'A line leaves here')],
      [[svg('rect', {x: 7, y: 1, width: 16, height: 16, rx: 5, fill: '#fff', stroke: INK, 'stroke-width': 2.5}),
        svg('path', {d: 'M12.5,5 L19,9 L12.5,13 Z', fill: INK})], text('다른 주제로 이동', 'Other subject maps')],
    ];
    // Only the marks this map uses.
    const used = [subject.stations.some(station => station.kind === 'lesson'), subject.stations.some(station => station.kind === 'planned'), subject.stations.some(station => station.capsule),
      subject.stations.some(station => station.kind === 'transfer')];
    let items = legend.filter((entry, i) => used[i]).map(([shapes, words]) => html('span', {}, icon(shapes), words));
    if (trip) {
      const here = svg('svg', {width: 18, height: 18, viewBox: '-14 -28 28 28', 'aria-hidden': 'true'});
      here.append(pin());
      items.unshift(html('span', {}, here, text('현재 위치', 'You are here')));
    }
    document.querySelector('.map-legend').replaceChildren(...items);
  }

  function draw() {
    drawChrome();
    drawMap();
  }

  addEventListener('course:lang', draw);
  if (trip) addEventListener('pageshow', event => {
    if (!event.persisted) return;
    currentStation = lastLesson() || subject.stations[0];
    drawMap();
  });
  new ResizeObserver(fit).observe(scroll);
  draw();
})();
