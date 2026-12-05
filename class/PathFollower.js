// Animation : fait suivre le flot au cercle, case par case, avec une tween par segment
export default class PathFollower {

  constructor({circle, automaton, layout, tweens, speed}) {
    this.circle = circle;
    this.automaton = automaton;
    this.layout = layout;
    this.tweens = tweens;
    this.speed = speed;          // en pixels par milliseconde
    this.isMoving = false;
  }

  start() {
    if (this.isMoving) return;
    this.moveToNextCell();
  }

  moveToNextCell() {
    const next = this.automaton.getNextCell(this.circle.cell);

    // false : destination atteinte, on arrête l'enchaînement
    if (next === false) {
      this.isMoving = false;
      return;
    }

    this.isMoving = true;
    const start = this.circle.position.clone();
    const end = this.layout.cellToCenter(next);

    this.tweens.create({
      from: 0,
      to: 1,
      dur: this.distance(start, end) / this.speed,   // les diagonales durent plus longtemps
      ease: 'linear',
      animate: (progress) => {
        this.circle.position = start.clone().lerp(end, progress);
      },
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
