export function loadObject01(scene) {
    scene.object01 = scene.physics.add.group();
}

const PHASES = {
    Phase01: {
        cadence: [2000, 2000],
        pattern: ["Piece02", "Piece02", "Piece01", "Piece03"]
    },
    Phase02:{
        cadence: [1000, 2000, 3000],
        distribution: { Piece01: 40, Piece02: 50, Piece03: 10 }
    },
    Phase03:{
        cadence: [500, 1000, 2000],
        distribution: { Piece01: 35, Piece02: 40, Piece03: 25 }
    },
    Phase04:{
        cadence: [500, 500],
        distribution: { Piece01: 33, Piece02: 33, Piece03: 33 }
    }
};

const OBJECT_CONFIG = {
    Piece01: {
        startVelocity: { x: 200, y: 0 },
        endVelocity:   { x: 10,   y: 200 },
        duration: 750
    },
    Piece02: {
        startVelocity: { x: 300, y: 0 },
        endVelocity:   { x: 20,    y: 300 },
        duration: 620
    },
    Piece03: {
        startVelocity: { x: 250,   y: 250 },
        endVelocity:   { x: 0,   y: 400 },
        duration: 400
    },
    PieceBonus: {
        startVelocity: { x: 250,   y: 250 },
        endVelocity:   { x: 0,   y: 400 },
        duration: 400
    }
};

function phasesCadence(scene) {
    const t = scene.chrono;

    if (t >= 104) {
        return Phaser.Math.RND.pick(PHASES.Phase01.cadence);
    } else if (t >= 71) {
        return Phaser.Math.RND.pick(PHASES.Phase02.cadence);
    } else if (t >= 21) {
        return Phaser.Math.RND.pick(PHASES.Phase03.cadence);
    } else {
        return Phaser.Math.RND.pick(PHASES.Phase04.cadence);
    }
}

function pickFromDistribution(dist) {
    const r = Math.random() * 100;
    let sum = 0;
    for (const key in dist) {
        sum += dist[key];
        if (r <= sum) return key;
    }
    return 'Piece01';
}

function objectSpawnDuringPhase(scene) {
    const t = scene.chrono;

    let phase;
    if (t >= 104) {
        phase = PHASES.Phase01;
    } else if (t >= 71) {
        phase = PHASES.Phase02;
    } else if (t >= 21) {
        phase = PHASES.Phase03;
    } else {
        phase = PHASES.Phase04;
    }

    if (phase.pattern) {
        if (scene.patternIndex == null) scene.patternIndex = 0;
        const key = phase.pattern[scene.patternIndex];
        scene.patternIndex = (scene.patternIndex + 1) % phase.pattern.length;
        return key;
    }

    return pickFromDistribution(phase.distribution);
}

function spawnObjectFunction() {
    const key = objectSpawnDuringPhase(this);

    const positions = [
        { x: 240, y: 400 },
        { x: 325, y: 260 },
        { x: 500, y: 205 }
    ];

    const pos = Phaser.Math.RND.pick(positions);

    const obj = this.object01.create(pos.x, pos.y, key);

    const cfg = OBJECT_CONFIG[key];
    obj.setVelocity(cfg.startVelocity.x, cfg.startVelocity.y);
    this.tweens.add({
        targets: obj.body.velocity,
        x: cfg.endVelocity.x,
        y: cfg.endVelocity.y,
        duration: cfg.duration,
        ease: 'Linear'
    });
}

function spawnOneObjectFunction(key) {
    const positions = [
        { x: 240, y: 400 },
        { x: 325, y: 260 },
        { x: 500, y: 205 }
    ];

    const pos = Phaser.Math.RND.pick(positions);

    const obj = this.object01.create(pos.x, pos.y, key);

    const cfg = OBJECT_CONFIG[key];
    obj.setVelocity(cfg.startVelocity.x, cfg.startVelocity.y);

    this.tweens.add({
        targets: obj.body.velocity,
        x: cfg.endVelocity.x,
        y: cfg.endVelocity.y,
        duration: cfg.duration,
        ease: 'Linear'
    });
}

function scheduleNextSpawn(scene) {
    if (scene.gameOver) return;
    const delay = phasesCadence(scene);
    scene.time.delayedCall(delay, () => {
        if (scene.gameOver) return;
        spawnObjectFunction.call(scene);
        scheduleNextSpawn(scene);
    });
}
export function spawnObjects(scene) {
    scheduleNextSpawn(scene);
}

export function spawnUniqueObjects(scene, key, minTime, maxTime) {
    if (scene._uniqueSpawnDone) return;

    const spawnTime = Phaser.Math.Between(minTime, maxTime);

    const event = scene.time.addEvent({
        delay: 1000,
        loop: true,
        callback: () => {
            const t = scene.chrono;
            if (scene.gameOver) {
                event.remove();
                return;
            }
            if (!scene.gameBegin) return;
            if (t === spawnTime) {
                scene._uniqueSpawnDone = true;
                event.remove();

                spawnOneObjectFunction.call(scene, key);
            }
        }
    });
}
