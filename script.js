

const valentine = document.getElementById("valentine");

const openSound = new Audio("bumagami-shelest.mp3");
openSound.preload = "auto";
openSound.volume = 0.6;

valentine.addEventListener("click", () => {

  valentine.classList.toggle("open");

  openSound.currentTime = 0;
  openSound.play().catch(() => {});

});



const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");


function resizeCanvas(){
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();


const isMobile = window.innerWidth < 768;


const PARTICLE_COUNT = isMobile ? 35 : 70;


const particles = [];


function createParticles(){

  particles.length = 0;

  for(let i = 0; i < PARTICLE_COUNT; i++){

    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * (isMobile ? 1.8 : 2.5) + 1,
      speed: Math.random() * (isMobile ? 0.4 : 0.7) + 0.2
    });

  }

}

createParticles();


function drawParticles(){

  ctx.clearRect(0,0,canvas.width,canvas.height);

  particles.forEach(p => {

    p.y -= p.speed;

    if(p.y < 0){
      p.y = canvas.height;
      p.x = Math.random() * canvas.width;
    }

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);

    ctx.fillStyle = isMobile
      ? "rgba(255,120,160,0.22)"
      : "rgba(255,120,160,0.35)";

    ctx.fill();

  });

  requestAnimationFrame(drawParticles);

}

drawParticles();


window.addEventListener("resize", () => {

  resizeCanvas();
  createParticles();

});




canvas.addEventListener("touchmove", e => {

  const touch = e.touches[0];

  particles.push({
    x: touch.clientX,
    y: touch.clientY,
    r: 2,
    speed: 0.3
  });

  if(particles.length > PARTICLE_COUNT + 20){
    particles.shift();
  }

}, { passive: true });