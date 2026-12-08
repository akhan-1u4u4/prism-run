const canvas =
    document.getElementById(
        "gameCanvas"
    );

const context =
    canvas.getContext("2d");

let gameSpeed = 360;

function update(deltaTime) {

    updatePlayer(deltaTime);
    updateObstacles(deltaTime);
    updateParticles(deltaTime);
}

function draw() {

    drawBackground();
    drawPlayer();
    drawObstacles();
    drawParticles();
}

function gameLoop(currentTime) {

    update(0.016);
    draw();

    requestAnimationFrame(
        gameLoop
    );
}

requestAnimationFrame(
    gameLoop
);
