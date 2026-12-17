let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let scene, goblin_1, goblins=[], sun_1, suns=[];

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene"); 
  goblin_1 = new Goblin(-50,0,0);
  sun_1 = new Sun(0,50,0);

  for(let i=1;i<=250;i++){
    let x = rnd(-5,-15)*10
    let z = rnd(-2,3)*15;
     goblin = new Goblin(x,0,z);
    goblins.push(goblin);
  }

  loop();
})

function loop(){
  goblin_1.death();
  goblin_1.move();

  for(let goblin of goblins){
    goblin.move();
    goblin.death();
  }

  sun_1.fall();


  window.requestAnimationFrame( loop );
}
