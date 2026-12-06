import test from 'node:test';
import assert from 'node:assert/strict';
import {scenePresets, sceneLevel} from '../src/dynamic-scenes.js';
import {normalizeSettings} from '../src/settings.js';
globalThis.indexedDB={open:()=>({})};
const {AudioEngine}=await import('../src/engine.js');

test('forest storm builds rain as birds retreat, then returns to the opening levels',()=>{
 const scene=scenePresets(false)[0];
 const [rain,wind,birds]=Object.keys(scene.mix);
 assert.ok(sceneLevel(scene,rain,80,1)>sceneLevel(scene,rain,0,1));
 assert.ok(sceneLevel(scene,birds,80,1)<sceneLevel(scene,birds,0,1));
 assert.notEqual(sceneLevel(scene,wind,65,1),sceneLevel(scene,wind,0,1));
 for(const id of [rain,wind,birds])assert.equal(sceneLevel(scene,id,scene.duration,1),sceneLevel(scene,id,0,1));
});

test('storm events are intermittent, vary by seed, and track levels never exceed the slider',()=>{
 const scene=scenePresets(false)[0];
 const points=seed=>Array.from({length:scene.duration*2},(_,i)=>sceneLevel(scene,scene.burst,i/2,seed));
 assert.ok(points(12).some(v=>v>.6));assert.ok(points(12).filter(v=>v===0).length>scene.duration);
 assert.notDeepEqual(points(12),points(13));
 for(const id of Object.keys(scene.mix))for(let t=0;t<scene.duration*2;t+=.25){
  const v=sceneLevel(scene,id,t,12);assert.ok(v>=0&&v<=1);
 }
});

test('only built-in scene IDs survive preference loading',()=>{
 assert.equal(normalizeSettings({sceneId:'forest-storm'}).sceneId,'forest-storm');
 assert.equal(normalizeSettings({sceneId:'unknown'}).sceneId,null);
 assert.equal(normalizeSettings({}).sceneId,null);
});

test('removing the last track ends scene automation before the next manual track',()=>{
 const engine=new AudioEngine();
 engine.scene={definition:scenePresets(false)[0]};
 engine.tracks.set('blanket-rain',{volume:.4});
 engine.remove('blanket-rain');
 assert.equal(engine.scene,null);
});

test('PCM cache retains the playback buffer and releases the processed channel arrays',async()=>{
 const engine=new AudioEngine();
 const pcm=new Float32Array([.2,.1]);
 engine.init=()=>{};
 engine.ctx={sampleRate:48000,createBuffer:()=>({
   numberOfChannels:1,length:2,copyToChannel(channel){assert.equal(channel,pcm);}
 })};
 engine.process=async()=>({channels:[pcm],rate:48000,duration:2/48000});
 const result=await engine.load({id:'white-noise',generated:true});
 assert.equal(result.details.channels,1);
 assert.equal(result.bytes,8);
 assert.equal(engine.cache.get('white-noise').buffer,result.buffer);
 assert.equal(Object.values(result.details).includes(pcm),false);
});

test('scene gain automation survives a delayed renderer and extends without rewriting queued ramps',t=>{
 const scene=scenePresets(false)[0];
 const events=[];
 const param={
  cancelAndHoldAtTime(at){events.push(['hold',at]);},
  setValueAtTime(value,at){events.push(['set',at,value]);},
  linearRampToValueAtTime(value,at){events.push(['ramp',at,value]);}
 };
 const engine=new AudioEngine();
 engine.ctx={currentTime:1.25};
 engine.playing=true;
 engine.scene={definition:scene,start:1.25,seed:42};
 engine.tracks.set(Object.keys(scene.curves)[0],{envelope:{gain:param}});
 t.after(()=>clearTimeout(engine.sceneTimer));

 engine.scheduleScene();
 const queuedThrough=events.at(-1)[1];
 assert.ok(queuedThrough>=engine.ctx.currentTime+60);
 assert.equal(events[0][0],'set');

 // The UI can be unresponsive for many seconds while native audio continues.
 const previousCount=events.length;
 engine.ctx.currentTime+=44;
 engine.scheduleScene();
 assert.equal(events[previousCount][0],'ramp');
 assert.equal(events[previousCount][1],queuedThrough+1);
 assert.ok(events.at(-1)[1]>=engine.ctx.currentTime+60);

 // If even the native queue runs out, bridge from its last held value.
 const [,lastTime,lastLevel]=events.at(-1);
 engine.ctx.currentTime=lastTime+4;
 engine.scheduleScene();
 const anchor=events.find(([type,at])=>type==='set'&&at===engine.ctx.currentTime);
 assert.ok(anchor);
 assert.equal(anchor[2],lastLevel);
});

test('updating a remembered dynamic scene preserves its edited levels and other tracks',async()=>{
 const {restoreSceneMix}=await import('../src/dynamic-scenes.js');
 const mix={'blanket-wind':.61,'wav-waves':.35,'bsb-1047':.7,'custom-rain':.17};
 assert.deepEqual(restoreSceneMix('tidal-shore',mix,false),
  {'bsb-0908':.61,'blanket-waves':.35,'bsb-1047':.7,'custom-rain':.17});
 assert.deepEqual(restoreSceneMix('reading-rain',{'rain-on-window':.22,'light-rain':.4},true),
  {'rain-on-car-roof':.22,'light-rain':.4});
 assert.deepEqual(restoreSceneMix(null,mix,false),mix);
 assert.deepEqual(restoreSceneMix('reading-rain',{'blanket-rain':0},false),{'blanket-rain':0});
});
