const scaleConvertion = 0.68;

export function loadOnlyBackground(scene) {
    scene.add.image(0, 0, 'Plan03').setOrigin(0, 0).setScale(scaleConvertion);
    scene.add.image(0, 0, 'Plan02').setOrigin(0, 0).setScale(scaleConvertion);
    scene.add.image(0, 0, 'Plan01').setOrigin(0, 0).setScale(scaleConvertion);

    // scene.add.image(0, 0, 'Reference').setOrigin(0, 0).setScale(scaleConvertion);

    scene.add.image(783, 770, 'Barre').setScale(scaleConvertion);
}