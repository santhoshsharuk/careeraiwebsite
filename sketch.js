// This is the correct code for YOUR sketch.js file

let particles = [];

function setup() {
  // Get the dimensions of the container
  let canvasContainer = document.getElementById('p5-canvas-container');
  let canvas = createCanvas(canvasContainer.offsetWidth, canvasContainer.offsetHeight);
  
  // Attach the canvas to the container
  canvas.parent('p5-canvas-container');

  // Create an array of particles
  // Use fewer particles on smaller screens for better performance
  const numParticles = window.innerWidth < 768 ? 70 : 150; 
  for (let i = 0; i < numParticles; i++) {
    particles.push(new Particle());
  }
}

function draw() {
  // Use a semi-transparent background to create a "trailing" effect
  background('rgba(18, 18, 36, 0.8)'); 
  
  // Loop through all particles to update and draw them
  for (let i = 0; i < particles.length; i++) {
    particles[i].createParticle();
    particles[i].moveParticle();
    particles[i].joinParticles(particles.slice(i));
  }
}

// This is the blueprint for a single Particle
class Particle {
  // Set up the particle's initial properties
  constructor() {
    this.x = random(0, width);
    this.y = random(0, height);
    this.r = random(1, 3); // Radius
    this.xSpeed = random(-0.5, 0.5);
    this.ySpeed = random(-0.3, 0.3);
  }

  // Draw the particle on the canvas
  createParticle() {
    noStroke();
    fill('rgba(200, 200, 255, 0.6)');
    circle(this.x, this.y, this.r);
  }

  // Update the particle's position
  moveParticle() {
    if (this.x < 0 || this.x > width) this.xSpeed *= -1;
    if (this.y < 0 || this.y > height) this.ySpeed *= -1;
    this.x += this.xSpeed;
    this.y += this.ySpeed;
  }

  // Draw lines between this particle and other nearby particles
  joinParticles(otherParticles) {
    otherParticles.forEach(element => {
      let dis = dist(this.x, this.y, element.x, element.y);
      if (dis < 95) { // Only draw a line if particles are close
        // Make the line fade out as the distance increases
        stroke(`rgba(255, 255, 255, ${1 - dis / 95})`); 
        line(this.x, this.y, element.x, element.y);
      }
    });
  }
}

// This function makes the canvas responsive to browser window resizing
function windowResized() {
  let canvasContainer = document.getElementById('p5-canvas-container');
  resizeCanvas(canvasContainer.offsetWidth, canvasContainer.offsetHeight);
}