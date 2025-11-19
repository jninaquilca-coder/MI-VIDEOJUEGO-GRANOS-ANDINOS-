// Elementos
const gameArea = document.getElementById("game-area");
const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const scoreDisplay = document.getElementById("score");
const livesDisplay = document.getElementById("lives");
const prizeMessage = document.getElementById("prize-message");
const claimPrizeBtn = document.getElementById("claim-prize");
const finalMessage = document.getElementById("final-message");

let score = 0;
let lives = 3;
let gameInterval;
let isGameRunning = false;

// Crear jugador
const player = document.createElement("div");
player.classList.add("player");
gameArea.appendChild(player);
let playerX = 170;
player.style.left = playerX + "px";

// Granos y falsos
const grains = [
  "https://cdn-icons-png.flaticon.com/512/4150/4150897.png",
  "https://cdn-icons-png.flaticon.com/512/4150/4150915.png",
  "https://cdn-icons-png.flaticon.com/512/706/706164.png"
];

const fakes = [
  "https://cdn-icons-png.flaticon.com/512/415/415682.png",
  "https://cdn-icons-png.flaticon.com/512/1046/1046857.png",
  "https://cdn-icons-png.flaticon.com/512/590/590836.png"
];

// Movimiento jugador
function movePlayer(dir){
  if(!isGameRunning) return;
  const step = 20;
  if(dir==="left" && playerX>0) playerX -= step;
  if(dir==="right" && playerX<335) playerX += step;
  player.style.left = playerX + "px";
}

document.addEventListener("keydown", e=>{
  if(e.key==="ArrowLeft" || e.key.toLowerCase()==="a") movePlayer("left");
  if(e.key==="ArrowRight" || e.key.toLowerCase()==="d") movePlayer("right");
});

// Crear objeto que cae
function createFallingObject(){
  const isGrain = Math.random()<0.6;
  const obj = document.createElement("div");
  obj.classList.add(isGrain ? "grain":"fake");
  obj.style.left = Math.random()*360 + "px";
  obj.style.top = "0px";
  obj.style.backgroundImage = `url('${isGrain ? grains[Math.floor(Math.random()*grains.length)] : fakes[Math.floor(Math.random()*fakes.length)]}')`;
  gameArea.appendChild(obj);

  const fall = setInterval(()=>{
    let top = parseFloat(obj.style.top);
    obj.style.top = top + 3 + Math.random()*2 + "px";

    if(top > 460){
      obj.remove();
      clearInterval(fall);
    }

    // Colisión simple
    const playerLeft = player.offsetLeft;
    const playerRight = player.offsetLeft + player.offsetWidth;
    const playerTop = player.offsetTop;
    const playerBottom = player.offsetTop + player.offsetHeight;

    const objLeft = obj.offsetLeft;
    const objRight = obj.offsetLeft + obj.offsetWidth;
    const objTop = obj.offsetTop;
    const objBottom = obj.offsetTop + obj.offsetHeight;

    if(!(objRight < playerLeft || objLeft > playerRight || objBottom < playerTop || objTop > playerBottom)){
      clearInterval(fall);
      obj.remove();
      if(isGrain){
        score++;
        scoreDisplay.textContent = score;
        if(score>=20) endGameWithPrize();
      } else{
        lives--;
        livesDisplay.textContent = lives;
        if(lives<=0) endGame();
      }
    }
  },20);
}

// Iniciar juego
function startGame(){
  if(isGameRunning) return;
  isGameRunning = true;
  score = 0; lives = 3;
  scoreDisplay.textContent = score;
  livesDisplay.textContent = lives;
  prizeMessage.classList.add("hidden");
  finalMessage.classList.add("hidden");
  gameInterval = setInterval(createFallingObject, 800);
}

// Terminar juego normal
function endGame(){
  isGameRunning=false;
  clearInterval(gameInterval);
  alert("Fin del juego\nPuntaje: "+score);
}

// Terminar juego con premio
function endGameWithPrize(){
  isGameRunning=false;
  clearInterval(gameInterval);
  const allObjects = document.querySelectorAll(".grain, .fake");
  allObjects.forEach(o=>o.remove());
  prizeMessage.classList.remove("hidden");
}

// Reiniciar
function restartGame(){
  clearInterval(gameInterval);
  const allObjects = document.querySelectorAll(".grain, .fake");
  allObjects.forEach(o=>o.remove());
  score = 0; lives = 3;
  scoreDisplay.textContent = score;
  livesDisplay.textContent = lives;
  isGameRunning = false;
  prizeMessage.classList.add("hidden");
  finalMessage.classList.add("hidden");
}

claimPrizeBtn.addEventListener("click", ()=>{
  prizeMessage.classList.add("hidden");
  finalMessage.classList.remove("hidden");
});

startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", restartGame);