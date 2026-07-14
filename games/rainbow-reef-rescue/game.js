const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const rescuedElement = document.getElementById('rescued');
const levelElement = document.getElementById('level');
const highscoreElement = document.getElementById('highscore');
const overlay = document.getElementById('overlay');
const comboElement = document.getElementById('combo');
const comboContainer = document.getElementById('combo-container');
const startBtn = document.getElementById('start-btn');

canvas.width = 800;
canvas.height = 600;

let gameActive = false;
let isPaused = false;
let score = 0; 
let highscore = parseInt(localStorage.getItem('rainbowReefHighscore')) || 0;
let difficultyMultiplier = 1;
let currentLevel = 1;
let playerStatus = { shield: 0, turbo: 0, invisibility: 0, magnet: 0, freeze: 0, timeWarp: 0 };
let frenzyTimer = 0; // Frenzy mode grants invincibility and speed
let combo = 0;
let comboTimer = 0;
let eventTimer = 0;
let totalPearls = parseInt(localStorage.getItem('rainbowReefTotalPearls')) || 0;
let currentEvent = 'NONE';
let tideX = 0;
let tideY = 0;
const REEF_SHOP_ITEMS = [
    { id: 'gold_fish', name: 'Golden Friend 🐠', cost: 500, type: 'companion', emoji: '🐠', color: '#FFD700', speedBoost: 1.2 },
    { id: 'ruby_fish', name: 'Ruby Friend 🐟', cost: 1000, type: 'companion', emoji: '🐟', color: '#FF0000', speedBoost: 1.5 },
    { id: 'diamond_fish', name: 'Diamond Friend 🐬', cost: 2500, type: 'companion', emoji: '🐬', color: '#B9F2FF', speedBoost: 2.0 },
    { id: 'shield_start', name: 'Starter Shield 🛡️', cost: 200, type: 'permanent', effect: 'shield' },
    { id: 'magnet_start', name: 'Starter Magnet 🧲', cost: 300, type: 'permanent', effect: 'magnet' },
    { id: 'speed_start', name: 'Speed Fin ⚡', cost: 400, type: 'permanent', effect: 'speed' },
];
let ownedShopItems = JSON.parse(localStorage.getItem('rainbowReefOwnedItems')) || [];

let lastBossTriggerCount = 0;
let bossActive = false;
let boss = null;
let lastBossHitTime = 0;
const BOSS_HIT_COOLDOWN = 500; // ms

const ellieFeedback = {
    rescue: [
        "Yay! A friend is safe! 🐠",
        "You're a reef hero! ✨",
        "Keep saving them! 🌊",
        "So sweet! 💖",
        "Another one rescued! 🌟",
        "You're simply amazing! 🌈",
        "Ellie is so proud of you! 🌸",
        "Splish splash, you're a star! ⭐",
        "Bubbles of joy! You did it! 🫧",
        "A shimmering success! 💎",
        "You're a natural sea-saver! 🐬",
        "Deep sea delight! You're great! 🌊",
        "Wow! You're a rescue master! 🏆",
        "Pure magic under the sea! ✨",
        "Your kindness shines like a pearl! 🐚",
        "You're making the ocean smile! 😊🌊",
        "A wave of happiness! You're great! 🌊✨",
        "Bubbling with excitement! You did it! 🫧💖",
        "The reef is glowing thanks to you! 🌟🐠",
        "Splendid swimming! A true hero! 🐬✨",
        "You've got the magic touch! 🪄🐠",
        "Heart of gold, heart of the ocean! 💛🌊",
        "Simply marvelous rescue! 🌈⭐",
        "You're a shimmering beacon of hope! 💎✨",
        "The fishies love you! 🐠🥰",
        "You're a glimmering guardian of the reef! ✨🐠",
        "Wow! That was a super-save! 🚀🌊",
        "Ellie is dancing with joy! 💃🫧",
        "Your heart is as big as the ocean! 💙🌊",
        "Absolutely wonderful! Keep it up! 🌟🐬",
        "You're a shimmering sea-star! ✨🐠",
        "Your skills are flowing like the ocean! 🌊💎",
        "Ellie is doing a happy dance for you! 💃🫧",
        "Pure coral-magic! You're amazing! 🪸✨",
        "Bubbles of love everywhere! 🫧💕",
        "You're the kindest diver in the sea! 🌊💖",
        "Look at those happy scales! 🐠✨",
        "You're making the reef a happier place! 🌈🌸",
        "Ellie's heart is fluttering with joy! 🦋💖",
        "Simply sparkling! You're wonderful! 💎🌟"
    ],
    rareRescue: [
        "WOW! A RARE FRIEND! 🌟🐠",
        "Absolutely magical! You found a rare one! ✨💎",
        "A shimmering treasure of a friend! 🌈🐚",
        "Ellie is absolutely amazed! You're a pro! 🤩✨",
        "A golden discovery! You're incredible! 💛🏆",
        "Pure reef-magic! A rare rescue! 🪄🐠"
    ],
    companionHelp: [
        "Look! Your fishy friend helped! 🐠✨",
        "Teamwork makes the dream work! 💖",
        "A little help from a friend! 🌟"
    ],
    levelUp: [
        "Level Up! You're getting better! 🚀",
        "Wow, look at you go! 🌈",
        "More friends to save! 🐠",
        "Super swimmer! ⚡",
        "You're diving deep into success! 🌊",
        "Unbelievable skills! ✨",
        "You're ascending the reef! 🐠⬆️",
        "Deeper and better! Keep going! 🌊🚀",
        "A true master of the currents! 🌊👑",
        "Your rescue power is growing! ⚡🌟",
        "Absolutely amazing progress! 🌈✨",
        "You're a diving legend in the making! 🐬🏆"
    ]
};

let shakeAmount = 0;
function triggerShake(amount) {
    shakeAmount = amount;
}

