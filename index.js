const openPage = document.getElementById('OpenPage');
const gamePage = document.getElementById('GamePage');
const blackout = document.getElementById('Blackout');
const winPage = document.getElementById('WinPage')

const livesInput = document.getElementById('livesInput');
const minBulletsInput = document.getElementById('minBulletsInput');
const maxBulletsInput = document.getElementById('maxBulletsInput');
const liveChanceInput = document.getElementById('liveChanceInput');
const startButton = document.getElementById('startButton');

const shotgun = document.getElementById('Shotgun');
const chest = document.getElementById('Chest');
const shotgunChoice = document.getElementById('ShotgunChoice');
const upChoice = document.getElementById('UpChoice');
const downChoice = document.getElementById('DownChoice');
const OpponentShoot = document.getElementById('OpponentShoot');
const SelfShoot = document.getElementById('SelfShoot');
const OpponentShootImage = "ShotgunOpponentShoot.png";
const SelfShootImage = "ShotgunSelfShoot.png";
const OpponentShootFail = "ShotgunOpponentShootFail.png";
const SelfShootFail = "ShotgunSelfShootFail.png";
const currentPlayerLivesContainer = document.getElementById('CurrentPlayerLivesContainer');
const opposingPlayerLivesContainer = document.getElementById('OpposingPlayerLivesContainer');
const regularShotgunImage = "Shotgun.png";
const sawedShotgunImage = "SawedShotgun.png";
const openChestImage = "OpenChest.png";
const closedChestImage = "ClosedChest.png";
const fullHeartImage = "FullHeart.png";
const emptyHeartImage = "EmptyHeart.png";
const liveBulletImage = "LiveBullet.png";
const blankBulletImage = "BlankBullet.png";
var SawedShotgun = false;
var totalLives;
var currentPlayerLives;
var opposingPlayerLives;
var currentPlayerTools = ["", "", "", "", "", ""];
var opposingPlayerTools = ["", "", "", "", "", ""];
const tools = ["Shotgun"];
var minBullets;
var maxBullets;
var liveChance;
var itemsToTake = 0
var loadedBullets = [];

openPage.hidden = false;
gamePage.hidden = true;
blackout.hidden = true;
shotgunChoice.hidden = true;
OpponentShoot.hidden = true;
SelfShoot.hidden = true;
winPage.hidden = true;

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function addTool(tool) {
  for (let i = 0; i < 6; i++) {
    if (currentPlayerTools[i] == "") {
      currentPlayerTools[i] = tool;
      break;
    }
  }
  renderTools();
}

function useTool(toolPosition) {
  const tool = currentPlayerTools[toolPosition]
  currentPlayerTools[toolPosition] = ""
  console.log(`Using tool: ${tool}`);
}

function renderTools() {
  for (let i = 0; i < 6; i++) {
    const currentItem = document.getElementById(`CurrentItem${i + 1}`);
    const opposingItem = document.getElementById(`OpposingItem${i + 1}`);

    currentItem.removeAttribute("src");
    currentItem.onclick = null;
    opposingItem.removeAttribute("src");
    opposingItem.onclick = null;

    if (currentPlayerTools[i] !== "") {
      currentItem.src = `${currentPlayerTools[i]}.png`;
      currentItem.onclick = () => {
        useTool(i);
        currentItem.removeAttribute("src");
      };
    }

    if (opposingPlayerTools[i] !== "") {
      opposingItem.src = `${opposingPlayerTools[i]}.png`;
    }
  }
}

function renderLives() {
  currentPlayerLivesContainer.replaceChildren();
  opposingPlayerLivesContainer.replaceChildren();
  for (let i = 0; i < totalLives; i++) {
    const heart = document.createElement('img');
    heart.src = i < currentPlayerLives ? fullHeartImage : emptyHeartImage;
    heart.classList.add('heart');
    currentPlayerLivesContainer.appendChild(heart);
  }
  for (let i = 0; i < totalLives; i++) {
    const heart = document.createElement('img');
    heart.src = i < opposingPlayerLives ? fullHeartImage : emptyHeartImage;
    heart.classList.add('heart');
    opposingPlayerLivesContainer.appendChild(heart);
  }
}

function createBullets() {
  const bulletAmount = Math.floor(Math.random() * (maxBullets - minBullets + 1)) + minBullets;
  for (let i = 0; i < bulletAmount; i++) {
    const isLive = Math.random() * 100 < liveChance;
    loadedBullets.push(isLive);
  }
}

