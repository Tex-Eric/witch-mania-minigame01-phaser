const scaleConvertion = 0.68;

export function loadYoungYaga(scene){
    scene.player = scene.physics.add.image(690, 738, 'Sorciere').setScale(scaleConvertion);
}