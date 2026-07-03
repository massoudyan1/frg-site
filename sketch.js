const N_FRAMES = 240;
let grph;

let sizes = [12, 18, 8];
let sizeIndex = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  pixelDensity(1);
  noStroke();

  grph = createGraphics(width, height);
  grph.background(255);
  grph.noStroke();
  grph.fill(0);
  const fontSize =
    windowWidth < 0.861 * windowHeight ? windowWidth / 6 : windowHeight / 6;
  grph.textFont("Arial", fontSize);
  grph.textAlign(CENTER, CENTER);
  grph.text("Frederik\nVestergaard\nGraversen", width / 2, height / 2);
  grph.filter(BLUR, 2);
  grph.loadPixels();
}

function handleSize() {
  return sizes[sizeIndex];
}

function mousePressed() {
  sizeIndex = sizeIndex + 1;
  if (sizeIndex >= sizes.length) {
    sizeIndex = 0;
  }
  return false;
}

function draw() {
  background(240);

  let s = handleSize();
  let t = (frameCount % N_FRAMES) / N_FRAMES;

  fill(250, 250, 0);
  pixelate(s, t);
  fill(40);
  pixelate(s, t + 6 / N_FRAMES);
}

function pixelate(s, t) {
  for (let x = 0; x < width; x += s) {
    let offset = sin(x / 8 + TAU * t) * s;
    for (let y = 0; y < height; y += s) {
      let col = 255;
      if (y + offset >= 0 && y + offset < height)
        col = getPixel(grph, x, y + offset, "r");
      if (col != undefined) circle(x, y + offset, map(col, 0, 255, s - 2, 0));
    }
  }
}

function getPixel(pg, x, y, mode) {
  let offset = mode == "r" ? 0 : mode == "g" ? 1 : 2;
  return pg.pixels[4 * (round(y) * pg.width + round(x)) + offset];
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);

  grph = createGraphics(width, height);
  grph.background(255);
  grph.noStroke();
  grph.fill(0);
  const fontSize =
    windowWidth < 0.861 * windowHeight ? windowWidth / 6 : windowHeight / 6;
  grph.textFont("Arial", fontSize);
  grph.textAlign(CENTER, CENTER);
  grph.text("Frederik\nVestergaard\nGraversen", width / 2, height / 2);
  grph.filter(BLUR, 2);

  grph.loadPixels();
}
