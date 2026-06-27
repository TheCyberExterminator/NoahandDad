/* ui.js — DOM UI helpers, HUD show/hide, screens, navigation (G), pause/win/lose */
"use strict";
function toast(m){var t=document.createElement("div");t.className="toast";t.textContent=m;$("#toast").appendChild(t);setTimeout(function(){t.remove();},2800);}
function vibrate(p){if(navigator.vibrate)navigator.vibrate(p);}
function bgStars(id,n){var el=$("#"+id);if(!el)return;var h="";for(var i=0;i<(n||26);i++)h+='<i style="left:'+rand(0,100)+'%;top:'+rand(0,100)+'%;animation-delay:'+rand(0,3)+'s">✦</i>';el.innerHTML=h;}
function screen(html){var s=$("#screen");s.innerHTML=html;s.style.background="transparent";s.classList.remove("hidden");}
function hideScreen(){$("#screen").classList.add("hidden");$("#screen").innerHTML="";}
function modal(html){$("#modal").innerHTML='<div class="modalcard">'+html+'</div>';$("#modal").classList.remove("hidden");}
function closeModal(){$("#modal").classList.add("hidden");$("#modal").innerHTML="";}
function confetti(){var cols=["#ff6fb5","#ffd54a","#56e1ff","#4be08a","#fff"];for(var i=0;i<60;i++){(function(){var d=document.createElement("div");d.className="confetti";d.style.background=choice(cols);d.style.left=rand(0,100)+"vw";d.style.top="-20px";document.body.appendChild(d);var dur=rand(1.2,2.4);d.animate([{transform:"translateY(0) rotate(0)"},{transform:"translateY("+(innerHeight+60)+"px) rotate("+rand(-360,360)+"deg)"}],{duration:dur*1000,easing:"ease-in"});setTimeout(function(){d.remove();},dur*1000);})();}}

function applyControls(mode){var j=$("#ctlJump"),b=$("#ctlBoost");
  if(mode==="space"){$(".ic",j).textContent="▲";$("small",j).textContent="UP";$(".ic",b).textContent="▼";$("small",b).textContent="DOWN";}
  else {$(".ic",j).textContent="⤒";$("small",j).textContent="JUMP";$(".ic",b).textContent="🚀";$("small",b).textContent="BOOST";}}
function showGameHUD(world,mission,botLabel,botIcon){
  $("#hudbar").classList.remove("hidden");$("#controls").classList.remove("hidden");$("#dadPanel").classList.remove("hidden");$("#botbar").classList.remove("hidden");
  $("#hudWorld").textContent=world;$("#hudMission").textContent=mission;$("#botLabel").textContent=botLabel;$("#botIcon").textContent=botIcon;
  var dm="";for(var i=0;i<10;i++)dm+="<i></i>";$("#dadMeter").innerHTML=dm;
  var bs="";for(var k=0;k<10;k++)bs+="<i></i>";$("#botSeg").innerHTML=bs;}
function hideGameHUD(){$("#hudbar").classList.add("hidden");$("#controls").classList.add("hidden");$("#dadPanel").classList.add("hidden");$("#botbar").classList.add("hidden");$("#speedlines").classList.remove("on");}

function winScreen(title,sub,stars,rows,onRetry,onCont){window.__retry=onRetry;window.__cont=onCont;
  var stat=rows.map(function(r){return '<div>'+r[0]+' <b>'+r[1]+'</b><div class="sub">'+r[2]+'</div></div>';}).join("");
  modal('<div class="center"><div class="h">'+title+'</div><div class="sub">'+sub+'</div>'
    +'<div class="bigstars">'+[0,1,2].map(function(i){return '<span class="'+(i<stars?'on':'off')+'">★</span>';}).join("")+'</div>'
    +'<div class="panel" style="width:100%"><div class="row" style="justify-content:space-around">'+stat+'</div></div>'
    +'<div class="row"><button class="btn green" onclick="__cont()">▶ Continue</button><button class="btn blue" onclick="__retry()">🔁 Retry</button><button class="btn ghost" onclick="G.menu()">🏠 Menu</button></div></div>');}
function loseScreen(onRetry){window.__retry=onRetry;
  modal('<div class="center"><div class="h">💪 Nice try, Noah!</div><div class="sub">Dad believes in you. Try again.</div><div class="bigstars" style="font-size:34px">🚗💨</div><div class="row"><button class="btn green" onclick="__retry()">🔁 Retry</button><button class="btn ghost" onclick="G.menu()">🏠 Menu</button></div></div>');}

function pauseGame(){
  var ph='<div class="center"><div class="h">⏸ Paused</div><button class="btn green" onclick="G.resume()">▶ Resume</button><button class="btn blue" onclick="G.restart()">🔁 Restart</button><button class="btn ghost" onclick="G.quitPlay()">🏠 Quit</button></div>';
  if(STATE==="race"||STATE==="dash"){if(!R)return;R.paused=!R.paused;if(R.paused)modal(ph);else closeModal();}
  else if(STATE==="space"){if(!S)return;S.paused=!S.paused;if(S.paused)modal(ph);else closeModal();}
}

