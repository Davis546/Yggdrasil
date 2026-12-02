import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');const src=read('public/game.js'),h=read('tests/v625.test.mjs');
const client=Function('vm','src',h.slice(h.indexOf('function client('),h.indexOf('\nconst {run,nodes,at}=client()'))+';return client;')(vm,src);
const {run,sandbox}=client();
// Load definitions without opening their DOM panels in the headless fixture.
vm.runInContext(read('public/training643.js').replace(/trainingInit643\(\);\s*$/,''),sandbox);
vm.runInContext(read('public/sino645.js').replace(/sinoInit645\(\);\s*$/,''),sandbox);
run('training643.active=true;training643.hero="loid";start("loid","training643")');assert.equal(run('enemies.length'),3);assert.equal(run('testBossMode'),true);assert.equal(run('coop.active'),false);
run('hitEnemy(enemies[0],30,false,true)');assert.equal(run('training643.hits'),1);assert.equal(run('training643.total'),30);assert.equal(run('enemies[0].hp'),run('enemies[0].maxHp'));
run('training643.active=false;start("loid","japan")');assert.equal(run('testBossMode'),false);assert(run('enemies.every(e=>!e.trainingDummy643)'));
assert(!src.includes('ranking desativado no offline'));assert(src.includes("fetch('/ranking'"));assert(src.includes("t:'resume',code:coop.room"));
for(const f of ['public/index.html','public/game.html']){const html=read(f);assert(html.includes('training643.js?v=650')&&html.includes('sino645.js?v=650'));}
assert(/story650\.js\?v=(650|651)/.test(read('public/story.html')));assert(read('public/story650.js').includes('WORLD.sun.npcs=[{id:\'amaterasu\''));
console.log('PASS 650: dummy invulnerável, dano real, isolamento do treino, ranking/reconexão e integração das páginas.');
