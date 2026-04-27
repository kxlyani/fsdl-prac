const timer = document.getElementById("timer");

let seconds = 0;
let interval = null;

function updateDisplay() {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);

    const h = String(hours).padStart(2, '0')
    const m = String(mins).padStart(2, '0')
    const s = String(secs).padStart(2, '0')

    timer.textContent = `${h}:${m}:${s}`

}

function start(){
    if(interval) return;
    
    interval = setInterval(() => {
        seconds++;
        updateDisplay();
    }, 1000)
}

function stop(){
    clearInterval(interval)
    interval = null
}

function reset(){
    stop();
    seconds = 0;
    updateDisplay();
}