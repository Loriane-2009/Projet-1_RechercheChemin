// Interactions : transforme un toucher / clic sur le canvas en case de la grille
export default class PointerController {

  constructor({canvas, layout, automaton, onCellSelected}) {
    this.canvas = canvas;
    this.layout = layout;
    this.automaton = automaton;
    this.onCellSelected = onCellSelected;

    // pointerdown : un seul événement pour la souris, le doigt et le stylet
    this.canvas.addEventListener('pointerdown', (event) => this.handlePointerDown(event));
  }

  handlePointerDown(event) {
    // clientX/Y sont relatifs à la fenêtre : on retire la position du canvas
    const rect = this.canvas.getBoundingClientRect();
    const cell = this.layout.positionToCell({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });

    // On ignore les contacts hors de la grille ou sur un mur
    if (!this.automaton.isWalkable(cell)) return;

    this.onCellSelected(cell);
  }

}
