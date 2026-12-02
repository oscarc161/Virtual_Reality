class Goblin{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = y;
    this.r = 0;
    this.dr = 0.5;
    
    this.obj = document.querySelector("#goblin").cloneNode(true);
    this.obj.setAttribute("scale","0.5 0.5 0.5")

    this.obj.setAttribute("position",{x:x,y:y,z:z});
    scene.append(this.obj);

	this.obj.addEventListener("click", ()=>{

	this.dancing = true;
  console.log("DANCE");
  });


  }

  dance(){
    if(this.dancing){
    this.r += this.dr;
    this.obj.setAttribute("rotation",{x:0,y:this.r,z:0});
    if(this.r>=45){
        this.dr *= -1;
    } else if(this.r<=-45){
        this.dr *= -1;
    }
  }

  }
}