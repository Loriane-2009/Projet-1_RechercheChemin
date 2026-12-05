import Automaton from "./Automaton.js";

// Voisinage de Moore : directions droites d'abord, puis diagonales
const DIRECTIONS = [
  [-1, 0], [1, 0], [0, -1], [0, 1],
  [-1, -1], [-1, 1], [1, -1], [1, 1],
];

// Automate + recherche de chemin (parcours en largeur depuis la destination)
export default class AutomatonWithPathfinding extends Automaton {

  constructor(options) {
    super(options);
    this.initFlowMap();
  }

  // Une case est praticable si elle est dans la grille et que c'est du sol
  isWalkable({row, col}) {
    return this.isInside(row, col) && this.isAlive(row, col);
  }

  // Voisinage de Moore (8 cases), sans rebouclage sur les bords.
  // Une diagonale n'est permise que si les deux cases adjacentes sont libres
  // (on ne coupe pas le coin d'un mur).
  getWalkableNeighbors({row, col}) {
    const neighbors = [];
    for (const [dRow, dCol] of DIRECTIONS) {
      const next = {row: row + dRow, col: col + dCol};
      if (!this.isWalkable(next)) continue;

      const isDiagonal = dRow !== 0 && dCol !== 0;
      if (isDiagonal && !this.canCutCorner({row, col}, dRow, dCol)) continue;

      neighbors.push(next);
    }
    return neighbors;
  }

  canCutCorner({row, col}, dRow, dCol) {
    return this.isWalkable({row: row + dRow, col}) && this.isWalkable({row, col: col + dCol});
  }

  // --- Code BFS fourni dans le sujet ---

  initFlowMap() {
    this.flowMap = [];
    for (let row = 0; row < this.rows; row++) {
      this.flowMap[row] = [];
      for (let col = 0; col < this.cols; col++) {
        this.flowMap[row][col] = false;
      }
    }
  }

  flowFieldTo(row, col) {
    this.initFlowMap();
    const frontier = [];
    frontier.push({ row, col });
    this.flowMap[row][col] = { row, col };

    while (frontier.length > 0) {
      const cell = frontier.shift();

      this.getWalkableNeighbors(cell).forEach(next => {
        if (this.flowMap[next.row][next.col] === false) {
          frontier.push(next);
          this.flowMap[next.row][next.col] = cell;
        }
      });
    }
    this.flowMap[row][col] = false;
  }

  // --- Fin du code fourni ---

  // Case suivante vers la destination, ou false (destination atteinte ou inaccessible)
  getNextCell({row, col}) {
    return this.flowMap[row][col];
  }

  getWalkableCells() {
    const cells = [];
    this.matrix.forEach((row, col) => {
      if (this.isWalkable({row, col})) cells.push({row, col});
    });
    return cells;
  }

  // Case libre au hasard, ou null s'il n'y en a aucune
  getRandomWalkableCell() {
    const cells = this.getWalkableCells();
    if (cells.length === 0) return null;
    return cells[Math.floor(Math.random() * cells.length)];
  }

}
