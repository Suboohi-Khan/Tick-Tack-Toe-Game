let boxes = document.querySelectorAll(".box")
let resetbtn = document.querySelector("#reset-btn")
let newgamebtn = document.querySelector("#new-button")
let messagecontainer = document.querySelector(".message-container")
let msg = document.querySelector("#msg")

let turnO = true;

const winpattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
]
const resetGame = () => {
    turnO = true;
    enabledboxes();
    messagecontainer.classList.add("hide");
}
boxes.forEach((box) =>{
    box.addEventListener("click", () =>{
    if(turnO) {
        box.innerText = ("X")
        box.classList.add("x")
        turnO = false
    }else{
        box.innerText = "O"
        box.classList.add("o")
        turnO = true
    }
    box.disabled = true

    checkWinner();
    });
});
const disabledboxes = () =>{
    for(let box of boxes){
        box.disabled = true
    }
}
const enabledboxes = () =>{
    for(let box of boxes){
        box.disabled = false
        box.innerText = ""
    }
}
const showWiner = (winner) =>{
    msg.innerText = "Congratulations"
    messagecontainer.classList.remove("hide")
    disabledboxes();
}
let checkWinner = () =>{
    for(let pattern of winpattern){
            let po1val =  boxes[pattern[0]].innerText
            let po1va2 =  boxes[pattern[1]].innerText
            let po1va3 =  boxes[pattern[2]].innerText

        if(po1val != "" && po1va2 != "" && po1va3 != ""){
            if(po1val === po1va2 && po1va2 === po1va3){
                showWiner(po1val)
            }
        }
    }
}
newgamebtn.addEventListener("click", resetGame)
resetbtn.addEventListener("click", resetGame)