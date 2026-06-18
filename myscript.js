const cells = document.querySelectorAll(".cell")
const gameStatus = document.querySelector("#gameStatus")
const restartBtn = document.querySelector("#restartBtn")

const winCondition = [
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6],

];

let options = ["","","","","","","","",""];
let currentPlayer = "X";
let running = false;

startGame();

function startGame(){
cells.forEach(cell => cell.addEventListener("click", clickCell))
restartBtn.addEventListener("click", restartGame)
gameStatus.textContent = `${currentPlayer}'s turn`;
running = true;
}
function clickCell() {
const cellIndex = this.getAttribute("cellIndex")

if(options[cellIndex] !="" || !running){
    return;
}
updateCell(this, cellIndex)
checkWinner()
}
function updateCell(cell, index) {
options[index] = currentPlayer;
cell.textContent = currentPlayer;

}
function changePlayer() {
currentPlayer = (currentPlayer == "X") ? "O":"X";
gameStatus.textContent = `${currentPlayer}'s turn`;

}

function checkWinner() {
  let roundWon = false;

  for (let i = 0; i < winCondition.length; i++) {
    const condition = winCondition[i];
    const cellA = options[condition[0]];
    const cellB = options[condition[1]];
    const cellC = options[condition[2]];

    if (cellA == "" || cellB == "" || cellC == "") {
      continue;
    }
    if (cellA == cellB && cellB == cellC) {
      roundWon = true;
      break;
    }
  }

  if (roundWon) {
    gameStatus.textContent = `${currentPlayer} wins!`;
    running = false;
  } else if (!options.includes("")) {
    gameStatus.textContent = `Draw!`;
    running = false;
  } else {
    changePlayer();
  }
}

 

function restartGame() {
  options = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  running = true;
  cells.forEach((cell) => (cell.textContent = ""));
  gameStatus.textContent = `${currentPlayer}'s turn`;
}