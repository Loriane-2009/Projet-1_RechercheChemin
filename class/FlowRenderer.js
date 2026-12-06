// Personnalisation : dessine une flèche dans chaque case, vers la case suivante du flot
const ARROWS = {
  '-1,-1': '↖', '-1,0': '↑', '-1,1': '↗',
  '0,-1': '←',               '0,1': '→',
  '1,-1': '↙',  '1,0': '↓',  '1,1': '↘',
};

export default class FlowRenderer {

  constructor({automaton, layout, color = '#555555'}) {
    this.automaton = automaton;
    this.layout = layout;
    this.color = color;
    this.isVisible = false;
  }

  toggle() {
    this.isVisible = !this.isVisible;
  }

  draw(ctx) {
    if (!this.isVisible) return;

    ctx.fillStyle = this.color;
    ctx.font = `${Math.floor(this.layout.cellSize * 0.6)}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    this.automaton.matrix.forEach((row, col) => {
      const next = this.automaton.getNextCell({row, col});
      if (next === false) return;

      // L'écart entre la case et la suivante donne la direction, ex. (1, 1) → ↘
      const arrow = ARROWS[`${next.row - row},${next.col - col}`];
      const {x, y} = this.layout.cellToCenter({row, col});
      ctx.fillText(arrow, x, y);
    });
  }

}
