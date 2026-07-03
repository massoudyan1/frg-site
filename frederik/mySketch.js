let img;
let particles = [];
let edgeColour;

// Hardcoded configuration variables replacing the sliders
const curliness = 0; // Range: 0 to 3
const velY = 1; // Range: 0.5 to 10
const velX = 1; // Range: 0.5 to 10

function preload() {
  img = loadImage("frederik.jpg");
}

function setup() {
  // Defensive check: If the image fails to load, create a fallback canvas
  if (img) {
    img.resize(0, 800);
    img.loadPixels();
    createCanvas(img.width, img.height);
  } else {
    createCanvas(800, 800);
  }

  colorMode(HSB, 255);
  edgeColour = color(random(255), 255, 255, 10);
  colorMode(RGB, 255);

  // Initialize particles
  for (let i = 0; i < 1000; i++) {
    particles[i] = new Particle();
  }
}

function draw() {
  for (let i = 0; i < particles.length; i++) {
    // Re-spawn particle if it drifts off-screen
    if (
      particles[i].pos.y < 0 ||
      particles[i].pos.y > height ||
      particles[i].pos.x < 0 ||
      particles[i].pos.x > width
    ) {
      particles[i] = new Particle();
    }

    particles[i].update();
    particles[i].show();
  }
}

// Read brightness (max of r/g/b, as p5's brightness() does) straight from
// the preloaded pixel array — avoids a canvas readback per particle per frame
function brightnessAt(x, y) {
  const i = 4 * (y * img.width + x);
  return max(img.pixels[i], img.pixels[i + 1], img.pixels[i + 2]);
}

class Particle {
  constructor() {
    this.pos = createVector(0, random(height));
    this.vel = createVector(velX, velY);
    this.past = this.pos.copy();
    this.c = color(0);
  }

  update() {
    this.past.set(this.pos.x, this.pos.y);

    // Advance position using global static velocity
    this.pos.add(this.vel);

    // Ensure we don't sample outside image boundaries
    let sampleX = constrain(floor(this.pos.x), 0, img.width - 1);
    let sampleY = constrain(floor(this.pos.y), 0, img.height - 1);

    let ratio = brightnessAt(sampleX, sampleY) / 255;

    // Turn velocity vector using global static curliness
    let angleRange = HALF_PI * pow(ratio, 3 - curliness);
    this.vel.rotate(random(-angleRange, angleRange));

    // Map color back using global edgeColour components
    this.c = color(
      map(ratio, 0, 1, 0, red(edgeColour)),
      map(ratio, 0, 1, 0, green(edgeColour)),
      map(ratio, 0, 1, 0, blue(edgeColour)),
      200 - ratio * 255,
    );
  }

  show() {
    stroke(this.c);
    line(this.pos.x, this.pos.y, this.past.x, this.past.y);
  }
}
