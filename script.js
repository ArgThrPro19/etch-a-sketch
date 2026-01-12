let gridSide= 4;
const board = document.querySelector(".board");

//Default
update(gridSide);



function update(length){
    let boxes = Array.from(board.querySelectorAll(".board > div"));
    for(const box of boxes){
        board.removeChild(box);
    }
    for(let i = 0; i < gridSide; i++){
        let verticalBar = document.createElement("div");
        for(let j = 0; j < gridSide; j++){
            let newBox = document.createElement("div");
            newBox.classList.add("box");
            verticalBar.appendChild(newBox);
        }
        verticalBar.classList.add("verticalBar");
        board.appendChild(verticalBar);
    }
}



