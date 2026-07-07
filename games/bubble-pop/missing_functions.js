function updateTotalGold(amount) {
    totalGold += amount;
    if (totalGold < 0) totalGold = 0;
    localStorage.setItem('bubblePopTotalGold', totalGold);
    totalGoldEl.innerText = totalGold;
}
