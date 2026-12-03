// Canvas
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;

// Boucle
function update(dt) {
  // plus tard : tweens.update(dt)
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'tomato';
  ctx.fillRect(20, 20, 100, 100); // test : un carré doit apparaître
}

MainLoop
  .setUpdate(update)
  .setDraw(draw)
  .start();