/* three-setup.js — renderer/clock setup, material + shape helpers, scene swap */
"use strict";
function initThree(){
  canvas=document.getElementById("c3d");
  renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true,powerPreference:"high-performance"});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  renderer.setSize(window.innerWidth,window.innerHeight);
  try{renderer.outputColorSpace=THREE.SRGBColorSpace;}catch(e){}
  try{renderer.outputEncoding=THREE.sRGBEncoding;}catch(e){}
  try{renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;}catch(e){}
  clock=new THREE.Clock();
  window.addEventListener("resize",onResize);
}
function onResize(){ if(!renderer)return; renderer.setSize(window.innerWidth,window.innerHeight); if(curCamera){curCamera.aspect=window.innerWidth/window.innerHeight;curCamera.updateProjectionMatrix();} }

function MAT(color,o){o=o||{};return new THREE.MeshStandardMaterial({color:color,roughness:o.roughness!=null?o.roughness:.6,metalness:o.metalness!=null?o.metalness:.1});}
function EMI(color,i){return new THREE.MeshStandardMaterial({color:color,emissive:color,emissiveIntensity:i==null?1:i,roughness:.4});}
function starShapeGeo(r,depth){var s=new THREE.Shape();for(var i=0;i<10;i++){var a=i/10*Math.PI*2-Math.PI/2,rr=i%2?r*0.45:r;if(i===0)s.moveTo(Math.cos(a)*rr,Math.sin(a)*rr);else s.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);}s.closePath();return new THREE.ExtrudeGeometry(s,{depth:depth||r*0.4,bevelEnabled:true,bevelThickness:r*0.08,bevelSize:r*0.08,bevelSegments:1});}
function fakeShadow(r){var m=new THREE.Mesh(new THREE.CircleGeometry(r||1.6,18),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.26}));m.rotation.x=-Math.PI/2;m.position.y=0.02;return m;}
function textTex(txt){var cv=document.createElement("canvas");cv.width=128;cv.height=72;var c=cv.getContext("2d");c.fillStyle="#ffffff";c.font="900 58px Arial";c.textAlign="center";c.textBaseline="middle";c.lineWidth=8;c.strokeStyle="rgba(0,0,0,.55)";c.strokeText(txt,64,40);c.fillText(txt,64,40);var t=new THREE.CanvasTexture(cv);t.needsUpdate=true;return t;}

function setSceneRef(scene,cam,update){curScene=scene;curCamera=cam;curUpdate=update||null;if(cam){cam.aspect=window.innerWidth/window.innerHeight;cam.updateProjectionMatrix();}}
function baseLights(scene){var hemi=new THREE.HemisphereLight(0xffffff,0x6a7a8a,1.05);scene.add(hemi);var sun=new THREE.DirectionalLight(0xfff4d6,1.15);sun.position.set(8,16,6);scene.add(sun);var fill=new THREE.DirectionalLight(0x88aaff,.3);fill.position.set(-6,4,-8);scene.add(fill);}
function skyDecor(scene,skyColor){
  scene.background=new THREE.Color(skyColor);scene.fog=new THREE.Fog(skyColor,45,150);
  for(var i=0;i<8;i++){var cl=new THREE.Group();for(var j=0;j<3;j++){var s=new THREE.Mesh(new THREE.SphereGeometry(rand(2,3.4),10,8),new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,emissive:0x223355,emissiveIntensity:.05}));s.position.set(j*2.6-2.6,rand(-.4,.4),0);cl.add(s);}cl.position.set(rand(-60,60),rand(18,34),rand(-150,-30));cl.scale.setScalar(rand(.8,1.5));scene.add(cl);}
  var pc=[0xff8fc4,0x9affd0,0xffd54a];for(var p=0;p<3;p++){var pl=new THREE.Mesh(new THREE.SphereGeometry(rand(3,5),16,16),EMI(pc[p],.25));pl.position.set(rand(-50,50),rand(26,40),rand(-140,-70));scene.add(pl);if(p===1){var ring=new THREE.Mesh(new THREE.TorusGeometry(7,.6,8,30),MAT(0xffffff));ring.rotation.x=1.2;pl.add(ring);}}
}
function burst3D(scene,arr,pos,color){for(var i=0;i<10;i++){var p=new THREE.Mesh(new THREE.SphereGeometry(.12,6,6),EMI(color,1));p.position.copy(pos);p.userData.v=new THREE.Vector3(rand(-3,3),rand(1,5),rand(-3,3));p.userData.life=.5;scene.add(p);arr.push(p);}}
