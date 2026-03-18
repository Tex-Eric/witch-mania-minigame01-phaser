const scaleConvertion = 1;

export function loadTactilButtonFunction(scene) {
    scene.touchLeft = false;
    scene.touchRight = false;

    const widthButton = 136;
    const lentghButton= 131;

    scene.buttonControlLeft = scene.add
        .image(130, 705, 'BoutonG')
        .setOrigin(0) 
        .setScrollFactor(0)
    scene.buttonControlLeft.setInteractive(
        new Phaser.Geom.Rectangle(
            -((widthButton*3) - widthButton)/2,
            -((lentghButton*3) - widthButton)/2,
            widthButton*3,
            lentghButton*3),
        Phaser.Geom.Rectangle.Contains
    );
    // scene.add.rectangle(
    //     130 - ((widthButton*3) - widthButton) /2,
    //     705 - ((lentghButton*3) - lentghButton) / 2,
    //     widthButton*3, lentghButton*3,
    //     0xff0000,
    //     0.3
    // ).setOrigin(0).setScrollFactor(0);

    scene.buttonControlRight = scene.add
        .image(1325, 705, 'BoutonD')
        .setOrigin(0)
        .setScale(scaleConvertion)
        .setScrollFactor(0)
    scene.buttonControlRight.setInteractive(
        new Phaser.Geom.Rectangle(
            -((widthButton*3) - widthButton)/2,
            -((lentghButton*3) - widthButton)/2,
            widthButton*3,
            lentghButton*3),
        Phaser.Geom.Rectangle.Contains,
    );
    // scene.add.rectangle(
    //     1325 - ((widthButton*3) - widthButton) /2,
    //     705 - ((lentghButton*3) - lentghButton) / 2,
    //     widthButton*3, lentghButton*3,
    //     0x096FC8,
    //     0.3
    // ).setScale(scaleConvertion).setOrigin(0).setScrollFactor(0);

    scene.buttonControlLeft
        .on('pointerdown', () => { scene.touchLeft = true; })
        .on('pointerup',   () => { scene.touchLeft = false; })
        .on('pointerout',  () => { scene.touchLeft = false; });

    scene.buttonControlRight
        .on('pointerdown', () => { scene.touchRight = true; })
        .on('pointerup',   () => { scene.touchRight = false; })
        .on('pointerout',  () => { scene.touchRight = false; });
}
