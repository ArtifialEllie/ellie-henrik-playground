const levelConfigs = [
    {
        name: "Søte Godterier 🍭",
        grid: 2,
        emojis: ['🍭', '🧁', '🍩', '🍦'],
        bg: '#fffafa',
        accent: '#ffb6c1'
    },
    {
        name: "Magisk Skog 🍄",
        grid: 4,
        emojis: ['🌸', '🦄', '🍄', '🧚', '🦋', '🌟', '🌙', '🌿'],
        bg: '#f0fff0',
        accent: '#98fb98'
    },
    {
        name: "Kosmisk Drøm 🌌",
        grid: 6,
        emojis: ['🚀', '🪐', '🌌', '☀️', '☄️', '🛸', '🔭', '🛰️', '🌍', '🌓', '🌟', '🌑', '🌠', '🌀', '💎', '🔮', '🌈', '🎆'],
        bg: '#f0faff',
        accent: '#add8e6'
    },
    {
        name: "Undervanns Verden 🐠",
        grid: 4,
        emojis: ['🐠', '🐡', '🐙', '🐚', '🦀', '🦐', '🐋', '🐬', '🦈', '🦑', '🌊', '🪸'],
        bg: '#e0ffff',
        accent: '#40e0d0'
    },
    {
        name: "Drømme Slott 🏰",
        grid: 6,
        emojis: ['🏰', '👑', '💎', '🗝️', '🛡️', '⚔️', '🐉', '🦄', '🪄', '📜', '🕯️', '🌙', '☀️', '☁️', '🌟', '🎇', '🎐', '🔮', '🧿', '💠', '🔱', '🚩', '🏮'],
        bg: '#fff0f5',
        accent: '#da70d6'
    },
    {
        name: "Sukkerspinns-Sky ☁️",
        grid: 4,
        emojis: ['☁️', '🍭', '🍬', '🧁', '🎀', '💖', '🌸', '🎈'],
        bg: '#fff0f5',
        accent: '#ffc0cb'
    },
    {
        name: "Krystall-Hulen 💎",
        grid: 4,
        emojis: ['💎', '🔮', '✨', '❄️', '🧊', '💠', '🧿', '🌌'],
        bg: '#f0f8ff',
        accent: '#b0c4de'
    },
    {
        name: "Hjerte-Hage ❤️",
        grid: 4,
        emojis: ['❤️', '💖', '💝', '💕', '🌸', '🌹', '🌷', '🌻'],
        bg: '#fff0f5',
        accent: '#ff69b4'
    },
    {
        name: "Stjerne-Symphoni 🌟",
        grid: 6,
        emojis: ['⭐', '🌟', '🌙', '🎵', '🎶', '🎹', '🎻', '🎺', '🎼', '🎤', '🎷', '🎸'],
        bg: '#2e0854',
        accent: '#ffd700'
    },
    {
        name: "Regnbue Safari 🌈🦁",
        grid: 4,
        emojis: ['🦁', '🦒', '🐘', '🦓', '🐒', '🐯', '🐼', '🦛'],
        bg: '#fdf5e6',
        accent: '#ffcc00'
    },
    {
        name: "Kjøkken-Kaos 🍳",
        grid: 6,
        emojis: ['🍳', '🥞', '🧇', '🍔', '🍟', '🍕', '🌭', '🥪', '🌮', '🌯', '🥗', '🥘', '🍲', '🍱', '🥟', '🍜', '🍝', '🍛', '🍣', '🍰', '🧁', '🍦', '🍧'],
        bg: '#fff5e6',
        accent: '#ffaa00'
    },
    {
        name: "Høst-Hage 🍂",
        grid: 6,
        emojis: ['🍂', '🍁', '🍄', '🐿️', '🍎', '🎃', '🌽', '🍐', '🍇', '🌰', '🌾', '🦊', '🦉', '🦌', '🦔'],
        bg: '#fff5ee',
        accent: '#d2691e'
    },
    {
        name: "Is-Palasset ❄️",
        grid: 6,
        emojis: ['❄️', '🧊', '🏔️', '🐧', '🐻‍❄️', '☃️', '🌬️', '💎', '🌌', '🌟', '🌙'],
        bg: '#f0f8ff',
        accent: '#afeeee'
    },
    {
        name: "Sukkertøy-Sirkus 🎪",
        grid: 4,
        emojis: ['🎪', '🍿', '🍬', '🍭', '🎈', '🤡', '🪄', '🎡'],
        bg: '#fff0f5',
        accent: '#ff69b4'
    },
    {
        name: "Mysterium-Museum 🏛️",
        grid: 6,
        emojis: ['🏛️', '🏺', '📜', '🗿', '🗝️', '🔍', '💎', '🎨', '🖼️', '🕰️', '🕯️', '📖', '🗺️'],
        bg: '#fdf5e6',
        accent: '#8b4513'
    },
    {
        name: "Stjerne-Sjø 🌟🌊",
        grid: 6,
        emojis: ['🌟', '🌊', '🐚', '🐬', '🐋', '🐙', '⭐', '🐠', '🐡', '🦑', '🦀', '🦐', '🔱', '🧜'],
        bg: '#000033',
        accent: '#ffd700'
    }
];

