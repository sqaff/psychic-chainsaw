function setup() {
  createCanvas(800, 800);
}

function draw() {
  background(182, 196, 161);

  noStroke();

  translate(400, 400);
  //Outer Circle
  fill(255, 224, 236);
  circle(0, 0, 700);
  fill(31, 48, 17);
  circle(0, 0, 680);

  //Base "Petal"
  for (i = 0; i < 20; i++) {
    rotate(60);
    fill(247, 176, 196);
    square(110, 165, 100, 30, 120, 0, 120);
  }
  for (i = 0; i < 20; i++) {
    rotate(60);
    fill(140, 28, 60);
    square(110, 165, 100, 30, 120, 0, 120);
  }
  for (i = 0; i < 9; i++) {
    rotate(30);
    fill(247, 141, 59);
    square(110, 165, 100, 30, 120, 0, 120);
    fill(252, 161, 91);
    square(110, 165, 90, 30, 120, 0, 120);
  }
  for (i = 0; i < 9; i++) {
    rotate(30);
    fill(240, 199, 215);
    square(110, 165, 100, 30, 120, 0, 120);
    fill(255, 224, 236);
    square(110, 165, 90, 30, 120, 0, 120);
  }

  //Magenta --> Yellow Ring
  for (i = 0; i < 42; i++) {
    rotate(19);
    fill(110, 12, 53);
    ellipse(150, 0, 200, 40);
    fill(125, 12, 60);
    ellipse(150, 0, 180, 40);
    fill(138, 18, 69);
    ellipse(150, 0, 160, 40);
    fill(163, 24, 83);
    ellipse(150, 0, 140, 40);
    fill(252, 161, 91);
    ellipse(150, 0, 120, 40);
    fill(247, 141, 59);
    ellipse(160, 0, 60, 5);
  }
  //Pink "Petals"
  for (i = 0; i < 11; i++) {
    rotate(60);
    fill(184, 51, 105);
    square(10, 10, 80, 30, 120, 0, 120);
  }
  for (i = 0; i < 11; i++) {
    rotate(60);
    fill(207, 62, 121);
    square(10, 10, 80, 30, 120, 0, 120);
    fill(224, 70, 133);
    square(10, 10, 75, 30, 120, 0, 120);
    fill(245, 88, 153);
    square(10, 10, 70, 30, 120, 0, 120);
    fill(255, 115, 173);
    square(10, 10, 65, 30, 120, 0, 120);
  }
  //light pink "flower"
  for (i = 0; i < 10; i++) {
    rotate(60);
    fill(252, 141, 187);
    ellipse(0, 0, 20, 200);
  }
  //inner bright "star/flower"

  for (i = 0; i < 11; i++) {
    rotate(4);
    fill(245, 130, 130);
    ellipse(0, 0, 10, 100);
    fill(247, 143, 143);
    ellipse(0, 0, 10, 90);
    fill(245, 159, 159);
    ellipse(0, 0, 10, 80);
    fill(252, 177, 177);
    ellipse(0, 0, 10, 70);
    fill(252, 187, 187);
    ellipse(0, 0, 10, 60);
    fill(250, 200, 200);
    ellipse(0, 0, 10, 50);
    fill(252, 212, 212);
    ellipse(0, 0, 10, 40);
    fill(252, 222, 222);
    ellipse(0, 0, 10, 30);
    fill(247, 228, 228);
    ellipse(0, 0, 10, 20);
  }

  fill(250, 250, 250);
  circle(0, 0, 4);
}
