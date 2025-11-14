
// --- Game State ---
let gold = 0;
let goldPerClick = 1;
let miners = 0;
let minerCost = 50;


// --- DOM Elements ---
const goldDisplay = document.getElementById("goldCount");
const gpsDisplay = document.getElementById("gps");
const clickButton = document.getElementById("clickButton");
const buyMinerButton = document.getElementById("buyMiner");
const upgrades = {
    miner: {
        cost: 50,
        multiplier: 1.5,
        count: 0
    },
    Drill: {
        cost: 100,
        multiplier: 2,
        count: 0
    },
    pyrotechnics: {
        cost: 150,
        multiplier: 2.5,
        count: 0
    }
}


function updateDisplay() {
  goldDisplay.textContent = gold;
  gpsDisplay.textContent = miners;
}

function mineGold() {
  gold += goldPerClick;
  updateDisplay();
}

function buyMiner() {
  if (gold >= minerCost) {
    gold -= minerCost;
    miners++;
    minerCost = Math.floor(minerCost * 1.5); // increase cost
    buyMinerButton.textContent = `Miner x${miners} (Cost: ${minerCost} Gold) (Total Gold per second: ${miners})`;
    updateDisplay();
  } else {
    alert("Not enough gold!");
  }
}

// --- Event Listeners ---
clickButton.addEventListener("click", mineGold);
buyMinerButton.addEventListener("click", buyMiner);
resetButton.addEventListener("click", resetGame);

// --- Idle Mechanic ---
setInterval(() => {
  gold += miners;
  updateDisplay();
}, 1000);

updateDisplay();



function saveGame() {
  const gameData = { gold, upgrades };
  localStorage.setItem("idleGameSave", JSON.stringify(gameData));
}

function loadGame() {
  const saved = JSON.parse(localStorage.getItem("idleGameSave"));
  if (saved) {
    gold = saved.gold;
    upgrades = saved.upgrades;
    updateDisplay();
  }
}



setInterval(saveGame, 5000);
window.onload = loadGame;