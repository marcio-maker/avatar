const cabeloList = document.querySelectorAll('.cabelo');
const boca = document.querySelector('.boca');
const labioSup = document.querySelector('.labio-sup');
const labioInf = document.querySelector('.labio-inf');
const dentes = document.querySelector('.dentes');
const lingua = document.querySelector('.lingua');
const olhos = document.querySelectorAll('.olho');
const globos = document.querySelectorAll('.globo');
const pupilas = document.querySelectorAll('.pupila');
const cortexes = document.querySelectorAll('.cortex');
const brilhos = document.querySelectorAll('.brilho');
const sobrancelhaEsq = document.querySelector('.sobrancelha-esq');
const sobrancelhaDir = document.querySelector('.sobrancelha-dir');
const bochechas = document.querySelectorAll('.bochecha');

const expressoes = [
  { nome:'neutro', cabelo:0, bocaW:50, bocaH:10, bocaB:40, dentes:false, lingua:false, sobrEsq:0, sobrDir:0, bochecha:false },
  { nome:'feliz', cabelo:1, bocaW:80, bocaH:35, bocaB:30, dentes:true, lingua:true, sobrEsq:-10, sobrDir:10, bochecha:true },
  { nome:'triste', cabelo:2, bocaW:60, bocaH:20, bocaB:35, dentes:false, lingua:false, sobrEsq:20, sobrDir:-20, bochecha:false },
  { nome:'surpreso', cabelo:3, bocaW:60, bocaH:60, bocaB:25, dentes:false, lingua:false, sobrEsq:-45, sobrDir:45, bochecha:true },
  { nome:'bravo', cabelo:4, bocaW:60, bocaH:25, bocaB:40, dentes:true, lingua:false, sobrEsq:20, sobrDir:-20, bochecha:false },
  { nome:'coçando', cabelo:5, bocaW:50, bocaH:15, bocaB:40, dentes:false, lingua:false, sobrEsq:0, sobrDir:0, bochecha:false },
  { nome:'pensativo', cabelo:6, bocaW:55, bocaH:18, bocaB:40, dentes:false, lingua:false, sobrEsq:10, sobrDir:-10, bochecha:false },
  { nome:'divertido', cabelo:7, bocaW:80, bocaH:30, bocaB:30, dentes:true, lingua:true, sobrEsq:-15, sobrDir:15, bochecha:true }
];

let index = 0;

// Função para piscar os olhos
function piscarOlho() {
  olhos.forEach(olho => {
    const globo = olho.querySelector('.globo');
    globo.style.transition = 'height 0.15s ease';
    globo.style.height = (globo.offsetHeight > 5) ? '0px' : '60px';
  });
}

// Atualiza expressão
function animarExpressao() {
  const exp = expressoes[index];

  // Cabelo
  cabeloList.forEach((cabelo,i)=>cabelo.style.display=(i===exp.cabelo)?'block':'none');

  // Boca e lábios
  boca.style.width = exp.bocaW+'px';
  boca.style.height = exp.bocaH+'px';
  boca.style.bottom = exp.bocaB+'px';
  labioSup.style.height = (exp.bocaH/2)+'px';
  labioInf.style.height = (exp.bocaH/2)+'px';
  dentes.style.display = exp.dentes?'block':'none';
  lingua.style.display = exp.lingua?'block':'none';

  // Sobrancelhas
  sobrancelhaEsq.style.transform = `translateX(-180%) rotate(${exp.sobrEsq}deg)`;
  sobrancelhaDir.style.transform = `translateX(60%) rotate(${exp.sobrDir}deg)`;

  // Bochechas
  bochechas.forEach(b => b.style.opacity = exp.bochecha?1:0);

  index = (index+1)%expressoes.length;
}

// Movimento suave dos olhos
let targetPos = {x:0, y:0};
let currentPos = {x:0, y:0};
const maxMove = 15; // máximo deslocamento em px
const directions = [
  {x:0, y:0}, {x:maxMove, y:0}, {x:-maxMove, y:0}, 
  {x:0, y:maxMove}, {x:0, y:-maxMove}, 
  {x:maxMove, y:maxMove}, {x:-maxMove, y:maxMove}, 
  {x:maxMove, y:-maxMove}, {x:-maxMove, y:-maxMove}
];
let dirIndex = 0;

function updateEyeMovement() {
  // Define novo alvo suavemente
  const target = directions[dirIndex];
  targetPos.x = target.x;
  targetPos.y = target.y;

  // Interpolação para suavidade
  currentPos.x += (targetPos.x - currentPos.x) * 0.05;
  currentPos.y += (targetPos.y - currentPos.y) * 0.05;

  globos.forEach((globo, i) => {
    globo.style.transform = `translate(${currentPos.x}px, ${currentPos.y}px)`;
  });

  // Passa para a próxima direção lentamente
  if(Math.abs(currentPos.x - targetPos.x) < 0.5 && Math.abs(currentPos.y - targetPos.y) < 0.5){
    dirIndex = (dirIndex + 1) % directions.length;
  }

  requestAnimationFrame(updateEyeMovement);
}

// Executa animações
setInterval(animarExpressao, 3000);
setInterval(piscarOlho, 5000);
updateEyeMovement(); // inicia movimento suave dos globos
