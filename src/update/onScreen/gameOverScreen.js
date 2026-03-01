export function gameOverScreenFunction (scene) {
    if (scene.gameOver && !scene.gameOverText)
        {
            scene.gameOverText = scene.add.text(770, 440, "terminé !", { fontSize: '100px', fill: '#000' });
        }
}