function setScreen(name){
  closeModal();hideGameHUD();R=null;S=null;
  if(name==="garage"){createGaragePreview();setSceneRef(garageScene,garageCam,garageScene.userData.update);}
  else{if(!hubScene)createHubWorld();setSceneRef(hubScene,hubCam,hubScene.userData.update);}
  STATE=name;
  if(name==="menu")Screens.menu();else if(name==="levelSelect")Screens.levelSelect();else if(name==="garage")Screens.garage();else if(name==="settings")Screens.settings();else if(name==="parent")Screens.parent();
}

var Screens={
  menu:function(){
    var locked=[["Jump Quest","🦘"],["Toybox Arena","🎯"],["Build Mode","🧱"],["Boss Replay","👾"]];
    screen('<div class="center wrap">'
      +'<div class="title"><span class="t1">Noah &amp; Dad</span><span class="t2">Sunny Turbo Galaxy</span></div>'
      +'<div class="tag">Race, dash and fly through happy galaxy worlds</div>'
      +'<div class="menu-grid">'
      +'<button class="btn green" onclick="G.levelSelect()">🏁 Turbo Race</button>'
      +'<button class="btn blue" onclick="G.startDash()">💨 Galaxy Dash</button>'
      +'<button class="btn pink" onclick="G.startSpace()">🚀 Space Rescue</button>'
      +'<button class="btn" onclick="G.garage()">🛠 Garage</button>'
      +'<button class="btn ghost" onclick="G.settings()">⚙ Settings</button>'
      +'<button class="btn ghost" onclick="G.parent()">👪 Parent Info</button>'
      +'</div>'
      +'<div class="sub" style="margin-top:4px">More modes — coming in next version</div>'
      +'<div class="cards" style="max-width:560px">'+locked.map(function(l){return '<div class="card locked" onclick="G.soon()"><div class="soon">SOON</div><div style="font-size:30px">'+l[1]+'</div><div class="nm">'+l[0]+'</div><div class="mt">Coming Soon</div></div>';}).join("")+'</div>'
      +'<div class="sub">V2 • 3D WebGL • Offline • Child-safe • 3 playable modes</div></div>');
  },
  levelSelect:function(){
    var d=Save.data;var cards=LEVELS.map(function(nm,idx){var n=idx+1;var playable=(n===1);var st=(n===1)?(d.completedLevels["bs-1"]||0):0;
      return '<div class="card '+(playable?'':'locked')+'" onclick="'+(playable?'G.startRace()':'G.soonLevel()')+'"><div style="font-size:30px">'+(playable?'🏁':'🔒')+'</div><div class="nm">'+n+'. '+nm+'</div>'+(playable?'<div class="stars">'+("★".repeat(st)+"☆".repeat(3-st))+'</div>':'<div class="lockbadge">🔒</div>')+'</div>';}).join("");
    screen('<div class="topbar"><button class="iconbtn" onclick="G.menu()">⬅</button><div class="pill">Backyard Speedway</div><div class="spacer"></div><div class="pill">🪙 '+d.coins+'</div></div>'
      +'<div class="center wrap" style="padding-top:70px"><div class="h">Backyard Speedway</div><div class="sub">Level 1 is ready — more levels unlock as the game grows</div><div class="cards" style="max-width:560px">'+cards+'</div></div>');
  },
  garage:function(){
    var d=Save.data,sel=carById(d.selectedCar);
    var cards=CARS.map(function(x){var equipped=d.selectedCar===x.id;
      return '<div class="card '+(x.locked&&!equipped?'locked':'')+'" onclick="'+(x.locked?'G.soon()':"G.selectCar('"+x.id+"')")+'" style="'+(equipped?'outline:3px solid #ffd54a':'')+'"><div style="font-size:30px">🚗</div><div class="nm">'+x.name+'</div><div class="mt">'+(equipped?'<b style="color:#ffd54a">Equipped</b>':(x.locked?'Coming Soon':'Tap to equip'))+'</div>'+(x.locked&&!equipped?'<div class="soon">SOON</div>':'')+'</div>';}).join("");
    screen('<div class="topbar"><button class="iconbtn" onclick="G.menu()">⬅</button><div class="pill">🛠 Garage</div><div class="spacer"></div><div class="pill">🪙 '+d.coins+'</div></div>'
      +'<div class="center wrap" style="padding-top:66px">'
      +'<div class="panel" style="width:min(440px,92vw)"><b style="font-size:17px">'+sel.name+'</b>'
      +'<div class="sub">Speed</div><div class="statbar"><i style="width:'+sel.speed+'%"></i></div>'
      +'<div class="sub">Boost</div><div class="statbar"><i style="width:'+sel.boost+'%"></i></div>'
      +'<div class="sub">Handling</div><div class="statbar"><i style="width:'+sel.handling+'%"></i></div></div>'
      +'<div class="cards" style="max-width:520px">'+cards+'</div>'
      +'<div class="cards" style="max-width:520px"><div class="card" style="outline:3px solid #ffd54a"><div style="font-size:30px">🐶</div><div class="nm">Sunny</div><div class="mt"><b style="color:#ffd54a">Equipped pet</b></div></div>'
      +'<div class="card locked" onclick="G.soon()"><div class="soon">SOON</div><div style="font-size:30px">✨</div><div class="nm">Trails</div><div class="mt">Coming Soon</div></div></div></div>');
  },
  selectCar:function(id){var c=carById(id);if(c.locked){toast("Coming Soon");return;}Save.data.selectedCar=id;Save.write();if(garageScene&&garageCar){garageScene.remove(garageCar);garageCar=createStarBoltCar(id);garageCar.scale.setScalar(1.2);garageScene.add(garageCar);}Screens.garage();},
  settings:function(){var s=Save.data.settings;var sw=function(on,fn){return '<div class="switch '+(on?'on':'')+'" onclick="'+fn+'"><i></i></div>';};var objs=curScene?curScene.children.length:0;
    screen('<div class="topbar"><button class="iconbtn" onclick="G.menu()">⬅</button><div class="spacer"></div></div>'
      +'<div class="center wrap" style="padding-top:70px"><div class="h">⚙ Settings</div>'
      +'<div class="panel" style="width:min(440px,92vw)">'
      +'<div class="set"><span>🔊 Sound</span>'+sw(s.sound,"G.tog(\'sound\')")+'</div>'
      +'<div class="set"><span>😊 Easy Mode (5 ❤️)</span>'+sw(s.easy,"G.tog(\'easy\')")+'</div>'
      +'<button class="btn pink" onclick="G.confirmReset()">🗑 Reset Save</button>'
      +'<div class="debug">Renderer: WebGL ('+(renderer?"active":"-")+')<br>Engine: Three.js r'+(window.THREE?THREE.REVISION:"?")+'<br>Mode: 3D<br>Scene objects: '+objs+'</div></div></div>');
  },
  parent:function(){var objs=curScene?curScene.children.length:0;
    screen('<div class="topbar"><button class="iconbtn" onclick="G.menu()">⬅</button><div class="spacer"></div></div>'
      +'<div class="center wrap" style="padding-top:70px"><div class="h">👪 Parent Information</div>'
      +'<div class="panel" style="width:min(520px,92vw);text-align:left">'
      +'<div class="safe"><b>✔</b><div>Offline game (after first 3D engine load).</div></div>'
      +'<div class="safe"><b>✔</b><div>No ads, no tracking, no real money.</div></div>'
      +'<div class="safe"><b>✔</b><div>No chat, no online strangers, no public multiplayer.</div></div>'
      +'<div class="safe"><b>✔</b><div>Child-safe prototype. No weapons or scary content.</div></div>'
      +'<div class="debug">Renderer: WebGL · Engine: Three.js r'+(window.THREE?THREE.REVISION:"?")+' · Mode: 3D · Scene objects: '+objs+'</div>'
      +'<button class="btn green" onclick="G.menu()">Back to Menu</button></div></div>');
  }
};

