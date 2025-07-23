let boxes=document.querySelectorAll(".box");
let resetBtn = document.querySelector(".btn");
let msg = document.querySelector(".msg-container");
let ms =document.querySelector(".ms");
let count =0; 

const winPattern=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];


const resetGame = ()=>{
    turnO = true;
    enableBoxes();
     msg.classList.add("hide");
};

let turnO=true;
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO){
            box.innerText="O";
            turnO=false;

            // console.log("O");
        }else{
            box.innerText="X";
            turnO=true;
            // console.log("X");
        }
        box.disabled=true;
        count ++;

        let isWinner = checkWinner();
        if(count >3 && isWinner){
            disableBoxes();
        }
        if(count ===9 && !isWinner){
            console.log("Game is draw");
        }
        
    })
});

const showWinner = (winner)=>{
    msg.innerText=`Congratulations winner is ${winner}`;
    msg.classList.remove("hide");

}


const checkWinner =  ()=>{
    for(let pattern of winPattern){
        let posVal1=boxes[pattern[0]].innerText;
        // console.log(boxes[pattern]);
        let posVal2=boxes[pattern[1]].innerText;
        let posVal3=boxes[pattern[2]].innerText;

        if(posVal1 !== "" && posVal2!== "" && posVal3 !==""){
            if(posVal1 ===posVal2 && posVal2 ===posVal3){
                console.log("winner is",posVal1);
                showWinner(posVal1);
                return true;
            }
        }

    }
};


const enableBoxes = () =>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText="";
    }
};

const disableBoxes = () =>{
    for(let box of boxes){
        box.disabled = true;
        // box.innerText="";
    }
};

resetBtn.addEventListener("click",resetGame);
