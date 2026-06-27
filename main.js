/* main.js — loads Three.js (global, non-module) then boots the app + runs the render loop */
"use strict";
(function loadThree(){
  if(window.THREE){App.init();return;}
  var urls=[
    "https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js",
    "https://unpkg.com/three@0.149.0/build/three.min.js",
    "https://cdn.jsdelivr.net/npm/three@0.148.0/build/three.min.js"
  ];
  var i=0;
  function next(){ if(i>=urls.length){document.getElementById("err").style.display="flex";return;}
    var s=document.createElement("script");s.src=urls[i++];
    s.onload=function(){ if(window.THREE)App.init(); else next(); };
    s.onerror=next; document.head.appendChild(s); }
  next();
})();

var App={
  init:function(){
    bgStars("loadStars",30);
    initThree();
    Input.init();
    initHubTap();
    $("#btnPause").onclick=pauseGame;
    document.addEventListener("click",function(e){if(e.target.closest(".btn,.iconbtn,.card,.ctl,.switch")){Audio.init();Audio.resume();Audio.click();}},true);
    this.loop();
    setTimeout(function(){$("#loading").classList.add("hidden");setScreen("menu");},400);
  },
  loop:function(){
    requestAnimationFrame(function(){App.loop();});
    if(!renderer)return;
    var dt=Math.min(0.05,clock.getDelta());
    if(curUpdate)curUpdate(dt);
    if(curScene&&curCamera)renderer.render(curScene,curCamera);
  }
};
