const timer = document.getElementById("timer");
const start = document.getElementById("start");
const rsest = document.getElementById("reset");
let time = 15;
let interval;
timer.innerText=time;
start.addEventListener("click" , function(){
    interval = setInterval(function(){
        time--;
        timer.innerText=time;
        if(time <= 0){
            clearInterval(interval);
            timer.innerText="time's up";
        }
    },1000)
});

reset.addEventListener("click" , function(){
    clearInterval(interval);
    time=15;
    timer.innerText=time;
});