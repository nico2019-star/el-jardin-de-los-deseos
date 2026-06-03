let opened = 0;
let musicStarted = false;

const music = document.getElementById("music");

function openFlower(flower){

if(flower.classList.contains("open")){
return;
}

if(!musicStarted){

music.play();
music.volume = 0.4;
musicStarted = true;

}

flower.classList.add("open");

opened++;

if(opened === 10){

setTimeout(()=>{

document.querySelector(".garden").style.display="none";

document.getElementById("finalWish").style.display="block";

createPetals();

},1500);

}

}

function createPetals(){

for(let i=0;i<60;i++){

const petal = document.createElement("div");

petal.className = "petal";
petal.innerHTML = "🌸";

petal.style.left = Math.random()*100+"vw";
petal.style.animationDuration =
(4+Math.random()*6)+"s";

document.body.appendChild(petal);

}

}