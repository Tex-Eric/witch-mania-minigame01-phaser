export function loadInvisibleBox2(scene) {
    const graphics = scene.add.graphics();
    graphics.fillStyle(0xff0000, 0); // rouge semi-transparent
    graphics.fillRect(0, 0, 100, 100);
    graphics.generateTexture('hitboxRed', 100, 100);
    graphics.fillStyle(0x00ff00, 0);
    graphics.fillRect(0, 0, 100, 100);
    graphics.generateTexture('hitboxGreen', 100, 100);
    graphics.fillStyle(0x09A8C8, 0);
    graphics.fillRect(0, 0, 100, 100);
    graphics.generateTexture('hitboxCyan', 100, 100);
    graphics.fillStyle(0x096FC8, 0);
    graphics.fillRect(0, 0, 100, 100);
    graphics.generateTexture('hitboxBlue', 100, 100);
    graphics.destroy();
    
    scene.bottomZone = scene.physics.add.staticGroup();
    scene.bottomZone.create(775, 1060, 'hitboxRed').setDisplaySize(1250, 25).refreshBody();

    scene.rightZone = scene.physics.add.staticGroup();
    scene.rightZone.create(1550, 740, 'hitboxGreen').setDisplaySize(300, 100).refreshBody();

    scene.borderZone01 = scene.physics.add.staticGroup();
    scene.borderZone01.create(1500, 350, 'hitboxCyan').setDisplaySize(25, 700).refreshBody();

    scene.borderZone02 = scene.physics.add.staticGroup();
    scene.borderZone02.create(1415, 920, 'hitboxBlue').setDisplaySize(25, 260).refreshBody();
}
