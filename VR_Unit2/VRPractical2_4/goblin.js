class Goblin{
  constructor(x,y,z){
    this.x = x;
    this.dx = 0.1;
    this.y = y;
    this.dy = 0.05;
    this.z = z;
    this.op = 1;
    this.dr = 1;
    this.r = 90;
    
    this.obj = document.querySelector("#goblin").cloneNode(true);
    this.obj.setAttribute("scale","0.75 0.75 0.75");
    this.obj.setAttribute("rotation", {x:0,y:90,z:0});

    this.obj.addEventListener("click",()=>{
      this.die = true;
      console.log("keys");
    });

    this.obj.setAttribute("position",{x:x,y:y,z:z});
    scene.append(this.obj);

  }
  move(){
    this.x += this.dx;
    this.obj.setAttribute("position",{x:this.x,y:this.y,z:this.z});
  }

  death(){
    if(this.die){
      this.r += this.dr;
	    this.obj.setAttribute("rotation",{x:this.r,y:this.r,z:this.r});
      this.obj.setAttribute("opacity","0.5");
      this.y += this.dy;
      this.obj.setAttribute("position",{x:this.x,y:this.y,z:this.z});
      this.dx = 0;
    }
  }
}