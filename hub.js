/* hub.js — 3D Toybox Galaxy hub (rotating car, Noah & Dad, floating portal islands) */
"use strict";
function createHubWorld(){
  var scene=new THREE.Scene();baseLights(scene);skyDecor(scene,0x2b6cff);
  var cam=new THREE.PerspectiveCamera(60,window.innerWidth/window.innerHeight,.1,400);cam.position.set(0,6,16);
  var floor=new THREE.Mesh(new THREE.CylinderGeometry(16,16,1,40),MAT(0x6a3cff,{roughness:.7}));floor.position.y=-.5;scene.add(floor);
  var ring=new THREE.Mesh(new THREE.TorusGeometry(15,.5,10,40),EMI(0xffd54a,.5));ring.rotation.x=Math.PI/2;scene.add(ring);
  var car=createStarBoltCar(Save.data.selectedCar);car.scale.setScalar(1.1);car.position.set(0,0,2);car.rotation.y=Math.PI*0.1;scene.add(car);
  var noah=createNoahCharacter();noah.position.set(-2.7,0,3);scene.add(noah);
  var dad=createDadCharacter();dad.position.set(2.7,0,3);scene.add(dad);
  var defs=[["race",0x34d27a],["dash",0x56e1ff],["space",0x9a5bff],["garage",0xff9d2e],["jump",0x888888],["arena",0x888888],["build",0x888888]];
  var portals=[];
  for(var i=0;i<defs.length;i++){var a=i/defs.length*Math.PI*2,x=Math.cos(a)*11,z=Math.sin(a)*11-2;
    var t=new THREE.Mesh(new THREE.TorusGeometry(1.5,.35,12,24),EMI(defs[i][1],defs[i][1]===0x888888?.4:1.0));t.position.set(x,3.4,z);t.userData.key=defs[i][0];scene.add(t);portals.push(t);
    var isl=new THREE.Mesh(new THREE.CylinderGeometry(2,1.3,1.3,12),MAT(0x6a4ccf));isl.position.set(x,1.0,z);scene.add(isl);
    var top=new THREE.Mesh(new THREE.CylinderGeometry(2.05,2.05,.3,12),MAT(0x4be08a));top.position.set(x,1.65,z);scene.add(top);}
  hubScene=scene;hubCam=cam;hubPortals=portals;
  var t=0;
  scene.userData.update=function(dt){t+=dt;car.rotation.y=Math.PI*0.1+Math.sin(t*0.5)*0.15;noah.rotation.y=Math.sin(t)*0.2;dad.rotation.y=-Math.sin(t)*0.2;
    for(var i=0;i<car.userData.wheels.length;i++)car.userData.wheels[i].rotation.x-=dt;
    for(var p=0;p<portals.length;p++){portals[p].rotation.z+=dt*0.8;portals[p].position.y=3.4+Math.sin(t*1.5+p)*0.3;}
    var an=t*0.06;cam.position.set(Math.sin(an)*4,6,16);cam.lookAt(0,2,0);};
  return scene;
}
function initHubTap(){var ray=new THREE.Raycaster(),v=new THREE.Vector2();
  canvas.addEventListener("pointerdown",function(e){if(STATE!=="menu"||!hubScene||!hubPortals)return;
    v.x=(e.clientX/innerWidth)*2-1;v.y=-(e.clientY/innerHeight)*2+1;ray.setFromCamera(v,hubCam);
    var hit=ray.intersectObjects(hubPortals,false)[0];if(hit){var k=hit.object.userData.key;
      if(k==="race")G.levelSelect();else if(k==="dash")G.startDash();else if(k==="space")G.startSpace();else if(k==="garage")G.garage();else toast("🔒 Coming Soon");}});}