async function showBullets() {
  const bulletPanel = document.getElementById('BulletPanel');
  bulletPanel.replaceChildren();
  const shuffledBullets = [...loadedBullets].sort(() => Math.random() - 0.5);
  shuffledBullets.forEach(bullet => {
    const bulletImage = document.createElement('img');
    bulletImage.src = bullet ? liveBulletImage : blankBulletImage;
    bulletPanel.appendChild(bulletImage);
  });
  await wait(3000);
  bulletPanel.replaceChildren();
}

function switchPlayer() {
  [currentPlayerLives, opposingPlayerLives] = [opposingPlayerLives, currentPlayerLives];
  [currentPlayerTools, opposingPlayerTools] = [opposingPlayerTools, currentPlayerTools];
  renderLives();
  renderTools();
  itemsToTake = 1
  document.body.classList.toggle("player2background");
}

async function win(who) {
  renderLives()
  const Label = document.getElementById('WinLabel')
  if (who == "current") {
    Label.textContent = "You Win!"
  }
  else {
    Label.textContent = "You Lose!"
  }
  winPage.hidden = false;
  await wait(10000)
  gamePage.hidden = true;
  openPage.hidden = false;
  winPage.hidden = true;
}

startButton.addEventListener("click", () => {
  const lives = parseInt(livesInput.value);
  totalLives = lives;
  currentPlayerLives = lives;
  opposingPlayerLives = lives;
  minBullets = parseInt(minBulletsInput.value);
  maxBullets = parseInt(maxBulletsInput.value);
  liveChance = parseInt(liveChanceInput.value);
  openPage.hidden = true;
  gamePage.hidden = false;
  renderLives()
  itemsToTake = 1
  createBullets()
  showBullets()
});

livesInput.addEventListener("change", () => {livesInput.value = Math.min(10, Math.max(1, livesInput.value));});
minBulletsInput.addEventListener("change", () => {minBulletsInput.value = Math.min(maxBulletsInput.value, Math.max(1, minBulletsInput.value));});
maxBulletsInput.addEventListener("change", () => {maxBulletsInput.value = Math.min(10, Math.max(minBulletsInput.value, maxBulletsInput.value));});
liveChanceInput.addEventListener("change", () => {liveChanceInput.value = Math.min(100, Math.max(1, liveChanceInput.value));});

shotgun.addEventListener("click", () => {
  shotgunChoice.hidden = !shotgunChoice.hidden;
});
chest.addEventListener("click", () => {
  if (itemsToTake > 0) {
    addTool(tools[Math.floor(Math.random() * tools.length)]);
    itemsToTake--;
  }
});

upChoice.addEventListener("click", async () => {
  shotgun.hidden = true;
  OpponentShoot.hidden = false;
  shotgunChoice.hidden = true;
  const Bullet = loadedBullets.shift();
  await wait(1000);
  if (Bullet) {
    blackout.hidden = false;
    opposingPlayerLives--;
    if (opposingPlayerLives <= 0) {
      win("current")
    }
    else{switchPlayer();}
    OpponentShoot.hidden = true;
    shotgun.hidden = false;
    await wait(1500);
    blackout.hidden = true;
  }
  else {
    OpponentShoot.src = OpponentShootFail;
    await wait(1500);
    OpponentShoot.hidden = true;
    OpponentShoot.src = OpponentShootImage;
    shotgun.hidden = false;
    switchPlayer();
  }
  if (loadedBullets.length === 0) {
    createBullets();
    showBullets();
  }
});

downChoice.addEventListener("click", async () => {
  shotgun.hidden = true;
  SelfShoot.hidden = false;
  shotgunChoice.hidden = true;
  const Bullet = loadedBullets.shift();
  await wait(1000);
  if (Bullet) {
    blackout.hidden = false;
    currentPlayerLives--;
    if (currentPlayerLives <= 0) {
      win("opposing")
    }
    else{switchPlayer();}
    SelfShoot.hidden = true;
    shotgun.hidden = false;
    await wait(1500);
    blackout.hidden = true;
  }
  else {
    SelfShoot.src = SelfShootFail;
    await wait(1500);
    SelfShoot.hidden = true;
    SelfShoot.src = SelfShootImage;
    shotgun.hidden = false;
  }
  if (loadedBullets.length === 0) {
    createBullets();
    showBullets();
  }
});