// Dessine la case de destination (rouge si atteignable, grise barrée sinon)
export default class DestinationRenderer {

  constructor({layout, reachableColor = '#e53935', unreachableColor = '#9e9e9e'}) {
    this.layout = layout;
    this.reachableColor = reachableColor;
    this.unreachableColor = unreachableColor;
  }

  draw(ctx, destination, isReachable) {
    if (!destination) return;
    const size = this.layout.cellSize;
    const {x, y} = this.layout.cellToTopLeft(destination);

    ctx.fillStyle = isReachable ? this.reachableColor : this.unreachableColor;
    ctx.fillRect(x + 1, y + 1, size - 1, size - 1);

    if (!isReachable) this.drawCross(ctx, x, y, size);
  }

  drawCross(ctx, x, y, size) {
    const margin = size * 0.25;
    ctx.strokeStyle = '#e53935';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + margin, y + margin);
    ctx.lineTo(x + size - margin, y + size - margin);
    ctx.moveTo(x + size - margin, y + margin);
    ctx.lineTo(x + margin, y + size - margin);
    ctx.stroke();
  }

}
