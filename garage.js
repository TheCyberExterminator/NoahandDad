/* garage.js — 3D garage / locker turntable (Fortnite-style customisation preview) */
"use strict";
function createGaragePreview(){
  var scene=new THREE.Scene();baseLights(scene);scene.background=new THREE.Color(0x16224f);
  var cam=new THREE.PerspectiveCamera(50,window.innerWidth/window.innerHeight,.1,100);cam.position.set(0,3.4,9);
  var tt=new THREE.Mesh(new THREE.CylinderGeometry(5,5,.4,40),MAT(0x26418f,{roughness:.5,metalness:.4}));tt.position.y=-.2;scene.add(tt);
  var ring=new THREE.Mesh(new THREE.TorusGeometry(4.6,.18,10,40),EMI(0xffd54a,.6));ring.rotation.x=Math.PI/2;scene.add(ring);
  garageCar=createStarBoltCar(Save.data.selectedCar);garageCar.scale.setScalar(1.2);scene.add(garageCar);
  var gn=createNoahCharacter();gn.position.set(-3.6,0,1.4);gn.rotation.y=.5;scene.add(gn);
  var gd=createDadCharacter();gd.position.set(3.6,0,1.4);gd.rotation.y=-.5;scene.add(gd);
  garageScene=scene;garageCam=cam;var t=0;
  scene.userData.update=function(dt){t+=dt;garageCar.rotation.y=t*0.6;gn.rotation.y=.5+Math.sin(t)*0.15;gd.rotation.y=-.5-Math.sin(t)*0.15;cam.lookAt(0,1.1,0);for(var i=0;i<garageCar.userData.wheels.length;i++)garageCar.userData.wheels[i].rotation.x-=dt*0.5;};
  return scene;
}
