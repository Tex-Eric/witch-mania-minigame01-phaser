const OBJECT_CONFIG = {
    Piece01: {
        onHit: (player, object, scene) => {
            if (object.hitTimeline) {
                object.hitTimeline.stop();
            }

            object.body.velocity.x = 445;
            object.body.velocity.y = -560;
            object.body.velocity.duration = 616;
            object.body.velocity.ease = 'Linear';

            const timeline = scene.tweens.createTimeline();
            timeline.add({
                targets: object.body.velocity,
                x: 308,
                y: -208,
                duration: 600,
                ease: 'Linear'
            });
            timeline.add({
                targets: object.body.velocity,
                x: 192,
                y: 105,
                duration: 600,
                ease: 'Linear'
            });
            timeline.add({
                targets: object.body.velocity,
                x: 76,
                y: 344,
                duration: 1183,
                ease: 'Linear'
            });

            object.hitTimeline = timeline;
            timeline.play();
        }
    },

    Piece02: {
        onHit: (player, object, scene) => {
            if (object.hitTimeline) {
                object.hitTimeline.stop();
            }

            object.body.velocity.x = 190;
            object.body.velocity.y = -610;
            object.body.velocity.duration = 500;
            object.body.velocity.ease = 'Linear';

            const timeline = scene.tweens.createTimeline();
            timeline.add({
                targets: object.body.velocity,
                x: 263,
                y: -38,
                duration: 666,
                ease: 'Linear'
            });
            timeline.add({
                targets: object.body.velocity,
                x: 300,
                y: 29,
                duration: 300,
                ease: 'Linear'
            });
            timeline.add({
                targets: object.body.velocity,
                x: 136,
                y: 427,
                duration: 733,
                ease: 'Linear'
            });

            object.hitTimeline = timeline;
            timeline.play();
        }
    },

    Piece03: {
        onHit: (player, object, scene) => {
            if (object.hitTimeline) {
                object.hitTimeline.stop();
            }

            object.body.velocity.x = 240;
            object.body.velocity.y = -540;
            object.body.velocity.duration = 208;
            object.body.velocity.ease = 'Linear';

            const timeline = scene.tweens.createTimeline();
            timeline.add({
                targets: object.body.velocity,
                x: 360,
                y: -120,
                duration: 416,
                ease: 'Linear'
            });
            timeline.add({
                targets: object.body.velocity,
                x: 240,
                y: 120,
                duration: 416,
                ease: 'Linear'
            });
            timeline.add({
                targets: object.body.velocity,
                x: 90,
                y: 540,
                duration: 416,
                ease: 'Linear'
            });

            object.hitTimeline = timeline;
            timeline.play();
        }
    },

    PieceBonus: {
        onHit: (player, object, scene) => {
            if (object.hitTimeline) {
                object.hitTimeline.stop();
            }

            object.body.velocity.x = 240;
            object.body.velocity.y = -540;
            object.body.velocity.duration = 208;
            object.body.velocity.ease = 'Linear';

            const timeline = scene.tweens.createTimeline();
            timeline.add({
                targets: object.body.velocity,
                x: 360,
                y: -120,
                duration: 416,
                ease: 'Linear'
            });
            timeline.add({
                targets: object.body.velocity,
                x: 240,
                y: 120,
                duration: 416,
                ease: 'Linear'
            });
            timeline.add({
                targets: object.body.velocity,
                x: 90,
                y: 540,
                duration: 416,
                ease: 'Linear'
            });

            object.hitTimeline = timeline;
            timeline.play();
        }
    }
};


function colliderObject(player, object)
{
    const key = object.texture.key;
    const cfg = OBJECT_CONFIG[key];
    cfg.onHit(player, object, this);
}

function destroyObject(object) {
    object.destroy();
}

function destroyObjectAndScore(object) {
    const key = object.texture.key;
    if(key === "Piece01"){
        this.scoreObject01 += 1;
        this.scoreObject01Text.setText(this.scoreObject01+' g.p.');
        this.scoreFull += 1;
        this.scoreFullText.setText(this.scoreFull+' points');
    }else if(key === "Piece02"){
        this.scoreObject02 += 1;
        this.scoreObject02Text.setText(this.scoreObject02+' r.p.');
        this.scoreFull += 2;
        this.scoreFullText.setText(this.scoreFull+' points');
    }else if(key === "Piece03"){
        this.scoreObject03 += 1;
        this.scoreObject03Text.setText(this.scoreObject03+' b.p.');
        this.scoreFull += 5;
        this.scoreFullText.setText(this.scoreFull+' points');
    }else if(key === "PieceBonus"){
        this.scoreFull += 20;
        this.scoreFullText.setText(this.scoreFull+' points');
    }
    object.destroy();
}

function bounceCliff(object) {
    object.setVelocityX(-Math.abs(object.body.velocity.x));
}

function fallInTheBox(object) {
    object.hitTimeline.stop();
    object.setVelocityY(Math.abs(object.body.velocity.y*1.1+50));
}


export function loadColliderfunction(scene) {
    scene.physics.add.overlap(
        scene.player,
        scene.object01,
        colliderObject,
        null,
        scene
    );

    scene.physics.add.overlap(
        scene.object01,
        scene.bottomZone,
        destroyObject,
        null,
        scene
    );

    scene.physics.add.overlap(
        scene.object01,
        scene.rightZone,
        destroyObjectAndScore,
        null,
        scene
    );

    scene.physics.add.overlap(
        scene.object01,
        scene.borderZone02,
        bounceCliff,
        null,
        scene
    );

    scene.physics.add.overlap(
        scene.object01,
        scene.borderZone01,
        fallInTheBox,
        null,
        scene
    );
}
