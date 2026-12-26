// Player module (à étendre)
export class Player {
  constructor(camera) {
    this.camera = camera;
    this.health = 100;
    this.ammo = 50;
    this.speed = 8;
  }

  takeDamage(amount) {
    this.health = Math.max(0, this.health - amount);
    return this.health <= 0;
  }

  shoot() {
    if (this.ammo <= 0) return false;
    this.ammo--;
    return true;
  }
}
