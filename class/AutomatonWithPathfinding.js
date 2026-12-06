import Automaton from "./Automaton.js";
import { randomInt } from "../lib/math.js";

// Voisinage de Moore : directions droites d'abord, puis diagonales.
// Le BFS minimise le nombre de pas (une diagonale = 1 pas) : à égalité, il garde
// le premier chemin trouvé. Mettre les directions droites d'abord évite les zigzags.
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
  // Parcours en largeur qui part de la DESTINATION et s'étend vague par vague.
  // flowMap[case] = la case depuis laquelle on l'a atteinte = son prochain pas vers la destination.
  // Une case jamais atteinte reste à false : aucun chemin.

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
    this.flowMap[row][col] = false;   // destination : plus de case suivante
  }

  // --- Fin du code fourni ---

  // Case suivante vers la destination, ou false (destination atteinte ou inaccessible)
  getNextCell({row, col}) {
    return this.flowMap[row][col];
  }

  // --- Grottes ---

  // Case libre au hasard dans la plus grande grotte, ou null s'il n'y a aucun sol
  getRandomCellInLargestCave() {
    const cave = this.getLargestCave();
    if (cave.length === 0) return null;
    return cave[randomInt(0, cave.length - 1)];
  }

  getLargestCave() {
    // visited est partagé : chaque grotte n'est parcourue qu'une seule fois
    const visited = new Set();
    let largestCave = [];

    this.matrix.forEach((row, col) => {
      const cell = {row, col};
      if (!this.isWalkable(cell) || visited.has(this.cellKey(cell))) return;

      const cave = this.getCave(cell, visited);
      if (cave.length > largestCave.length) largestCave = cave;
    });
    return largestCave;
  }

  // Une grotte : cases libres atteignables depuis startCell (parcours en largeur)
  getCave(startCell, visited) {
    const cave = [];
    const frontier = [startCell];
    visited.add(this.cellKey(startCell));

    while (frontier.length > 0) {
      const cell = frontier.shift();
      cave.push(cell);
      this.getWalkableNeighbors(cell).forEach(next => {
        if (visited.has(this.cellKey(next))) return;
        visited.add(this.cellKey(next));
        frontier.push(next);
      });
    }
    return cave;
  }

  // Un Set compare les objets par référence : on passe par un texte "row,col"
  cellKey({row, col}) {
    return `${row},${col}`;
  }

}