// Audio setup
const AudioCtx = window.AudioContext || window.webkitAudioContext;
const audioCtx = new AudioCtx();
highscoreElement.innerText = `Best: ${highscore}`;
localStorage.setItem('rainbowReefTotalPearls', totalPearls);
function playSound(freq, type, duration, volume = 0.1) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(volume, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
}

let rescuedCount = 0;
let player = {
    x: 400,
    y: 300,
    radius: 20,
    speed: 6,
    baseSpeed: 6,
    color: '#ffeb3b',
    targetX: 400,
    targetY: 300,
    magnetRange: 150,
    angle: 0
};

let friends = [];
let enemies = [];
let pearls = [];
let bubbles = [];
let powerups = [];
let particles = [];
let plankton = [];
let seaweeds = [];
let corals = [];
let companion = null;

const COLORS = ['#FF69B4', '#00FF7F', '#00BFFF', '#FFD700', '#FF4500', '#DA70D6'];

class Fish {
    constructor(isEnemy = false) {
        this.isEnemy = isEnemy;
        if (isEnemy) {
            const rand = Math.random();
            if (rand > 0.85) this.behavior = 'fast';
            else if (rand > 0.7) this.behavior = 'ambush';
            else if (rand > 0.4) this.behavior = 'track';
            else this.behavior = 'patrol';
            this.radius = 15;
        } else {
            this.type = Math.random() < 0.05 ? 'RARE' : (Math.random() < 0.15 ? 'FAST' : (Math.random() < 0.25 ? 'SHY' : 'NORMAL'));
            this.isRare = this.type === 'RARE';
            this.behavior = 'wander';
            this.radius = this.type === 'RARE' ? 14 : (this.type === 'FAST' ? 10 : (this.type === 'SHY' ? 11 : 12));
        }
        this.reset();
    }

    reset() {
        const side = Math.floor(Math.random() * 4);
        if (side === 0) { this.x = -this.radius; this.y = Math.random() * canvas.height; }
        else if (side === 1) { this.x = canvas.width + this.radius; this.y = Math.random() * canvas.height; }
        else if (side === 2) { this.x = Math.random() * canvas.width; this.y = -this.radius; }
        else { this.x = Math.random() * canvas.width; this.y = canvas.height + this.radius; }

        this.speed = this.isEnemy ? (2 + Math.random() * 2) : (1 + Math.random() * 1.5);
        if (!this.isEnemy && this.type === 'FAST') this.speed *= 1.8;
        if (!this.isEnemy && this.type === 'RARE') this.speed *= 0.7;
        this.baseSpeed = this.speed;

        this.angle = Math.atan2(player.y - this.y, player.x - this.x);
        if (!this.isEnemy && currentEvent === 'GOLDEN_REEF') {
            this.type = 'RARE';
            this.isRare = true;
        }
        this.color = this.isEnemy ? '#4B0082' : 
                     (this.type === 'RARE' ? '#FFD700' : (this.type === 'SHY' ? '#E0FFFF' : (this.type === 'FAST' ? '#00FFFF' : COLORS[Math.floor(Math.random() * COLORS.length)])));
    }

    update() {
    if (this.isEnemy) {
        if (playerStatus.freeze > 0) {
            return;
        }
        if (this.behavior === 'fast') {
            const dx = player.x - this.x;
            const dy = player.y - this.y;
            const angle = Math.atan2(dy, dx);
            this.x += Math.cos(angle) * (this.speed * 1.8 * difficultyMultiplier);
            this.y += Math.sin(angle) * (this.speed * 1.8 * difficultyMultiplier);
        } else if (this.behavior === 'ambush') {
            // Ambush: Stay still until player is close, then dash
            const dist = Math.hypot(player.x - this.x, player.y - this.y);
            if (dist < 150) {
                const dx = player.x - this.x;
                const dy = player.y - this.y;
                const angle = Math.atan2(dy, dx);
                this.x += Math.cos(angle) * (this.speed * 2.5 * difficultyMultiplier);
                this.y += Math.sin(angle) * (this.speed * 2.5 * difficultyMultiplier);
            }
        } else if (this.behavior === 'track') {
            // Enemies track player
            const dx = player.x - this.x;
            const dy = player.y - this.y;
            const angle = Math.atan2(dy, dx);
            this.x += Math.cos(angle) * this.speed * difficultyMultiplier;
            this.y += Math.sin(angle) * this.speed * difficultyMultiplier;
        } else {
            // Patrol behavior: move in a wavy pattern
            this.angle += 0.02 * difficultyMultiplier;
            this.x += Math.cos(this.angle) * this.speed * difficultyMultiplier;
            this.y += Math.sin(this.angle * 0.5) * this.speed * difficultyMultiplier;
        }
    } else {
            // Friends wander
            if (this.type === 'SHY') {
                const dx = this.x - player.x;
                const dy = this.y - player.y;
                const dist = Math.hypot(dx, dy);
                if (dist < 100) {
                    this.angle = Math.atan2(dy, dx);
                    this.x += Math.cos(this.angle) * this.speed * 2;
                    this.y += Math.sin(this.angle) * this.speed * 2;
                } else {
                    this.x += Math.cos(this.angle) * this.speed;
                    this.y += Math.sin(this.angle) * this.speed;
                }
            } else {
                this.x += Math.cos(this.angle) * this.speed;
                this.y += Math.sin(this.angle) * this.speed;
            }
            if (Math.random() < 0.01) {
                this.angle += (Math.random() - 0.5) * 0.5;
            }
        }
    }
}

class Companion {
    constructor() {
        this.x = player.x;
        this.y = player.y;
        this.radius = 12;
        this.emoji = '🐠';
        this.offset = { x: -30, y: -30 };
        this.lerpSpeed = 0.08;
        this.floatOffset = 0;
        this.floatDir = 1;
        this.bubbleTimer = 0;
        this.helpTimer = 0;
    }

