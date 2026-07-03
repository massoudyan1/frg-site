let img;
let particles = [];
let edgeColour;

// Hardcoded configuration variables replacing the sliders
const curliness = 0; // Range: 0 to 3
const velY = 1; // Range: 0.5 to 10
const velX = 1; // Range: 0.5 to 10

function preload() {
  img = loadImage("image.jpeg");
}

function setup() {
  // Defensive check: If the image fails to load, create a fallback canvas
  if (img) {
    img.resize(0, 800);
    createCanvas(img.width, img.height);
  } else {
    createCanvas(800, 800);
  }

  colorMode(HSB, 255);
  edgeColour = color(random(255), 255, 255, 10);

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
    this.pos.add(p5.Vector.mult(this.vel.x, this.vel.y));

    // Ensure we don't sample outside image boundaries
    let sampleX = constrain(floor(this.pos.x), 0, img.width - 1);
    let sampleY = constrain(floor(this.pos.y), 0, img.height - 1);

    // Read brightness in local RGB context
    colorMode(RGB, 255);
    let pixelColor = img.get(sampleX, sampleY);
    let ratio = brightness(pixelColor) / 255;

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
