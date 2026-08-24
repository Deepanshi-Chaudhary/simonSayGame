let gameSeq = [];
let userSeq = [];
 let level = 0;
 let start = false;
 let score=[];
 let h2 = document.querySelector("h2")
let btns = ["red","yellow","green","purple"];

 document.addEventListener("keydown",function(){
    if(start == false){
    start = true;

    levelUp();
    }
 })

 function btnFlash( btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
 };
 function levelUp(){
    userSeq=[];
    level++;
    h2.innerText = `Level ${level}`;

    //random btn generate
    let randomIdx = Math.floor(Math.random()*3);
    let randomColor = btns[randomIdx];
    let randomBtn = document.querySelector(`.${randomColor}`);
    gameSeq.push(randomColor);
    btnFlash(randomBtn);
 };

 function btnPress(){
    let btn = this;
    btnFlash(btn);
    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
 }
 let Allbtns = document.querySelectorAll(".btn");
 for(let singleBtn of Allbtns){
    singleBtn.addEventListener("click",btnPress);
 }

 function checkAns(idx){
    if(gameSeq[idx] === userSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp(),1000);
        }
    }
    else{
        score.push(level);
        h2.innerHTML = `Game Over! Your score was <b>${level}</b><br>Press any key to restart <br> "Highest Score : ${highestScore(score)}"`;
        
        
        let body = document.querySelector("body");
        body.style.backgroundColor = "red";
        setTimeout(function(){
            body.style.backgroundColor = "white";
        },150);
        reset();
    }
}
function reset(){
    userSeq=[];
    gameSeq=[];
    start = false;
    level=0;
}
function highestScore(score){
    let high = score[0];
    for(let i=0; i<score.length; i++){
        if(score[i]>high){
            high = score[i];
        }
    }
    return high;
}

 