import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
const src=fs.readFileSync(new URL('../public/game.js',import.meta.url),'utf8');
const h=fs.readFileSync(new URL('./v625.test.mjs',import.meta.url),'utf8');
const client=Function('vm','src',h.slice(h.indexOf('function client('),h.indexOf('\nconst {run,nodes,at}=client()'))+';return client;')(vm,src);
const {run}=client();for(const [x,y,face] of [[0,1,'down'],[0,-1,'up'],[-1,0,'left'],[1,0,'right']])assert.equal(run(`face634(${x},${y})`),face);
assert.equal(run('drawDirectional634()'),false);assert(!src.includes('assets/heroes/direction634/'));
assert.equal(run('FALL_PAGE634*6'),30);assert.equal(run('BOSS_READ634'),5);assert.equal(run('WORLD_READ634'),5);
const pages=JSON.parse(run('JSON.stringify(VOID_EPILOGUE633)'));assert.equal(pages.length,8);assert(pages.every(p=>fs.existsSync(new URL('../public/'+p.bg,import.meta.url))));assert(fs.existsSync(new URL('../public/assets/audio/ending635.mp3',import.meta.url)));
assert(src.includes("audio.addEventListener('ended'"));assert(src.includes('tree62?.finale630?.won'));console.log('PASS 635: original art, direction mapping, timers, ending assets and audio-ended hook');
