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
}
function clickCell() {
const cellIndex = this.getAttribute("cellIndex")

if(options[cellIndex] !="" || !running){
    return;
}
updateCell(this, cellIndex)
checkWinner()
}
function updateCell() {


}
function changePlayer() {


}


function restartGame(){


}