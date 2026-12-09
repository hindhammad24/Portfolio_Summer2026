// what every personality has: a colour, a chase() and a flee()
class Personality {
  constructor(color, fleeSpeed) {
    this.color = color;
    this.fleeSpeed = fleeSpeed;
  }

  // every personality writes its own chase()
  chase(creature, target) {}

  // run straight away from the target.
  // A personality can use this one, or write its own flee().
  flee(creature, target) {
    let angle = atan2(creature.y - target.y, creature.x - target.x);
    creature.x += cos(angle) * this.fleeSpeed;
    creature.y += sin(angle) * this.fleeSpeed;
  }
}

class Brave extends Personality {
  constructor() {
    super([255, 200, 0], 2); // yellow, flees slowly
  }

  // comes at you fast
  chase(creature, target) {
    creature.x = lerp(creature.x, target.x, 0.05);
    creature.y = lerp(creature.y, target.y, 0.05);
  }
}

class Timid extends Personality {
  constructor() {
    super([140, 190, 255], 5); // blue, flees fast
  }

  // comes at you slowly
  chase(creature, target) {
    creature.x = lerp(creature.x, target.x, 0.015);
    creature.y = lerp(creature.y, target.y, 0.015);
  }
}

// Personality idea: Shy approaches you but backs away if you get too close.
class Shy extends Personality {
  constructor() {
    super([130, 220, 160], 4);
  }

  chase(creature, target) {
    const angle = atan2(creature.y - target.y, creature.x - target.x);
    const x = target.x + cos(angle) * 70;
    const y = target.y + sin(angle) * 70;
    creature.x = lerp(creature.x, x, 0.04);
    creature.y = lerp(creature.y, y, 0.04);
  }
}

// Personality idea: include Shy when choosing a personality.
function randomPersonality() {
  const PersonalityType = random([Brave, Timid, Shy]);
  return new PersonalityType();
}
