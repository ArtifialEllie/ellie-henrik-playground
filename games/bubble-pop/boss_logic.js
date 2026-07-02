class Boss {
    constructor(config) {
        this.config = config;
        this.radius = 80;
        this.x = canvasWidth / 2;
        this.y = 150;
        this.vx = 3;
        this.pulse = 0;
        this.pulseDir = 1;
        this.emoji = config.emoji;
        this.isEnraged = false;
        this.enrageColor = config.enrageColor;
        this.normalColor = config.color;
    }

    update() {
        const speedMult = this.isEnraged ? 2 : 1;
        this.x += this.vx * speedMult * gameSpeed;
        if (this.x - this.radius < 0 || this.x + this.radius > canvasWidth) {
            this.vx *= -1;
        }
        this.pulse += (this.isEnraged ? 0.1 : 0.05) * this.pulseDir;
        if (this.pulse > 1 || this.pulse < 0) this.pulseDir *= -1;
    }

    draw() {
        const currentRadius = this.radius + this.pulse * (this.isEnraged ? 20 : 10);
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, currentRadius, 0, Math.PI * 2);
        let grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, currentRadius);
        const colorStart = this.isEnraged ? this.enrageColor : this.normalColor;
        const colorEnd = this.isEnraged ? '#ff0000' : '#666';
        grad.addColorStop(0, colorStart);
        grad.addColorStop(1, colorEnd);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.strokeStyle = this.isEnraged ? '#ffff00' : 'white';
        ctx.lineWidth = this.isEnraged ? 8 : 5;
        ctx.stroke();
        ctx.font = `${currentRadius}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.emoji, this.x, this.y);
        ctx.restore();
    }
}

function triggerBossFight() {
    const config = BOSS_CONFIG.find(c => score >= c.score && lastBossCheckpoint < c.score) || BOSS_CONFIG[0];
    bossActive = true;
    bossHealth = config.health;
    bossMaxHealth = config.health;
    document.getElementById('boss-ui').style.display = 'block';
    const bossName = config.name;
    floatingTexts.push(new FloatingText(canvasWidth / 2, canvasHeight / 2, `OH NO! ${bossName.toUpperCase()} APPEARS! ${config.emoji}`, "orange"));
    playSound(100, 'sawtooth', 0.5);
    boss = new Boss(config);
    
    // Boss spawns a lot of stinky bubbles
    const bossInterval = setInterval(() => {
        if (!bossActive || !gameActive) {
            clearInterval(bossInterval);
            return;
        }
        if (isPaused) return;

        const b = new Bubble(false);
        b.type = config.spawnType;
        b.radius = 40;
        b.speed = 2;
        bubbles.push(b);
    }, config.spawnInterval);
    } // End triggerBossFight
function damageBoss(amount) {
    bossHealth -= amount;
    const fill = document.getElementById('boss-health-fill');
    if (fill) fill.style.width = `${Math.max(0, (bossHealth / bossMaxHealth) * 100)}%`;
    
    if (bossHealth <= boss.config.health * 0.5 && !boss.isEnraged) {
        boss.isEnraged = true;
        boss.emoji = boss.config.enrageEmoji;
        floatingTexts.push(new FloatingText(canvasWidth / 2, 100, `${boss.config.name.toUpperCase()} IS ENRAGED! 😡🔥`, "red"));
        playSound(150, 'sawtooth', 0.5);
    }

    if (bossHealth <= 0) {
        bossActive = false;
        boss = null;
        document.getElementById('boss-ui').style.display = 'none';
        floatingTexts.push(new FloatingText(canvasWidth / 2, canvasHeight / 2, `BOSS DEFEATED! 🏆`, "gold"));
        score += 1000;
        updateTotalGold(500);
        createBigExplosion(canvasWidth / 2, 100);
        triggerFrenzy();
        playSound(880, 'sine', 0.5);
        
        // Special reward based on boss
        const bossReward = BOSS_CONFIG.find(c => c.name === config.name);
        if (bossReward) {
            if (bossReward.name === 'Rainbow Kraken') {
                updateTotalGold(5000);
                floatingTexts.push(new FloatingText(canvasWidth / 2, canvasHeight / 2 + 50, `ULTIMATE TREASURE! +5000 Gold! 💰`, "gold"));
            } else if (bossReward.name === 'Glitter Goliath') {
                updateTotalGold(2000);
                floatingTexts.push(new FloatingText(canvasWidth / 2, canvasHeight / 2 + 50, `GLITTER BOUNTY! +2000 Gold! 💎`, "gold"));
            } else {
                updateTotalGold(1000);
                floatingTexts.push(new FloatingText(canvasWidth / 2, canvasHeight / 2 + 50, `STINKY SPOILS! +1000 Gold! 💨`, "gold"));
            }
        }
    }
}
