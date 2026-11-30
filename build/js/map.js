function worldMap(){
const shapes=[
[[-168,68],[-150,60],[-136,58],[-130,50],[-124,43],[-117,32],[-106,29],[-98,20],[-90,15],[-83,9],[-78,9],[-80,20],[-74,25],[-80,32],[-75,39],[-67,45],[-60,52],[-56,60],[-75,66],[-95,72],[-120,72],[-145,70]],
[[-81,12],[-72,10],[-66,7],[-60,4],[-52,-2],[-47,-8],[-44,-17],[-50,-25],[-54,-34],[-62,-42],[-68,-55],[-74,-48],[-76,-35],[-79,-20]],
[[-11,36],[-9,43],[-5,49],[2,51],[8,55],[14,55],[22,60],[31,69],[44,67],[55,58],[49,47],[41,42],[34,36],[28,35],[23,40],[17,39],[13,44],[7,43],[3,40],[-2,43],[-8,40]],
[[-17,36],[-5,37],[9,36],[18,33],[27,31],[33,24],[41,12],[50,11],[48,2],[43,-12],[38,-20],[32,-29],[22,-35],[17,-34],[12,-18],[9,-4],[2,5],[-5,5],[-12,14],[-16,22]],
[[31,70],[48,67],[61,58],[71,54],[80,56],[88,53],[97,55],[106,50],[117,48],[127,42],[135,45],[142,50],[154,59],[166,62],[178,51],[169,43],[160,37],[151,32],[144,18],[132,8],[121,6],[116,-1],[106,-6],[101,2],[96,10],[88,20],[78,8],[73,18],[63,25],[55,25],[49,30],[43,37],[35,42]],
[[112,-11],[128,-10],[140,-13],[153,-18],[153,-28],[145,-39],[132,-43],[119,-35],[114,-25]]
];
const xy=(lon,lat)=>`${6+(lon+180)*.965},${5+(74-lat)*.91}`;
let out=`<svg viewBox="0 0 360 140" xmlns="http://www.w3.org/2000/svg" aria-label="World map with numbered story locations"><rect width="360" height="140" fill="#e9e3d6"/>`;
for(let lon=-120;lon<=120;lon+=60){const x=6+(lon+180)*.965;out+=`<path d="M${x} 5V135" stroke="#d4cbbb" stroke-width=".5"/>`;}
for(let lat=-40;lat<=60;lat+=20){const y=5+(74-lat)*.91;out+=`<path d="M6 ${y}H353" stroke="#d4cbbb" stroke-width=".5"/>`;}
for(const pts of shapes)out+=`<polygon points="${pts.map(([x,y])=>xy(x,y)).join(" ")}" fill="#c6d3ca" stroke="#536b71" stroke-width="1"/>`;
for(const s of stories){
 const x=6+(s.lon+180)*.965,y=5+(74-s.lat)*.91,c=regions[s.region]||"#596b7b";
 const same=stories.filter(t=>t.lat===s.lat&&t.lon===s.lon);
 const index=same.findIndex(t=>t.n===s.n),angle=2*Math.PI*index/same.length;
 const radius=same.length>1?7:0,px=x+Math.cos(angle)*radius,py=y+Math.sin(angle)*radius;
 if(radius)out+=`<path d="M${x} ${y}L${px} ${py}" stroke="#536b71" stroke-width=".8"/>`;
 out+=`<circle cx="${px}" cy="${py}" r="5.2" fill="${c}" stroke="#fff" stroke-width="1"/><text x="${px}" y="${py+1.8}" text-anchor="middle" fill="#fff" font-family="Arial" font-size="5.2" font-weight="700">${s.n}</text>`;
}
out+=`</svg>`;
return out;
}
