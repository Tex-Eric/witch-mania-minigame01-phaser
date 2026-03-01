export function parameterControlfunction(scene) {
    const leftPressed = scene.cursors.left.isDown || scene.touchLeft;
    const rightPressed = scene.cursors.right.isDown || scene.touchRight;
    
    if (leftPressed && !rightPressed)
        {
            scene.player.setVelocityX(-620);
        }
        else if (rightPressed && !leftPressed)
        {
            scene.player.setVelocityX(620);
        }
        else
        {
            scene.player.setVelocityX(0);
        }
        scene.player.x = Phaser.Math.Clamp(scene.player.x, 218, 1363);
}