    update() {
        const targetX = player.x + this.offset.x;
        const targetY = player.y + this.offset.y;
        this.x += (targetX - this.x) * this.lerpSpeed;
        this.y += (targetY - this.y) * this.lerpSpeed;
        this.floatOffset += 0.1 * this.floatDir;
        if (this.floatOffset > 5 || this.floatOffset < -5) this.floatDir *= -1;
        
        this.bubbleTimer--;
        if (this.bubbleTimer <= 0) {
            bubbles.push(new Bubble());
            this.bubbleTimer = 120 + Math.random() * 120;
        }

        this.helpTimer--;
        if (this.helpTimer <= 0) {
            this.tryHelp();
            this.helpTimer = 400 + Math.random() * 600;
        }
    }

    tryHelp() {
        if (pearls.length === 0) return;
        let nearest = null;
        let minDist = 200;
        pearls.forEach(p => {
            const d = Math.hypot(this.x - p.x, this.y - p.y);
            if (d < minDist) { minDist = d; nearest = p; }
        });
        if (nearest) {
            showFloatingText(ellieFeedback.companionHelp[Math.floor(Math.random() * ellieFeedback.companionHelp.length)], nearest.x, nearest.y - 20);
            createParticles(nearest.x, nearest.y, 'gold', 15);
            // Simulate collection
            const index = pearls.indexOf(nearest);
            if (index !== -1) {
                score += nearest.isGolden ? 50 : 10;
                scoreElement.innerText = `Pearls: ${score}`;
                playSound(880, 'sine', 0.1);
                totalPearls += nearest.isGolden ? 50 : 10;
                localStorage.setItem('rainbowReefTotalPearls', totalPearls);
                pearls.splice(index, 1);
            }
        }
    }

    draw() {
        ctx.save();
        ctx.font = '24px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.emoji, this.x, this.y + this.floatOffset);
        ctx.restore();
    }
}

function showFloatingText(text, x, y) {
    const el = document.createElement('div');
    el.className = 'floating-text';
    el.innerText = text;
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    document.getElementById('game-container').appendChild(el);
    setTimeout(() => el.remove(), 800);
    updateEllieSpeech(text);
}

function updateEllieSpeech(text) {
    const speech = document.getElementById('ellie-speech');
    if (speech) {
        speech.innerText = text;
        speech.style.animation = 'none';
        speech.offsetHeight; // trigger reflow
        speech.style.animation = 'bubble-pop 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        speech.classList.remove('hidden');
        setTimeout(() => {
            speech.classList.add('hidden');
        }, 3000);
    }
}

class PowerUp {
    constructor() {
        const types = ['SHIELD', 'TURBO', 'INVISIBILITY', 'MAGNET', 'FREEZE', 'TIMEWARP', 'SEA_QUAKE'];
        this.type = types[Math.floor(Math.random() * types.length)];
        
        const emojiMap = { 
            'SHIELD': '🛡️', 
            'TURBO': '⚡', 
            'INVISIBILITY': '👻', 
            'MAGNET': '🧲',
            'FREEZE': '❄️',
            'TIMEWARP': '⏳',
            'SEA_QUAKE': '🌋'
        };
        this.emoji = emojiMap[this.type];
        this.radius = 15;
        this.x = Math.random() * (canvas.width - 40) + 20;
        this.y = Math.random() * (canvas.height - 40) + 20;
        this.life = 600; // disappear after some time
        this.pulse = 0;
    }
 
    update() {
        this.life--;
        this.pulse += 0.1;
    }
 
    draw() {
        ctx.save();
        const scale = 1 + Math.sin(this.pulse) * 0.2;
        ctx.translate(this.x, this.y);
        ctx.scale(scale, scale);
        ctx.font = '24px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.emoji, 0, 0);
        ctx.restore();
    }
}

class Particle {
    constructor(x, y, color, isTrail = false) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.radius = isTrail ? Math.random() * 4 + 2 : Math.random() * 3 + 1;
        this.vx = isTrail ? (Math.random() - 0.5) * 2 : (Math.random() - 0.5) * 6;
        this.vy = isTrail ? (Math.random() - 0.5) * 2 : (Math.random() - 0.5) * 6;
        this.life = 1.0;
        this.decay = isTrail ? Math.random() * 0.05 + 0.02 : Math.random() * 0.02 + 0.015;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life -= this.decay;
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.life;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

function createParticles(x, y, color, count) {
    for (let i = 0; i < count; i++) {
        particles.push(new Particle(x, y, color));
    }
}

class Plankton {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.radius = Math.random() * 1 + 0.5;
        this.vx = (Math.random() - 0.5) * 0.2;
        this.vy = (Math.random() - 0.5) * 0.2;
        this.color = `rgba(255, 255, 255, ${Math.random() * 0.5 + 0.2})`;
    }
    update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.closePath();
    }
}

class Pearl {
    constructor() {
        this.radius = 8;
        this.x = Math.random() * (canvas.width - 40) + 20;
        this.y = Math.random() * (canvas.height - 40) + 20;
        this.isGolden = Math.random() < 0.1;
        this.life = 600;
        this.pulse = 0;
    }
    update() {
        this.life--;
        this.pulse += 0.1;
    }
    draw() {
        const scale = 1 + Math.sin(this.pulse) * 0.2;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.scale(scale, scale);
        ctx.beginPath();
        ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.isGolden ? '#FFD700' : 'white';
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.isGolden ? 'gold' : 'white';
        ctx.fill();
        ctx.strokeStyle = '#ddd';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.closePath();
        ctx.restore();
    }
}

