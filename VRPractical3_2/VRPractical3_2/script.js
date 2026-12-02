let scene, goblin, goblin_1, goblin_2;


window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene")
  goblin = new Goblin(3,0,-5);
  goblin_1 = new Goblin(0,0,-5);
  goblin_2 = new Goblin(-3,0,-5);




      
  loop();
})

function loop(){
  goblin.dance();
  goblin_1.dance();
  goblin_2.dance();

    
  window.requestAnimationFrame(loop);
}