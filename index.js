import AutomatonWithPathfinding from './class/AutomatonWithPathfinding.js';
import GridLayout from './class/GridLayout.js';
import TerrainRenderer from './class/TerrainRenderer.js';
import DestinationRenderer from './class/DestinationRenderer.js';

// Canvas
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;

// Grille
const layout = new GridLayout({width: canvas.width, height: canvas.height, cellSize: 32});

// Terrain : B678/S345678, 8 générations, calculées une seule fois
const automaton = new AutomatonWithPathfinding({
  rows: layout.rows,
  cols: layout.cols,
  birth: [6, 7, 8],
  survival: [3, 4, 5, 6, 7, 8],
});
automaton.randomize(0.55);
automaton.evolve(8);

// Test temporaire : destination au hasard (remplacée par le clic à l'étape 4)
const destination = automaton.getRandomWalkableCell();
if (destination) automaton.flowFieldTo(destination.row, destination.col);

// Rendu
const terrainRenderer = new TerrainRenderer({automaton, layout});
const destinationRenderer = new DestinationRenderer({layout});

// Boucle
function update(dt) {
  // plus tard : tweens.update(dt)
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  terrainRenderer.draw(ctx);
  destinationRenderer.draw(ctx, destination);
}

MainLoop
  .setUpdate(update)
  .setDraw(draw)
  .start();