function spawnEntities(isInitial = false) {
    friends = [];
    enemies = [];
    pearls = [];
    bubbles = [];
    particles = [];
    powerups = [];
    seaweeds = [];
    plankton = [];
    corals = [];
    let magicCorals = [];
    
    for (let i = 0; i < 6; i++) friends.push(new Fish(false));
    for (let i = 0; i < 3 + Math.floor((score / 50) * 2); i++) enemies.push(new Fish(true));
    for (let i = 0; i < 15; i++) bubbles.push(new Bubble());
    for (let i = 0; i < 10; i++) seaweeds.push(new Seaweed());
    for (let i = 0; i < 50; i++) plankton.push(new Plankton());
    for (let i = 0; i < 8; i++) corals.push(new Coral());
    for (let i = 0; i < 3; i++) {
        const mc = new MagicCoral();
        corals.push(mc);
    }
}

function handleInput() {
    window.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        player.targetX = e.clientX - rect.left;
        player.targetY = e.clientY - rect.top;
    });
}

function updatePlayer() {
    const dx = player.targetX - player.x;
    const dy = player.targetY - player.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 1) {
        const moveDist = Math.min(dist, player.speed);
        player.x += (dx / dist) * moveDist;
        player.y += (dy / dist) * moveDist;
    }
    
    // Apply current tide effect
    player.x += tideX;
    player.y += tideY;
}

function updateComboBar() {
    const bar = document.getElementById('combo-bar');
    if (bar) {
        const percentage = Math.max(0, Math.min(100, (comboTimer / 120) * 100));
        bar.style.width = `${percentage}%`;
    }
}

