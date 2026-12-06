import CellRenderer from './CellRenderer.js';

// Dessine la case de destination (rouge si atteignable, grise barrée sinon)
export default class DestinationRenderer extends CellRenderer {

  constructor({layout, reachableColor = '#e53935', unreachableColor = '#9e9e9e'}) {
    super({layout});
    this.reachableColor = reachableColor;
    this.unreachableColor = unreachableColor;
  }

  draw(ctx, destination, isReachable) {
    if (!destination) return;

    if (isReachable) {
      this.fillCell(ctx, destination, this.reachableColor);
    } else {
      this.fillCell(ctx, destination, this.unreachableColor);
      this.drawCross(ctx, destination);
    }
  }

  drawCross(ctx, cell) {
    const size = this.layout.cellSize;
    const {x, y} = this.layout.cellToTopLeft(cell);
    const margin = size * 0.25;

    ctx.strokeStyle = this.reachableColor;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + margin, y + margin);
    ctx.lineTo(x + size - margin, y + size - margin);
    ctx.moveTo(x + size - margin, y + margin);
    ctx.lineTo(x + margin, y + size - margin);
    ctx.stroke();
  }

}
