import Automaton from './class/Automaton.js';
import GridLayout from './class/GridLayout.js';
import TerrainRenderer from './class/TerrainRenderer.js';

// Canvas
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;

// Grille
const layout = new GridLayout({width: canvas.width, height: canvas.height, cellSize: 30});

// Terrain : B678/S345678, 8 générations, calculées une seule fois
const automaton = new Automaton({
  rows: layout.rows,
  cols: layout.cols,
  birth: [6, 7, 8],
  survival: [3, 4, 5, 6, 7, 8],
});
automaton.randomize(0.55);
automaton.evolve(8);

// Rendu
const terrainRenderer = new TerrainRenderer({automaton, layout});

// Boucle
function update(dt) {
  // plus tard : tweens.update(dt)
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  terrainRenderer.draw(ctx);
}

MainLoop
  .setUpdate(update)
  .setDraw(draw)
  .start();
