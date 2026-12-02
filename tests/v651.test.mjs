import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {createJourneyRuntime622} from '../public/journey-runtime622.mjs';
const runtime=createJourneyRuntime622();
for(const type of ['loid','kris','cross','eve','kali','mollitiam','moretti','l0id','josue','mimic']){
 const actor=runtime.createPlayer(type);Object.assign(actor,{x:100,y:100,aim:0});
 const result=runtime.storyBasic(actor,[{x:120,y:100,hp:100,maxHp:100,radius:6,type:'storyEnemy'},{x:80,y:100,hp:100,maxHp:100,radius:6,type:'storyEnemy'}],1);
 if(type==='kali')assert.equal(result.projectiles.length,1);else {assert.equal(result.hits.length,1,type);assert.equal(result.hits[0].id,0,type);}
}
const nodes=new Map(),storage=new Map(),noop=()=>{};
const ctx=new Proxy({}, {get:(o,k)=>o[k]??(k==='measureText'?()=>({width:40}):noop)});
function node(id=''){if(id&&nodes.has(id))return nodes.get(id);const n={id,hidden:false,dataset:{},style:{},clientWidth:1280,clientHeight:720,width:400,height:260,children:[],classList:{toggle:noop,add:noop,remove:noop,contains:()=>false},setAttribute:noop,removeAttribute:noop,addEventListener:noop,getContext:()=>ctx,querySelector:()=>node(),querySelectorAll:()=>[],append(...v){this.children.push(...v)},appendChild(v){this.children.push(v)},after:noop,focus:noop};if(id)nodes.set(id,n);return n;}
const sandbox={createJourneyRuntime622,document:{getElementById:node,createElement:()=>node()},window:{addEventListener:noop,devicePixelRatio:1},Image:class {complete=false;naturalWidth=0;addEventListener(){}},Audio:class{play(){return Promise.resolve()}pause(){}},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},performance:{now:()=>0},requestAnimationFrame:()=>1,console};
vm.createContext(sandbox);let source=fs.readFileSync(new URL('../public/story650.js',import.meta.url),'utf8').replace(/^import[^\n]*\n/,'');const i=source.lastIndexOf('})();');source=source.slice(0,i)+`\nwindow.test={start,enter,attack,buy651,openArsenal651,closeArsenal651,inventory651,spread651,update,draw,state:()=>({p,actorsNPC,foes,quest,japan640,paused,attackCd,form,bolts,actor651,target651}),setGold:g=>japan640.gold=g,setCombat:(id,targets)=>{form=id;foes=targets;attackCd=0;dialogUntil=0;},setPlayer:(x,y,face)=>Object.assign(p,{x,y,face})};\n`+source.slice(i);vm.runInContext(source,sandbox);
const t=sandbox.window.test;t.start('loid');assert.equal(t.state().quest.stage,'meet');assert(t.state().actorsNPC.length>5);
const stationary=t.state().actorsNPC.filter(n=>!n.id.startsWith('resident641_')&&!n.id.startsWith('villager'));let closest=Infinity;for(const [i,n] of stationary.entries())for(const o of stationary.slice(i+1))closest=Math.min(closest,Math.hypot(n.x-o.x,n.y-o.y));assert(closest>=29.9,`stationary gap ${closest}`);
t.enter('house3',90,99);assert(!nodes.get('weaponShop651').hidden);assert.equal(nodes.get('weaponList651').children.length,4);t.setGold(100);assert(t.buy651('katana'));assert(t.buy651('katana'));assert.equal(t.state().japan640.gold,82);assert.equal(t.inventory651().equipped,'katana');assert(t.buy651('axe'));assert.equal(t.state().japan640.gold,50);assert(!t.buy651('doubleaxe'));assert.equal(t.inventory651().equipped,'axe');t.closeArsenal651();assert(!t.state().paused);
t.enter('city1',190,123);t.setPlayer(190,123,'left');t.setCombat('loid',[{x:197,y:123,hp:100,max:100,r:1.8,kind:'oni',cd:5,face:'down'},{x:183,y:123,hp:100,max:100,r:1.8,kind:'oni',cd:5,face:'down'}]);t.attack();assert(t.state().foes[0].hp<100);assert.equal(t.state().foes[1].hp,100);t.update(.02);t.draw();
t.start('loid');assert.equal(t.inventory651().equipped,'axe');assert.equal(t.state().japan640.gold,50);assert.equal(t.state().quest.stage,'meet');
console.log('PASS 651: original attacks for 10 heroes, spacing, shop, purchase/equip/no duplicate charge, save, aim, story update/draw in simulated DOM.');
