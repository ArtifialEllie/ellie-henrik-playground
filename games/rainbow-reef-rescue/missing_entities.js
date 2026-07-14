class Bubble {
    constructor(x, y, radius) {
        this.x = x !== undefined ? x : Math.random() * canvas.width;
        this.y = y !== undefined ? y : canvas.height + (this.radius || 10);
        this.radius = radius !== undefined ? radius : Math.random() * 10 + 5;
        this.speed = Math.random() * 1 + 0.5;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.life = 1.0;
        this.decay = 0.01;
    }
    update() {
        if (this.life < 1.0) {
            this.life -= this.decay;
        }
        this.y -= this.speed;
        this.x += this.vx;
        if (this.y < -this.radius) {
            this.y = canvas.height + this.radius;
            this.x = Math.random() * canvas.width;
        }
    }
    draw() {
        ctx.save();
        ctx.globalAlpha = this.life;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.lineWidth = 2;
        ctx.stroke();
        // Highlight
        ctx.beginPath();
        ctx.arc(this.x - this.radius * 0.3, this.y - this.radius * 0.3, this.radius * 0.2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.fill();
        ctx.restore();
    }
}

class Seaweed {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height;
        this.height = Math.random() * 100 + 50;
        this.width = Math.random() * 10 + 5;
        this.offset = Math.random() * Math.PI * 2;
        this.color = `hsl(${120 + Math.random() * 40}, 70%, ${30 + Math.random() * 20}%)`;
    }
    draw(time) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        const sway = Math.sin(time * 0.002 + this.offset) * 20;
        ctx.quadraticCurveTo(this.x + sway, this.y - this.height / 2, this.x, this.y - this.height);
        ctx.strokeStyle = this.color;
        ctx.lineWidth = this.width;
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.restore();
    }
}

class BossBubble {
    constructor(x, y, targetX, targetY) {
        this.x = x;
        this.y = y;
        this.radius = 12;
        const angle = Math.atan2(targetY - y, targetX - x);
        this.speed = 3;
        this.vx = Math.cos(angle) * this.speed;
        this.vy = Math.sin(angle) * this.speed;
        this.life = 300;
    }
    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life--;
    }
    draw() {
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(139, 0, 0, 0.6)';
        ctx.strokeStyle = 'darkred';
        ctx.lineWidth = 2;
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    }
}

class Coral {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.radius = Math.random() * 20 + 10;
        this.color = `hsl(${Math.random() * 360}, 60%, 60%)`;
    }
    draw() {
        ctx.save();
        ctx.beginPath();
        // Draw a more organic coral shape using multiple overlapping circles
        for (let i = 0; i < 5; i++) {
            const offsetX = Math.cos(i * Math.PI * 0.4) * (this.radius * 0.5);
            const offsetY = Math.sin(i * Math.PI * 0.4) * (this.radius * 0.5);
            ctx.moveTo(this.x + offsetX, this.y + offsetY);
            ctx.arc(this.x + offsetX, this.y + offsetY, this.radius * 0.6, 0, Math.PI * 2);
        }
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.3)';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
    }
}

class MagicCoral extends Coral {
    constructor() {
        super();
        this.isMagic = true;
        this.color = 'gold';
        this.pulse = 0;
        this.cooldown = 0;
    }
    draw() {
        this.pulse += 0.05;
        const scale = 1 + Math.sin(this.pulse) * 0.2;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.scale(scale, scale);
        ctx.translate(-this.x, -this.y);
        super.draw();
        ctx.restore();
    }
}
