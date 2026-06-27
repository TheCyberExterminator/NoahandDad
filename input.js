/* input.js — touch buttons + keyboard, with consume-on-press for one-shot actions */
"use strict";
var Input={k:{left:false,right:false,jump:false,boost:false,dad:false},lp:false,rp:false,jp:false,bp:false,dp:false,
  init:function(){var self=this;
    $$("#controls .ctl").forEach(function(b){var key=b.dataset.k;
      var on=function(e){e.preventDefault();self.k[key]=true;if(key==="left")self.lp=true;if(key==="right")self.rp=true;if(key==="jump")self.jp=true;if(key==="boost")self.bp=true;if(key==="dad")self.dp=true;Audio.resume();};
      var off=function(e){e.preventDefault();self.k[key]=false;};
      b.addEventListener("touchstart",on,{passive:false});b.addEventListener("touchend",off,{passive:false});b.addEventListener("touchcancel",off,{passive:false});
      b.addEventListener("mousedown",on);b.addEventListener("mouseup",off);b.addEventListener("mouseleave",off);});
    var map={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",Space:"jump",ArrowUp:"jump",KeyW:"jump",ShiftLeft:"boost",ShiftRight:"boost",ArrowDown:"boost",KeyS:"boost",KeyE:"dad"};
    addEventListener("keydown",function(e){if(e.code==="Escape"){pauseGame();return;}var m=map[e.code];if(m){if(!self.k[m]){if(m==="left")self.lp=true;if(m==="right")self.rp=true;if(m==="jump")self.jp=true;if(m==="boost")self.bp=true;if(m==="dad")self.dp=true;}self.k[m]=true;e.preventDefault();}});
    addEventListener("keyup",function(e){var m=map[e.code];if(m){self.k[m]=false;e.preventDefault();}});},
  consumeLeft:function(){if(this.lp){this.lp=false;return true;}return false;},
  consumeRight:function(){if(this.rp){this.rp=false;return true;}return false;},
  consumeJump:function(){if(this.jp){this.jp=false;return true;}return false;},
  consumeBoost:function(){if(this.bp){this.bp=false;return true;}return false;},
  consumeDad:function(){if(this.dp){this.dp=false;return true;}return false;},
  reset:function(){for(var k in this.k)this.k[k]=false;this.lp=this.rp=this.jp=this.bp=this.dp=false;}};
