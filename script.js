// Variables and Constants
let container = document.querySelector(".container");
let buttons = document.querySelectorAll(".btn");
let level = document.querySelector(".level");
let levelContainer = document.querySelector(".levelContainer");
let levelRange = document.querySelector(".levelRange");
let levelInfo = document.querySelector(".levelinfo");
let scoreContainer = document.querySelector("#Score");
let highScoreContainer = document.querySelector("#HighScore");
let gameOverSound = new Audio("./Asists/game-over.mp3");
let backgroundMusic = new Audio("./Asists/background-music.mp3");
let eatSound = new Audio("./Asists/snake-eat.mp3");
let direction = { x: 0, y: 0 };
let food = { x: 6, y: 7 };
let speed = levelRange.value;
let lastPaintTime = 0;
let score = 0;
let snakeArr = [{ x: 13, y: 15 }];




//Game Functions
function main(CTime) {
  window.requestAnimationFrame(main);
  if ((CTime - lastPaintTime) / 1000 < 1 / speed) {
    return;
  }
  lastPaintTime = CTime;
  startGame();
}

function isCollide() {
  for (let i = 0; i < snakeArr.length; i++) {
    if (
      snakeArr[i].x >= 19 ||
      snakeArr[i].x <= 0 ||
      snakeArr[i].y >= 19 ||
      snakeArr[i].y <= 0 
    ) {
      return true;
    }
  }
}

const startGame = () => {
  // update snake
  if (isCollide(snakeArr)) {
    gameOverSound.play();
    backgroundMusic.pause();
    direction = { x: 0, y: 0 };
    snakeArr = [{ x: 13, y: 15 }];
    food = { x: 6, y: 7 };
    score = 0;
    scoreContainer.innerText = `Score : ${score}`;
  }
  //Update Food
  if (snakeArr[0].y === food.y && snakeArr[0].x === food.x) {
    eatSound.play();
    score++;
    scoreContainer.innerText = `Score : ${score}`;
    if (score >= highScorevalue) {
      highScorevalue = score;
      localStorage.setItem("highScore",JSON.stringify(highScorevalue));
      highScoreContainer.innerText = `High Score : ${highScorevalue}`;
    }
    
    snakeArr.unshift({
      x: snakeArr[0].x + direction.x,
      y: snakeArr[0].y + direction.y,
    });
    let a = 2;
    let b = 16;
    food = {
      x: Math.round(a + (b - a) * Math.random()),
      y: Math.round(a + (b - a) * Math.random()),
    };
  }

  // //move the snake
  for (let i = snakeArr.length - 2; i >= 0; i--) {
    snakeArr[i + 1] = { ...snakeArr[i] };
  }
  snakeArr[0].x += direction.x;
  snakeArr[0].y += direction.y;

  //display snake & food
  container.innerHTML = "";
  snakeArr.forEach((e, index) => {
    snakeElement = document.createElement("div");
    snakeElement.style.gridRowStart = e.y;
    snakeElement.style.gridColumnStart = e.x;
    if (index === 0) {
      snakeElement.classList.add("head");
      snakeElement.innerHTML = "<button></button><button></button>";
    } else {
      snakeElement.classList.add("snake");
    }
    container.appendChild(snakeElement);

    // Displaying Food
    foodElement = document.createElement("div");
    foodElement.style.gridRowStart = food.y;
    foodElement.style.gridColumnStart = food.x;
    foodElement.classList.add("food");
    container.appendChild(foodElement);
  });
};

// main function starts here
let highScore = localStorage.getItem("highScore");
highScorevalue = 0;
if(highScore === null){
  localStorage.setItem("highScore",JSON.stringify(highScorevalue));
}else{
  highScorevalue = JSON.parse(highScore);
  highScoreContainer.innerText = `High Score : ${highScore}`
}

window.requestAnimationFrame(main);
window.addEventListener("keydown", (e) => {
   //start Game
  backgroundMusic.play();
  switch (e.key) {
    case "ArrowUp":
      direction.x = 0;
      direction.y = -1;
      break;
    case "ArrowRight":
      direction.x = 1;
      direction.y = 0;
      break;
    case "ArrowDown":
      direction.x = 0;
      direction.y = 1;
      break;
    case "ArrowLeft":
      direction.x = -1;
      direction.y = 0;
      break;
  }
});

buttons.forEach((button)=>{
  button.addEventListener("click", (e)=>{
    backgroundMusic.play();
    switch (e.target.innerText) {
      case "Up":
        direction.x = 0;
      direction.y = -1;
        break;
      case "Down":
        direction.x = 0;
      direction.y = 1;
        break;
      case "Right":
        direction.x = 1;
      direction.y = 0;
        break;
      case "Left":
        direction.x = -1;
      direction.y = 0;
        break;
    
      default:
        break;
    }
  })
})


level.addEventListener("click", () => {
  levelContainer.classList.remove("hide");
  level.style.transform = "translateX(3.3rem) translateY(1rem)";
  setTimeout(() => {
  levelContainer.classList.add("hide");
  level.style.transform = "translateX(0rem) translateY(0rem)";
  levelRange.disabled = false;
  }, 4000);
});

levelRange.addEventListener("change", () => {
  levelInfo.innerText = levelRange.value;
  speed = levelRange.value;
  levelRange.disabled = true;
});
