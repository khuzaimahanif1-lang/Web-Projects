// let head = document.getElementById("heading");
// console.dir(heading)

// let headings = document.getElementsByClassName("heading2");
// console.dir(headings)
// console.log(headings)

// let parahs = document.getElementsByTagName("p");
// console.dir(parahs)

// let firstEl = document.querySelector("#heading");
// console.dir(firstEl);

// let allEl = document.querySelectorAll(".heading2");
// console.dir(allEl);

// let div = document.querySelector("div");
// console.dir(div)

// let heading = document.querySelector("h1");
// console.log(heading.innerText = "New Heading")

// let h2 = document.querySelector("h2");
// console.dir(h2.innerText);
// h2.innerText = h2.innerText + "  from coding with khuzaima";

// let divs = document.querySelectorAll(".box");

// let idx = 1;
// for(div of divs){
//     div.innerText = `new unique value ${idx}`
//     idx++;
// };

// let div = document.querySelector("div");
// console.log(div);

// let id = div.getAttribute("id");
// console.log(id)

// let para = document.querySelector("p");
// console.log(para.getAttribute("class"));

// let para = document.querySelector("p");
// console.log(para.setAttribute("class", "newClass"));

// let div = document.querySelector("div");
// div.style.backgroundColor = "green"

// let newBtn = document.createElement("button");
// newBtn.innerText = "Click me!";
// console.log(newBtn);

// let div = document.querySelector("div");
// div.append(newBtn);

// let div = document.querySelector("div");
// div.prepend(newBtn);

// let div = document.querySelector("div");
// div.before(newBtn);

// let p = document.querySelector("p");
// p.after(newBtn);

// let heading = document.createElement("h1");
// heading.innerHTML = "Heading One";

// document.querySelector("body").prepend(heading);

// let para = document.querySelector("p");
// para.remove();

// heading.remove();

// let newBtn = document.createElement("button");
// newBtn.innerText = "Click me!";

// newBtn.style.color = "white";
// newBtn.style.backgroundColor = "red";

// document.querySelector("body").prepend(newBtn);

// let para = document.querySelector("p");
// para.classList.add("newClass");

// let btn1 = document.querySelector("#btn1");
// btn1.onclick = (e) => {
//     console.log(e);
//     // console.log("btn1 was clicked");
//     // let a = 25;
//     // a++;
//     // console.log(a)
// };

// btn1.addEventListener("click", (evt) => {
//     console.log("button One was Clicked -- Handler 1");
// });

// btn1.addEventListener("click", () => {
//     console.log("button One was Clicked -- Handler 2");
// });

// const handler3 = () => {
//     console.log("button One was Clicked -- Handler 3");
// }

// btn1.addEventListener("click", handler3);

// btn1.addEventListener("click", () => {
//     console.log("button One was Clicked -- Handler 4");
// });

// btn1.addEventListener("click", handler3);

// let modeBtn = document.querySelector("#mode");
// let body = document.querySelector("body")
// let currMode = "light";


// modeBtn.addEventListener("click", () => {
//     if(currMode === "light"){
//         currMode = "dark";
//         body.classList.add("dark"); 
//         body.classList.remove("light"); 
//     }else {
//         currMode = "light"
//         body.classList.add("light");
//         body.classList.remove("dark");
//     }
//     console.log(currMode);
// });

// Tic Tac Toe Game

let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true; //playerX, playerO
let count = 0; //To Track Draw

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

const resetGame = () => {
  turnO = true;
  count = 0;
  enableBoxes();
  msgContainer.classList.add("hide");
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      //playerO
      box.innerText = "O";
      turnO = false;
    } else {
      //playerX
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;
    count++;

    let isWinner = checkWinner();

    if (count === 9 && !isWinner) {
      gameDraw();
    }
  });
});

const gameDraw = () => {
  msg.innerText = `Game was a Draw.`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};

const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

const showWinner = (winner) => {
  msg.innerText = `Congratulations, Winner is ${winner}`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        showWinner(pos1Val);
        return true;
      }
    }
  }
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);