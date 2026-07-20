
const secretnumber = Math.floor(Math.random()*100)+1;

let guesses = 0;
let score = 100;

const guessInput = document.querySelector("#guess");
const checkBtn = document.querySelector("#checkBtn");
const resetBtn = document.querySelector("#resetBtn");
const result = document.querySelector(".result");
const countGuess = document.querySelector("#countGuess");
const displayScore = document.querySelector("#score");


checkBtn.addEventListener("click", ()=>{
    let userGuess = Number(guessInput.value);
    if (userGuess < 1 || userGuess > 100 || isNaN(userGuess)){
        result.innerHTML= "⚠️Please enter a number between 1 and 100";
        return;
    }
    
    guesses++;
    score = 100 - guesses;
    
    countGuess.innerHTML= guesses;
    displayScore.innerHTML = score;
    
    if(userGuess===secretnumber){
        result.innerHTML= `🎉Congratulation! You guesses the correct Number(${secretnumber}).`;
        guessInput.disabled = true;
        checkBtn.disabled = true;
        resetBtn.innerText = "Play Again";
    }
    else if(userGuess < secretnumber){
        result.innerHTML = "📉Too Low! Try Again.";
    }
    else{
        result.innerHTML = "💹Too High! Try Again."
    }
    
    guessInput.value = "";
    guessInput.focus();
    
});

resetBtn.addEventListener("click", ()=>{
    location.reload();
});