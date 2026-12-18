class Sun{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.dy = 0.1
    this.z = z;
    this.op = 1;
    this.dr = 1;
    this.r = 90;
    
    this.obj = document.querySelector("#sun").cloneNode(true);

    this.obj.setAttribute("position",{x:x,y:y,z:z});
    scene.append(this.obj);

  }

  fall(){
    this.y -= this.dy;
    this.obj.setAttribute("position",{x:this.x,y:this.y,z:this.z});
    if(this.y<=2){
      this.dy = 0;
    }
  }

  collect(){
    if(this.collected){
      this.y -= 10;
    }
  }
}