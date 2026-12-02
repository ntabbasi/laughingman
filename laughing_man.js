const SQUARE_COUNT = 3;
const TIMER_SPEED = 100;
const SPEED = 2;

// First square
const firstSquare = document.querySelector("#square");

firstSquare.style.left = "225px";
firstSquare.style.top = "175px";

firstSquare.addEventListener("click", () => {
    alert("OMG YOU CLICKED ME");
});
firstSquare.addEventListener("mouseover", () => {
    firstSquare.style.backgroundColor = getColor();
});

// All other squares
let box = document.querySelector("#box");
for (let i = 0; i < SQUARE_COUNT; i++) {
    let square = document.createElement("img");
    square.src = "laughing_man.jpg";
    square.alt = "Catch the laughing man";
    square.className = "square";
    square.style.left = "225px";
    square.style.top = "175px";
    square.addEventListener("mouseover" , () => {
        square.src = "Orochimaru.jpg";
    });
    square.addEventListener("mouseout", () => {
        square.src = "laughing_man.jpg";
    })
    box.appendChild(square);
}
Array.from(box.children).forEach(
    (element) => {
    let dx = SPEED * (Math.random()*2-1);
    let dy = SPEED * (Math.random()*2-1)
    let x = parseInt(element.style.left);
    let y = parseInt(element.style.top);
    setInterval(() => { 

        x = x + dx;
        y = y + dy;
        if (x<= 0 || x + element.offsetWidth >= box.clientWidth){
            dx = -dx;
            element.style.backgroundColor = getColor();
                element.style.borderColor = getColor();
        
        }
    if (y <= 0 || y+ element.offsetHeight >= box.clientHeight){
        dy= -dy;
        element.style.backgroundColor = getColor();
         element.style.borderColor = getColor();
    }
        element.style.left = x + "px";
        element.style.top = y + "px";
    }, TIMER_SPEED);
});
    
function getColor(){
    let red = Math.floor(Math.random() * 256);
    let green = Math.floor(Math.random() * 256);   
     let blue = Math.floor(Math.random() * 256);

     return `rgb(${red}, ${green}, ${blue})`;

}
