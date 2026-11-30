// One map per subject (dist/map.html?subject=<id>). A station is a lesson; a line is a chain of prerequisites.
const subjectMapScript = document.currentScript?.src;
// The generator fixes station order and bends. The browser shares the available height among rows.
(() => {
  const LEADING = 15, PADDING = 16, MIN_SCALE = .68, MAX_SCALE = 1.5;
  const NAME_SIZE = 12.5, MIN_NAME_PX = 10.05, MAX_NAME_SIZE = 14.5;
  const TRIP_RAIL_WIDTH = 6, TRIP_RING_WIDTH = 3.3;
  const INK = '#142620', MUTED = '#5b6f66', PANEL = '#eaf3eb';
  const subject = subjectMaps.find(map => map.id === new URLSearchParams(location.search).get('subject')) || subjectMaps[0];
  const trip = subject.layout === 'serpentine';
  const rowYs = [...new Set(subject.stations.map(station => station.y))].sort((a, b) => a - b);
  const rowStep = rowYs.length > 1 ? rowYs[1] - rowYs[0] : 1;
  const rowIndex = y => (y - rowYs[0]) / rowStep;
  const rowParts = [], turnEnds = [];
  let rowExtra = 0;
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
    return [svg('circle', {cx: x, cy: y, r: trip ? 6.2 : 7, fill: trip ? station.fill || '#fafcf7' : station.terminal || seen ? color : '#fff',
      stroke: planned && station.endpoint !== 'finish' ? MUTED : color, 'stroke-width': trip ? TRIP_RING_WIDTH : 3, ...dash})];
  }
  function label(station) {
    if (trip) {
      const above = station.side === 'above' && station !== currentStation;
      const besidePin = above && station.y === currentStation.y;
      return [svg('text', {class: besidePin ? 'name beside-pin' : 'name', x: station.x, y: station.y + (above ? -20 : 31),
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
      mark.setAttribute('transform', `translate(${x} ${y - 9})`);
      holder.append(mark, svg('text', {class: 'trip-here', 'text-anchor': 'start',
        x: x + 14.5, y: y - 29}, text('현재 위치', 'You are here')));
    }
  }
  function onRow(element, y) {
    const row = rowIndex(y);
    if (row) rowParts.push({element, row, transform: element.getAttribute('transform') || ''});
    return element;
  }

  function spreadRows(extra) {
    if (rowExtra === extra) return;
    rowExtra = extra;
    for (const {element, row, transform} of rowParts) {
      element.setAttribute('transform', `translate(0 ${row * extra}) ${transform}`);
    }
    // Each half of a turn ends at the new midpoint. Its radius, thickness and arrow size stay fixed.
    for (const {element, rail} of turnEnds) {
      const half = Math.sign(rail.toY - rail.y) * extra / 2;
      element.setAttribute('d', rail.d + ' V' + (rail.toY + half));
    }
  }

  function drawMap() {
    rowParts.length = turnEnds.length = 0;
    rowExtra = 0;
    network.setAttribute('aria-label', text(subject.ko + ' 지도', subject.en + ' map'));
    const parts = [];
    for (const rail of subject.rails) {
      const path = 'toY' in rail ? rail.d + ' V' + rail.toY : rail.d;
      const element = svg('path', {d: path, fill: 'none', stroke: rail.color, 'stroke-width': trip ? TRIP_RAIL_WIDTH : 8, 'stroke-linecap': trip ? 'butt' : 'round',
        'stroke-linejoin': 'round', 'aria-hidden': 'true', ...(rail.faded ? {opacity: .4} : {})});
      if ('toY' in rail) turnEnds.push({element, rail});
      parts.push(trip ? onRow(element, rail.y) : element);
    }
    for (const rail of subject.rails) {
      if (!rail.arrow) continue;
      const [x, y, angle] = rail.arrow;
      const arrow = svg('path', {d: 'M-3.3 -2.4 L2.5 0 -3.3 2.4Z', fill: '#fff',
        transform: `translate(${x} ${y}) rotate(${angle})`, 'aria-hidden': 'true'});
      parts.push(trip ? onRow(arrow, y) : arrow);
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
      const lineName = station.subjectCapstone ? flat(subject) + text(' 졸업 과제', ' capstone') : flat(line);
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
      parts.push(trip ? onRow(holder, station.y) : holder);
    }
    network.replaceChildren(...parts);
    fit();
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
    spreadRows(0);
    network.style.removeProperty('--station-name-size');
    const natural = scaleToFit(paddedBounds());
    const nameSize = Math.max(NAME_SIZE, Math.min(trip ? 16 : MAX_NAME_SIZE, (MIN_NAME_PX + (trip ? .35 : 0)) / Math.max(MIN_SCALE, natural)));
    network.style.setProperty('--station-name-size', nameSize + 'px');
    const word = network.querySelector('.trip-here');
    if (word) {
      const pinText = word.getBBox();
      for (const label of network.querySelectorAll('.beside-pin')) {
        const name = label.getBBox();
        const near = name.x < pinText.x + pinText.width + 9 && name.x + name.width > pinText.x - 9;
        label.setAttribute('y', currentStation.y + (near ? 31 : -20));
      }
    }
    let box = paddedBounds();
    if (trip && rowYs.length > 1) {
      const widthScale = Math.max(MIN_SCALE, Math.min(width / box.w, MAX_SCALE));
      const spare = height / widthScale - box.h;
      if (spare > 0) {
        spreadRows(spare / (rowYs.length - 1));
        box = paddedBounds();
      }
    }
    const fitScale = scaleToFit(box);
    const scale = Math.max(MIN_SCALE, fitScale);
    scroll.classList.toggle('fits', fitScale >= MIN_SCALE);
    network.setAttribute('viewBox', `${box.x} ${box.y} ${box.w} ${box.h}`);
    network.setAttribute('width', Math.floor(box.w * scale));
    network.setAttribute('height', Math.floor(box.h * scale));
    document.querySelector('.map-index').style.fontSize = (nameSize * network.getScreenCTM().a).toFixed(2) + 'px';
  }

  function drawChrome() {
    document.title = text(subject.ko + ' 지도 · Learning Trip', subject.en + ' map · Learning Trip');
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
      const query = new URLSearchParams({subject: map.id});
      if (new URLSearchParams(location.search).has('lang')) query.set('lang', courseI18n.lang);
      const link = html('a', {href: './map.html?' + query, textContent: name(map)});
      if (map === subject) link.setAttribute('aria-current', 'page');
      entries.push(link);
    }
    nav.replaceChildren(...entries);
    nav.querySelector('[aria-current=page]').scrollIntoView({block: 'nearest'});
    const shortcut = (key, ko, en) => html('span', {}, html('kbd', {textContent: key}), text(ko, en));
    document.querySelector('.topic-keys').replaceChildren(
      shortcut('↑', '이전 주제', 'Previous topic'), shortcut('↓', '다음 주제', 'Next topic'));

    if (trip) {
      const key = document.querySelector('.trip-key');
      key.replaceChildren();
      key.style.setProperty('--key-columns', Math.ceil(subject.lines.length / 2));
      for (const [index, line] of subject.lines.entries()) {
        const swatch = html('i', {});
        swatch.style.backgroundColor = line.color;
        const item = html('span', {}, swatch);
        item.append(html('b', {textContent: index + 1}));
        item.append(flat(line));
        key.append(item);
      }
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

  addEventListener('keydown', event => {
    if (!['ArrowUp', 'ArrowDown'].includes(event.key) || event.defaultPrevented || event.isComposing ||
        event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.target.isContentEditable ||
        event.target.closest?.('input, textarea, select, [role="textbox"], [role="slider"], [role="listbox"], [role="dialog"], dialog')) return;
    const links = [...document.querySelectorAll('.subject-list a')];
    const index = links.findIndex(link => link.hasAttribute('aria-current'));
    if (index < 0) return;
    event.preventDefault();
    if (event.repeat) return;
    const direction = event.key === 'ArrowDown' ? 1 : -1;
    location.assign(links[(index + direction + links.length) % links.length].href);
  });
  addEventListener('course:lang', draw);
  if (trip) addEventListener('pageshow', event => {
    if (!event.persisted) return;
    currentStation = lastLesson() || subject.stations[0];
    drawMap();
  });
  new ResizeObserver(fit).observe(scroll);
  draw();
})();

// On the public site a lesson station whose page is not published yet (several workers publish one lesson at a time)
// loses its link and reads as 준비 중, like a planned station. publish.py writes shared/public-pages.json.
if (subjectMapScript) fetch(new URL('public-pages.json', subjectMapScript), {cache: 'no-cache'})
  .then((response) => response.ok ? response.json() : null).then((pages) => {
    if (!Array.isArray(pages)) return;
    const have = new Set(pages);
    const mark = () => {
      for (const link of document.querySelectorAll('svg a.lesson[href]')) {
        const key = new URL(link.getAttribute('href'), location.href).pathname.split('/').slice(-2).join('/');
        if (have.has(key)) continue;
        link.removeAttribute('href');
        link.classList.replace('lesson', 'planned');
        link.setAttribute('aria-disabled', 'true');
        link.setAttribute('aria-label', (link.getAttribute('aria-label') ?? '') + ' · ' + (document.documentElement.lang === 'en' ? 'Coming soon' : '준비 중'));
      }
    };
    mark();
    new MutationObserver(mark).observe(document.body, {childList: true, subtree: true});
  }).catch(() => {});
