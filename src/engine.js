export function createModel() {
  return { epoch: 0, x: 50, y: 20, history: [{ x: 50, y: 20 }] };
}
export function stepModel(model, paramA = 14, paramB = 12) {
  const a = (0.15 * paramA) / 14;
  const b = (0.013 * paramB) / 12;
  const nextX = Math.max(2, Math.min(180, model.x + (a * model.x - b * model.x * model.y) * 0.6));
  const nextY = Math.max(2, Math.min(180, model.y + (b * 0.45 * model.x * model.y - 0.1 * model.y) * 0.6));
  model.epoch += 1;
  model.x = Math.round(nextX * 100) / 100;
  model.y = Math.round(nextY * 100) / 100;
  model.history.push({ x: model.x, y: model.y });
  if (model.history.length > 80) model.history.shift();
  return model;
}
