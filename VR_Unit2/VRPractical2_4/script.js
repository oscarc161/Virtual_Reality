let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let scene, goblin_1, goblins=[], sun_1, suns=[];

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene"); 
  camera = document.querySelector("a-camera");
  goblin_1 = new Goblin(-50,0,0);
  sun_1 = new Sun(0,50,0);

  for(let i=1;i<=250;i++){
    let x = rnd(-5,-15)*10
    let z = rnd(-2,3)*15;
     goblin = new Goblin(x,0,z);
    goblins.push(goblin);
  }

  for(let i=1;i<=50;i++){
    let x = rnd(-58,57);
    let y = rnd(30,100);
    let z = rnd(-40,40);
    sun = new Sun(x,y,z);
    suns.push(sun);
  }

  setTimeout(loop,200);
})

function loop(){
  goblin_1.death();
  goblin_1.move();

  for(let goblin of goblins){
    goblin.move();
    goblin.death();
  }

  sun_1.fall();
  sun_1.collect();



  if(distance(sun_1.obj,camera)<3){
    sun_1.collected = true;
  }


  window.requestAnimationFrame( loop );
}

function distance(obj1,obj2){
  let x1 = obj1.object3D.position.x;
  let y1 = obj1.object3D.position.y;
  let z1 = obj1.object3D.position.z;
  let x2 = obj2.object3D.position.x;
  let y2 = obj2.object3D.position.y;
  let z2 = obj2.object3D.position.z;

  let d = Math.sqrt(Math.pow(x1-x2,2) + Math.pow(y1-y2,2) + Math.pow(z1-z2,2));
  return d;
}