function checkCollisions() {
    // Check magnet effect
    if (playerStatus.magnet > 0) {
        pearls.forEach(pearl => {
            const dx = player.x - pearl.x;
            const dy = player.y - pearl.y;
            const dist = Math.hypot(dx, dy);
            if (dist < player.magnetRange) {
                pearl.x += (dx / dist) * 3;
                pearl.y += (dy / dist) * 3;
            }
        });
    }

    // Check Magic Coral interaction
    corals.forEach(coral => {
        if (coral.isMagic) {
            const dist = Math.hypot(player.x - coral.x, player.y - coral.y);
            if (dist < player.radius + coral.radius * 1.5) {
                if (coral.cooldown <= 0) {
                    const randomType = ['SHIELD', 'TURBO', 'MAGNET', 'FREEZE'][Math.floor(Math.random() * 4)];
                    const key = randomType.toLowerCase();
                    playerStatus[key] = 300;
                    showFloatingText(`Magic Coral Gift: ${randomType}! ✨`, coral.x, coral.y - 40);
                    playSound(700, 'sine', 0.3);
                    createParticles(coral.x, coral.y, 'gold', 20);
                    coral.cooldown = 600; // 10 seconds cooldown
                }
            }
        }
    });

    // Check friend rescue
    friends.forEach((friend, index) => {
        const dist = Math.hypot(player.x - friend.x, player.y - friend.y);
        if (dist < player.radius + friend.radius) {
            rescuedCount++;
            rescuedElement.innerText = `Friends Rescued: ${rescuedCount}`;

            const feedback = friend.isRare 
                ? ellieFeedback.rareRescue[Math.floor(Math.random() * ellieFeedback.rareRescue.length)]
                : ellieFeedback.rescue[Math.floor(Math.random() * ellieFeedback.rescue.length)];
            showFloatingText(feedback, friend.x, friend.y - 40);

            if (rescuedCount > 0 && rescuedCount % 5 === 0) {
                currentLevel++;
                levelElement.innerText = `Level: ${currentLevel}`;
                const luFeedback = ellieFeedback.levelUp[Math.floor(Math.random() * ellieFeedback.levelUp.length)];
                showFloatingText(`${luFeedback} (Lvl ${currentLevel})`, player.x, player.y - 60);
                playSound(880, 'sine', 0.3);
                createParticles(player.x, player.y, 'gold', 20);
                
                // Reward a random power-up upon leveling up! ✨
                const types = ['SHIELD', 'TURBO', 'INVISIBILITY', 'MAGNET', 'FREEZE', 'TIMEWARP'];
                const randomType = types[Math.floor(Math.random() * types.length)];
                const key = randomType === 'TIMEWARP' ? 'timeWarp' : randomType.toLowerCase();
                playerStatus[key] = 300;
                showFloatingText(`Level Up Bonus: ${randomType}! 🌟`, player.x, player.y - 100);
            }

            // Add sparkle particles
            for(let i=0; i<10; i++) {
                particles.push(new Particle(friend.x, friend.y, friend.color));
            }
            
            playSound(523.25, 'sine', 0.2);
            
            // Combo logic - added sparkle for combos
            combo++;
            comboTimer = 120; // 2 seconds approx
            if (combo > 1) {
                comboElement.style.display = 'block';
                comboContainer.style.display = 'block';
                comboElement.innerText = `Combo: x${combo}`;
                updateComboBar();
                showFloatingText(`x${combo}!`, player.x, player.y - 20);
                playSound(600 + combo * 20, 'sine', 0.1);
                
                // Visual flair for combo growth
                if (combo % 5 === 0) {
                    createParticles(player.x, player.y, 'gold', 15);
                }
            }

            if (combo > 0 && combo % 10 === 0) { 
                createParticles(player.x, player.y, 'gold', 20);
                showFloatingText(`UNSTOPPABLE! 🔥`, player.x, player.y - 40);
                createParticles(player.x, player.y, 'orange', 15);
                playSound(800, 'sine', 0.2);
            }
            if (combo > 0 && combo % 25 === 0) {
                showFloatingText(`REEF MASTER! 🌟`, player.x, player.y - 40);
                createParticles(player.x, player.y, 'gold', 20);
                playSound(1000, 'sine', 0.3);
            }

            // Trigger Frenzy Mode every 10 rescues
            if (rescuedCount > 0 && rescuedCount % 10 === 0) {
                combo += 5;
                frenzyTimer = 300; // 5 seconds approx
                playSound(880, 'sine', 0.5); 
                createParticles(player.x, player.y, 'gold', 30);
                showFloatingText("FRENZY MODE! 🌟⚡", player.x, player.y);
                
                // Randomly grant a power-up during frenzy start
                const types = ['SHIELD', 'TURBO', 'INVISIBILITY', 'MAGNET', 'FREEZE'];
                const randomType = types[Math.floor(Math.random() * types.length)];
                const key = randomType === 'TIMEWARP' ? 'timeWarp' : randomType.toLowerCase();
                playerStatus[key] = 300;
                showFloatingText(`Bonus ${randomType}! ✨`, player.x, player.y - 40);
            }
            
            // NEW: Combo Milestones for rescue
            if (combo > 0 && combo % 5 === 0) {
                showFloatingText(`Nice! x${combo} 🌸`, player.x, player.y - 20);
                playSound(600 + combo * 10, 'sine', 0.1);
            }

            // NEW: Extra points for rescue streaks
            const streakBonus = Math.floor(combo / 5) * 20;
            score += streakBonus;
            if (streakBonus > 0) {
                showFloatingText(`Streak Bonus: +${streakBonus} 💎`, player.x, player.y - 80);
            }

            friend.reset();
            // Add a pearl as a reward
            if (Math.random() < 0.3) {
                pearls.push(new Pearl());
            }
        }
    });

    // Check boss collision
    if (bossActive && boss) {
        const bossDist = Math.hypot(player.x - boss.x, player.y - boss.y);
        if (bossDist < boss.radius + player.radius) {
            if (boss.vulnerable) {
                const now = Date.now();
                if (now - lastBossHitTime > BOSS_HIT_COOLDOWN) {
                    damageBoss(10);
                    showFloatingText("-10", boss.x, boss.y);
                    playSound(200, 'sine', 0.2);
                    lastBossHitTime = now;
                }
            } else {
                showFloatingText("INVULNERABLE! 🛡️", boss.x, boss.y);
                playSound(100, 'sine', 0.1);
            }
        }
    }

    // Check boss bubble collisions
    if (bossActive) {
        for (let i = bossBubbles.length - 1; i >= 0; i--) {
            const bb = bossBubbles[i];
            const dist = Math.hypot(player.x - bb.x, player.y - bb.y);
            if (dist < player.radius + bb.radius) {
                if (frenzyTimer > 0) {
                    // Invincible during frenzy
                } else if (playerStatus.shield > 0) {
                    playerStatus.shield = 0;
                    createParticles(bb.x, bb.y, 'white', 15);
                    playSound(300, 'sine', 0.2);
                } else {
                    gameOver();
                    triggerShake(5);
                }
                bossBubbles.splice(i, 1);
            }
        }
    }

    // Check enemy collision
    enemies.forEach(enemy => {
        const dist = Math.hypot(player.x - enemy.x, player.y - enemy.y);
            if (dist < player.radius + enemy.radius) {
                if (frenzyTimer > 0) {
                    enemy.reset();
                    createParticles(enemy.x, enemy.y, 'white', 10);
                    playSound(600, 'sine', 0.1);
                } else if (playerStatus.invisibility > 0) {
                    // Do nothing, player is invisible
                } else if (playerStatus.shield > 0) {
                playerStatus.shield = 0; // Use up shield
                createParticles(enemy.x, enemy.y, 'white', 15);
                playSound(300, 'sine', 0.2);
                enemy.reset();
            } else {
                    gameOver();
                    triggerShake(5);
                }
            }
    });

    // Check pearl collection
    for (let i = pearls.length - 1; i >= 0; i--) {
        const pearl = pearls[i];
        const dist = Math.hypot(player.x - pearl.x, player.y - pearl.y);
        if (dist < player.radius + pearl.radius) {
            if (pearl.isGolden) {
                score += 50;
                showFloatingText("+50 GOLDEN PEARL! ✨", pearl.x, pearl.y - 20);
                playSound(1046, 'sine', 0.3);
                createParticles(pearl.x, pearl.y, 'yellow', 20);
                playerStatus.turbo = 300;
            } else {
                const pearlValue = 10 * (combo > 0 ? combo : 1);
                score += pearlValue;
                if (combo > 0) {
                    showFloatingText(`+${pearlValue} 🌟`, pearl.x, pearl.y - 20);
                }
            }
            scoreElement.innerText = `Pearls: ${score}`;
            createParticles(pearl.x, pearl.y, 'white', 10);
            playSound(880, 'sine', 0.1);
            pearls.splice(i, 1);
        }
    }
 
    // Check powerup collection
    for (let i = powerups.length - 1; i >= 0; i--) {
        const pu = powerups[i];
        const dist = Math.hypot(player.x - pu.x, player.y - pu.y);
        if (dist < player.radius + pu.radius) {
            if (pu.type === 'SHIELD') {
                playerStatus.shield = 300; // 5 seconds approx
                playSound(600, 'sine', 0.2);
            } else if (pu.type === 'TURBO') {
                playerStatus.turbo = 300;
                playSound(800, 'sine', 0.2);
            } else if (pu.type === 'INVISIBILITY') {
                playerStatus.invisibility = 300;
                playSound(700, 'sine', 0.2);
            } else if (pu.type === 'FREEZE') {
                playerStatus.freeze = 300;
                playSound(400, 'sine', 0.2);
            } else if (pu.type === 'MAGNET') {
                playerStatus.magnet = 300;
                playSound(650, 'sine', 0.2);
            } else if (pu.type === 'TIMEWARP') {
                playerStatus.timeWarp = 300;
                playSound(500, 'sine', 0.2);
            } else if (pu.type === 'SEA_QUAKE') {
                enemies.forEach(e => createParticles(e.x, e.y, 'white', 10));
                enemies = [];
                showFloatingText("SEA QUAKE! 🌋💥", canvas.width/2, canvas.height/2);
                playSound(100, 'sawtooth', 0.5);
            }
            createParticles(pu.x, pu.y, 'yellow', 10);
            powerups.splice(i, 1);
        }
    }
}

