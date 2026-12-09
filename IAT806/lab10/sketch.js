// IAT 806 · Lab 10

// every state a creature can be in
const STATES = {
  wandering: "wandering",
  chasing: "chasing",
  fleeing: "fleeing",
  // State idea: creatures stumble for a moment after running away.
  dizzy: "dizzy",
};

const creatures = [];

function setup() {
  let canvas = createCanvas(600, 400);
  canvas.parent("sketch-holder"); // put the canvas inside <div id="sketch-holder">

  for (let i = 0; i < 20; i++) {
    creatures.push(
      new Creature(random(width), random(height), randomPersonality()),
    );
  }
}

function draw() {
  background(240);

  const target = { x: mouseX, y: mouseY };

  for (let c of creatures) {
    c.update(target);
    c.show(target);
  }

  noStroke();
  fill(0);
  textSize(12);
  text("Move the mouse to lure them. Click nearby to scare them. Purple means dizzy.", 10, 20);
}

function mousePressed() {
  if (mouseX < 0 || mouseX >= width || mouseY < 0 || mouseY >= height) return;

  for (let c of creatures) {
    if (dist(c.x, c.y, mouseX, mouseY) < 150) {
      // State idea: start the timer so fleeing can end even at a wall.
      c.state = STATES.fleeing;
      c.stateEndsAt = millis() + 1000;
    }
  }
}

class Creature {
  constructor(x, y, personality) {
    this.x = x;
    this.y = y;
    this.personality = personality; // a Brave, a Timid, ... from personalities.js
    this.state = STATES.wandering;
    // State idea: keep track of when fleeing or dizziness should end.
    this.stateEndsAt = 0;
  }

  update(target) {
    let d = dist(this.x, this.y, target.x, target.y);

    switch (this.state) {
      case STATES.wandering:
        this.wander();
        if (d < 100) {
          this.state = STATES.chasing;
        }
        break;

      case STATES.chasing:
        this.personality.chase(this, target); // ask the personality
        if (d > 150) {
          this.state = STATES.wandering;
        }
        break;

      case STATES.fleeing:
        this.personality.flee(this, target); // ask the personality
        // State idea: switch from fleeing to dizzy for one second.
        if (d > 200 || millis() >= this.stateEndsAt) {
          this.state = STATES.dizzy;
          this.stateEndsAt = millis() + 1000;
        }
        break;

      // State idea: jitter in place until it is time to wander again.
      case STATES.dizzy:
        this.wander();
        if (millis() >= this.stateEndsAt) {
          this.state = STATES.wandering;
        }
        break;
    }

    // stay on the canvas
    this.x = constrain(this.x, 15, width - 15);
    this.y = constrain(this.y, 15, height - 15);
  }

  // jitter around
  wander() {
    this.x += random(-2, 2);
    this.y += random(-2, 2);
  }

  show(target) {
    stroke(0);
    strokeWeight(1);
    // State idea: purple lets you see when a creature is dizzy.
    if (this.state === STATES.fleeing) {
      fill(255, 90, 90);
    } else if (this.state === STATES.dizzy) {
      fill(190, 140, 240);
    } else {
      fill(this.personality.color);
    }
    circle(this.x, this.y, 30);

    // the eye looks at the target
    let angle = atan2(target.y - this.y, target.x - this.x);
    fill(255);
    circle(this.x + cos(angle) * 6, this.y + sin(angle) * 6, 12);
    fill(0);
    circle(this.x + cos(angle) * 8, this.y + sin(angle) * 8, 5);
  }
}
