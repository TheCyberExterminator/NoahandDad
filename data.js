/* data.js — cars, levels, mode list */
"use strict";
var CARS=[
  {id:"starbolt",name:"StarBolt 07",body:0x2b6cff,accent:0xffffff,locked:false,speed:70,boost:65,handling:80},
  {id:"solar",name:"Solar Flare",body:0xff7a1e,accent:0xfff0c0,locked:true,speed:80,boost:70,handling:70},
  {id:"comet",name:"Galaxy Comet",body:0x9a5bff,accent:0xffd6ff,locked:true,speed:78,boost:85,handling:66},
  {id:"neon",name:"Neon Racer",body:0x18d6a0,accent:0xd8ffff,locked:true,speed:85,boost:75,handling:72}
];
function carById(id){for(var i=0;i<CARS.length;i++)if(CARS[i].id===id)return CARS[i];return CARS[0];}

/* Backyard Speedway level names (Race world — level 1 playable) */
var LEVELS=["First Turbo Ride","Jump the Garden Ramps","Coin Trail Sprint","Toy Cone Trouble","Dad Boost Lesson","Backyard Time Trial","Pet Rescue Rollo","Mini Platform Garden","Mud Track Madness","Boss Race: Mud Monster Truck","Secret Star Path","Backyard Gold Cup"];

/* playable modes in this version */
var MODES_PLAYABLE=["race","dash","space","garage"];
