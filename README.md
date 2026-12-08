# Prism Run

Prism Run is a neon-themed arcade runner inspired by the Chrome offline Dino game, with the addition of shooting mechanics. Jump over obstacles, blast enemies, collect gems, and survive as long as possible while the game gradually increases in speed.

## Features

- Endless runner gameplay
- Double-jump mechanic
- Shooting system with hold-to-fire support
- Multiple obstacle types
- Collectible gems
- Increasing difficulty over time
- Sound effects and particle effects
- Keyboard and touch controls
- High score saved using local storage

## Controls

| Action | Keyboard | Touch |
|----------|----------|----------|
| Jump | Space, ↑, or W | Jump button or left side of screen |
| Double Jump | Press jump again while airborne | Tap jump again while airborne |
| Fire | F or X (hold to keep firing) | Fire button or right side of screen |
| Pause | P | N/A |

## Scoring

- Distance traveled: **1 point per 10 pixels**
- Destroying a drone: **+50 points**
- Destroying a crate: **+50 points**
- Collecting a gem: **+25 points**

Your best score is automatically saved in your browser.

## Obstacles

### Spikes (Pink)
Cannot be destroyed. Jump over them to survive.

### Crates (Purple)
Require two shots to destroy, or can be avoided by jumping.

### Drones (Orange)
Require one shot to destroy.

- Low drones block the player's path.
- High drones can be avoided by staying on the ground but will collide with the player during a jump.

## Project Structure

```text
Prism Run
├── Prism_Run.html
├── README.md
├── audio.js
├── effects.js
├── game.js
├── input.js
├── obstacles.js
├── player.js
└── storage.js
```

### File Descriptions

- **Prism_Run.html** – Main game page and user interface
- **game.js** – Core game loop and rendering logic
- **player.js** – Player movement and physics
- **obstacles.js** – Obstacle spawning and behavior
- **input.js** – Keyboard and touch controls
- **effects.js** – Particle effects and visual feedback
- **audio.js** – Sound effects
- **storage.js** – High score storage using localStorage

## Built With

- HTML5
- CSS3
- JavaScript (ES6)
- HTML Canvas API
- Web Audio API
- Local Storage API