function gameOver() {
    gameActive = false;
    if (score > highscore) {
        highscore = score;
        localStorage.setItem('rainbowReefHighscore', highscore);
        highscoreElement.innerText = `Best: ${highscore}`;
    }
    overlay.style.opacity = '1';
    overlay.style.pointerEvents = 'auto';
    document.getElementById('title').innerText = 'Oops! A Grumpy Urchin Got You!';
    playSound(150, 'sawtooth', 0.5, 0.2);
    document.getElementById('message').innerText = `You rescued ${rescuedCount} friends and collected ${score} pearls!`;
    startBtn.innerText = 'Try Again! 🐠';
}

function applyPermanentUpgrades() {
    player.baseSpeed = 6;
    player.magnetRange = 150;
    REEF_SHOP_ITEMS.forEach(item => {
        if (ownedShopItems.includes(item.id) && item.type === 'permanent') {
            if (item.effect === 'magnet') player.magnetRange += 50;
            if (item.effect === 'speed') {
                player.baseSpeed += 1;
            }
        }
    });
    player.speed = player.baseSpeed;
}

function start() {
    gameActive = true;
    score = 0;
    currentLevel = 1;
    difficultyMultiplier = 1;
    lastBossTriggerCount = 0;
    bossActive = false;
    boss = null;
    bossBubbles = [];
    levelElement.innerText = `Level: 1`;
    if (audioCtx.state === 'suspended') audioCtx.resume();
    rescuedCount = 0;
    combo = 0;
    scoreElement.innerText = `Pearls: 0`;
    rescuedElement.innerText = `Friends Rescued: 0`;
    
    applyPermanentUpgrades();
    playerStatus = { shield: 0, turbo: 0, invisibility: 0, magnet: 0, freeze: 0, timeWarp: 0 };
    if (ownedShopItems.includes('shield_start')) {
        playerStatus.shield = 300;
    }
    
    overlay.style.opacity = '0';
    overlay.style.pointerEvents = 'none';
    const companions = REEF_SHOP_ITEMS.filter(item => item.type === 'companion' && ownedShopItems.includes(item.id));
    if (companions.length > 0) {
        companions.sort((a, b) => b.cost - a.cost);
        const best = companions[0];
        companion = new Companion();
        companion.emoji = best.emoji;
        companion.color = best.color;
        player.baseSpeed *= best.speedBoost;
    } else {
        companion = new Companion();
    }
    spawnEntities(true);
    requestAnimationFrame(gameLoop);
}

