const board=document.querySelector(".board");
const StartButton=document.querySelector(".btn-start");
const RestartButton=document.querySelector(".btn-restart");
const modal=document.querySelector(".modal");
const startGameScreen=document.querySelector(".start-game");
const gameOverScreen=document.querySelector(".game-over");
 const highScoreElement=document.querySelector("#high-score");
 const scoreElement=document.querySelector("#score");
 const timeElement=document.querySelector("#time");
const blockHeight=50
const blockWidth=50
let blocks=[];
const snake=[{x:1,y:3}];
let intervalId=null;
let timerIntervalId=null;
let highScore=localStorage.getItem("highScore") || 0;
highScoreElement.innerText=highScore;
let score=0;
let time=`00-00`
let food={x:Math.floor(Math.random()*Math.floor(board.clientHeight/blockHeight)) ,y:Math.floor(Math.random()*Math.floor(board.clientWidth/blockWidth))};
function buildBoard(){
    const cols=Math.floor(board.clientWidth/blockWidth);
    const rows=Math.floor(board.clientHeight/blockHeight);
    board.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
    board.style.gridTemplateRows = `repeat(${rows}, minmax(0, 1fr))`;
    board.innerHTML = "";
    blocks = [];
    for(let row=0; row<rows; row++){ 
        for(let col=0;col<cols; col++){
            const block=document.createElement('div');
            block.classList.add("block");
            board.appendChild(block);
            // block.innerText=`${row}-${col}`;
            blocks[`${row}-${col}`]=block;
        }
    }
}

let direction='down'
buildBoard();
modal.classList.add("show");
startGameScreen.classList.add("show");
window.addEventListener("resize", buildBoard);

function render(){
     let head=null
     blocks[`${food.x}-${food.y}`].classList.add("food");

      if(direction==="left"){
        head={x:snake[0].x,y:snake[0].y-1}
    }
    else if(direction==="right"){
        head={x:snake[0].x,y:snake[0].y+1}
    }
    else if(direction==="up"){
        head={x:snake[0].x-1,y:snake[0].y}
    }
    else{
        head={x:snake[0].x+1,y:snake[0].y}
    }
    if(head.x<0 || head.y<0 || head.x>=Math.floor(board.clientHeight/blockHeight) || head.y>=Math.floor(board.clientWidth/blockWidth)){
        clearInterval(intervalId);
        modal.classList.add("show");
        startGameScreen.classList.remove("show");
        gameOverScreen.classList.add("show");
        return;
    }
    //food consume logic
    if(head.x===food.x && head.y===food.y){
             blocks[`${food.x}-${food.y}`].classList.remove("food");

        food={x:Math.floor(Math.random()*Math.floor(board.clientHeight/blockHeight)) ,y:Math.floor(Math.random()*Math.floor(board.clientWidth/blockWidth))};
             blocks[`${food.x}-${food.y}`].classList.add("food");
     snake.unshift(head);
     score+=10
     scoreElement.innerText=score;
     if(score>highScore){
        highScore=score;
        localStorage.setItem("highScore", highScore.toString());
        

    }
}
    snake.forEach(segment=>{
          const block = blocks[`${segment.x}-${segment.y}`];
        if (block) block.classList.remove("fill");
    })
  
    snake.unshift(head)
    snake.pop();

    snake.forEach(segment=>{
        const block = blocks[`${segment.x}-${segment.y}`];
        if (block) block.classList.add("fill");
    })
}
// intervalId=setInterval(()=>{
//      render();
// },200);

addEventListener("keydown", (event) => {
   
       if (event.key === "ArrowUp") {
        direction = "up";
    } else if (event.key === "ArrowDown") {
        direction = "down";
    } else if (event.key === "ArrowLeft") {
        direction = "left";
    } else if (event.key === "ArrowRight") {
        direction = "right";
    }

})
StartButton.addEventListener("click", () => {
    modal.classList.remove("show");
    startGameScreen.classList.remove("show");
    gameOverScreen.classList.remove("show");
   timerIntervalId=setInterval(()=>{
    let [min,sec]=time.split("-").map(Number);
    if(sec===59){
        min+=1;
        sec=0;
    }
    else{
        sec+=1;
    }
    time=`${min}-${sec}`;
    timeElement.innerText=time;
   },1000)

   intervalId=setInterval(()=>{
        render();
},200)
});

RestartButton.addEventListener("click", () => {
    modal.classList.remove("show");
    startGameScreen.classList.remove("show");
    gameOverScreen.classList.remove("show");
    
    // Clear all blocks
    Object.values(blocks).forEach(block => {
        block.classList.remove("fill", "food");
    });
    score=0;
    time=`00-00`
     highScore=localStorage.getItem("highScore") ;
highScoreElement.innerText=highScore;
    scoreElement.innerText=0;
    // Reset snake
    snake.length = 0;
    snake.push({x:1, y:3});
    direction = "down";
    
    // Reset food
    food = {x:Math.floor(Math.random()*Math.floor(board.clientHeight/blockHeight)), y:Math.floor(Math.random()*Math.floor(board.clientWidth/blockWidth))};
    
   intervalId=setInterval(()=>{
        render();
},200)
});




