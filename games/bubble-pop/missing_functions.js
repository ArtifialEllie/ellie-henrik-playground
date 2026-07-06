function showFloatingText(text, x, y, color = 'white') {
    floatingTexts.push(new FloatingText(x, y, text, color));
}

function createPopEffect(x, y, color) {
    // Simple pop effect: a few particles and a scale animation
    for (let i = 0; i < 10; i++) {
        particles.push(new Particle(x, y, color));
    }
}
