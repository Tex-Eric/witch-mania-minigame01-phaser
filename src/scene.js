import { loadOnlyBackground } from './create/background/onlyBackground.js';
import { loadInvisibleBox2 } from './create/invisibleBox/invisibleBoxV2.js';
import { loadYoungYaga } from './create/player/youngYaga.js';
import { loadObject01, spawnObjects, spawnUniqueObjects } from './create/prop/object.js';
import { startMainChrono } from './create/UIUX/chrono.js';
import { startPreChrono } from './create/UIUX/preChrono.js';
import { scoreTextfunction } from './create/UIUX/scoreText.js';
import { loadColliderfunction } from './create/utils/loadCollider.js';
import { loadCursorfunction } from './create/utils/loadCursor.js';
import { loadTactilButtonFunction } from './create/utils/loadTactilButton.js';
import { loadAssets } from './preload/onlyAsset.js';
import { parameterControlfunction } from './update/control/parameterControl.js';
import { gameOverScreenFunction } from './update/onScreen/gameOverScreen.js';

export function preload()
{
    loadAssets(this);
}
export function create()
{
    this.gameBegin = false;
    this.gameOver = false;

    loadOnlyBackground(this);

    scoreTextfunction(this);

    loadInvisibleBox2(this);

    loadYoungYaga(this);

    loadObject01(this);

    loadColliderfunction(this);
    loadCursorfunction(this);
    loadTactilButtonFunction(this);

    // FPS TEXT
    // this.fpsText = this.add.text(20, 20, '', {
    //     fontSize: '32px',
    //     fill: '#000000'
    // }).setScrollFactor(0);

    this.startMainChrono = () => startMainChrono(this);
    this.spawnObjects = () => spawnObjects(this);
    spawnUniqueObjects(this, "PieceBonus", 21, 104);
    startPreChrono(this);
}

export function update()
{
    if (this.gameBegin && !this.gameOver){
        parameterControlfunction(this);
    }

    // Update FPS
    // this.fpsText.setText('FPS: ' + Math.floor(this.game.loop.actualFps));

    gameOverScreenFunction(this);
}

