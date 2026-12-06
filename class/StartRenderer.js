import CellRenderer from './CellRenderer.js';

// Dessine la case de départ du trajet en cours
export default class StartRenderer extends CellRenderer {

  constructor({layout, color = '#66bb6a'}) {
    super({layout});
    this.color = color;
  }

  draw(ctx, departureCell) {
    this.fillCell(ctx, departureCell, this.color);
  }

}
