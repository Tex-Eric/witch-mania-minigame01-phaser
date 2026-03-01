const scaleConvertion = 0.68;

export function loadTactilButtonFunction(scene) {
    scene.touchLeft = false;
    scene.touchRight = false;

    scene.buttonControlLeft = scene.add
        .image(180, 770, 'BoutonG')
        .setScale(scaleConvertion)
        .setScrollFactor(0)
        .setInteractive({ useHandCursor: true });

    scene.buttonControlRight = scene.add
        .image(1385, 770, 'BoutonD')
        .setScale(scaleConvertion)
        .setScrollFactor(0)
        .setInteractive({ useHandCursor: true });

    scene.buttonControlLeft
        .on('pointerdown', () => { scene.touchLeft = true; })
        .on('pointerup',   () => { scene.touchLeft = false; })
        .on('pointerout',  () => { scene.touchLeft = false; });

    scene.buttonControlRight
        .on('pointerdown', () => { scene.touchRight = true; })
        .on('pointerup',   () => { scene.touchRight = false; })
        .on('pointerout',  () => { scene.touchRight = false; });
}
