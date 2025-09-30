// Game Constants
const CANVAS_WIDTH = 400;
const CANVAS_HEIGHT = 600;
const ROAD_WIDTH = 200;
const ROAD_COLOR = '#000';
const GRASS_COLOR = '#4CAF50';
const STRIPE_COLOR = '#FFF';
const PLAYER_COLOR = '#FFF';
const ENEMY_COLORS = ['#FF5252', '#2196F3', '#FFC107'];

// Game Variables
let canvas, ctx;
let gameState = 'start'; // start, playing, paused, gameOver
let score = 0;
let highScore = 0;
let speed = 1;
let stripeOffset = 0;

// Player
const player = {
    x: CANVAS_WIDTH / 2,
    y: CANVAS_HEIGHT - 80,
    width: 30,
    height: 50,
    speed: 5,
    acceleration: 0
};

// Enemies
let enemies = [];
let enemySpawnTimer = 0;
let enemySpawnInterval = 100;

// Controls
const keys = {
    left: false,
    right: false,
    up: false,
    down: false
};

// Initialize Game
window.onload = () => {
    canvas = document.getElementById('gameCanvas');
    ctx = canvas.getContext('2d');
    canvas.width = CANVAS_WIDTH;
    canvas.height = CANVAS_HEIGHT;

    // Load high score
    highScore = parseInt(localStorage.getItem('racingHighScore')) || 0;
    updateScoreDisplay();

    // Event Listeners
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);

    // Start game loop
    gameLoop();
};

function handleKeyDown(e) {
    if (gameState === 'start' && e.code === 'Space') {
        startGame();
    } else if (gameState === 'playing' && e.code === 'KeyP') {
        pauseGame();
    } else if (gameState === 'paused' && e.code === 'KeyP') {
        resumeGame();
    } else if (gameState === 'gameOver' && e.code === 'KeyR') {
        restartGame();
    }

    if (gameState === 'playing') {
        switch(e.code) {
            case 'ArrowLeft':
                keys.left = true;
                break;
            case 'ArrowRight':
                keys.right = true;
                break;
            case 'ArrowUp':
                keys.up = true;
                break;
            case 'ArrowDown':
                keys.down = true;
                break;
        }
    }
}

function handleKeyUp(e) {
    switch(e.code) {
        case 'ArrowLeft':
            keys.left = false;
            break;
        case 'ArrowRight':
            keys.right = false;
            break;
        case 'ArrowUp':
            keys.up = false;
            break;
        case 'ArrowDown':
            keys.down = false;
            break;
    }
}

function startGame() {
    gameState = 'playing';
    document.getElementById('startScreen').classList.add('hidden');
    score = 0;
    speed = 1;
    enemies = [];
    player.x = CANVAS_WIDTH / 2;
    updateScoreDisplay();
}

function pauseGame() {
    gameState = 'paused';
    document.getElementById('pauseScreen').classList.remove('hidden');
}

function resumeGame() {
    gameState = 'playing';
    document.getElementById('pauseScreen').classList.add('hidden');
}

function restartGame() {
    document.getElementById('gameOverScreen').classList.add('hidden');
    startGame();
}

function gameOver() {
    gameState = 'gameOver';

    if (score > highScore) {
        highScore = score;
        localStorage.setItem('racingHighScore', highScore);
    }

    document.getElementById('finalScore').textContent = score;
    document.getElementById('finalHighScore').textContent = highScore;
    document.getElementById('gameOverScreen').classList.remove('hidden');
}

function updateScoreDisplay() {
    document.getElementById('score').textContent = score;
    document.getElementById('highScore').textContent = highScore;
    document.getElementById('speed').textContent = Math.floor(speed * 10);
}

function gameLoop() {
    if (gameState === 'playing') {
        update();
        draw();
    } else {
        draw();
    }

    requestAnimationFrame(gameLoop);
}

function update() {
    // Player movement
    if (keys.left && player.x > (CANVAS_WIDTH - ROAD_WIDTH) / 2 + 10) {
        player.x -= player.speed;
    }
    if (keys.right && player.x < (CANVAS_WIDTH + ROAD_WIDTH) / 2 - player.width - 10) {
        player.x += player.speed;
    }

    // Speed control
    if (keys.up && speed < 3) {
        speed += 0.02;
    }
    if (keys.down && speed > 0.5) {
        speed -= 0.02;
    }

    // Animate road stripes
    stripeOffset += speed * 2;
    if (stripeOffset > 40) {
        stripeOffset = 0;
    }

    // Spawn enemies
    enemySpawnTimer++;
    if (enemySpawnTimer > enemySpawnInterval / speed) {
        spawnEnemy();
        enemySpawnTimer = 0;
    }

    // Update enemies
    for (let i = enemies.length - 1; i >= 0; i--) {
        enemies[i].y += speed * 2;

        // Remove off-screen enemies and add score
        if (enemies[i].y > CANVAS_HEIGHT) {
            enemies.splice(i, 1);
            score += 10;
            updateScoreDisplay();

            // Increase difficulty
            if (score % 100 === 0 && enemySpawnInterval > 30) {
                enemySpawnInterval -= 5;
            }
        }
    }

    // Collision detection
    checkCollisions();
}

function spawnEnemy() {
    const roadLeft = (CANVAS_WIDTH - ROAD_WIDTH) / 2;
    const roadRight = (CANVAS_WIDTH + ROAD_WIDTH) / 2;
    const enemyWidth = 30;
    const margin = 10;

    const enemy = {
        x: roadLeft + margin + Math.random() * (ROAD_WIDTH - enemyWidth - margin * 2),
        y: -50,
        width: enemyWidth,
        height: 50,
        color: ENEMY_COLORS[Math.floor(Math.random() * ENEMY_COLORS.length)]
    };

    enemies.push(enemy);
}

function checkCollisions() {
    for (let enemy of enemies) {
        if (player.x < enemy.x + enemy.width &&
            player.x + player.width > enemy.x &&
            player.y < enemy.y + enemy.height &&
            player.y + player.height > enemy.y) {
            gameOver();
        }
    }
}

function draw() {
    // Clear canvas
    ctx.fillStyle = GRASS_COLOR;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Draw road
    const roadLeft = (CANVAS_WIDTH - ROAD_WIDTH) / 2;
    ctx.fillStyle = ROAD_COLOR;
    ctx.fillRect(roadLeft, 0, ROAD_WIDTH, CANVAS_HEIGHT);

    // Draw road stripes
    ctx.fillStyle = STRIPE_COLOR;
    const stripeWidth = 4;
    const stripeHeight = 20;
    const stripeGap = 20;

    for (let y = -stripeOffset; y < CANVAS_HEIGHT; y += stripeHeight + stripeGap) {
        ctx.fillRect(
            CANVAS_WIDTH / 2 - stripeWidth / 2,
            y,
            stripeWidth,
            stripeHeight
        );
    }

    // Draw player
    ctx.fillStyle = PLAYER_COLOR;
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // Draw enemies
    for (let enemy of enemies) {
        ctx.fillStyle = enemy.color;
        ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);
    }
}