const DIRS=[[1,0],[-1,0],[0,1],[0,-1],[1,-1],[-1,1]],SQ=Math.sqrt(3);
function hash(x,y,s){let h=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(s,1442695041);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967295}
const smooth=t=>t*t*(3-2*t);
function noise(x,y,s){let ix=Math.floor(x),iy=Math.floor(y),fx=smooth(x-ix),fy=smooth(y-iy),a=hash(ix,iy,s),b=hash(ix+1,iy,s),c=hash(ix,iy+1,s),d=hash(ix+1,iy+1,s);return(a+(b-a)*fx)*(1-fy)+(c+(d-c)*fx)*fy}
function fractal(x,y,s){return noise(x,y,s)*.52+noise(x*2.03+19,y*2.03-7,s+31)*.28+noise(x*4.1-4,y*4.1+11,s+67)*.14+noise(x*8.2+3,y*8.2,s+101)*.06}
export function generateWorld(seedValue,radius=44){
 const seed=Number(seedValue)>>>0,tiles=[],lookup=new Map();
 for(let q=-radius;q<=radius;q++){for(let r=Math.max(-radius,-q-radius);r<=Math.min(radius,-q+radius);r++){
  const x=SQ*(q+r/2)/(SQ*radius*1.04),y=1.5*r/(1.5*radius*1.04),wx=x+(fractal(x*1.8+8,y*1.8+3,seed+901)-.5)*.2,wy=y+(fractal(x*1.8-5,y*1.8+17,seed+1201)-.5)*.2;
  const broad=fractal(wx*2.15+4,wy*2.15-2,seed+17),detail=fractal(wx*5.1-8,wy*5.1+5,seed+71),edge=Math.sqrt(x*x*1.02+y*y*.92),land=broad*.78+detail*.22-(edge>.88?(edge-.88)*1.8:0)>.465&&edge<1.015;
  const en=fractal(wx*5.7+21,wy*5.7-9,seed+303),ridge=1-Math.abs(fractal(wx*3.2-13,wy*3.2+7,seed+404)*2-1),elevation=land?Math.max(1,Math.min(6,Math.floor(1+en*3.6+(ridge>.76?1.4:0)))):0;
  const temperature=1-Math.abs(y)*.88-(elevation-2)*.105+(fractal(x*3,y*3,seed+505)-.5)*.15,moisture=fractal(wx*4.5+42,wy*4.5-22,seed+606),lakeNoise=fractal(wx*11+8,wy*11-4,seed+707);
  const t={id:"T"+q+"_"+r,q,r,x,y,land,elevation,temperature,moisture,lakeNoise,terrain:"ocean",river:false,beach:false,ownerId:null};tiles.push(t);lookup.set(q+":"+r,t);
 }}
 const around=t=>DIRS.map(([a,b])=>lookup.get((t.q+a)+":"+(t.r+b))).filter(Boolean);
 for(const t of tiles)if(t.land&&t.elevation<=3&&t.lakeNoise>.79&&t.temperature>.18&&around(t).filter(n=>n.land&&n.lakeNoise>.70).length>=3){t.land=false;t.elevation=0;t.isLake=true;t.terrain="lake"}
 for(const t of tiles){if(!t.land){if(!t.isLake)t.terrain="ocean";continue}if(t.elevation>=6)t.terrain="snow";else if(t.elevation>=5)t.terrain=t.temperature<.48?"snow":"mountain";else if(t.elevation===4)t.terrain=t.temperature<.28?"snow":"mountain";else if(t.temperature<.17)t.terrain="snow";else if(t.temperature>.61&&t.moisture<.39)t.terrain="desert";else if(t.moisture>.56)t.terrain="forest";else t.terrain="grassland"}
 for(const t of tiles)if(t.land&&t.elevation<=2&&around(t).some(n=>!n.land))t.beach=true;
 const sources=tiles.filter(t=>t.land&&t.elevation>=4).sort((a,b)=>hash(a.q,a.r,seed+808)-hash(b.q,b.r,seed+808)),riverCount=Math.min(22,Math.max(12,Math.floor(tiles.length/270)));
 for(let i=0;i<Math.min(riverCount,sources.length);i++){let t=sources[i],seen=new Set();for(let step=0;step<42&&t;step++){let k=t.q+":"+t.r;if(seen.has(k))break;seen.add(k);t.river=true;let ns=around(t),water=ns.find(n=>!n.land);if(water)break;t=ns.filter(n=>n.land&&!seen.has(n.q+":"+n.r)).sort((a,b)=>a.elevation-b.elevation||hash(a.q,a.r,seed+909)-hash(b.q,b.r,seed+909))[0]}}
 const land=tiles.filter(t=>t.land),remaining=new Set(land.map(t=>t.q+":"+t.r)),continents=[];
 while(remaining.size){let k=remaining.values().next().value,queue=[lookup.get(k)],part=[];remaining.delete(k);while(queue.length){let t=queue.pop();part.push(t);for(const n of around(t)){let nk=n.q+":"+n.r;if(n.land&&remaining.has(nk)){remaining.delete(nk);queue.push(n)}}}if(part.length>=12)continents.push(part)}
 continents.sort((a,b)=>b.length-a.length);continents.forEach((part,i)=>part.forEach(t=>t.continent=i+1));
 return{seed,radius,tiles,stats:{tileCount:tiles.length,landCount:land.length,continentCount:continents.length}};
}