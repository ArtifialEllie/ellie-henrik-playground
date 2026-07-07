
const QUESTS = [
    { text: "Samle 10 stjerner!", goal: 10, type: 'stars', reward: 50, rewardGold: 10 },
    { text: "Få en streak på 5!", goal: 5, type: 'streak', reward: 100, rewardGold: 20 },
    { text: "Lås opp 5 ord!", goal: 5, type: 'unlocked', reward: 150, rewardGold: 30 },
    { text: "Nå nivå 2!", goal: 2, type: 'level', reward: 200, rewardGold: 50 },
    { text: "Samle 50 stjerner!", goal: 50, type: 'stars', reward: 300, rewardGold: 100 },
    { text: "Få en streak på 15!", goal: 15, type: 'streak', reward: 400, rewardGold: 150 },
    { text: "Lås opp 20 ord!", goal: 20, type: 'unlocked', reward: 500, rewardGold: 200 },
    { text: "Nå nivå 3!", goal: 3, type: 'level', reward: 600, rewardGold: 300 },
    { text: "Samle 100 stjerner!", goal: 100, type: 'stars', reward: 1000, rewardGold: 500 },
    { text: "Bli en bokstav-mester (streak 30)!", goal: 30, type: 'streak', reward: 2000, rewardGold: 1000 },
    { text: "Lås opp 50 ord!", goal: 50, type: 'unlocked', reward: 2500, rewardGold: 1500 },
    { text: "Samle 250 stjerner!", goal: 250, type: 'stars', reward: 3000, rewardGold: 2000 },
    { text: "Få en streak på 50!", goal: 50, type: 'streak', reward: 4000, rewardGold: 3000 },
    { text: "Lås opp 100 ord!", goal: 100, type: 'unlocked', reward: 5000, rewardGold: 4000 },
    { text: "Samle 500 stjerner!", goal: 500, type: 'stars', reward: 7000, rewardGold: 5000 },
    { text: "Bli en legende (streak 100)!", goal: 100, type: 'streak', reward: 10000, rewardGold: 10000 },
    { text: "Lås opp ALT (300+ ord)!", goal: 300, type: 'unlocked', reward: 20000, rewardGold: 20000 },
];

function updateQuest() {
    const questText = document.getElementById('quest-text');
    const questFill = document.getElementById('quest-progress-fill');
    const quest = QUESTS[currentQuest];
    if (!quest) {
        if (questText) questText.innerText = 'Alle oppdrag fullført! 🏆';
        if (questFill) questFill.style.width = '100%';
        return;
    }

    let progress = 0;
    if (quest.type === 'stars') {
        progress = (totalStars / quest.goal) * 100;
    } else if (quest.type === 'streak') {
        progress = (streak / quest.goal) * 100;
    } else if (quest.type === 'unlocked') {
        progress = (unlockedItems.length / quest.goal) * 100;
    } else if (quest.type === 'level') {
        progress = (currentLevel / quest.goal) * 100;
    } else {
        progress = 0;
    }

    if (questText) questText.innerText = `Oppdrag: ${quest.text}`;
    if (questFill) questFill.style.width = `${Math.min(100, progress)}%`;

    if (progress >= 100) {
        completeQuest();
    }
}

function completeQuest() {
    const quest = QUESTS[currentQuest];
    if (!quest) return;

    totalStars += quest.reward;
    if (typeof totalGold !== 'undefined') {
        totalGold += quest.rewardGold;
        localStorage.setItem('bokstavspillStars', totalStars);
        localStorage.setItem('bokstavspillGold', totalGold);
    }
    
    floatingTexts.push(new FloatingText(window.innerWidth / 2, window.innerHeight / 2, `OPPDRAG FULLFØRT! +${quest.reward} ⭐`, '#ff69b4'));
    playSfx('correct');
    
    currentQuest++;
    localStorage.setItem('bokstavspillQuest', currentQuest);
    updateQuest();
}
