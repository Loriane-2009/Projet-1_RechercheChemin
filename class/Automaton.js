import Matrix2D from "./Matrix2D.js";

export default class Automaton {

  constructor({rows, cols, birth = [3], survival = [2, 3]}) {
    this.rows = rows;
    this.cols = cols;
    this.birth = new Set(birth);
    this.survival = new Set(survival);
    this.matrix = new Matrix2D(this.rows, this.cols);
  }

  randomize(aliveProbability) {
    this.matrix.forEach((row, col) => {
      const isAlive = Math.random() < aliveProbability;
      this.matrix.set(row, col, isAlive ? 1 : 0);
    });
  }

  isInside(row, col) {
    return this.matrix.isValidIndex(row, col);
  }

  isAlive(row, col) {
    return this.matrix.get(row, col) === 1;
  }

  switchState(row, col) {
    this.matrix.set(row, col, this.isAlive(row, col) ? 0 : 1);
  }

  countAliveNeighbors(row, col) {
    // Grille sans tore : les cases hors grille ne sont pas comptées
    const neighbors = this.matrix.getNeighborhoodIndexes(row, col);
    return neighbors.filter(([row, col]) => this.isAlive(row, col)).length;
  }

  // On calcule d'abord toutes les cases à changer, puis on les change :
  // sinon les cases déjà modifiées fausseraient le comptage des suivantes
  applyRule() {
    const toSwitch = [];
    this.matrix.forEach((row, col) => {
      const nbAlives = this.countAliveNeighbors(row, col);
      const isAlive = this.isAlive(row, col);
      if (
        (isAlive && !this.survival.has(nbAlives))
        || (!isAlive && this.birth.has(nbAlives))
      ) toSwitch.push([row, col]);
    });
    for (const [row, col] of toSwitch) this.switchState(row, col);
  }

  evolve(generations) {
    for (let i = 0; i < generations; i++) this.applyRule();
  }

}
