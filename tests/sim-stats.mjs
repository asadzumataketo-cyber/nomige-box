import R from '../../pkgs/node_modules/@dimforge/rapier3d-compat/dist/rapier.mjs';
import { simulate, visualQuat, topValue } from '../chin3d/src/sim.js';
await R.init();
const N=+process.argv[2]||300; let fail=0,mism=0,att=[],Ts=[],ev=[];const t0=performance.now();
for(let k=0;k<N;k++){const d=[1+k%6,1+(k*7>>1)%6,1+(k*13>>2)%6];const fl=[((k%9)-4)/4, -((k%5)+1)/5];
 const s=simulate(R,'g'+k+'p'+k,d,fl);if(!s){fail++;continue}att.push(s.attempt);Ts.push(s.T);ev.push(s.events.length);
 for(let i=0;i<3;i++)if(topValue(visualQuat(s,s.n-1,i))!==d[i])mism++;}
const st=a=>{a=[...a].sort((x,y)=>x-y);return `min ${a[0]?.toFixed?.(2)} med ${a[a.length>>1]?.toFixed?.(2)} p95 ${a[Math.floor(a.length*.95)]?.toFixed?.(2)} max ${a[a.length-1]?.toFixed?.(2)}`};
console.log({N,fail,mism,ms_per:((performance.now()-t0)/N).toFixed(1)});console.log('attempts',st(att));console.log('T',st(Ts));console.log('events',st(ev));
