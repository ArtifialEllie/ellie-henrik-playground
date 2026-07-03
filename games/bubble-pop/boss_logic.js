class Boss {
    constructor(config) {
        this.name = config.name;
        this.emoji = config.emoji;
        this.health = config.health;
        this.maxHealth = config.health;
        this.color = config.color;
        this.radius = 60;
        this.x = canvasWidth / 2;
        this.y = 150;
        this.vx = 2;
        this.angle = 0;
    }

    update() {
        this.angle += 0.02;
        this.x = canvasWidth / 2 + Math.sin(this.angle) * 100;
        this.y = 150 + Math.cos(this.angle * 0.5) * 50;
    }

    draw() {
        ctx.font = `${this.radius * 2}px Arial`;
        ctx.textAlign = 'center';
        ctx.fillText(this.emoji, this.x, this.y);
    }
}

function triggerBossFight() {
    if (bossActive) return;
    
    const currentMilestone = BOSS_MILESTONES.find(m => score >= m.score && lastBossCheckpoint < m.score) || BOSS_MILESTONES[0];
    const config = BOSS_CONFIG.find(c => c.text.includes(currentMilestone.text.split('!')[0]) || c.name === 'Stinky Behemoth') || BOSS_CONFIG[0];
    
    bossActive = true;
    bossHealth = config.health;
    bossMaxHealth = config.health;
    boss = new Boss(config);
    
    const bossUI = document.getElementById('boss-ui');
    if (bossUI) {
        bossUI.style.display = 'block';
        bossUI.querySelector('div').innerText = `BOSS: ${config.name.toUpperCase()} ${config.emoji}`;
    }
    
    const healthFill = document.getElementById('boss-health-fill');
    if (healthFill) healthFill.style.width = '100%';
    
    // Boss logic: spawn special bubbles
    const bossSpawnInterval = setInterval(() => {
        if (!bossActive) {
            clearInterval(bossSpawnInterval);
            return;
        }
        const b = new Bubble(true);
        b.type = config.spawnType;
        b.color = config.color;
        bubbles.push(b);
    }, config.spawnInterval);
    
    floatingTexts.push(new FloatingText(canvasWidth / 2, canvasHeight / 2, currentMilestone.text, 'orange'));
}

function damageBoss(amount) {
    if (!bossActive || !boss) return;
    bossHealth -= amount;
    const healthFill = document.getElementById('boss-health-fill');
    if (healthFill) {
        const percent = Math.max(0, (bossHealth / bossMaxHealth) * 100);
        healthFill.style.width = percent + '%';
    }
    if (bossHealth <= 0) {
        defeatBoss();
    }
}

function defeatBoss() {
    bossActive = false;
    boss = null;
    const bossUI = document.getElementById('boss-ui');
    if (bossUI) bossUI.style.display = 'none';
    
    const reward = 5000;
    score += reward;
    updateScore();
    updateTotalGold(1000);
    
    floatingTexts.push(new FloatingText(canvasWidth / 2, canvasHeight / 2, `BOSS DEFEATED! +${reward} 🏆`, 'gold'));
    createBigExplosion(canvasWidth / 2, canvasHeight / 2);
    playSound(880, 'sine', 0.3);
    setTimeout(() => playSound(1100, 'sine', 0.3), 100);
}
