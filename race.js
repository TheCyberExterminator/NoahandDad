/* race.js — Turbo Race + Galaxy Dash (Sonic-style endless) — 3D lane racer */
"use strict";
function startRaceLevel(opts){
  opts=opts||{};
  hideScreen();closeModal();Input.reset();Audio.init();Audio.resume();
  var dash=!!opts.dash;
  var scene=new THREE.Scene();baseLights(scene);skyDecor(scene,dash?0x123a8f:0x8fd0ff);
  var cam=new THREE.PerspectiveCamera(60,window.innerWidth/window.innerHeight,.1,300);cam.position.set(0,7,14);
  var grass=new THREE.Mesh(new THREE.PlaneGeometry(120,400),MAT(dash?0x1e2a66:0x5fb84a,{roughness:1}));grass.rotation.x=-Math.PI/2;grass.position.z=-150;scene.add(grass);
  var segs=[],SEGLEN=10,NSEG=16;
  for(var i=0;i<NSEG;i++){var seg=new THREE.Group();
    var road=new THREE.Mesh(new THREE.BoxGeometry(10,.2,SEGLEN),MAT(0x44474f,{roughness:.85}));road.position.y=.05;seg.add(road);
    for(var cx=-5.2;cx<=5.2;cx+=10.4){var curb=new THREE.Mesh(new THREE.BoxGeometry(.5,.3,SEGLEN),MAT(dash?0xa25bff:0xff3b3b));curb.position.set(cx,.12,0);seg.add(curb);}
    for(var lx=-1.6;lx<=1.6;lx+=3.2){var line=new THREE.Mesh(new THREE.BoxGeometry(.16,.22,4),EMI(0x56b8ff,.5));line.position.set(lx,.08,0);seg.add(line);}
    if(i%2===0){var fp=new THREE.Mesh(new THREE.BoxGeometry(.2,1.4,.2),MAT(0xdde6f0));fp.position.set(-7,.7,0);seg.add(fp);var fp2=fp.clone();fp2.position.x=7;seg.add(fp2);
      var tree=new THREE.Group();var tr=new THREE.Mesh(new THREE.CylinderGeometry(.2,.25,1.2,8),MAT(0x7a5230));tr.position.y=.6;tree.add(tr);var lv=new THREE.Mesh(new THREE.SphereGeometry(1,10,10),MAT(0x3aa84a));lv.position.y=1.6;tree.add(lv);tree.position.set(rand(-1,1)<0?-9:9,0,rand(-3,3));seg.add(tree);}
    seg.position.z=-i*SEGLEN;scene.add(seg);segs.push(seg);}
  var loop=new THREE.Mesh(new THREE.TorusGeometry(7,.7,10,28),EMI(0xff9d2e,.5));loop.position.set(-22,7,-60);scene.add(loop);
  var loop2=new THREE.Mesh(new THREE.TorusGeometry(5,.6,10,24),EMI(0x56e1ff,.5));loop2.position.set(24,5,-90);scene.add(loop2);
  var car=createStarBoltCar(Save.data.selectedCar);car.position.set(0,0,0);scene.add(car);
  setSceneRef(scene,cam,updateRace);
  R={dash:dash,scene:scene,camera:cam,car:car,segs:segs,SEGLEN:SEGLEN,NSEG:NSEG,loop:loop,loop2:loop2,
     objects:[],particles:[],
     lane:1,targetX:0,carY:0,vy:0,onGround:true,
     dist:0,levelDist:dash?1500:LEVEL_DIST,coinTarget:dash?35:COIN_TARGET,
     base:dash?22:BASE_SPEED,speed:dash?22:BASE_SPEED,boostT:0,fov:60,shake:0,
     coins:0,starsGot:0,hearts:Save.data.settings.easy?5:3,maxHearts:Save.data.settings.easy?5:3,
     boost:0,dad:0,shieldT:0,nextSpawn:20,portalDone:false,gateDone:false,paused:false,done:false,t:0};
  applyControls("race");
  showGameHUD(dash?"Galaxy Dash":"Backyard Speedway 1-1", dash?"Run as far as you can — speed builds up!":"Collect "+COIN_TARGET+" coins & reach the finish","BOOST","🔥");
  STATE=dash?"dash":"race";
  updateRaceHUD();
}
function spawnRaceRow(){
  var r=Math.random();
  if(r<0.55){var lane=randi(0,2);for(var i=0;i<randi(3,5);i++){var c=createCoin();c.userData.lane=lane;c.position.set(LANE_X[lane],1.2,SPAWN_Z-i*3);R.scene.add(c);R.objects.push(c);}}
  else if(r<0.62){var s=createStar();var ln=randi(0,2);s.userData.lane=ln;s.position.set(LANE_X[ln],1.6,SPAWN_Z);R.scene.add(s);R.objects.push(s);}
  else {var make=choice([createCone,createRobot,createBlock,createBall]);var o=make();var l=randi(0,2);o.userData.lane=l;o.position.set(LANE_X[l],0,SPAWN_Z);R.scene.add(o);R.objects.push(o);}
}
function updateRace(dt){
  if(!R||R.done||R.paused)return; R.t+=dt;
  if(Input.consumeLeft())R.lane=Math.max(0,R.lane-1);
  if(Input.consumeRight())R.lane=Math.min(2,R.lane+1);
  R.targetX=LANE_X[R.lane];
  R.car.position.x=lerp(R.car.position.x,R.targetX,Math.min(1,dt*10));
  R.car.rotation.z=lerp(R.car.rotation.z,(R.targetX-R.car.position.x)*0.25,0.2);
  R.car.rotation.y=lerp(R.car.rotation.y,(R.targetX-R.car.position.x)*0.12,0.2);
  if(Input.consumeJump()&&R.onGround){R.vy=JUMP_VEL;R.onGround=false;Audio.jump();}
  if(!R.onGround){R.vy-=GRAVITY*dt;R.carY+=R.vy*dt;if(R.carY<=0){R.carY=0;R.vy=0;R.onGround=true;}}
  R.car.position.y=R.carY;
  if(Input.consumeBoost()&&R.boost>0){R.boostT=1.5;R.boost=clamp(R.boost-40,0,100);Audio.boost();R.shake=0.6;$("#speedlines").classList.add("on");}
  if(R.boostT>0){R.boostT-=dt;R.car.userData.flame.visible=true;R.car.userData.flame.scale.setScalar(rand(.8,1.3));
    if(Math.random()<0.6)burst3D(R.scene,R.particles,new THREE.Vector3(R.car.position.x+rand(-1,1),.5,R.car.position.z+2),0xffd54a);
    if(R.boostT<=0)$("#speedlines").classList.remove("on");}
  else R.car.userData.flame.visible=false;
  if(R.dash)R.base=Math.min(42,R.base+dt*0.7);
  var boostSpeed=R.dash?R.base*1.55:BOOST_SPEED;
  var targetSpeed=R.boostT>0?boostSpeed:R.base; R.speed=lerp(R.speed,targetSpeed,0.08);
  if(Input.consumeDad()&&R.dad>=100){R.dad=0;R.shieldT=5;Audio.dad();toast("🛡️ Dad has your back!");
    if(!R.car.userData.shield){var sh=new THREE.Mesh(new THREE.SphereGeometry(2.3,16,12),new THREE.MeshBasicMaterial({color:0x56e1ff,transparent:true,opacity:.22}));sh.position.y=1;R.car.add(sh);R.car.userData.shield=sh;}}
  if(R.shieldT>0){R.shieldT-=dt;if(R.car.userData.shield)R.car.userData.shield.scale.setScalar(1+Math.sin(R.t*10)*0.04);if(R.shieldT<=0&&R.car.userData.shield){R.car.remove(R.car.userData.shield);R.car.userData.shield=null;}}
  R.dist+=R.speed*dt; var move=R.speed*dt;
  for(var i=0;i<R.segs.length;i++){var seg=R.segs[i];seg.position.z+=move;if(seg.position.z>RECYCLE_Z)seg.position.z-=R.NSEG*R.SEGLEN;}
  for(var w=0;w<R.car.userData.wheels.length;w++)R.car.userData.wheels[w].rotation.x-=move*0.3;
  R.nextSpawn-=R.speed*dt; if(R.nextSpawn<=0){R.nextSpawn=rand(R.dash?7:10,R.dash?12:16);spawnRaceRow();}
  if(!R.dash&&!R.portalDone&&R.dist>R.levelDist-120){R.portalDone=true;var portal=createPortal();portal.userData.lane=-1;portal.position.set(0,3,SPAWN_Z);R.objects.push(portal);R.scene.add(portal);}
  if(!R.dash&&!R.gateDone&&R.dist>R.levelDist-70){R.gateDone=true;var gate=createFinishGate();gate.userData.lane=-1;gate.position.set(0,0,SPAWN_Z);R.objects.push(gate);R.scene.add(gate);}
  var flying=R.carY>1.0;
  for(var o=R.objects.length-1;o>=0;o--){var ob=R.objects[o];ob.position.z+=move;
    if(ob.userData.spin)ob.rotation.y+=ob.userData.spin*dt;
    if(ob.userData.spinMesh)ob.userData.spinMesh.rotation.y+=dt*2;
    if(ob.userData.kind==="star")ob.position.y=1.6+Math.sin(R.t*3)*0.25;
    if(ob.position.z>RECYCLE_Z+4){R.scene.remove(ob);R.objects.splice(o,1);continue;}
    if(ob.position.z>-2&&ob.position.z<3){
      var dx=Math.abs(ob.position.x-R.car.position.x);
      if(ob.userData.kind==="coin"&&dx<1.4){R.coins++;R.boost=clamp(R.boost+6,0,100);R.dad=clamp(R.dad+4,0,100);Audio.coin();burst3D(R.scene,R.particles,ob.position,0xffd54a);R.scene.remove(ob);R.objects.splice(o,1);updateRaceHUD();}
      else if(ob.userData.kind==="star"&&dx<1.6){R.starsGot++;R.dad=clamp(R.dad+20,0,100);Audio.star();toast("⭐ Sunny Star!");burst3D(R.scene,R.particles,ob.position,0xffd54a);R.scene.remove(ob);R.objects.splice(o,1);updateRaceHUD();}
      else if(ob.userData.kind==="obstacle"&&dx<1.5&&!flying){
        if(R.shieldT>0){R.shieldT=0;if(R.car.userData.shield){R.car.remove(R.car.userData.shield);R.car.userData.shield=null;}toast("🛡️ Blocked!");burst3D(R.scene,R.particles,ob.position,0x56e1ff);R.scene.remove(ob);R.objects.splice(o,1);}
        else{R.scene.remove(ob);R.objects.splice(o,1);R.speed=R.base*0.5;R.hearts--;Audio.crash();R.shake=1;vibrate(120);updateRaceHUD();if(R.hearts<=0){failRace();return;}}
      }
    }
  }
  for(var p=R.particles.length-1;p>=0;p--){var pa=R.particles[p];pa.userData.life-=dt;pa.position.addScaledVector(pa.userData.v,dt);pa.userData.v.y-=8*dt;if(pa.userData.life<=0){R.scene.remove(pa);R.particles.splice(p,1);}}
  R.loop.rotation.z+=dt*0.4;R.loop2.rotation.z-=dt*0.5;
  var tf=R.boostT>0?68:60;R.fov=lerp(R.fov,tf,0.1);R.camera.fov=R.fov;R.camera.updateProjectionMatrix();
  R.camera.position.x=lerp(R.camera.position.x,R.car.position.x*0.25,0.12);
  R.camera.position.y=lerp(R.camera.position.y,7,0.1);
  R.camera.position.z=lerp(R.camera.position.z,R.boostT>0?12.5:14,0.1);
  if(R.shake>0.02){R.camera.position.x+=rand(-R.shake,R.shake)*0.4;R.camera.position.y+=rand(-R.shake,R.shake)*0.25;R.shake*=0.9;}
  R.camera.lookAt(R.car.position.x*0.15,1,-18);
  if(R.dist>=R.levelDist){completeRace();return;}
  updateRaceHUD();
}
function updateRaceHUD(){if(!R)return;$("#hudCoins").textContent=R.coins;$("#hudStars").textContent=Save.data.stars+R.starsGot;
  var hh="";for(var i=0;i<R.maxHearts;i++)hh+='<span class="'+(i<R.hearts?'':'h0')+'">❤️</span>';$("#hudHearts").innerHTML=hh;
  var dm=$("#dadMeter").children,on=Math.round(R.dad/100*10);for(var d=0;d<dm.length;d++)dm[d].classList.toggle("on",d<on);
  $("#dadMeter").classList.toggle("full",R.dad>=100);$("#ctlDad").classList.toggle("disabled",R.dad<100);
  var bs=$("#botSeg").children,bon=Math.round(R.boost/100*10);for(var b=0;b<bs.length;b++)bs[b].classList.toggle("on",b<bon);
  if(R.dash)$("#hudMission").textContent="Distance "+Math.round(R.dist)+" m";}
