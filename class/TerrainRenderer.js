// Dessine le terrain : sols (cellules vivantes), murs (cellules mortes) et lignes de la grille
export default class TerrainRenderer {

  constructor({automaton, layout, floorColor = '#ffffff', wallColor = '#000000', gridColor = '#999999'}) {
    this.automaton = automaton;
    this.layout = layout;
    this.floorColor = floorColor;
    this.wallColor = wallColor;
    this.gridColor = gridColor;
  }

  draw(ctx) {
    this.automaton.matrix.forEach((row, col) => this.drawCell(ctx, row, col));
  }

  drawCell(ctx, row, col) {
    const size = this.layout.cellSize;
    const {x, y} = this.layout.cellToTopLeft({row, col});

    ctx.fillStyle = this.automaton.isAlive(row, col) ? this.floorColor : this.wallColor;
    ctx.fillRect(x, y, size, size);

    // +0.5 pour une ligne de 1px nette
    ctx.strokeStyle = this.gridColor;
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 0.5, y + 0.5, size, size);
  }

}
