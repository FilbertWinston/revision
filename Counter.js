let a = 0;

let numberCount = document.getElementById("numberCount");
let incrementButton = document.getElementById("incrementButton");
let decrementButton = document.getElementById("decrementButton");
let resetButton = document.getElementById("resetButton");

function count(){
    numberCount.textContent = a;
}
function increment(){
    a++;
    count();
}

function decrement(){
    if (a > 0){
        a--;
    count();
    }
}

function reset(){
    a = 0;
    count();
}

incrementButton.addEventListener("click",increment);
decrementButton.addEventListener("click",decrement);
resetButton.addEventListener("click",reset);

count();

