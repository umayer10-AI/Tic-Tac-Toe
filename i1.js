let box = document.querySelectorAll(".box");
let btn = document.querySelector("#reset-btn");
let gameBtn = document.querySelector(".new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector(".msg");
let turnO = true;
let c = 0

const a = [
    [0,1,2], [0,3,6], [0,4,8], [1,4,7], [2,5,8], [2,4,6], [3,4,5], [6,7,8]
];

const resetGame = () => {
    turnO = true;
    c = 0;
    enableBox();
    msgContainer.classList.add("hide");
}

box.forEach(v => {
    v.addEventListener("click", () => {
        // console.log("Boxes Clicked");
        if(turnO){
            v.innerText = "O";
            v.style.color = "navy";
            turnO = false;
        }
        else{
            v.innerText = "X";
            v.style.color = "brown"
            turnO = true;
        }
        v.disabled = true;
        c++;
        let p = checkWinner();
        if(c === 9 && !p) {
            gameDraw();
        }
    });
});

const gameDraw = () => {
    msg.innerText = "The Game is  Draw";
    msg.style.fontSize = "40px";
    msgContainer.classList.remove("hode");
    disableBox();
}

const disableBox = () => {
    for(let v of box)
        v.disabled = true;
}

const enableBox = () => {
    for(let v of box){
        v.disabled = false;
        v.innerHTML = "";
    }
}

let showWinner = (winner) => {
    msg.innerHTML = `Congratulations, Winner is ${winner}`;
    msg.style.fontSize = "40px";
    msgContainer.classList.remove("hide");
    disableBox();
}

let checkWinner = () => {
    for(v of a){
        // console.log(v[0],v[1],v[2]);
        // console.log(box[v[0]].innerText,box[v[1]].innerText,box[v[2]].innerText);
        let pos1 = box[v[0]].innerText;
        let pos2 = box[v[1]].innerText;
        let pos3 = box[v[2]].innerText;
    
        if(pos1 != "" && pos2 != "" && pos3 != ""){
            if(pos1 === pos2 && pos2 === pos3){
                // console.log("Winner is =>",pos1);
                showWinner(pos1);
            }
        }
    }
};

// let d = document.querySelector(".msg-container");
document.querySelector("h1").before(msgContainer);

gameBtn.addEventListener("click",resetGame);
btn.addEventListener("click",resetGame);