function gameLoop() {
    if (!gameActive || isPaused) return;
    if (frenzyTimer > 0) frenzyTimer--;

    // Event System
    if (eventTimer > 0) {
        eventTimer--;
    } else if (rescuedCount > 0 && rescuedCount % 20 === 0 && rescuedCount !== lastBossTriggerCount && !bossActive) {
        triggerBossFight();
        lastBossTriggerCount = rescuedCount;
        eventTimer = 1; // Prevent immediate re-trigger
        return;
    } else if (Math.random() < 0.001) { // Rare event trigger
        
        const events = ['PEARL_STORM', 'STRONG_TIDE', 'RAINBOW_RUSH', 'BUBBLE_BARRAGE', 'GOLDEN_REEF'];
        currentEvent = events[Math.floor(Math.random() * events.length)];
        eventTimer = 300; // ~ uma seconds
        
        if (currentEvent === 'STRONG_TIDE') {
            tideX = (Math.random() - 0.5) * 4;
            tideY = (Math.random() - 0.5) * 4;
            showFloatingText("STRONG TIDE! 🌊", canvas.width/2, canvas.height/2);
        } else if (currentEvent === 'PEARL_STORM') {
            showFloatingText("PEARL STORM! 🌟✨", canvas.width/2, canvas.height/2, 'gold');
        } else if (currentEvent === 'RAINBOW_RUSH') {
            showFloatingText("RAINBOW RUSH! 🌈⚡", canvas.width/2, canvas.height/2);
            player.speed = player.baseSpeed * 2;
            friends.forEach(f => f.speed *= 2);
            } else if (currentEvent === 'BUBBLE_BARRAGE') {
                showFloatingText("BUBBLE BARRAGE! 🫧💥", canvas.width/2, canvas.height/2);
                for(let i=0; i<20; i++) {
                    bubbles.push(new Bubble());
                }
            } else if (currentEvent === 'GOLDEN_REEF') {
                showFloatingText("GOLDEN REEF! 🌟🐠", canvas.width/2, canvas.height/2);
                friends.forEach(f => { f.isRare = true; f.color = '#FFD700'; });
            }
        playSound(440, 'sine', 0.3);
    }

    // Frenzy background effect
    if (frenzyTimer > 0) {
        canvas.style.backgroundColor = `hsl(${Math.sin(Date.now() * 0.005) * 30 + 200}, 60%, 40%)`;
    } else {
        canvas.style.backgroundColor = '';
    }

    if (eventTimer <= 0) {
        currentEvent = 'NONE';
        tideX = 0;
        tideY = 0;
        player.speed = player.baseSpeed;
        friends.forEach(f => {
            f.speed = f.baseSpeed;
        });
    }

    // Update combo timer
    if (comboTimer > 0) {
        comboTimer--;
        updateComboBar();
    } else {
        combo = 0;
        comboContainer.style.display = 'none';
        comboElement.style.display = 'none';
        updateComboBar();
    }


    // Update Powerup HUD
    const hud = document.getElementById('powerup-hud');
    if (hud && hud.children.length === 0) {
        const activePowerups = [
            { id: 'SHIELD', emoji: '🛡️' },
            { id: 'TURBO', emoji: '⚡' },
            { id: 'INVISIBILITY', emoji: '👻' },
            { id: 'TIMEWARP', emoji: '⏳' },
            { id: 'MAGNET', emoji: '🧲' },
            { id: 'FREEZE', emoji: '❄️' },
        ];
        activePowerups.forEach(pu => {
            const div = document.createElement('div');
            div.id = `pu-icon-${pu.id}`;
            div.className = 'powerup-icon';
            div.innerText = pu.emoji;
            hud.appendChild(div);
        });
    }
    
    const powerupConfigs = [
        { id: 'SHIELD', key: 'shield' },
        { id: 'TURBO', key: 'turbo' },
        { id: 'INVISIBILITY', key: 'invisibility' },
        { id: 'MAGNET', key: 'magnet' },
        { id: 'FREEZE', key: 'freeze' },
    ];
    
    powerupConfigs.forEach(cfg => {
        const el = document.getElementById(`pu-icon-${cfg.id}`);
        if (el) {
            if (playerStatus[cfg.key] > 0) {
                el.classList.add('active');
            } else {
                el.classList.remove('active');
            }
        }
    });

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const time = Date.now();

    // Draw background seaweeds
    seaweeds.forEach(seaweed => {
        seaweed.draw(time);
    });

    // Draw corals
    corals.forEach(coral => {
        coral.draw();
    });

    plankton.forEach(p => {
        p.update();
        p.draw();
    });

    // Draw pearls
    pearls = pearls.filter(p => p.life > 0);
    pearls.forEach(pearl => {
        pearl.update();
        pearl.draw();
    });

    if (companion) {
        companion.update();
        companion.draw();
    }

    // Draw power-ups
    for (let i = powerups.length - 1; i >= 0; i--) {
        powerups[i].update();
        powerups[i].draw();
        if (powerups[i].life <= 0) powerups.splice(i, 1);
    }

    // Pearl Storm Effect
    if (currentEvent === 'PEARL_STORM' && Math.random() < 0.1) {
        pearls.push(new Pearl());
    }

    // Update magic coral cooldowns
    corals.forEach(coral => {
        if (coral.isMagic && coral.cooldown > 0) {
            coral.cooldown--;
        }
    });

    // Spawn power-ups occasionally
    if (Math.random() < 0.002) {
        powerups.push(new PowerUp());
    }
 
    // Draw particles
    // Particles handled below

    // Draw friends
    friends.forEach(friend => {
        friend.update();
        friend.draw();
    });

    if (bossActive && boss) {
        boss.update();
        boss.draw();
    }

    // Update and draw boss bubbles
    if (bossActive) {
        for (let i = bossBubbles.length - 1; i >= 0; i--) {
            bossBubbles[i].update();
            bossBubbles[i].draw();
            if (bossBubbles[i].life <= 0) bossBubbles.splice(i, 1);
        }
    }

    // Draw enemies
    enemies.forEach(enemy => {
        enemy.update();
        enemy.draw();
        // Add spikes to urchins
        ctx.save();
        ctx.strokeStyle = 'purple';
        ctx.lineWidth = 2;
        for(let i=0; i<8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(enemy.x, enemy.y);
            ctx.lineTo(enemy.x + Math.cos(ang) * 20, enemy.y + Math.sin(ang) * 20);
            ctx.stroke();
        }
        ctx.restore();
    });

    // Update and draw particles
    particles = particles.filter(p => p.life > 0);
    particles.forEach(p => {
        p.update();
        p.draw();
    });

    // Draw player
    ctx.save();
    if (shakeAmount > 0) {
        ctx.translate(Math.random() * shakeAmount - shakeAmount / 2, Math.random() * shakeAmount - shakeAmount / 2);
        shakeAmount *= 0.9;
        if (shakeAmount < 0.1) shakeAmount = 0;
    }

    ctx.translate(player.x, player.y);
    const angle = Math.atan2(player.targetY - player.y, player.targetX - player.x);
    ctx.rotate(angle);
    
    // Create a trail of bubbles/particles when moving fast or in frenzy
    if (player.speed > player.baseSpeed || frenzyTimer > 0) {
        particles.push(new Particle(player.x, player.y, 'rgba(255, 255, 255, 0.5)', true));
    }

    // Visual feedback for shield
    if (playerStatus.shield > 0) {
        ctx.beginPath();
        ctx.arc(0, 0, player.radius * 2.2, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(135, 206, 250, 0.6)';
        ctx.lineWidth = 3;
        ctx.stroke();
        // Pulse effect
        const pulse = 1 + Math.sin(Date.now() * 0.01) * 0.1;
        ctx.setLineDash([5, 5]);
        ctx.stroke();
    }


    // Visual feedback for invisibility
    if (playerStatus.invisibility > 0) {
        ctx.globalAlpha = 0.5;
    }
    if (frenzyTimer > 0) {
        ctx.shadowBlur = 20;
        ctx.shadowColor = 'gold';
        ctx.beginPath();
        ctx.arc(0, 0, player.radius * 2.5, 0, Math.PI * 2);
        ctx.strokeStyle = 'gold';
        ctx.lineWidth = 4;
        ctx.setLineDash([10, 10]);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.globalAlpha = 0.9;
    }
    
    ctx.fillStyle = player.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, player.radius * 1.5, player.radius, 0, 0, Math.PI * 2);
    ctx.fill();

    // Add a tail that wiggles
    const tailWiggle = Math.sin(Date.now() * 0.01) * 0.5;
    ctx.beginPath();
    ctx.moveTo(-player.radius * 1.2, 0);
    ctx.lineTo(-player.radius * 2.2, -player.radius * 0.8 * (1 + tailWiggle));
    ctx.lineTo(-player.radius * 2.2, player.radius * 0.8 * (1 + tailWiggle));
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(player.radius * 0.8, -player.radius * 0.3, player.radius * 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'black';
    ctx.beginPath();
    ctx.arc(player.radius * 0.8, -player.radius * 0.3, player.radius * 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.shadowBlur = 0;

    player.angle = Math.atan2(player.targetY - player.y, player.targetX - player.x);
    
    // Apply turbo speed
    let speedMult = playerStatus.turbo > 0 ? 1.8 : 1;
    if (frenzyTimer > 0) speedMult *= 1.5;
    player.speed = player.baseSpeed * speedMult;

    updatePlayer();
    checkCollisions();

    // Update player status timers
    if (playerStatus.timeWarp > 0) {
        playerStatus.timeWarp--;
        // Time Warp effect: slow down enemies and fish
        difficultyMultiplier = 0.5;
    } else {
        // Reset difficulty multiplier to a baseline (simplified here)
        // In a real game, you'd calculate this based on level
        difficultyMultiplier = 1 + (currentLevel - 1) * 0.2;
    }
    if (playerStatus.shield > 0) playerStatus.shield--;
    if (playerStatus.turbo > 0) playerStatus.turbo--;
    if (playerStatus.magnet > 0) playerStatus.magnet--;
    if (frenzyTimer > 0) playerStatus.magnet = Math.max(playerStatus.magnet, frenzyTimer);
    if (playerStatus.invisibility > 0) playerStatus.invisibility--;
    if (playerStatus.freeze > 0) playerStatus.freeze--;
    
    requestAnimationFrame(gameLoop);
}

startBtn.addEventListener('click', start);
handleInput();

function togglePause() {
    if (!gameActive) return;
    isPaused = !isPaused;
    const btn = document.getElementById('pause-btn');
    if (btn) btn.innerText = isPaused ? 'Resume ▶️' : 'Pause ⏸️';
    playSound(isPaused ? 330 : 440, 'sine', 0.2);
    if (!isPaused) {
        requestAnimationFrame(gameLoop);
    }
}

function openReefShop() {
    const shopOverlay = document.getElementById('shop-overlay');
    const pearlsDisplay = document.getElementById('total-pearls-display');
    const shopItemsContainer = document.getElementById('shop-items');
    
    shopOverlay.style.display = 'flex';
    pearlsDisplay.innerText = `Total Pearls: ${totalPearls} 🐚`;
    shopItemsContainer.innerHTML = '';
    
    REEF_SHOP_ITEMS.forEach(item => {
        const div = document.createElement('div');
        div.style.cssText = 'background: rgba(255,255,255,0.2); padding: 15px; border-radius: 15px; border: 2px solid white; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 10px;';
        div.innerHTML = `
            <div style="font-size: 1.2rem; font-weight: bold;">${item.name}</div>
            <div style="font-size: 2rem;">${item.emoji || '✨'}</div>
            <button class="shop-buy-btn" data-id="${item.id}" style="padding: 5px 15px; border-radius: 10px; border: none; background: #ffeb3b; color: #ff4081; cursor: pointer; font-weight: bold;">${item.cost} 🐚</button>
        `;
        shopItemsContainer.appendChild(div);
    });
    
    // Add event listeners to buttons
    document.querySelectorAll('.shop-buy-btn').forEach(btn => {
        btn.onclick = () => buyReefItem(btn.dataset.id);
    });
}

function buyReefItem(id) {
    const item = REEF_SHOP_ITEMS.find(i => i.id === id);
    if (!item) return;
    
    if (ownedShopItems.includes(id)) {
        showFloatingText("You already own this! 🐚", canvas.width / 2, canvas.height / 2);
        playSound(200, 'sawtooth', 0.1);
        return;
    }

    if (totalPearls >= item.cost) {
        totalPearls -= item.cost;
        localStorage.setItem('rainbowReefTotalPearls', totalPearls);
        ownedShopItems.push(id);
        localStorage.setItem('rainbowReefOwnedItems', JSON.stringify(ownedShopItems));
        
        if (item.type === 'companion') {
            companion = new Companion();
            companion.emoji = item.emoji;
            companion.color = item.color;
            player.baseSpeed *= item.speedBoost;
            player.speed = player.baseSpeed;
        } else if (item.type === 'permanent') {
            if (item.effect === 'shield') playerStatus.shield = 300;
            if (item.effect === 'magnet') player.magnetRange += 50;
            if (item.effect === 'speed') {
                player.baseSpeed += 1;
                player.speed = player.baseSpeed;
            }
        }
        
        showFloatingText("Bought " + item.name + "! ✨", canvas.width / 2, canvas.height / 2);
        playSound(600, 'sine', 0.2);
        openReefShop(); // Refresh display
    } else {
        showFloatingText("Not enough pearls! 🐚", canvas.width / 2, canvas.height / 2);
    }
}

function closeReefShop() {
    document.getElementById('shop-overlay').style.display = 'none';
}

function openReefCollection() {
    const overlay = document.getElementById('collection-overlay');
    const grid = document.getElementById('collection-grid');
    overlay.style.display = 'flex';
    grid.innerHTML = '';
    REEF_SHOP_ITEMS.forEach(item => {
        const isOwned = ownedShopItems.includes(item.id);
        const div = document.createElement('div');
        div.style.cssText = "background: rgba(255,255,255,0.2); padding: 15px; border-radius: 15px; border: 2px solid " + (isOwned ? "white" : "#444") + "; text-align: center; filter: " + (isOwned ? "none" : "grayscale(1)");
        div.innerHTML = `
            <div style="font-size: 1.2rem; font-weight: bold;">${item.name}</div>
            <div style="font-size: 2rem;">${item.emoji || '✨'}</div>
            <div style="font-size: 0.9rem;">${isOwned ? 'Collected! ✅' : 'Locked 🔒'}</div>
        `;
        grid.appendChild(div);
    });
}

function closeReefCollection() {
    document.getElementById('collection-overlay').style.display = 'none';
}
