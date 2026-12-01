import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const src=fs.readFileSync(new URL('../public/game.js',import.meta.url),'utf8');
const h=fs.readFileSync(new URL('./v625.test.mjs',import.meta.url),'utf8');
const client=Function('vm','src',h.slice(h.indexOf('function client('),h.indexOf('\nconst {run,nodes,at}=client()'))+';return client;')(vm,src);
const {run,nodes}=client();const eq=(expr,v)=>assert.equal(run(expr),v,expr);
for(const [i,face,x,y] of [[0,'down',0,1],[1,'left',-1,0],[2,'right',1,0],[3,'up',0,-1]]){
 eq(`face634(${x},${y})`,face);
 for(const type of ['moretti','l0id','l0idShadow','mollitiam']){
  eq(`directionalFrame634('${type}','${face}',2,true).row`,i);
  eq(`directionalFrame634('${type}','${face}',2,true).col`,2);
  const f=fs.readFileSync(new URL(`../public/assets/heroes/direction634/${type}.png`,import.meta.url));
  const expected=type==='mollitiam'?1280:768;assert.equal(f.readUInt32BE(16),expected);assert.equal(f.readUInt32BE(20),expected);
 }
}
run('start("moretti","japan");globalThis.drawCalls634=[];ctx.drawImage=(...args)=>drawCalls634.push(args);movingNow=true;player.face="up";player.newPose={row:3,until:elapsed+2};heroSprite(100,100,"moretti","up",2,false,1,player)');eq('drawCalls634[0][0].src.includes("direction634/moretti.png")',true);eq('drawCalls634[0][2]',576);
run('start("mollitiam","japan");movingNow=true;drawCalls634=[];ctx.drawImage=(...args)=>drawCalls634.push(args);heroSprite(100,100,"mollitiam","left",2,false,1,player)');eq('drawCalls634[0][2]',320);
run('start("abloy","japan");movingNow=true;player.abCosmicUntil=elapsed+5;player.aim=0;drawCalls634=[];ctx.drawImage=(...args)=>drawCalls634.push(args);drawAbloy61(100,100,"up",2,1,player)');eq('drawCalls634[0][2]',336);
run('start("josue","japan");movingNow=true;player.atkTime=player.attackDelay;player.aim=0;drawCalls634=[];ctx.drawImage=(...args)=>drawCalls634.push(args);heroSprite(100,100,"josue","left",2,false,1,player)');eq('drawCalls634[0][2]',112);
run('start("cross","japan");crossBlink(player,{x:0,y:-1})');eq('player.face','up');
run('restart();secretExplorer631("V01D");launchHero("kris")');eq('tree62.bossScene630.end-tree62.bossScene630.start',54);run('elapsed=tree62.bossScene630.start+FALL_PAGE634*4+.1;updateHud()');assert.match(nodes.get('bossArt630').dataset.src,/fall4/);eq('voidPaused625()',true);run('elapsed=tree62.cinematicUntil+.1;update(.01);globalThis.ex=enemies.find(e=>e.type==="voidboss_devourer");worldShift630(ex,2,1)');eq('tree62.bossScene630.end-tree62.bossScene630.start',10);assert(run('tree62.finale630.next>tree62.cinematicUntil'));
const pages=JSON.parse(run('JSON.stringify(VOID_EPILOGUE633)'));assert.equal(pages.length,11);assert(pages.every(p=>!/(loid|kris|heroes)\.webp/.test(p.bg)));assert(pages.every(p=>fs.existsSync(new URL('../public/'+p.bg,import.meta.url))));run('startVoidEpilogue633()');eq('voidEpilogue633.index',0);run('update(120)');eq('voidEpilogue633.index',0);run('advanceVoidEpilogue633()');eq('voidEpilogue633.index',1);run('finishVoidEpilogue633()');eq('voidEpilogue633',null);
console.log('PASS 634: 4 direções, recorte dos quadros, caminhada acima da pose, mira vs movimento, dash, cutscenes longas e epílogo manual sem retratos.');
