import AutomatonWithPathfinding from './class/AutomatonWithPathfinding.js';
import GridLayout from './class/GridLayout.js';
import Circle from './class/Circle.js';
import TerrainRenderer from './class/TerrainRenderer.js';
import StartRenderer from './class/StartRenderer.js';
import DestinationRenderer from './class/DestinationRenderer.js';
import FlowRenderer from './class/FlowRenderer.js';
import PointerController from './class/PointerController.js';
import PathFollower from './class/PathFollower.js';
import Tweens from './class/Tweens.js';

// Canvas
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;

// Grille
const layout = new GridLayout({width: canvas.width, height: canvas.height, cellSize: 32});

// Terrain : B678/S345678, 8 générations, calculées une seule fois
function createTerrain() {
  const terrain = new AutomatonWithPathfinding({
    rows: layout.rows,
    cols: layout.cols,
    birth: [6, 7, 8],
    survival: [3, 4, 5, 6, 7, 8],
  });
  terrain.randomize(0.55);
  terrain.evolve(8);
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

// Cercle : au centre d'une case libre, rayon qui tient dans la case
const circle = new Circle({
  position: layout.cellToCenter(startCell),
  cell: startCell,
  radius: layout.cellSize * 0.35,
  color: 'tomato',
});

// Animation du déplacement
const tweens = new Tweens();
const pathFollower = new PathFollower({
  circle,
  automaton,
  layout,
  tweens,
  speed: 0.2,   // pixels par milliseconde
});

// Case de départ du trajet en cours (au début : là où le cercle est apparu)
let departureCell = startCell;

// Destination choisie par l'utilisateur
let destination = null;
let isDestinationReachable = false;

function selectDestination(cell) {
  // Pendant le trajet, les nouvelles demandes sont ignorées
  if (pathFollower.isMoving) return;

  departureCell = {...circle.cell};
  destination = cell;
  automaton.flowFieldTo(cell.row, cell.col);

  const isOnDestination = circle.cell.row === cell.row && circle.cell.col === cell.col;
  // Si la case du cercle vaut false (et qu'il n'est pas déjà arrivé), aucun chemin n'existe
  isDestinationReachable = isOnDestination || automaton.getNextCell(circle.cell) !== false;

  if (isDestinationReachable && !isOnDestination) pathFollower.start();
}

// Interactions
new PointerController({canvas, layout, automaton, onCellSelected: selectDestination});

// Rendu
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

// Boucle
function update(dt) {
  tweens.update(dt);
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  terrainRenderer.draw(ctx);
  startRenderer.draw(ctx, departureCell);
  destinationRenderer.draw(ctx, destination, isDestinationReachable);
  flowRenderer.draw(ctx);
  circle.draw(ctx);
}

MainLoop
  .setSimulationTimestep(1000 / 60)
  .setUpdate(update)
  .setDraw(draw)
  .start();
