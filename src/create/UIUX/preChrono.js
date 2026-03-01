export function startPreChrono(scene) {
    scene.preChrono = 5;
    scene.preChronoText.setText(scene.preChrono);

    scene.time.addEvent({
        delay: 1000,
        repeat: 4,
        callback: () => {
            scene.preChrono--;

            if (scene.preChrono > 0) {
                scene.preChronoText.setText(scene.preChrono);
            } else {
                scene.preChronoText.setText("GO !");
            }

            if (scene.preChrono === 0) {
                scene.time.delayedCall(500, () => {
                    scene.preChronoText.setVisible(false);
                    scene.gameBegin = true;
                    scene.startMainChrono();   // ⬅️ démarre le vrai chrono
                    scene.spawnObjects();      // ⬅️ lance les objets
                });
            }
        }
    });
}
