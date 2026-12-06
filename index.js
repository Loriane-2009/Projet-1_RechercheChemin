import AutomatonWithPathfinding from './class/AutomatonWithPathfinding.js';
import GridLayout from './class/GridLayout.js';
import Circle from './class/Circle.js';
import Tweens from './class/Tweens.js';
import PathFollower from './class/PathFollower.js';
import PointerController from './class/PointerController.js';
import TerrainRenderer from './class/TerrainRenderer.js';
import StartRenderer from './class/StartRenderer.js';
import DestinationRenderer from './class/DestinationRenderer.js';
import FlowRenderer from './class/FlowRenderer.js';

// --- Réglages ---
const CELL_SIZE = 32;                     // taille d'une case en pixels
const ALIVE_PROBABILITY = 0.55;           // proportion de sol au départ
const BIRTH_RULE = [6, 7, 8];             // règle B678
const SURVIVAL_RULE = [3, 4, 5, 6, 7, 8]; // règle S345678
const GENERATIONS = 8;
const CIRCLE_RADIUS_RATIO = 0.35;         // rayon du cercle / taille d'une case
const CIRCLE_SPEED = 0.2;                 // pixels par milliseconde

// --- Canvas et grille ---
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;

const layout = new GridLayout({width: canvas.width, height: canvas.height, cellSize: CELL_SIZE});

// --- Terrain (calculé une seule fois) ---
function createTerrain() {
  const terrain = new AutomatonWithPathfinding({
    rows: layout.rows,
    cols: layout.cols,
    birth: BIRTH_RULE,
    survival: SURVIVAL_RULE,
  });
  terrain.randomize(ALIVE_PROBABILITY);
  terrain.evolve(GENERATIONS);
  return terrain;
}

// Le cercle démarre dans la plus grande grotte.
// On régénère le terrain tant qu'il n'existe aucune case libre.
let automaton = createTerrain();
let startCell = automaton.getRandomCellInLargestCave();
while (startCell === null) {
  automaton = createTerrain();
  startCell = automaton.getRandomCellInLargestCave();
}

// --- Cercle et trajet ---
const circle = new Circle({
  position: layout.cellToCenter(startCell),
  cell: startCell,
  radius: CELL_SIZE * CIRCLE_RADIUS_RATIO,
  color: 'tomato',
});

const tweens = new Tweens();
const pathFollower = new PathFollower({circle, automaton, layout, tweens, speed: CIRCLE_SPEED});

// --- Interactions ---
// Le contrôleur ne fait que signaler la case touchée : c'est PathFollower qui décide quoi en faire
new PointerController({
  canvas,
  layout,
  automaton,
  onCellSelected: (cell) => pathFollower.goTo(cell),
});

// --- Rendu ---
const terrainRenderer = new TerrainRenderer({automaton, layout});
const startRenderer = new StartRenderer({layout});
const destinationRenderer = new DestinationRenderer({layout});
const flowRenderer = new FlowRenderer({automaton, layout});

// Personnalisation : bouton pour afficher / masquer les flèches du flot
const toggleFlowButton = document.querySelector('#toggle-flow');
toggleFlowButton.addEventListener('click', () => {
  flowRenderer.toggle();
  toggleFlowButton.textContent = flowRenderer.isVisible ? 'Masquer les flèches' : 'Afficher les flèches';
});

// --- Boucle ---
// update : logique (tweens) à pas fixe ; draw : uniquement le dessin
function update(dt) {
  tweens.update(dt);
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  terrainRenderer.draw(ctx);
  startRenderer.draw(ctx, pathFollower.departureCell);
  destinationRenderer.draw(ctx, pathFollower.destination, pathFollower.isDestinationReachable);
  flowRenderer.draw(ctx);
  circle.draw(ctx);
}

MainLoop
  .setSimulationTimestep(1000 / 60)
  .setUpdate(update)
  .setDraw(draw)
  .start();
