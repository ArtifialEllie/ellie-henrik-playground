function createParticles(x, y, color, count = 20, type = 'circle') {
    const particles = [];
    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.left = x + 'px';
        p.style.top = y + 'px';
        p.style.backgroundColor = color;
        p.style.width = '5px';
        p.style.height = '5px';
        p.style.borderRadius = '50%';
        p.style.position = 'absolute';
        p.style.pointerEvents = 'none';
        p.style.zIndex = '1000';

        if (type === 'star') {
            p.innerText = '⭐';
            p.style.backgroundColor = 'transparent';
            p.style.fontSize = '10px';
        } else if (type === 'heart') {
            p.innerText = '💖';
            p.style.backgroundColor = 'transparent';
            p.style.fontSize = '10px';
        }
        
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 5 + 2;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        p.dataset.vx = vx;
        p.dataset.vy = vy;
        
        document.body.appendChild(p);
        particles.push(p);
    }
    
    let frame = 0;
    function animate() {
        frame++;
        particles.forEach(p => {
            const vx = parseFloat(p.dataset.vx);
            const vy = parseFloat(p.dataset.vy);
            const left = parseFloat(p.style.left);
            const top = parseFloat(p.style.top);
            p.style.left = (left + vx) + 'px';
            p.style.top = (top + vy) + 'px';
            p.style.opacity = 1 - frame / 60;
            if (frame >= 60) p.remove();
        });
        if (frame < 60) requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
}

function showFloatingText(text, x, y) {
    const div = document.createElement('div');
    div.className = 'floating-text';
    div.innerText = text;
    div.style.left = x + 'px';
    div.style.top = y + 'px';
    div.style.position = 'absolute';
    div.style.pointerEvents = 'none';
    div.style.zIndex = '1001';
    div.style.fontSize = '24px';
    div.style.fontWeight = 'bold';
    div.style.color = 'gold';
    div.style.textShadow = '2px 2px 4px rgba(0,0,0,0.5)';
    div.style.transition = 'all 1s ease-out';
    
    document.body.appendChild(div);
    
    setTimeout(() => {
        div.style.top = (y - 50) + 'px';
        div.style.opacity = '0';
    }, 50);
    
    setTimeout(() => div.remove(), 1000);
}