function completeRace(){if(!R)return;R.done=true;var d=Save.data;
  var stars=1;if(R.coins>=R.coinTarget)stars++;if(R.starsGot>0||R.hearts===R.maxHearts)stars++;stars=clamp(stars,1,3);
  d.coins+=R.coins+20;d.stars+=R.starsGot;
  if(R.dash){if(R.coins>(d.bestDash||0))d.bestDash=R.coins;}
  else d.completedLevels["bs-1"]=Math.max(d.completedLevels["bs-1"]||0,stars);
  var score=R.coins*10+R.starsGot*100+R.hearts*50;if(score>d.bestScore)d.bestScore=score;Save.write();
  hideGameHUD();Audio.win();confetti();vibrate([40,40,80]);
  winScreen(R.dash?"🏁 Dash Complete!":"✅ Level Complete!",(R.dash?"Galaxy Dash":"Backyard Speedway 1-1")+" • "+choice(["Great job, Noah!","You and Dad smashed it!"]),stars,
    [["🪙",R.coins,"coins"],["⭐",R.starsGot,"stars"],["❤️",R.hearts,"hearts"]],
    function(){G.go(R.dash?"dash":"race");}, function(){ R.dash?G.menu():G.levelSelect(); });}
function failRace(){if(!R)return;R.done=true;hideGameHUD();var dash=R.dash;loseScreen(function(){G.go(dash?"dash":"race");});}
