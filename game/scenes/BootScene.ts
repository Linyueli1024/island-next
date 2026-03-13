import Phaser from "phaser";

export class BootScene extends Phaser.Scene {
  constructor() {
    super("BootScene");
  }

  create() {
    this.cameras.main.setBackgroundColor("#1e293b");

    this.add.text(40, 40, "Phaser 3 is running!", {
      fontSize: "24px",
      color: "#ffffff",
    });

    const rect = this.add.rectangle(200, 180, 80, 80, 0x22c55e);
    this.tweens.add({
      targets: rect,
      angle: 360,
      duration: 2000,
      repeat: -1,
      ease: "Linear",
    });
  }
}