var G={
  menu:function(){setScreen("menu");},
  levelSelect:function(){setScreen("levelSelect");},
  garage:function(){setScreen("garage");},
  settings:function(){setScreen("settings");},
  parent:function(){setScreen("parent");},
  selectCar:function(id){Screens.selectCar(id);},
  startRace:function(){startRaceLevel({});},
  startDash:function(){startRaceLevel({dash:true});},
  startSpace:function(){startSpace();},
  go:function(mode){if(mode==="dash")startRaceLevel({dash:true});else if(mode==="space")startSpace();else startRaceLevel({});},
  restart:function(){closeModal();if(STATE==="space")startSpace();else startRaceLevel({dash:STATE==="dash"});},
  resume:function(){if(R)R.paused=false;if(S)S.paused=false;closeModal();},
  quitPlay:function(){closeModal();R=null;S=null;if(STATE==="race")setScreen("levelSelect");else setScreen("menu");},
  soon:function(){toast("🔒 Coming in the next version");},
  soonLevel:function(){toast("🔒 Finish Level 1 — more levels coming soon");},
  tog:function(k){var s=Save.data.settings;s[k]=!s[k];Save.write();Screens.settings();},
  confirmReset:function(){modal('<div class="center"><div class="h">Reset save?</div><div class="sub">All progress cleared. Cannot be undone.</div><div class="row"><button class="btn pink" onclick="G.doReset()">Yes, reset</button><button class="btn ghost" onclick="G.closeModal()">Cancel</button></div></div>');},
  doReset:function(){Save.reset();closeModal();toast("Save reset");setScreen("menu");},
  closeModal:function(){closeModal();}
};
window.G=G;
