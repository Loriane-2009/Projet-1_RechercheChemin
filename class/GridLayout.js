import Vector2D from "./Vector2D.js";

// Fait le lien entre la grille (row, col) et le canvas (pixels)
export default class GridLayout {

  constructor({width, height, cellSize}) {
    this.cellSize = cellSize;
    this.rows = Math.floor(height / cellSize);
    this.cols = Math.floor(width / cellSize);

    // Décalage pour centrer la grille dans le canvas
    this.offsetX = Math.floor((width - this.cols * cellSize) / 2);
    this.offsetY = Math.floor((height - this.rows * cellSize) / 2);
  }

  // Coin haut-gauche d'une case, en pixels
  cellToTopLeft({row, col}) {
    return new Vector2D({
      x: this.offsetX + col * this.cellSize,
      y: this.offsetY + row * this.cellSize,
    });
  }

  // Centre d'une case, en pixels
  cellToCenter({row, col}) {
    const half = this.cellSize / 2;
    return this.cellToTopLeft({row, col}).add(new Vector2D({x: half, y: half}));
  }

  // Case qui contient un point du canvas (peut être hors grille : vérifié ensuite par automaton.isWalkable)
  positionToCell({x, y}) {
    return {
      row: Math.floor((y - this.offsetY) / this.cellSize),
      col: Math.floor((x - this.offsetX) / this.cellSize),
    };
  }

}
