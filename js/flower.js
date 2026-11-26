class Flower {
  constructor(x, y, hue, size) {
    this.x = x;
    this.y = y;
    this.hue = hue;
    this.midSize = size;
    this.petalDist = size / 2 + random(0, 10);
    this.numOfPetals = random(7, 20);
    this.rotation = 0;
    this.rotationSpeed = random(-0.01, 0.01);
  }

  draw() {
    colorMode(HSB, 100);
    noStroke();
    fill(this.hue, 100, 100);
    circle(this.x, this.y, this.midSize);

    for (let num = 0; num < this.numOfPetals; num++) {
      let angle = (TWO_PI * num) / this.numOfPetals + this.rotation;
      // let px = this.petalDist * cos(angle);
      // let py = this.petalDist * sin(angle);
      let branch = createVector(this.petalDist, 0); // Above's alternative
      branch.rotate(angle);

      // circle(this.x + px, this.y + py, 10);
      circle(this.x + branch.x, this.y + branch.y, 10);
    }
    this.rotation = this.rotation + this.rotationSpeed;
  }
}
