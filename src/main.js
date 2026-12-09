import { createModel, stepModel } from './engine.js';
const canvas = document.getElementById('sim-canvas');
const ctx = canvas.getContext('2d');
let model = createModel();
function render() {
  document.getElementById('k-ep').textContent = String(model.epoch);
  document.getElementById('k-m1').textContent = String(model.x);
  document.getElementById('k-m2').textContent = String(model.y);
  ctx.fillStyle = '#050914'; ctx.fillRect(0, 0, canvas.width, canvas.height);
  const h = model.history;
  const drawSeries = (key, color) => {
    ctx.strokeStyle = color; ctx.lineWidth = 2.4; ctx.beginPath();
    h.forEach((pt, i) => {
      const x = 16 + (i / Math.max(1, h.length - 1)) * (canvas.width - 32);
      const y = canvas.height - 20 - (pt[key] / 180) * (canvas.height - 40);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
  };
  drawSeries('x', '#38bdf8');
  drawSeries('y', '#a855f7');
}
document.getElementById('step-btn').addEventListener('click', () => {
  const a = Number(document.getElementById('g-a').value);
  const b = Number(document.getElementById('g-b').value);
  for (let i = 0; i < 10; i++) stepModel(model, a, b);
  render();
});
document.getElementById('rst-btn').addEventListener('click', () => { model = createModel(); render(); });
render();
