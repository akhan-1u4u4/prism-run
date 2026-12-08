let particles = [];

function createExplosion(x, y, color) {

    for (let i = 0; i < 20; i++) {

        particles.push({
            x,
            y,
            color,
            life: Math.random()
        });
    }
}

function updateParticles(deltaTime) {

    particles.forEach(particle => {
        particle.life -= deltaTime;
    });

    particles = particles.filter(
        particle => particle.life > 0
    );
}
