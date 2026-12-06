import Vector2D from './Vector2D.js';

export default class Circle {

  constructor({position, cell, radius, color}) {
    if (!Vector2D.isVector2D(position)) throw new TypeError('La position doit être une instance de Vector2D');

    this.position = position;   // position en pixels (centre du cercle)
    this.cell = cell;           // case occupée : { row, col }
    this.radius = radius;
    this.color = color;
  }

  draw(ctx) {
    ctx.beginPath();
    ctx.arc(this.position.x, this.position.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }

}
