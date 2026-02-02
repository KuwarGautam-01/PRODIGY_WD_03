const board=document.getElementById("board");
const status=document.getElementById("status");
const tap=document.getElementById("tap");
const winSound=document.getElementById("winSound");

const sxEl=document.getElementById("sxEl");
const soEl=document.getElementById("soEl");
const sdEl=document.getElementById("sdEl");

let cells=[];
let running=true;

let sx=+localStorage.sx||0;
let so=+localStorage.so||0;
let sd=+localStorage.sd||0;

sxEl.innerText=sx;
soEl.innerText=so;
sdEl.innerText=sd;

const wins=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

for(let i=0;i<9;i++){
let b=document.createElement("button");
b.className="cell";
b.onclick=()=>play(i);
board.appendChild(b);
cells.push(b);
}

function play(i){
if(!running||cells[i].textContent) return;
tap.currentTime=0;
tap.play();
cells[i].textContent="X";
cells[i].classList.add("X");
check("X");
if(running) setTimeout(ai,350);
}

function ai(){
let empty=cells.map((c,i)=>c.textContent==""?i:null).filter(i=>i!=null);
let pick=empty[Math.floor(Math.random()*empty.length)];
cells[pick].textContent="O";
cells[pick].classList.add("O");
check("O");
}

function check(p){
for(let w of wins){
let[a,b,c]=w;
if(cells[a].textContent==p&&cells[b].textContent==p&&cells[c].textContent==p){
running=false;
[cells[a],cells[b],cells[c]].forEach(x=>x.classList.add("win"));
status.innerText=p+" Wins";
winSound.play();
p=="X"?sx++:so++;
save();
return;
}
}

if(cells.every(c=>c.textContent)){
status.innerText="Draw";
sd++;
save();
running=false;
}
}

function save(){
sxEl.innerText=sx;
soEl.innerText=so;
sdEl.innerText=sd;
localStorage.sx=sx;
localStorage.so=so;
localStorage.sd=sd;
}

function reset(){
cells.forEach(c=>{
c.textContent="";
c.className="cell";
});
status.innerText="Your Turn";
running=true;
}

function theme(){
document.body.classList.toggle("light");
localStorage.theme=document.body.classList.contains("light");
}

if(localStorage.theme=="true") document.body.classList.add("light");
