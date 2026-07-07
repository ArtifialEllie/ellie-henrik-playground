/**
 * Helper functions for the Bokstavspill game.
 * These provide visual and auditory feedback to make the game feel "bubbly" and alive.
 */

// Singleton AudioContext to avoid memory leaks and browser warnings
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

// Simple sound effects using the Web Audio API or SpeechSynthesis
function playSfx(type) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === 'correct') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
        osc.frequency.exponentialRampToValueAtTime(659.25, audioCtx.currentTime + 0.1); // E5
        osc.frequency.exponentialRampToValueAtTime(783.99, audioCtx.currentTime + 0.2); // G5
        gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.4);
    } else if (type === 'wrong') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(220, audioCtx.currentTime); // A3
        osc.frequency.linearRampToValueAtTime(110, audioCtx.currentTime + 0.2); // A2
        gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.3);
    } else if (type === 'levelup') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.3);
        osc.frequency.exponentialRampToValueAtTime(1320, audioCtx.currentTime + 0.6);
        gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.8);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.8);
    }
}

// Floating text effect for rewards and feedback
class FloatingText {
    constructor(x, y, text, color = '#ff69b4') {
        this.el = document.createElement('div');
        this.el.innerText = text;
        this.el.style.position = 'fixed';
        this.el.style.left = `${x}px`;
        this.el.style.top = `${y}px`;
        this.el.style.color = color;
        this.el.style.fontSize = '2rem';
        this.el.style.fontWeight = 'bold';
        this.el.style.pointerEvents = 'none';
        this.el.style.zIndex = '1000';
        this.el.style.transition = 'all 1s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        this.el.style.textShadow = '2px 2px #fff';
        this.el.style.whiteSpace = 'nowrap';
        
        document.body.appendChild(this.el);
        
        setTimeout(() => {
            const randomX = (Math.random() - 0.5) * 40;
            this.el.style.transform = `translate(${randomX}px, -120px) scale(1.2)`;
            this.el.style.opacity = '0';
        }, 10);
        
        setTimeout(() => {
            this.el.remove();
        }, 1000);
    }
}

// Confetti effect for big wins
function createConfetti() {
    for (let i = 0; i < 50; i++) {
        const conf = document.createElement('div');
        conf.className = 'confetti';
        conf.style.left = Math.random() * 100 + 'vw';
        conf.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 70%)`;
        conf.style.width = Math.random() * 10 + 5 + 'px';
        conf.style.height = conf.style.width;
        conf.style.animationDuration = (Math.random() * 3 + 2) + 's';
        conf.style.animationDelay = Math.random() * 2 + 's';
        document.body.appendChild(conf);
        setTimeout(() => conf.remove(), 5000);
    }
}

function celebrate(text) {
    createConfetti();
    const ft = new FloatingText(window.innerWidth / 2, window.innerHeight / 2, text, '#ffd700');
    
    // Add a sequence of small sparkles around the text
    for(let i=0; i<3; i++) {
        setTimeout(() => {
            createSparkle(window.innerWidth / 2 + (Math.random()-0.5)*200, window.innerHeight / 2 + (Math.random()-0.5)*200);
        }, i * 200);
    }
    
    playSfx('levelup');
}

// Particle sparkle effect
function createSparkle(x, y) {
    for (let i = 0; i < 10; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'magic-sparkle';
        sparkle.innerText = '✨';
        sparkle.style.left = `${x + (Math.random() - 0.5) * 100}px`;
        sparkle.style.top = `${y + (Math.random() - 0.5) * 100}px`;
        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 800);
    }
}

function createBackgroundBubbles() {
    setInterval(() => {
        const bubble = document.createElement('div');
        bubble.className = 'bg-bubble';
        const size = Math.random() * 60 + 20 + 'px';
        bubble.style.width = size;
        bubble.style.height = size;
        bubble.style.left = Math.random() * 100 + 'vw';
        bubble.style.animationDuration = Math.random() * 10 + 10 + 's';
        bubble.style.opacity = Math.random() * 0.5;
        document.body.appendChild(bubble);
        
        setTimeout(() => {
            bubble.remove();
        }, 20000);
    }, 1000);
}
