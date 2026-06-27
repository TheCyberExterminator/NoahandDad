/* characters.js — Noah & Dad cartoon 3D characters (mesh primitives) */
"use strict";
function createNoahCharacter(){var g=new THREE.Group();
  var body=new THREE.Mesh(new THREE.CylinderGeometry(.34,.42,.7,12),MAT(0x2b6cff));body.position.y=.35;g.add(body);
  var badge=new THREE.Mesh(starShapeGeo(.09,.05),EMI(0xffd54a,.7));badge.position.set(.16,.5,.34);g.add(badge);
  var head=new THREE.Mesh(new THREE.SphereGeometry(.3,16,16),MAT(0xffd9b3));head.position.y=.95;g.add(head);
  var hair=new THREE.Mesh(new THREE.SphereGeometry(.31,16,12,0,Math.PI*2,0,Math.PI*0.62),MAT(0x241712));hair.position.y=1.0;g.add(hair);
  for(var sx=-.12;sx<=.12;sx+=.24){var e=new THREE.Mesh(new THREE.SphereGeometry(.05,8,8),MAT(0x2a1a12));e.position.set(sx,.97,.27);g.add(e);}
  for(var ax=-.4;ax<=.4;ax+=.8){var a=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,.5,8),MAT(0x2b6cff));a.position.set(ax,.4,.1);a.rotation.z=ax<0?.5:-.5;g.add(a);}
  return g;}
function createDadCharacter(){var g=new THREE.Group();
  var body=new THREE.Mesh(new THREE.CylinderGeometry(.4,.5,.8,12),MAT(0x16315f));body.position.y=.4;g.add(body);
  var head=new THREE.Mesh(new THREE.SphereGeometry(.33,16,16),MAT(0xf0c19a));head.position.y=1.05;g.add(head);
  var hair=new THREE.Mesh(new THREE.SphereGeometry(.34,16,12,0,Math.PI*2,0,Math.PI*0.5),MAT(0x231712));hair.position.y=1.12;g.add(hair);
  var beard=new THREE.Mesh(new THREE.SphereGeometry(.3,14,12,0,Math.PI*2,Math.PI*0.55,Math.PI*0.45),MAT(0x231712));beard.position.y=1.0;g.add(beard);
  for(var sx=-.13;sx<=.13;sx+=.26){var e=new THREE.Mesh(new THREE.SphereGeometry(.05,8,8),MAT(0x2a1c14));e.position.set(sx,1.07,.29);g.add(e);}
  for(var ax=-.46;ax<=.46;ax+=.92){var a=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.55,8),MAT(0x16315f));a.position.set(ax,.45,.08);a.rotation.z=ax<0?.5:-.5;g.add(a);}
  var hand=new THREE.Mesh(new THREE.SphereGeometry(.1,8,8),MAT(0xf0c19a));hand.position.set(.5,.78,.2);g.add(hand);
  return g;}