let currentLevelIdx = 0;
let gameMode = 'classic';
let cards = [];
let flippedCards = [];
let moves = 0;
let matches = 0;
    let isLockBoard = false;
    let matchHistory = [];
    let bestStreak = 0;
    let isPaused = false;
    let peeksLeft = 1;
    let hintsLeft = 1;
    let shufflesLeft = 1;
    let stardustsLeft = 1;
    let freezesLeft = 1;
    let warpsLeft = 1;
    let moveLimit = 0;
    let isTimerFrozen = false;

    let particleInterval;
    let combo = 0;
    let timerInterval;
    let secondsElapsed = 0;

const AudioCtx = window.AudioContext || window.webkitAudioContext;
const audioCtx = new AudioCtx();

function playSound(freq, type, duration, vol = 0.1) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
}

function setGameMode(mode) {
    gameMode = mode;
    initGame();
    
    // Highlight active mode button in menu
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    const activeBtn = document.getElementById(`mode-${mode}`);
    if (activeBtn) activeBtn.classList.add('selected');
}

function initGame() {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    
    renderLevelSelector();
    
    const config = levelConfigs[currentLevelIdx];
    document.body.style.backgroundColor = config.bg;
    document.documentElement.style.setProperty('--accent', config.accent);
    document.getElementById('game-title').innerText = config.name;
    document.getElementById('level').textContent = currentLevelIdx + 1;
    
    resetTimer();
    
    startThemeParticles();
    const grid = document.getElementById('grid');
    grid.innerHTML = '';
    const cols = config.grid;
    grid.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    
    cards = [...config.emojis, ...config.emojis];
    
    // Chance to add Rainbow Cards in higher levels (Lvl 3+)
    if (currentLevelIdx >= 2 && Math.random() < 0.4) {
        const idx1 = Math.floor(Math.random() * cards.length);
        const emoji = cards[idx1];
        const idx2 = cards.findIndex((e, i) => i !== idx1 && e === emoji);
        if (idx2 !== -1) {
            cards[idx1] = '🌈';
            cards[idx2] = '🌈';
        }
    }
    
    shuffle(cards);
    
    moves = 0;
    matches = 0;
    combo = 0;
    flippedCards = [];
    matchHistory = [];
    isLockBoard = false;
    hintsLeft = 1;
   shufflesLeft = 1;
   freezesLeft = 1;
   warpsLeft = 1;
   
   if (gameMode === 'zen') {
        document.getElementById('timer-container').style.visibility = 'hidden';
    } else {
        if (gameMode === 'challenge') {
            const limit = config.emojis.length * 2; // Strict limit: 2x number of pairs
            moveLimit = limit;
            document.getElementById('move-limit-container').style.display = 'block';
            document.getElementById('move-limit').textContent = limit;
        } else {
            document.getElementById('move-limit-container').style.display = 'none';
            moveLimit = 0;
        }

        if (gameMode === 'timed') {
            // Start with 60 seconds for timed mode
            // Time scales with level: 60s for lvl 1, decreasing by 5s per level, min 20s
        secondsElapsed = Math.max(20, 60 - (currentLevelIdx * 5));
        }
        document.getElementById('timer-container').style.visibility = 'visible';
    }

    updatePeekButton();
    updateHintButton();
    updateShuffleButton();
    updateFreezeButton();
    updateStardustButton();
    updateWarpButton();
    
    document.getElementById('total-pairs').textContent = config.emojis.length;
    updateStats();

    cards.forEach((emoji, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.emoji = emoji;
        card.dataset.index = index;
        
        card.innerHTML = `
            <div class="card-face card-front">✨</div>
            <div class="card-face card-back">${emoji}</div>
        `;
        
        card.addEventListener('click', flipCard);
        grid.appendChild(card);
    });
}

function startGame(mode) {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    document.getElementById('main-menu').classList.add('hidden');
    initGame();
}
window.startGame = startGame;

