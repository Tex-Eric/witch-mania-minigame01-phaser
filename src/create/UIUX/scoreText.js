export function scoreTextfunction(scene) {
    scene.preChrono = 5;
    scene.preChronoText = scene.add.text(870, 440, ' ', { fontSize: '100px', fill: '#000' });
    scene.chrono = 121;
    scene.chronoText = scene.add.text(1430, 110, '120 s.', { fontSize: '50px', fill: '#000' });
    scene.scoreFull = 0;
    scene.scoreFullText = scene.add.text(1450, 235, '0 point', { fontSize: '40px', fill: '#000' });
    scene.scoreObject01 = 0;
    scene.scoreObject01Text = scene.add.text(1470, 330, '0 g.p.', { fontSize: '35px', fill: '#000' });
    scene.scoreObject02 = 0;
    scene.scoreObject02Text = scene.add.text(1470, 400, '0 r.p.', { fontSize: '35px', fill: '#000' });
    scene.scoreObject03 = 0;
    scene.scoreObject03Text = scene.add.text(1470, 475, '0 b.p.', { fontSize: '35px', fill: '#000' });
}

export function preChronoFunction(scene) {
    
}