export function startMainChrono(scene) {
    scene.chrono = 120;
    scene.chronoText.setText(scene.chrono + " s.");

    scene.time.addEvent({
        delay: 1000,
        loop: true,
        callback: () => {
            if (!scene.gameBegin || scene.gameOver) return;

            scene.chrono--;
            scene.chronoText.setText(scene.chrono + " s.");

            if (scene.chrono <= 0) {
                scene.gameOver = true;
                scene.gameBegin = false;

                if (scene.spawnEvent) {
                    scene.spawnEvent.remove(false); // ⬅️ stop le spawn
                }
                scene.player.setVelocity(0, 0);
                scene.player.body.moves = false;
            }
        }
    });
}
