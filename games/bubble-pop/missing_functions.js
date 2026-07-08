function updateTotalGold(amount) {
    totalGold += amount;
    if (totalGold < 0) totalGold = 0;
    localStorage.setItem('bubblePopTotalGold', totalGold);
    totalGoldEl.innerText = totalGold;
}

function updateTotalPops(amount) {
    totalPops += amount;
    if (totalPops < 0) totalPops = 0;
    localStorage.setItem('bubblePopTotalPops', totalPops);
}
