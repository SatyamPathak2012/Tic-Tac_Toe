let boxes= document.querySelectorAll(".box");
let resetbtn= document.querySelector(".reset");
let newbtn= document.querySelector(".new");
let container_1= document.querySelector(".container");
let msg= document.querySelector(".message");
let turn_1= document.querySelector(".turn");
let turn_Name= document.querySelector("#turnName");
let gameName= document.querySelector(".game");

let turnO= true;

let winPatterns=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];
let count = 0;
boxes.forEach((box) => {
    box.addEventListener("click", () =>{
       
        if(turnO){
            box.innerText = "O";
            turnO = false;
            box.style.color = "red";
            turn_Name.innerHTML = "X";
        }else{
            box.innerText = "X";
            turnO = true;
            box.style.color = "green";
            turn_Name.innerHTML = "O";
        }
        
        box.disabled = true;
        count++;

        let isWinner = checkWinner();

        if(count === 9 && !isWinner){
            gameDraw();
        }
    });
});
let gameDraw = () => {
    container_1.classList.remove("hide");
    msg.innerText = `Game Draw`;
    turn_1.classList.remove("show1");
    resetbtn.classList.remove("show");
    gameName.style.marginLeft = "36.8vw";
    gameName.style.paddingBottom = "27vh";
}
let disableBoxes=() => {
    for(let box of boxes){
        box.disabled = true;
    }
}
let showWinner = (winner) => {
    msg.innerText = `Winner is ${winner}`;
    container_1.classList.remove("hide");
    resetbtn.classList.remove("show");
    turn_1.classList.remove("show1");
    gameName.style.marginLeft = "36.8vw";
    gameName.style.paddingBottom = "27vh";
    disableBoxes();
}
let checkWinner = () => {
    for(let pattern of winPatterns){

        let pos1Val = boxes [pattern[0]].innerText;
        let pos2Val = boxes [pattern[1]].innerText;
        let pos3Val = boxes [pattern[2]].innerText;

        if(pos1Val !="" && pos2Val !="" && pos3Val !=""){
            if(pos1Val === pos2Val && pos2Val === pos3Val){
                showWinner (pos1Val);
                boxes [pattern[0]].style.backgroundColor = "#a1c4fd";
                boxes [pattern[0]].style.border = "1px solid #a1c4fd";
                boxes [pattern[1]].style.backgroundColor = "#a1c4fd";
                boxes [pattern[1]].style.border = "1px solid #a1c4fd";
                boxes [pattern[2]].style.backgroundColor = "#a1c4fd";
                boxes [pattern[2]].style.border = "1px solid #a1c4fd";
                return true;
            }
        }
    }
}

