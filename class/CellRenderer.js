// Classe parente des renderers qui colorient une seule case de la grille
export default class CellRenderer {

  constructor({layout}) {
    this.layout = layout;
  }

  fillCell(ctx, cell, color) {
    const size = this.layout.cellSize;
    const {x, y} = this.layout.cellToTopLeft(cell);
    ctx.fillStyle = color;
    ctx.fillRect(x + 1, y + 1, size - 1, size - 1);
  }

}
