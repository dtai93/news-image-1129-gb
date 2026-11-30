const esc=x=>String(x).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ordered=[...stories].sort((a,b)=>a.n-b.n);
const countBy=Object.fromEntries(Object.keys(regions).map(r=>[r,stories.filter(s=>s.region===r).length]));
document.querySelector("#masthead").innerHTML=`
<div class="kicker">THE WORLD IN ONE DAY</div><div class="story-count">40 STORIES · 7 REGIONS</div>
<h1 class="date">Sunday 29 November 2026</h1>
<p class="tagline">Spain's right wins · Witnesses report Myanmar toll near 50 · Bukele warns Haiti's gangs</p>
<div class="chips">${Object.entries(countBy).filter(([,n])=>n).map(([r,n])=>`<span class="chip" style="background:${regions[r]}">${r.toUpperCase()} ${n}</span>`).join("")}</div>
<div class="timeline-label">THE DAY IN UTC</div><div class="timeline">${timeline.map(([t,l])=>`<div class="time-item"><b>${t}</b>${l}</div>`).join("")}</div>`;
const why={1:"A hung parliament may depend on Vox; the vote resets Spain's governing balance.",2:"The toll is witness-reported; attacks struck a market and a wedding gathering.",3:"The threat concerns four missing technicians and Haiti's armed gangs."};
const briefHeads={4:"Two dead in Bangladesh clashes",5:"Karachi collapse toll hits 16",6:"Swiss voters ease arms exports",7:"11 coal miners killed in Kohlu",8:"Crete rescue exceeds 1,000",9:"Tirana protest enters day two",10:"Ukraine strikes kill 2, injure 10",11:"Pakistan confirms Saudi troop deployment",12:"France wins rugby final over South Africa",13:"Guatemala arrests ex-colonel"};
const briefDeks={4:"Two died near Padma Bridge as crude bombs detonated.",5:"AP put the toll at 16 after a construction collapse.",6:"Over 54% backed exports to 36 partner states.",7:"Police say 11 workers died in Balochistan's Kohlu district.",8:"Over 1,000 rescued offshore; hundreds more reached Crete.",9:"Police and protesters clashed for a second consecutive day.",10:"Authorities reported 2 women killed and 10 injured.",11:"Pakistan confirms troops; Houthis threaten Red Sea ports.",12:"A last-gasp try won France the Nations Championship.",13:"Authorities arrested an ex-colonel over alleged war crimes."};
document.querySelector("#leads").innerHTML=ordered.filter(s=>s.tier==="lead").map(s=>`
<article class="lead-card"><div class="lead-art">${leadArt(s)}</div>
<div class="place-line"><span class="place">${esc(s.place)}</span><span class="field">${esc(s.field.toUpperCase())}</span></div>
<h2>${esc(s.headline)}</h2><p class="dek">${esc(s.dek)}</p>
<span class="status ${s.status}">${esc(s.status)} · ${esc(s.source)}</span>
<div class="why"><b>WHY IT MATTERS</b> · ${esc(why[s.n])}</div></article>`).join("");
document.querySelector("#mains").innerHTML=`<div class="main-grid">${ordered.filter(s=>s.tier==="main").map(s=>`
<article class="main-card"><div class="mini-art">${miniArt(s)}</div>
<div class="mini-meta"><span class="place">${esc(s.place)}</span><span class="field">${esc(s.field.toUpperCase())}</span></div>
<h3>${esc(briefHeads[s.n]||s.headline)}</h3><p class="dek">${esc(briefDeks[s.n])}</p><span class="status ${s.status}">${esc(s.status)} · ${esc(s.source)}</span></article>`).join("")}</div>`;
const also=ordered.filter(s=>s.tier==="also");
const lines=also.map(s=>`<div class="also-item"><b>${String(s.n).padStart(2,"0")}</b> ${esc(s.place)} — ${esc(s.headline)}</div>`).join("");
const numbers=figures.map(([v,l])=>`<div class="num"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join("");
document.querySelector("#bottom").innerHTML=`
<div class="bottom-grid"><div><div class="section-label">ALSO ON SUNDAY 29 NOVEMBER</div><div class="also-list">${lines}</div></div>
<div><div class="section-label">THE DAY IN NUMBERS</div><div class="numbers">${numbers}</div>
<div class="section-label map-title">WHERE IT HAPPENED</div><div class="map-wrap">${worldMap()}</div>
<div class="map-caption">Numbered pins match stories · pin colours mark regions</div></div></div>
<div class="bottom-meta"><div class="datecheck"><strong>DATE CHECK</strong><p>Every story happened or was first reported on 29 Nov 2026 (any time zone). Left out (28 Nov): Taiwan and Victoria polls; Afghanistan school blast; LA-area quake; United Fidelity closure; Matildas–Colombia.</p></div>
<div class="footer">Sources: ${["France 24","AP","Reuters","Al Jazeera","The Guardian","SCMP","ABC News","WHO","Africanews"].join(" · ")}<br>Scenes are drawn illustrations, not photographs.</div></div>`;
