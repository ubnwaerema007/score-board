const leftDisplay = document.getElementById('leftDisplay');
const leftOneBtn = document.getElementById('leftPlusOne');
const leftTwoBtn = document.getElementById('leftPlusTwo');
const leftThreeBtn = document.getElementById('leftPlusThree');
const rightDisplay = document.getElementById('rightDisplay');
const rightOneBtn = document.getElementById('rightPlusOne');
const rightTwoBtn = document.getElementById('rightPlusTwo');
const rightThreeBtn = document.getElementById('rightPlusThree');
const resetBtn = document.getElementById('reset');

let player1 = {
  count: 0,
  display: leftDisplay
}

let player2 = {
  count: 0,
  display: rightDisplay
}

const updateScore = (player, point) => {
  player.count += point;
  player.display.textContent = player.count;
  winingDisplay();
}

const winingDisplay = () => {
  let leftValue = player1.count;
  let rightValue = player2.count;

  if (leftValue === 0 && rightValue === 0) {
    leftDisplay.style.color = 'red';
    rightDisplay.style.color = 'red';
  } else if (leftValue === rightValue) {
    leftDisplay.style.color = 'yellow';
    rightDisplay.style.color = 'yellow';
  } else if (leftValue > rightValue) {
    leftDisplay.style.color = 'green';
    rightDisplay.style.color = 'red';
  } else {
    leftDisplay.style.color = 'red';
    rightDisplay.style.color = 'green';
  }
}

leftOneBtn.addEventListener('click', () => updateScore(player1, 1));

leftTwoBtn.addEventListener('click', () => updateScore(player1, 2));

leftThreeBtn.addEventListener('click', () => updateScore(player1, 3));

rightOneBtn.addEventListener('click', () => updateScore(player2, 1));

rightTwoBtn.addEventListener('click', () => updateScore(player2, 2));

rightThreeBtn.addEventListener('click', () => updateScore(player2, 3));

resetBtn.addEventListener('click', () => {
  player1.count = 0;
  player2.count = 0;

  leftDisplay.textContent = 0;
  rightDisplay.textContent = 0;
  
  winingDisplay()
});