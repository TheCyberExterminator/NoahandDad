/* space.js — Space Rescue: 3D free-flight, dodge asteroids, collect stars/fuel, rescue pet */
"use strict";
function startSpace(){
  hideScreen();closeModal();Input.reset();Audio.init();Audio.resume();
  var scene=new THREE.Scene();baseLights(scene);scene.background=new THREE.Color(0x070a26);scene.fog=new THREE.Fog(0x070a26,40,150);
  var cam=new THREE.PerspectiveCamera(62,window.innerWidth/window.innerHeight,.1,300);cam.position.set(0,4,12);
  // starfield (THREE.Points)
  var N=400,pos=new Float32Array(N*3);for(var i=0;i<N;i++){pos[i*3]=rand(-60,60);pos[i*3+1]=rand(-10,50);pos[i*3+2]=rand(-160,10);}
  var pg=new THREE.BufferGeometry();pg.setAttribute("position",new THREE.BufferAttribute(pos,3));
  var stars=new THREE.Points(pg,new THREE.PointsMaterial({color:0xffffff,size:0.4}));scene.add(stars);
  // distant planet
  var planet=new THREE.Mesh(new THREE.SphereGeometry(8,20,20),EMI(0x9a5bff,.3));planet.position.set(-22,16,-120);scene.add(planet);
  var ship=createStarBoltCar(Save.data.selectedCar);ship.position.set(0,4,0);scene.add(ship);
  // wings
  for(var wx=-1;wx<=1;wx+=2){var wing=new THREE.Mesh(new THREE.BoxGeometry(1.2,.1,.8),MAT(0xcdd6f0));wing.position.set(wx*1.6,.9,-.4);ship.add(wing);}
  setSceneRef(scene,cam,updateSpace);
  S={scene:scene,camera:cam,ship:ship,stars:stars,objects:[],particles:[],
     dist:0,levelDist:620,scroll:16,fuel:100,maxFuel:100,
     coins:0,starsGot:0,hearts:Save.data.settings.easy?5:3,maxHearts:Save.data.settings.easy?5:3,
     dad:0,shieldT:0,nextSpawn:14,petDone:false,pet:null,paused:false,done:false,t:0};
  applyControls("space");
  showGameHUD("Space Rescue","Fly, dodge asteroids, rescue the pet!","FUEL","⛽");
  STATE="space";updateSpaceHUD();
}
function spawnSpaceRow(){
  var r=Math.random();
  if(r<0.45){var a=createAsteroid();a.position.set(rand(-6,6),rand(1,8),SPAWN_Z);S.scene.add(a);S.objects.push(a);}
  else if(r<0.78){for(var i=0;i<randi(3,5);i++){var s=createStar();s.scale.setScalar(.7);s.position.set(rand(-6,6),rand(1,8),SPAWN_Z-i*3);S.scene.add(s);S.objects.push(s);}}
  else {var f=createFuel();f.position.set(rand(-6,6),rand(1,8),SPAWN_Z);S.scene.add(f);S.objects.push(f);}
}
function updateSpace(dt){
  if(!S||S.done||S.paused)return; S.t+=dt;
  var mx=(Input.k.right?1:0)-(Input.k.left?1:0);
  var my=(Input.k.jump?1:0)-(Input.k.boost?1:0);
  S.ship.position.x=clamp(S.ship.position.x+mx*9*dt,-6.5,6.5);
  S.ship.position.y=clamp(S.ship.position.y+my*9*dt,1,9);
  S.ship.rotation.z=lerp(S.ship.rotation.z,-mx*0.35,0.2);
  S.ship.rotation.x=lerp(S.ship.rotation.x,-my*0.2,0.2);
  for(var w=0;w<S.ship.userData.wheels.length;w++)S.ship.userData.wheels[w].rotation.x-=dt*3;
  S.ship.userData.flame.visible=true;S.ship.userData.flame.scale.setScalar(rand(.8,1.2));
  if(Input.consumeDad()&&S.dad>=100){S.dad=0;S.shieldT=5;Audio.dad();toast("🛡️ Dad has your back!");
    if(!S.ship.userData.shield){var sh=new THREE.Mesh(new THREE.SphereGeometry(2.3,16,12),new THREE.MeshBasicMaterial({color:0x56e1ff,transparent:true,opacity:.22}));sh.position.y=1;S.ship.add(sh);S.ship.userData.shield=sh;}}
  if(S.shieldT>0){S.shieldT-=dt;if(S.ship.userData.shield)S.ship.userData.shield.scale.setScalar(1+Math.sin(S.t*10)*0.04);if(S.shieldT<=0&&S.ship.userData.shield){S.ship.remove(S.ship.userData.shield);S.ship.userData.shield=null;}}
  S.fuel-=4*dt; if(S.fuel<=0){S.fuel=S.maxFuel*0.5;S.hearts--;Audio.crash();vibrate(120);updateSpaceHUD();if(S.hearts<=0){failSpace();return;}}
  S.dist+=S.scroll*dt; var move=S.scroll*dt;
  S.stars.rotation.z+=dt*0.02;
  S.nextSpawn-=S.scroll*dt; if(S.nextSpawn<=0){S.nextSpawn=rand(9,15);spawnSpaceRow();}
  if(!S.petDone&&S.dist>S.levelDist-60){S.petDone=true;S.pet=createPetCage();S.pet.position.set(0,4,SPAWN_Z);S.scene.add(S.pet);S.objects.push(S.pet);}
  for(var o=S.objects.length-1;o>=0;o--){var ob=S.objects[o];ob.position.z+=move;
    if(ob.userData.spinMesh)ob.userData.spinMesh.rotation.y+=dt*2;
    if(ob.position.z>RECYCLE_Z+4){if(ob.userData.kind==="pet"){completeSpace();return;}S.scene.remove(ob);S.objects.splice(o,1);continue;}
    if(ob.position.z>-2.5&&ob.position.z<3.5){
      var dx=ob.position.x-S.ship.position.x, dy=ob.position.y-S.ship.position.y, dd=Math.sqrt(dx*dx+dy*dy);
      if(ob.userData.kind==="star"&&dd<2){S.coins++;S.dad=clamp(S.dad+6,0,100);Audio.coin();burst3D(S.scene,S.particles,ob.position,0xffd54a);S.scene.remove(ob);S.objects.splice(o,1);updateSpaceHUD();}
      else if(ob.userData.kind==="fuel"&&dd<2.2){S.fuel=clamp(S.fuel+30,0,S.maxFuel);S.dad=clamp(S.dad+10,0,100);Audio.coin();toast("⛽ Fuel!");burst3D(S.scene,S.particles,ob.position,0x4be08a);S.scene.remove(ob);S.objects.splice(o,1);updateSpaceHUD();}
      else if(ob.userData.kind==="pet"&&dd<2.6){S.starsGot++;completeSpace();return;}
      else if(ob.userData.kind==="asteroid"&&dd<(ob.userData.rr+1.4)){
        if(S.shieldT>0){S.shieldT=0;if(S.ship.userData.shield){S.ship.remove(S.ship.userData.shield);S.ship.userData.shield=null;}toast("🛡️ Blocked!");burst3D(S.scene,S.particles,ob.position,0x56e1ff);S.scene.remove(ob);S.objects.splice(o,1);}
        else{S.scene.remove(ob);S.objects.splice(o,1);S.hearts--;Audio.crash();vibrate(120);burst3D(S.scene,S.particles,ob.position,0xff7a2e);updateSpaceHUD();if(S.hearts<=0){failSpace();return;}}
      }
    }
  }
  for(var p=S.particles.length-1;p>=0;p--){var pa=S.particles[p];pa.userData.life-=dt;pa.position.addScaledVector(pa.userData.v,dt);if(pa.userData.life<=0){S.scene.remove(pa);S.particles.splice(p,1);}}
  S.camera.position.x=lerp(S.camera.position.x,S.ship.position.x*0.3,0.1);
  S.camera.position.y=lerp(S.camera.position.y,S.ship.position.y*0.3+3,0.1);
  S.camera.position.z=lerp(S.camera.position.z,12,0.1);
  S.camera.lookAt(S.ship.position.x*0.2,S.ship.position.y,-18);
  updateSpaceHUD();
}
function updateSpaceHUD(){if(!S)return;$("#hudCoins").textContent=S.coins;$("#hudStars").textContent=Save.data.stars+S.starsGot;
  var hh="";for(var i=0;i<S.maxHearts;i++)hh+='<span class="'+(i<S.hearts?'':'h0')+'">❤️</span>';$("#hudHearts").innerHTML=hh;
  var dm=$("#dadMeter").children,on=Math.round(S.dad/100*10);for(var d=0;d<dm.length;d++)dm[d].classList.toggle("on",d<on);
  $("#dadMeter").classList.toggle("full",S.dad>=100);$("#ctlDad").classList.toggle("disabled",S.dad<100);
  var bs=$("#botSeg").children,bon=Math.round(S.fuel/S.maxFuel*10);for(var b=0;b<bs.length;b++)bs[b].classList.toggle("on",b<bon);
  $("#hudMission").textContent="Rescue "+Math.round(clamp(S.dist/S.levelDist,0,1)*100)+"%";}
function completeSpace(){if(!S)return;S.done=true;var d=Save.data;
  var stars=1;if(S.coins>=10)stars++;if(S.starsGot>0)stars++;stars=clamp(stars,1,3);
  d.coins+=S.coins+20;Save.write();hideGameHUD();Audio.win();confetti();vibrate([40,40,80]);
  winScreen("🚀 Pet Rescued!","Space Rescue • "+choice(["Great job, Noah!","You and Dad smashed it!"]),stars,
    [["🌟",S.coins,"stars"],["🐾",S.starsGot?"Yes":"No","pet"],["❤️",S.hearts,"hearts"]],
    function(){G.startSpace();}, function(){G.menu();});}
function failSpace(){if(!S)return;S.done=true;hideGameHUD();loseScreen(function(){G.startSpace();});}
