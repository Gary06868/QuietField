const definitions = [
  {
    id:'forest-storm', name:'森林雷雨', description:'雨势渐强，鸟鸣退去，远雷偶尔掠过，随后林间重新安静。',
    duration:180,
    layers:[
      ['blanket-rain','light-rain',.72,[[0,.25],[35,.45],[80,1],[112,.79],[158,.29],[180,.25]]],
      ['bsb-0904','wind-in-trees',.30,[[0,.46],[40,.65],[65,.96],[104,.42],[139,.59],[180,.46]],['blanket-wind',null]],
      ['blanket-birds','birds',.34,[[0,.75],[30,.59],[68,.06],[109,.04],[150,1],[180,.75]]],
      ['blanket-storm','thunder',.26,null]
    ]
  },
  {
    id:'tidal-shore',name:'潮汐海岸',description:'浪声一阵阵涌近，海风在退潮时慢慢显露。',
    duration:120,
    layers:[
      ['bsb-1047','bsb-1047',.71,[[0,.47],[22,1],[48,.49],[69,.85],[100,.36],[120,.47]]],
      ['blanket-waves','waves',.52,[[0,.26],[27,.68],[51,.22],[79,1],[104,.18],[120,.26]],['wav-waves','wav-waves']],
      ['bsb-0908','wind',.22,[[0,.53],[18,.25],[49,.83],[75,.37],[103,1],[120,.53]],['blanket-wind',null]]
    ]
  },
  {
    id:'reading-rain',name:'夜雨阅读',description:'窗外雨声缓慢起伏，室内与远处的雨声交替浮现。',
    duration:150,
    layers:[
      ['blanket-rain','light-rain',.46,[[0,.45],[40,.79],[68,.53],[100,.97],[133,.62],[150,.45]]],
      ['bsb-1293','rain-on-car-roof',.56,[[0,.86],[43,.42],[72,.72],[106,.34],[150,.86]],['wav-rain-house','rain-on-window']]
    ]
  }
];

export function normalizeSceneId(id) {
  return definitions.some(scene=>scene.id===id) ? id : null;
}

export function restoreSceneMix(sceneId,mix,personal) {
  const scene=definitions.find(item=>item.id===sceneId);
  if(!scene)return mix;
  const replaced=new Map();
  for(const [publicId,personalId,,,previous] of scene.layers) {
    const oldId=previous?.[personal?1:0];
    if(oldId)replaced.set(oldId,personal?personalId:publicId);
  }
  // Only update the remembered scene. A saved ordinary mix keeps its recordings.
  return Object.fromEntries(Object.entries(mix).flatMap(([id,volume])=>{
    const replacement=replaced.get(id);
    if(!replacement)return [[id,volume]];
    return Object.hasOwn(mix,replacement)?[]:[[replacement,volume]];
  }));
}

export function scenePresets(personal) {
  return definitions.map(({layers,...scene})=>{
    const mix={}, curves={};
    let burst=null;
    for(const [publicId,personalId,volume,curve] of layers) {
      const id=personal?personalId:publicId;
      mix[id]=volume;
      if(curve)curves[id]=curve;
      else burst=id;
    }
    return {...scene,mix,curves,burst};
  });
}

function randomUnit(seed,cycle,index) {
  let hash=Math.imul(seed ^ (cycle+1),0x45d9f3b) ^ Math.imul(index+1,0x27d4eb2d);
  hash=Math.imul(hash ^ (hash>>>16),0x45d9f3b);
  return ((hash ^ (hash>>>16))>>>0)/0x100000000;
}

export function sceneLevel(scene,id,elapsed,seed) {
  const time=Math.max(0,elapsed)%scene.duration;
  if(id===scene.burst) {
    const cycle=Math.floor(Math.max(0,elapsed)/scene.duration);
    // Choose separate openings in the building and peak phases.
    for(const [index,base] of [36,77,110].entries()) {
      const start=base+randomUnit(seed,cycle,index)*13;
      const progress=(time-start)/12;
      if(progress>0&&progress<1)return Math.sin(Math.PI*progress)**2;
    }
    return 0;
  }
  const curve=scene.curves[id];
  if(!curve)return 1;
  const end=curve.findIndex(([position])=>position>time);
  const [a,v]=curve[end-1], [b,next]=curve[end];
  const x=(time-a)/(b-a);
  return v+(next-v)*x*x*(3-2*x);
}
