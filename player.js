const PLAYER_SIZE = 34;

const player = {
    x: 110,
    y: 258,
    velocityY: 0,
    jumps: 0
};

function jumpPlayer() {
    if (player.jumps < 2) {
        player.velocityY =
            player.jumps === 0 ? -830 : -720;

        player.jumps++;
    }
}

function updatePlayer(deltaTime) {
    player.velocityY += 2300 * deltaTime;
    player.y += player.velocityY * deltaTime;

    if (player.y >= GROUND_Y - PLAYER_SIZE) {
        player.y = GROUND_Y - PLAYER_SIZE;
        player.velocityY = 0;
        player.jumps = 0;
    }
}
