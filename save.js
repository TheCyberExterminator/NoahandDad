/* save.js — localStorage save system (safe load, write, reset) */
"use strict";
var SAVE_KEY="noahDadSunnyTurboGalaxySave";
var DEFAULT_SAVE={coins:0,stars:0,gems:0,completedLevels:{},bestDash:0,selectedCar:"starbolt",selectedPet:"sunny",bestScore:0,settings:{sound:true,easy:false}};
var Save={
  data:null,
  load:function(){
    try{
      var r=localStorage.getItem(SAVE_KEY);
      if(!r){this.data=JSON.parse(JSON.stringify(DEFAULT_SAVE));this.write();return;}
      var p=JSON.parse(r);
      this.data=Object.assign(JSON.parse(JSON.stringify(DEFAULT_SAVE)),p);
      this.data.settings=Object.assign(JSON.parse(JSON.stringify(DEFAULT_SAVE.settings)),p.settings||{});
      if(typeof this.data.completedLevels!=="object"||!this.data.completedLevels)this.data.completedLevels={};
    }catch(e){ this.data=JSON.parse(JSON.stringify(DEFAULT_SAVE)); this.write(); }
  },
  write:function(){ try{ localStorage.setItem(SAVE_KEY,JSON.stringify(this.data)); }catch(e){} },
  reset:function(){ this.data=JSON.parse(JSON.stringify(DEFAULT_SAVE)); this.write(); }
};
Save.load();
