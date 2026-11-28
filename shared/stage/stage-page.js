// Page glue for stage lessons, loaded at the end of the page just before the lesson's own script.
// It declares the page parts and camera values that the shared camera (engine.js: zoomBy, setCamera, resetView,
// enableCameraDrag) reads by these names, wires the zoom buttons and keys, and hands the page to Stage.create.
// A stage lesson's own script then holds only its content: lesson data, object types, and the scene function.
const byId = id => document.getElementById(id);
const viewport = byId('scene');
const drawing = byId('figure');
const viewWidth = 620;
let viewHeight = 280;  // follows the panel's shape (the stage reports it, onResize below)
const center = {x: viewWidth / 2, y: viewHeight / 2};
const camera = {x: 0, y: 0, zoom: 1};
const maxZoom = 2.2;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

byId('zoom-in').onclick = () => zoomBy(.3);
byId('zoom-out').onclick = () => zoomBy(-.3);
enableCameraDrag();
viewport.addEventListener('keydown', event => {
  if (camera.zoom === 1) return;
  const direction = {ArrowLeft: [-1, 0], ArrowUp: [0, -1], ArrowRight: [1, 0], ArrowDown: [0, 1]}[event.key];
  if (!direction) return;
  event.preventDefault();
  setCamera(camera.x + direction[0] * 18, camera.y + direction[1] * 18, camera.zoom);
});
window.addEventListener('keydown', event => {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
      event.target.closest?.('input, textarea, select, [contenteditable], [role="dialog"]')) return;
  if (event.key === '+') zoomBy(.3);
  else if (event.key === '-') zoomBy(-.3);
  else if (event.key === '0') resetView();
  else return;
  event.preventDefault();
});
setCamera(0, 0, 1);

Stage.page = {
  viewport, drawing,
  // The figure's frame follows the panel's shape.
  onResize(height) { viewHeight = height; center.y = height / 2; setCamera(0, 0, 1); },
};
