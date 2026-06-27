/* car.js — StarBolt 07 built as a THREE.Group of mesh parts, with Noah & Dad inside */
"use strict";
function createStarBoltCar(carId){
  var car=carById(carId); var g=new THREE.Group(); g.userData.wheels=[];
  var paint; try{paint=new THREE.MeshPhysicalMaterial({color:car.body,metalness:.45,roughness:.2,clearcoat:1,clearcoatRoughness:.15});}catch(e){paint=MAT(car.body,{metalness:.4,roughness:.25});}
  var lower=new THREE.Mesh(new THREE.BoxGeometry(2.1,.4,3.7),MAT(0x0e1c48,{metalness:.5,roughness:.3}));lower.position.y=.5;g.add(lower);
  var body=new THREE.Mesh(new THREE.BoxGeometry(2.0,.62,3.3),paint);body.position.y=.86;g.add(body);
  var hood=new THREE.Mesh(new THREE.BoxGeometry(1.8,.4,1.0),paint);hood.position.set(0,.76,1.7);g.add(hood);
  var rear=new THREE.Mesh(new THREE.BoxGeometry(1.95,.5,.7),paint);rear.position.set(0,.8,-1.6);g.add(rear);
  for(var sx=-1.01;sx<=1.01;sx+=2.02){var p=new THREE.Mesh(new THREE.BoxGeometry(.06,.5,3.1),MAT(car.accent,{metalness:.2}));p.position.set(sx,.86,0);g.add(p);}
  var stripe=new THREE.Mesh(new THREE.BoxGeometry(.42,.05,3.3),MAT(0xe23b3b,{metalness:.2}));stripe.position.set(0,1.18,0);g.add(stripe);
  var nt=textTex("07");
  for(var d=-1.06;d<=1.06;d+=2.12){var dec=new THREE.Mesh(new THREE.PlaneGeometry(.85,.5),new THREE.MeshBasicMaterial({map:nt,transparent:true}));dec.position.set(d,.92,-.3);dec.rotation.y=d<0?Math.PI/2:-Math.PI/2;g.add(dec);}
  var glassMat; try{glassMat=new THREE.MeshPhysicalMaterial({color:0x9fd0ff,metalness:.2,roughness:.05,transparent:true,opacity:.42});}catch(e){glassMat=new THREE.MeshStandardMaterial({color:0x9fd0ff,transparent:true,opacity:.45});}
  var glass=new THREE.Mesh(new THREE.BoxGeometry(1.5,.5,.7),glassMat);glass.position.set(0,1.32,.55);glass.rotation.x=-0.28;g.add(glass);
  var gs=new THREE.Mesh(starShapeGeo(.4,.2),EMI(0xffd54a,1.0));gs.rotation.x=-Math.PI/2;gs.position.set(0,1.14,1.35);g.add(gs);
  var sp=new THREE.Mesh(new THREE.BoxGeometry(2.0,.1,.5),MAT(0x12245a));sp.position.set(0,1.5,-1.85);g.add(sp);
  for(var px=-.8;px<=.8;px+=1.6){var po=new THREE.Mesh(new THREE.BoxGeometry(.12,.4,.12),MAT(0x12245a));po.position.set(px,1.3,-1.85);g.add(po);}
  for(var hx=-.65;hx<=.65;hx+=1.3){var hl=new THREE.Mesh(new THREE.SphereGeometry(.16,12,12),EMI(0x9fe8ff,1.5));hl.position.set(hx,.82,2.05);g.add(hl);}
  for(var rx=-.7;rx<=.7;rx+=1.4){var rl=new THREE.Mesh(new THREE.BoxGeometry(.3,.16,.1),EMI(0xff3b3b,1.2));rl.position.set(rx,.9,-1.95);g.add(rl);}
  var wgeo=new THREE.CylinderGeometry(.55,.55,.5,18);
  var wpos=[[-1.05,1.2],[1.05,1.2],[-1.05,-1.3],[1.05,-1.3]];
  for(var w=0;w<4;w++){var wg=new THREE.Group();var ty=new THREE.Mesh(wgeo,MAT(0x161616,{roughness:.85}));ty.rotation.z=Math.PI/2;wg.add(ty);
    var rim=new THREE.Mesh(new THREE.TorusGeometry(.34,.08,8,16),EMI(0x4ab8ff,1.7));rim.rotation.y=Math.PI/2;wg.add(rim);
    wg.position.set(wpos[w][0],.55,wpos[w][1]);g.add(wg);g.userData.wheels.push(wg);}
  var flame=new THREE.Mesh(new THREE.ConeGeometry(.4,1.6,12),new THREE.MeshStandardMaterial({color:0xffb300,emissive:0xff7a00,emissiveIntensity:1.7,transparent:true,opacity:.9}));
  flame.rotation.x=Math.PI/2;flame.position.set(0,.7,-2.5);flame.visible=false;g.add(flame);g.userData.flame=flame;
  var noah=createNoahCharacter();noah.scale.setScalar(.78);noah.position.set(-.42,1.02,-.15);g.add(noah);
  var dad=createDadCharacter();dad.scale.setScalar(.74);dad.position.set(.46,1.06,-.55);g.add(dad);
  g.userData.noah=noah;g.userData.dad=dad;g.userData.shield=null;
  g.add(fakeShadow(1.8));
  return g;
}
