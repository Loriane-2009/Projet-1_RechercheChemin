// Trajet du cercle : choix de la destination, puis déplacement case par case
// le long du flot, avec une tween par segment
export default class PathFollower {

  constructor({circle, automaton, layout, tweens, speed}) {
    this.circle = circle;
    this.automaton = automaton;
    this.layout = layout;
    this.tweens = tweens;
    this.speed = speed;          // en pixels par milliseconde

    this.isMoving = false;
    this.departureCell = {...circle.cell};
    this.destination = null;
    this.isDestinationReachable = false;
  }

  // Demande au cercle d'aller vers une case (ignorée pendant un trajet)
  goTo(cell) {
    if (this.isMoving) return;

    this.departureCell = {...this.circle.cell};   // copie, pour ne pas partager l'objet
    this.destination = cell;
    this.automaton.flowFieldTo(cell.row, cell.col);

    // Si la case du cercle vaut false (et qu'il n'est pas déjà arrivé), aucun chemin n'existe
    const isOnDestination = this.isCircleOn(cell);
    this.isDestinationReachable = isOnDestination || this.automaton.getNextCell(this.circle.cell) !== false;

    if (this.isDestinationReachable && !isOnDestination) this.moveToNextCell();
  }

  isCircleOn({row, col}) {
    return this.circle.cell.row === row && this.circle.cell.col === col;
  }

  moveToNextCell() {
    const next = this.automaton.getNextCell(this.circle.cell);

    // false : destination atteinte, on arrête l'enchaînement
    if (next === false) {
      this.isMoving = false;
      return;
    }

    this.isMoving = true;
    // start est cloné et ne doit plus bouger pendant la tween
    const start = this.circle.position.clone();
    const end = this.layout.cellToCenter(next);

    this.tweens.create({
      from: 0,
      to: 1,
      dur: this.distance(start, end) / this.speed,   // les diagonales durent plus longtemps
      ease: 'linear',
      animate: (progress) => {
        // lerp modifie le vecteur : on clone start pour garder le point de départ intact
        this.circle.position = start.clone().lerp(end, progress);
      },
      // Segment terminé : on met à jour la case puis on enchaîne le suivant (une seule tween à la fois)
      onComplete: () => {
        this.circle.cell = next;
        this.moveToNextCell();
      },
    });
  }

  distance(a, b) {
    return b.clone().add(a.clone().multiply(-1)).length();
  }

}
