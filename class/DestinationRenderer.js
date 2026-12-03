// Dessine la case de destination
export default class DestinationRenderer {

  constructor({layout, color = '#e53935'}) {
    this.layout = layout;
    this.color = color;
  }

  draw(ctx, destination) {
    if (!destination) return;
    const size = this.layout.cellSize;
    const {x, y} = this.layout.cellToTopLeft(destination);
    ctx.fillStyle = this.color;
    ctx.fillRect(x + 1, y + 1, size - 1, size - 1);
  }

}
