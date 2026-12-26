// Enemies module (à étendre)
import * as THREE from 'three';

export class Enemy {
  constructor(scene, position = { x: 0, y: 1, z: 0 }) {
    this.health = 30;
    this.speed = 2;

    const geo = new THREE.BoxGeometry(1, 2, 1);
    const mat = new THREE.MeshStandardMaterial({ color: 0xff0000 });
    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.position.set(position.x, position.y, position.z);
    scene.add(this.mesh);
  }

  update(delta, playerPos) {
    // Simple chase AI
    const dir = new THREE.Vector3()
      .subVectors(playerPos, this.mesh.position)
      .normalize();
    this.mesh.position.add(dir.multiplyScalar(this.speed * delta));
    this.mesh.lookAt(playerPos);
  }

  takeDamage(amount) {
    this.health -= amount;
    return this.health <= 0;
  }
}
