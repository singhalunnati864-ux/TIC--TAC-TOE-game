
const boxes = document.querySelectorAll(".box");
const newGameBtn = document.querySelector("#newgame");
const resetBtn = document.querySelector("#reset");
const msgContainer = document.querySelector(".msg-container");
const msg = document.querySelector("#msg");

let turnO = true; // true = O, false = X

const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

const resetGame = () => {
  turnO = true;
  enableBoxes();
  msgContainer.classList.add("hide");
  msg.innerText = "winner";
};

const disableBoxes = () => {
  boxes.forEach(box => box.disabled = true);
};

const enableBoxes = () => {
  boxes.forEach(box => {
    box.disabled = false;
    box.innerText = "";
  });
};

const showWinner = (winner) => {
  msg.innerText = `Winner: ${winner}`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    const [a, b, c] = pattern;
    const v1 = boxes[a].innerText;
    const v2 = boxes[b].innerText;
    const v3 = boxes[c].innerText;

    if (v1 && v1 === v2 && v2 === v3) {
      showWinner(v1);
      return true;
    }
  }
  return false;
};

const checkDraw = () => {
  const allFilled = [...boxes].every(box => box.innerText !== "");
  if (allFilled) {
    msg.innerText = "Draw!";
    msgContainer.classList.remove("hide");
    disableBoxes();
  }
};

boxes.forEach(box => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "O";
      turnO = false;
    } else {
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;

    const won = checkWinner();
    if (!won) checkDraw();
  });
});

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
