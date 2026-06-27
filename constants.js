/* constants.js — global constants, helpers, and shared runtime state */
"use strict";
var LANE_X=[-3,0,3];
var BASE_SPEED=18, BOOST_SPEED=32, JUMP_VEL=12, GRAVITY=28, LEVEL_DIST=800, COIN_TARGET=20;
var SPAWN_Z=-115, RECYCLE_Z=16;

function $(s,e){return (e||document).querySelector(s);}
function $$(s,e){return Array.prototype.slice.call((e||document).querySelectorAll(s));}
function clamp(v,a,b){return v<a?a:v>b?b:v;}
function lerp(a,b,t){return a+(b-a)*t;}
function rand(a,b){return a+Math.random()*(b-a);}
function randi(a,b){return Math.floor(rand(a,b+1));}
function choice(a){return a[Math.floor(Math.random()*a.length)];}

/* shared runtime state (set up by other files) */
var renderer=null, clock=null, canvas=null;
var curScene=null, curCamera=null, curUpdate=null;
var hubScene=null, hubCam=null, hubPortals=null;
var garageScene=null, garageCam=null, garageCar=null;
var R=null;   // race / dash runtime
var S=null;   // space runtime
var STATE="menu";
