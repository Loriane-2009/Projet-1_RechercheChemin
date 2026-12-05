// Dessine la case de départ du cercle
export default class StartRenderer {

  constructor({layout, color = '#66bb6a'}) {
    this.layout = layout;
    this.color = color;
  }

  draw(ctx, startCell) {
    const size = this.layout.cellSize;
    const {x, y} = this.layout.cellToTopLeft(startCell);
    ctx.fillStyle = this.color;
    ctx.fillRect(x + 1, y + 1, size - 1, size - 1);
  }

}