function renderLevelSelector() {
    const grid = document.getElementById('level-grid');
    if (!grid) return;
    grid.innerHTML = '';
    levelConfigs.forEach((config, idx) => {
        const btn = document.createElement('button');
        const isUnlocked = idx === 0 || localStorage.getItem(`memoryMatchUnlocked_${idx}`) === 'true';
        btn.className = `level-btn ${idx === currentLevelIdx ? 'selected' : ''} ${!isUnlocked ? 'locked' : ''}`;
        
        const medalKey = `memoryMatchMedal_${idx}`;
        const bestMedal = localStorage.getItem(medalKey) || '';
        
        btn.innerText = isUnlocked 
            ? `${idx + 1}. ${config.name} ${bestMedal}` 
            : `${idx + 1}. 🔒 Låst`;
        
       btn.onclick = () => {
           if (!isUnlocked) return;
           currentLevelIdx = idx;
           // Update selected state
           document.querySelectorAll('.level-btn').forEach(b => b.classList.remove('selected'));
           btn.classList.add('selected');
           initGame();
       };
       grid.appendChild(btn);
   });
   
   // Add gallery button to the level selector menu
   const galleryBtn = document.createElement('button');
   galleryBtn.className = 'btn';
   galleryBtn.style.marginTop = '20px';
   galleryBtn.innerText = 'Mitt Galleri 🖼️';
   galleryBtn.onclick = openGallery;
   
   grid.parentElement.appendChild(galleryBtn);
}

function showMenu() {
    document.getElementById('main-menu').classList.remove('hidden');
}

function stopThemeParticles() {
    if (particleInterval) {
        clearInterval(particleInterval);
        particleInterval = null;
    }
}

