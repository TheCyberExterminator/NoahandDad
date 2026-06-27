/* audio.js — tiny synth sound system (offline, no audio files) */
"use strict";
var Audio={
  ctx:null,master:null,
  init:function(){ if(this.ctx)return; try{ this.ctx=new (window.AudioContext||window.webkitAudioContext)(); this.master=this.ctx.createGain(); this.master.gain.value=.5; this.master.connect(this.ctx.destination); }catch(e){} },
  resume:function(){ if(this.ctx&&this.ctx.state==="suspended")this.ctx.resume(); },
  t:function(f,d,ty,v,s){ if(!this.ctx||!Save.data.settings.sound)return; var n=this.ctx.currentTime,o=this.ctx.createOscillator(),g=this.ctx.createGain(); o.type=ty||"square"; o.frequency.setValueAtTime(f,n); if(s)o.frequency.exponentialRampToValueAtTime(Math.max(40,f+s),n+d); g.gain.setValueAtTime(.0001,n); g.gain.exponentialRampToValueAtTime(v||.4,n+.01); g.gain.exponentialRampToValueAtTime(.0001,n+d); o.connect(g); g.connect(this.master); o.start(n); o.stop(n+d+.02); },
  seq:function(a){ var self=this,i=0; a.forEach(function(n){ setTimeout(function(){ self.t(n.f,n.d||.12,n.ty||"square",n.v||.4,n.s||0); },i); i+=(n.gap||90); }); },
  click:function(){this.t(520,.06,"square",.3,120);},
  coin:function(){this.t(880,.06,"square",.28,200);},
  star:function(){this.seq([{f:660},{f:880},{f:1180,d:.18}]);},
  jump:function(){this.t(420,.12,"square",.3,260);},
  boost:function(){this.t(170,.25,"sawtooth",.4,420);},
  crash:function(){this.t(120,.25,"sawtooth",.45,-60);},
  dad:function(){this.seq([{f:300},{f:500},{f:700,d:.2}]);},
  win:function(){this.seq([{f:523},{f:659},{f:784},{f:1046,d:.3}]);},
  unlock:function(){this.seq([{f:700},{f:1000,d:.2}]);}
};
