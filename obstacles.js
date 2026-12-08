let obstacles = [];

function spawnObstacle() {
    const randomValue = Math.random();

    if (randomValue < 0.4) {
        createSpike();
    }
    else if (randomValue < 0.7) {
        createCrate();
    }
    else {
        createDrone();
    }
}

function updateObstacles(deltaTime) {

    obstacles.forEach(obstacle => {
        obstacle.x -= gameSpeed * deltaTime;
    });

    obstacles = obstacles.filter(
        obstacle => obstacle.x > -100
    );
}