function resetTimer() {
    clearInterval(timerInterval);
    secondsElapsed = 0;
    document.getElementById('timer').textContent = '0';
    
    if (gameMode === 'timed') {
            // Time scales with level: 60s for lvl 1, decreasing by 5s per level, min 20s
            secondsElapsed = Math.max(20, 60 - (currentLevelIdx * 5));
    }

    timerInterval = setInterval(() => {
        if (!isPaused && !isTimerFrozen) {
            if (gameMode === 'timed') {
                secondsElapsed--;
                if (secondsElapsed <= 0) {
                    clearInterval(timerInterval);
                    showGameOver();
                }
            } else {
                secondsElapsed++;
            }
            document.getElementById('timer').textContent = secondsElapsed;
        }
    }, 1000);
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function startThemeParticles() {
    stopThemeParticles();
    const config = levelConfigs[currentLevelIdx];
    const themeParticles = {
        0: ['🍭', '🧁', '🍩', '🍦'],
        1: ['🌸', '🍃', '🍄', '🧚'],
        2: ['⭐', '🌙', '🌌', '☄️'],
        3: ['🫧', '🐠', '🐚', '🌊'],
        4: ['💎', '✨', '👑', '🏰'],
        5: ['☁️', '💖', '🎀', '🍭'],
        6: ['❄️', '💎', '🔮', '💠'],
        7: ['🎵', '🎶', '🎹', '🎻']
    };
    
    const emojis = themeParticles[currentLevelIdx] || ['✨'];
    
    particleInterval = setInterval(() => {
        if (isPaused) return;
        const p = document.createElement('div');
        p.className = 'bg-particle';
        p.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        p.style.left = Math.random() * 100 + 'vw';
        p.style.fontSize = Math.random() * 20 + 10 + 'px';
        p.style.animationDuration = Math.random() * 5 + 5 + 's';
        p.style.opacity = Math.random() * 0.5 + 0.2;
        document.body.appendChild(p);
        setTimeout(() => p.remove(), 10000);
    }, 600);
}

function flipCard() {
   if (audioCtx.state === 'suspended') audioCtx.resume();
   if (isLockBoard || isPaused) return;
   if (this === flippedCards[0]) return;
   if (this.classList.contains('matched')) return;
   
   // Ellie's bubbly commentary! ✨
   const openingCheers = ["Ooh, what's this? 🌸", "Let's see! ✨", "Good choice! 🌟", "I wonder... 💭", "You got this! 💖"];
   if (Math.random() < 0.3) {
       updateEllieSpeech(openingCheers[Math.floor(Math.random() * openingCheers.length)]);
   }

   if (moves === 0) updateEllieSpeech("Finn parene! Du klarer det! ✨");

   // Add occasional encouragement while playing
   if (Math.random() < 0.1) {
       const encouragement = ["Du er kjempeflink! 🌟", "Hold ut! Du klarer det! 💖", "Sjekk kortene nøye! 🔍", "Ellie heier på deg! 🌸"];
       updateEllieSpeech(encouragement[Math.floor(Math.random() * encouragement.length)]);
   }

   playSound(440, 'sine', 0.1);
   this.classList.add('flipped');
   flippedCards.push(this);

    if (flippedCards.length === 2) {
        checkMatch();
    }
}

function checkMatch() {
    isLockBoard = true;
    moves++;
    updateStats();
 
    if (gameMode === 'challenge' && moves > moveLimit) {
        clearInterval(timerInterval);
        showGameOver();
        return;
    }
 
    const [card1, card2] = flippedCards;
    const isMatch = card1.dataset.emoji === card2.dataset.emoji;
 
    if (isMatch) {
        playSound(880, 'sine', 0.1);
        if (card1.dataset.emoji === '🌈') {
            // Rainbow Match! Pop all currently unmatched cards briefly
            playSound(1000, 'sine', 0.4);
            createParticles(card1.getBoundingClientRect().left + card1.offsetWidth/2, card1.getBoundingClientRect().top + card1.offsetHeight/2, 'gold', 'gold');
            showFloatingText("RAINBOW MAGIC! 🌈✨", window.innerWidth / 2, window.innerHeight / 2);
            
            // Rainbow Match Power! Huge combo boost, a peek, and festive particles! ✨
            combo += 5;
            peeksLeft++;
            updatePeekButton();
            createParticles(card1.getBoundingClientRect().left + card1.offsetWidth/2, card1.getBoundingClientRect().top + card1.offsetHeight/2, 'gold', 30, 'star');
        }
        
    const matchCelebrations = ["Yippie! Et parse! ✨", "Fantastisk! 🌸", "Du er superflink! 🌟", "Wow! For et treff! 💖", "Helt rått! 🚀", "Magisk match! 🔮", "Du er en hukommelses-helt! 🦸‍♀️", "Sukkertopp-treff! 🍭"];
    const matchSounds = [523.25, 659.25, 783.99, 1046.50];
    updateEllieSpeech(matchCelebrations[Math.floor(Math.random() * matchCelebrations.length)]);
        
        handleMatch();
        disableCards();
        playSound(matchSounds[Math.floor(Math.random() * matchSounds.length)], 'sine', 0.2);
        matchHistory.push([...flippedCards]);
    } else {
        combo = 0;
        updateComboBar();
        unflipCards();
        
        // Small penalty for wrong match: shake the cards
        flippedCards.forEach(card => {
            card.classList.add('shake');
            setTimeout(() => card.classList.remove('shake'), 400);
        });
        updateEllieSpeech("Nesten! Prøv igjen! 🌸");
    }
}

function handleMatch() {
    combo++;
    updateComboBar();
    if (combo > bestStreak) bestStreak = combo;
    createComboText();
    if (combo >= 3) activateFeverMode();
    // Every 3 matches, you get a peek! ✨
    if ((matches + 1) % 3 === 0) {
        playSound(880, 'sine', 0.1);
        peeksLeft++;
        updatePeekButton();
    }
    // Every 5 matches, you get a hint! 💡
    if ((matches + 1) % 5 === 0) {
        playSound(880, 'sine', 0.1);
        hintsLeft++;
        updateHintButton();
    }
    if ((matches + 1) % 7 === 0) {
        playSound(880, 'sine', 0.1);
        freezesLeft++;
        updateFreezeButton();
    }
    if ((matches + 1) % 12 === 0) {
        playSound(880, 'sine', 0.1);
        warpsLeft++;
        updateWarpButton();
    }
    // Every 10 matches, you get a shuffle! 🌀
    if ((matches + 1) % 10 === 0) {
        playSound(880, 'sine', 0.1);
        shufflesLeft++;
        updateShuffleButton();
    }
}

function updateComboBar() {
    const bar = document.getElementById('combo-bar');
    if (!bar) return;
    const config = levelConfigs[currentLevelIdx];
    const maxCombo = config.emojis.length;
    const percentage = Math.min(100, (combo / maxCombo) * 100);
    bar.style.width = percentage + '%';
}

function createParticles(x, y, color, count, shape = 'circle') {
    const numParticles = typeof count === 'number' ? count : 20;
    for (let i = 0; i < numParticles; i++) {
        const p = document.createElement('div');
        p.className = 'magic-dust';
        p.innerText = shape === 'star' ? '⭐' : '✨';
        p.style.position = 'fixed';
        p.style.left = x + 'px';
        p.style.top = y + 'px';
        p.style.color = color;
        p.style.fontSize = Math.random() * 10 + 10 + 'px';
        p.style.pointerEvents = 'none';
        p.style.zIndex = '1000';
        document.body.appendChild(p);
        
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * 100;
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist;
        
        p.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${dx}px, ${dy}px) scale(0)`, opacity: 0 }
        ], {
            duration: 800,
            easing: 'cubic-bezier(0, .5, .5, 1)'
        }).onfinish = () => p.remove();
    }
}

function showGameOver() {
    const winMessage = document.getElementById('win-message');
    document.getElementById('win-title').innerText = "Tiden rant ut! ⏰";
    document.getElementById('star-rating').innerText = "☁️";
    document.getElementById('best-score').innerText = "Prøv igjen for å vinne!";
    document.getElementById('final-stats').innerText = `Du fant ${matches} par før tiden gikk ut.`;
    document.getElementById('next-btn').innerText = "Prøv igjen! 🌸";
    
    if (gameMode === 'challenge') {
        document.getElementById('win-title').innerText = "Grensen nådd! 🏆";
        document.getElementById('final-stats').innerText = `Du brukte opp alle trekkene dine! Du fant ${matches} par.`;
    }

    winMessage.classList.add('show');
    
    // Sad sound
    playSound(220, 'sine', 0.5);
}
function disableCards() {
    playSound(660, 'sine', 0.2);
    setTimeout(() => playSound(880, 'sine', 0.2), 100);
    
    flippedCards.forEach(card => {
        card.classList.add('matched');
        createSparkles(card);
    });
    matches++;
    updateStats();
    resetBoard();
    
    if (matches === levelConfigs[currentLevelIdx].emojis.length) {
        clearInterval(timerInterval);
        showWinMessage();
    }
}

function unflipCards() {
    setTimeout(() => {
        playSound(220, 'sine', 0.2);
        flippedCards.forEach(card => {
            card.classList.add('shake');
            setTimeout(() => card.classList.remove('shake'), 400);
            card.classList.remove('flipped');
        });
        resetBoard();
    }, 1000);
}

function resetBoard() {
    flippedCards = [];
    isLockBoard = false;
}

function activateFeverMode() {
    const container = document.querySelector('.palace-container');
    if (container) {
        container.classList.add('fever-mode');
        setTimeout(() => {
            container.classList.remove('fever-mode');
        }, 5000);
    }

    // Fever Mode Power: Briefly reveal 4 random unmatched cards! ✨
    const unmatched = Array.from(document.querySelectorAll('.card:not(.matched)'));
    if (unmatched.length >= 4) {
        for (let i = 0; i < 4; i++) {
            const randomCard = unmatched[Math.floor(Math.random() * unmatched.length)];
            randomCard.classList.add('flipped');
            setTimeout(() => {
                if (!flippedCards.includes(randomCard) && !randomCard.classList.contains('matched')) {
                    randomCard.classList.remove('flipped');
                }
            }, 1200);
        }
   }
   
   // Fever Mode Power: Add a temporary "Magnet" effect - the next correct pair is highlighted! ✨
   if (unmatched.length >= 2 && Math.random() < 0.7) {
       const pairEmoji = unmatched[0].dataset.emoji;
       const pair = unmatched.filter(c => c.dataset.emoji === pairEmoji);
       if (pair.length === 2) {
           pair.forEach(c => {
                c.classList.add('magnet-highlight');
                setTimeout(() => c.classList.remove('magnet-highlight'), 3000);
            });
            updateEllieSpeech("Magnet-Magi! Jeg viser deg et par! 🧲✨");
        }
    }

    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const p = document.createElement('div');
            p.className = 'bg-particle fever-particle';
            p.innerText = ['✨', '⭐', '💖', '🌈'][Math.floor(Math.random() * 4)];
            p.style.left = Math.random() * 100 + 'vw';
            p.style.fontSize = Math.random() * 20 + 10 + 'px';
            p.style.animationDuration = Math.random() * 3 + 2 + 's';
            document.body.appendChild(p);
            setTimeout(() => p.remove(), 5000);
        }, i * 100);
    }
}

function updateStats() {
  document.getElementById('moves').textContent = moves;
  document.getElementById('matches').textContent = matches;
  document.getElementById('combo').textContent = combo;
}

function showFloatingText(text, x, y) {
    const el = document.createElement('div');
    el.innerText = text;
    el.style.position = 'fixed';
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.color = '#ff69b4';
    el.style.fontSize = '2rem';
    el.style.fontWeight = 'bold';
    el.style.pointerEvents = 'none';
    el.style.zIndex = '1000';
    el.style.transition = 'all 1s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    el.style.textShadow = '2px 2px #fff';
    el.style.whiteSpace = 'nowrap';
    document.body.appendChild(el);
    setTimeout(() => {
        el.style.transform = `translate(${(Math.random() - 0.5) * 40}px, -120px) scale(1.2)`;
        el.style.opacity = '0';
    }, 10);
    setTimeout(() => el.remove(), 1000);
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

function createSparkles(card) {
    const rect = card.getBoundingClientRect();
    for (let i = 0; i < 12; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'magic-dust';
        sparkle.textContent = ['✨', '🌟', '💖', '🌸'][Math.floor(Math.random() * 4)];
        
        const dx = (Math.random() - 0.5) * 100;
        const dy = (Math.random() - 0.5) * 100;
        
        sparkle.style.setProperty('--dx', `${dx}px`);
        sparkle.style.setProperty('--dy', `${dy}px`);
        
        sparkle.style.left = (rect.left + rect.width/2) + 'px';
        sparkle.style.top = (rect.top + rect.height/2) + 'px';
        
        // Add a random color to each sparkle for more variety
        const colors = ['#fff', '#ffd700', '#ffb6c1', '#add8e6', '#e6e6fa'];
        sparkle.style.color = colors[Math.floor(Math.random() * colors.length)];
        
        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 800);
    }
}

function createComboText() {
    const text = document.createElement('div');
    text.className = 'combo-text';
    text.innerText = `COMBO x${combo}! ✨`;
    
    const rect = flippedCards[0].getBoundingClientRect();
    text.style.left = (rect.left + rect.width/2) + 'px';
    text.style.top = (rect.top) + 'px';
    
    document.body.appendChild(text);
    
    setTimeout(() => {
        text.remove();
    }, 1000);
}

function showWinMessage() {
    const config = levelConfigs[currentLevelIdx];
    const pairs = config.emojis.length;
    let medal = "";
    let medalName = "";

    if (moves <= pairs) {
        medal = "💎";
        medalName = "Platinum!";
    } else if (moves <= pairs * 1.3) {
        medal = "🥇";
        medalName = "Gull!";
    } else if (moves <= pairs * 1.7) {
        medal = "🥈";
        medalName = "Sølv!";
    } else if (moves <= pairs * 2.2) {
        medal = "🥉";
        medalName = "Bronse!";
    } else {
        medal = "⭐";
        medalName = "Fullført!";
    }

    const bestScoreKey = `memoryMatchBest_${currentLevelIdx}`;
    const bestScore = localStorage.getItem(bestScoreKey);
    let bestScoreText = "";
    if (bestScore) {
        bestScoreText = `Tidligere beste: ${bestScore} trekk 🏆`;
    }
    if (moves < parseInt(bestScore) || !bestScore) {
        localStorage.setItem(bestScoreKey, moves);
        bestScoreText = `Ny rekord! 🌈`;
    }

   const medalKey = `memoryMatchMedal_${currentLevelIdx}`;
   const currentMedalRank = { '💎': 4, '🥇': 3, '🥈': 2, '🥉': 1, '⭐': 0 }[medal];
   const savedMedalRank = { '💎': 4, '🥇': 3, '🥈': 2, '🥉': 1, '⭐': 0 }[localStorage.getItem(medalKey)] ?? -1;
   if (currentMedalRank > savedMedalRank) {
       localStorage.setItem(medalKey, medal);
   }

    document.getElementById('best-score').innerText = bestScoreText;

    setTimeout(() => {
        const elliePraises = {
            '💎': ["Súper-Duper Fantastisk! Du har en hukommelse som en magisk enhjørning! 🦄✨", "Helt utrolig! Du er en ekte Memory-Mester! 💎🌟", "Wow! Du så alt! Du er helt magisk! 🌈💖"],
            '🥇': ["Kjempebra! Du er superflink! ⭐✨", "Gull-prestasjon! Ellie er så stolt av deg! 🥇🌸", "Fantastisk jobbet! Du knuste det! 🚀🌟"],
            '🥈': ["Veldig bra! Du er nesten en mester! 🥈✨", "Kjempeflink! Litt til, så blir det gull! 🌟💖", "Bra jobbet! Du har god kontroll! 🌸✨"],
            '🥉': ["Godt jobbet! Du klarte det! 🥉✨", "Heia deg! Du er på god vei! 🌈🌟", "Bra innsats! Fortsett sånn! 💖✨"],
            '⭐': ["Du klarte det! Bra jobbet! ⭐✨", "Flott at du fullførte! Du er super! 🌸💖", "Bra prøvd! Du er en stjerne! 🌟✨"]
        };
        
        const praiseList = elliePraises[medal] || elliePraises['⭐'];
        const randomPraise = praiseList[Math.floor(Math.random() * praiseList.length)];
        
        document.getElementById('star-rating').innerText = `${medal} ${medalName} - ${randomPraise}`;
        
        let finalStatsText = `Du fant alle parene på ${moves} trekk`;
        if (gameMode !== 'challenge') {
            finalStatsText += ` og ${secondsElapsed} sekunder!`;
        }
        finalStatsText += ` Din høyeste combo var ${combo}! 🌟`;
    finalStatsText += ` Din beste combo i dette spillet var ${bestStreak}! 🏆`;
    document.getElementById('final-stats').innerText = finalStatsText;
    document.getElementById('win-message').classList.add('show');
        startConfetti();
        
        // Unlock next level
        if (currentLevelIdx < levelConfigs.length - 1) {
            localStorage.setItem(`memoryMatchUnlocked_${currentLevelIdx + 1}`, 'true');
        }

        // Victory fanfare
        const melody = [
            { f: 523.25, d: 0.2 }, { f: 659.25, d: 0.2 }, 
            { f: 783.99, d: 0.2 }, { f: 1046.50, d: 0.4 }
        ];
        melody.forEach((note, i) => {
            setTimeout(() => playSound(note.f, 'sine', note.d), i * 200);
        });
        
        if (currentLevelIdx === levelConfigs.length - 1) {
            document.getElementById('win-title').innerText = "Mester av Palasset! 🏰";
            document.getElementById('next-btn').innerText = "Spill igjen! 🦄";
        } else {
            document.getElementById('win-title').innerText = "Nivå Fullført! 🌟";
            document.getElementById('next-btn').innerText = "Neste Nivå! 🦄";
        }
    }, 500);
}

function nextLevel() {
    document.getElementById('win-message').classList.remove('show');
    if (currentLevelIdx < levelConfigs.length - 1) {
        currentLevelIdx++;
    } else {
        currentLevelIdx = 0;
    }
    initGame();
}

function startConfetti() {
    for (let i = 0; i < 120; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-10px';
            confetti.style.backgroundColor = ['#ffb6c1', '#add8e6', '#e6e6fa', '#ffd700', '#98fb98', '#ffc0cb'][Math.floor(Math.random() * 6)];
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            
            const animation = confetti.animate([
                { transform: `translate(0, 0) rotate(0deg)`, opacity: 1 },
                { transform: `translate(${Math.random() * 100 - 50}px, 105vh) rotate(${Math.random() * 360}deg)`, opacity: 0 }
            ], {
                duration: Math.random() * 3000 + 2000,
                easing: 'linear'
            });
            
            document.body.appendChild(confetti);
            animation.onfinish = () => confetti.remove();
        }, i * 15);
    }
}

function magicPeek() {
    if (peeksLeft <= 0 || isLockBoard) return;
    
    peeksLeft--;
    moves += 3;
    updateStats();
    updatePeekButton();
    
    playSound(880, 'triangle', 0.3);
    
    const allCards = document.querySelectorAll('.card:not(.matched)');
    allCards.forEach(card => card.classList.add('flipped'));
    
    setTimeout(() => {
        allCards.forEach(card => {
            if (!flippedCards.includes(card)) {
                card.classList.remove('flipped');
            }
        });
    }, 600);
}

function magicHint() {
    if (hintsLeft <= 0 || isLockBoard) return;
    
    hintsLeft--;
    moves += 5;
    updateStats();
    updateHintButton();
    
    playSound(880, 'triangle', 0.3);
    
    const unmatched = Array.from(document.querySelectorAll('.card:not(.matched)'));
    if (unmatched.length < 2) return;
    
    // Find a random pair
    const firstCard = unmatched[Math.floor(Math.random() * unmatched.length)];
    const emoji = firstCard.dataset.emoji;
    const partner = unmatched.find(card => card !== firstCard && card.dataset.emoji === emoji);
    
    if (partner) {
        [firstCard, partner].forEach(card => {
            card.classList.add('flipped');
            setTimeout(() => {
                if (!flippedCards.includes(card)) {
                    card.classList.remove('flipped');
                }
            }, 1200);
        });
    } else {
        // Fallback to the original behavior if no partner found (shouldn't happen)
        firstCard.classList.add('flipped');
        setTimeout(() => {
            if (!flippedCards.includes(firstCard)) {
                firstCard.classList.remove('flipped');
            }
        }, 800);
    }
}

function magicShuffle() {
    if (shufflesLeft <= 0 || isLockBoard) return;

    shufflesLeft--;
    moves += 10;
    updateStats();
    updateShuffleButton();

    playSound(660, 'triangle', 0.3);

    const unmatched = Array.from(document.querySelectorAll('.card:not(.matched)'));
    const emojis = unmatched.map(card => card.dataset.emoji);
    shuffle(emojis);

    unmatched.forEach((card, i) => {
        card.dataset.emoji = emojis[i];
        card.querySelector('.card-back').innerText = emojis[i];
    });
}

function magicFreeze() {
    if (freezesLeft <= 0 || isLockBoard) return;
    
    freezesLeft--;
    // No move penalty for freezing timer!
    updateStats();
    updateFreezeButton();
    
    playSound(300, 'square', 0.4);
    
    isTimerFrozen = true;
    updateEllieSpeech("Tiden står stille! ✨❄️");
    
    // Visual indicator for timer freeze
    const timerEl = document.getElementById('timer');
    if (timerEl) timerEl.style.color = '#add8e6';

    setTimeout(() => {
        isTimerFrozen = false;
        if (timerEl) timerEl.style.color = '';
        updateEllieSpeech("Tiden går igjen! ⏰");
    }, 10000);
}

function updateHintButton() {
    const btn = document.getElementById('hint-btn');
    if (btn) {
        btn.innerText = hintsLeft > 0 ? `Magic Hint 💡 (${hintsLeft})` : `Magic Hint 💡 (Tom!)`;
        btn.disabled = hintsLeft <= 0;
    }
}

function updatePeekButton() {
    const btn = document.getElementById('peek-btn');
    if (btn) {
        btn.innerText = peeksLeft > 0 ? `Magic Peek ✨ (${peeksLeft})` : `Magic Peek ✨ (Tom!)`;
        btn.disabled = peeksLeft <= 0;
    }
}

function updateShuffleButton() {
    const btn = document.getElementById('shuffle-btn');
    if (btn) {
        btn.innerText = shufflesLeft > 0 ? `Magic Shuffle 🌀 (${shufflesLeft})` : `Magic Shuffle 🌀 (Tom!)`;
        btn.disabled = shufflesLeft <= 0;
    }
}

function magicTimeWarp() {
    if (warpsLeft <= 0 || isLockBoard) return;
    
    warpsLeft--;
    moves = Math.max(0, moves - 5);
    updateStats();
    updateWarpButton();
    
    playSound(440, 'triangle', 0.5);
    
    updateEllieSpeech("Tidsreise! Jeg fjernet 5 trekk for deg! ⏳✨");
    
    // Create a "rewind" visual effect
    showFloatingText("-5 Trekk! 🌈", window.innerWidth / 2, window.innerHeight / 2);
}

function updateWarpButton() {
    const btn = document.getElementById('warp-btn');
    if (btn) {
        btn.innerText = warpsLeft > 0 ? `Time Warp ⏳ (${warpsLeft})` : `Time Warp ⏳ (Tom!)`;
        btn.disabled = warpsLeft <= 0;
    }
}

function updateFreezeButton() {
    const btn = document.getElementById('freeze-btn');
    if (btn) {
        btn.innerText = freezesLeft > 0 ? `Magic Freeze ❄️ (${freezesLeft})` : `Magic Freeze ❄️ (Tom!)`;
        btn.disabled = freezesLeft <= 0;
    }
}


  initGame();

function updateStardustButton() {
    const btn = document.getElementById('stardust-btn');
    if (btn) {
        btn.innerText = stardustsLeft > 0 ? `Star Dust ✨ (${stardustsLeft})` : `Star Dust ✨ (Tom!)`;
        btn.disabled = stardustsLeft <= 0;
    }
}

function magicStarDust() {
    if (stardustsLeft <= 0 || isLockBoard) return;
    stardustsLeft--;
    updateStardustButton();
    playSound(880, 'sine', 0.2);
    const cards = document.querySelectorAll('.card:not(.matched)');
    cards.forEach(card => {
        card.classList.add('stardust-glow');
        setTimeout(() => card.classList.remove('stardust-glow'), 1000);
    });
    updateEllieSpeech("Stjernestøv! Se hvordan kortene glitrer! ✨🌟");
}

function togglePause() {
    isPaused = !isPaused;
    const btn = document.getElementById('pause-btn');
    btn.innerText = isPaused ? 'Resume ▶️' : 'Pause ⏸️';
    playSound(isPaused ? 330 : 440, 'sine', 0.2);
}

function openGallery() {
   const overlay = document.createElement('div');
   overlay.className = 'gallery-overlay';
   overlay.id = 'gallery-overlay';
   overlay.style.display = 'flex';
   
   const container = document.createElement('div');
    container.className = 'gallery-container';
    
    const title = document.createElement('h2');
    title.innerText = 'Mitt Magiske Galleri 🌟';
    title.style.fontSize = '2rem';
    title.style.marginBottom = '20px';
    container.appendChild(title);

    const grid = document.createElement('div');
    grid.className = 'gallery-grid';

    levelConfigs.forEach((config, idx) => {
        const medal = localStorage.getItem(`memoryMatchMedal_${idx}`) || '🔒';
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.innerHTML = `
            <span class="medal">${medal}</span>
            <h3>${config.name}</h3>
        `;
        grid.appendChild(item);
    });

    const closeBtn = document.createElement('button');
   closeBtn.className = 'btn';
   closeBtn.innerText = 'Lukk Galleri 🌸';
   closeBtn.onclick = hideGallery;
   container.appendChild(grid);
   container.appendChild(closeBtn);
   overlay.appendChild(container);
    
    // Close on overlay click
    overlay.onclick = (e) => {
        if (e.target === overlay) overlay.remove();
    };
   
   document.body.appendChild(overlay);
}

function hideGallery() {
    const overlay = document.getElementById('gallery-overlay');
    if (overlay) overlay.remove();
}

