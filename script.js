const DEFAULT_GRID_SIZE= 4;
const board = document.querySelector(".board");

//Default
update(DEFAULT_GRID_SIZE);



function update(length){
    let boxes = Array.from(document.querySelectorAll(".board > div"));
    for(const box of boxes){
        board.removeChild(box);
    }
    for(let i = 0; i < length; i++){
        let verticalBar = document.createElement("div");
        for(let j = 0; j < length; j++){
            let newBox = document.createElement("div");
            newBox.classList.add("box");
            verticalBar.appendChild(newBox);
        }
        verticalBar.classList.add("verticalBar");
        board.appendChild(verticalBar);
    }
}

board.addEventListener("mouseover", function (e){
    if(e.target === board) return;
    if(e.target === e.relatedTarget) return;
    if(Number(e.target.style.opacity) === 0){
        e.target.style.backgroundColor = `rgb(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255})`;
    }
    e.target.style.opacity = +e.target.style.opacity + 0.2;
});

const button = document.querySelector("button");

button.addEventListener("click", () => promptNum())

function promptNum(){
    update(testNum(+prompt("Set grid size 1-100")));
}


function testNum(num){
    if(num > 0 && num <= 100) return num;
    return promptNum();
}




