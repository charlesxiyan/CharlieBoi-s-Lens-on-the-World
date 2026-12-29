(() => {
"use strict";
const seq = (n,f) => Array.from({length:n},(_,i)=>f(i));
const sum = a => a.reduce((x,y)=>x+y,0);
const fmt = x => Number(x.toFixed(3)).toString();
const normal = () => Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(2*Math.PI*Math.random());
function fit(x,y,w=x.map(()=>1)){
  const avg = a => sum(a.map((v,i)=>v*w[i]))/sum(w);
  const mx=avg(x), my=avg(y);
  const xx=sum(x.map((v,i)=>w[i]*(v-mx)**2));
  const b=sum(x.map((v,i)=>w[i]*(v-mx)*(y[i]-my)))/xx;
  const a=my-b*mx, predict=v=>a+b*v;
  const rss=sum(x.map((v,i)=>(y[i]-predict(v))**2));
  const tss=sum(y.map(v=>(v-my)**2));
  return {a,b,xx,predict,rss,tss,r2:tss ? fmt(1-rss/tss) : "undefined (constant response)"};
}
// Student density at zero follows c(v+2) = c(v) (v+1)/sqrt(v(v+2)).
function student(v){
  let c=v%2 ? 1/Math.PI : 1/Math.sqrt(8);
  for(let i=v%2?1:2;i<v;i+=2)c*=(i+1)/Math.sqrt(i*(i+2));
  return x=>c*(1+x*x/v)**(-(v+1)/2);
}
function critical(v){
  const pdf=student(v);
  let lo=0,hi=6;
  for(let j=0;j<28;j++){
    const mid=(lo+hi)/2,h=mid/160;
    let area=pdf(0)+pdf(mid);
    for(let i=1;i<160;i++)area+=(i%2?4:2)*pdf(i*h);
    if(area*h/3<.475)lo=mid;
    else hi=mid;
  }
  return (lo+hi)/2;
}
const A="var(--lr-a)",B="var(--lr-b)",C="var(--lr-c)",ink="currentColor";
const line=(x,y,u,v,color=ink,dash="",width=2)=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash}"/>`;
const dot=(x,y,color=ink,r=3)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
const label=(x,y,t,anchor="middle")=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="currentColor">${t}</text>`;
const box=(x,y,w,h,c,opacity=.14)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" stroke="${c}" fill="${c}" fill-opacity="${opacity}"/>`;
const path=(pts,c,dash="")=>`<polyline points="${pts.join(" ")}" stroke="${c}" fill="none" stroke-width="2.6" stroke-dasharray="${dash}"/>`;
function plot(l,r,b,t,xname,yname){
  const X=x=>54+402*(x-l)/(r-l),Y=y=>222-188*(y-b)/(t-b);
  let svg=label(54,19,yname,"start")+label(255,265,xname);
  for(let i=0;i<=4;i++){
    const x=l+i*(r-l)/4,y=b+i*(t-b)/4;
    svg+=line(54,Y(y),456,Y(y),ink,"2 6",.65)+label(46,Y(y)+5,+y.toFixed(2),"end")+label(X(x),244,+x.toFixed(2));
  }
  svg+=line(54,34,54,222)+line(54,222,456,222);
  const curve=(fn,c,dash)=>path(seq(161,i=>{const x=l+i*(r-l)/160;return [X(x),Y(fn(x))]}),c,dash);
  return {X,Y,svg,curve};
}
const specs={
 population:["Population and fitted lines","Resample"],
 error:["Error and residual",["Observation",1,16,1,6]],
 spread:["Predictor dispersion",["X scale",.25,2,.05,1]],
 student:["Normal and Student t",["Degrees of freedom",1,60,1,4]],
 sums:["Partitioning variation",["Noise",0,3,.1,1]],
 fit:["Explained variation",["Noise",0,3,.1,1],["Response","Linear","Constant"]],
 interval:["95% pointwise intervals",["Sample size",5,100,1,20],["Noise scale σ",.2,2,.1,1],["X₀",-3,3,.1,1]],
 projection:["Orthogonal projection",["Residual length",0,3,.1,2]],
 bias:["Omitted variable bias",["β₂",-3,3,.1,1.5],["Correlation ρ",-1,1,.01,.6]],
 fwl:["Frisch–Waugh–Lovell in three steps"],
 vif:["Variance inflation",["Absolute correlation",0,.97,.01,.85]],
 fan:["Changing error variance",["Spread","Constant","Fan-shaped"]],
 weights:["Downweighting the last point",["Last weight",.01,1,.01,.15]],
 covariance:["Covariance assumptions"],
 ridge:["Ridge risk",["Eigenvalue d","0.5","2","5"],["Penalty λ",0,10,.05,.25]],
 geometry:["Constrained least squares",["Constraint","Ridge","Lasso"]],
 acf:["AR(1) autocorrelation",["Correlation ρ",-.95,.95,.05,-.65]],
 walks:["Independent Gaussian walks","Resimulate"],
 panel:["A panel of returns",["Regression","Time series","Cross section"],["Index",1,5,1,3]],
 neutral:["Factor neutralization",["Risk component",0,5,.1,3]],
 timeline:["Chronological validation",["Gap policy","No gaps","Purge","Purge and embargo"]]
};
function draw(id,v,noise){
 const [p,q,z]=v;
 let svg="",note="";
 if(["population","error","spread","fit","sums","weights","fan"].includes(id)){
   const weighted=id==="weights",fan=id==="fan",scale=id==="spread"?p:1;
   const x=weighted?seq(7,i=>i):seq(fan?72:16,i=>scale*(i-(fan?35.5:7.5))/(fan?12:2.5));
   const truth=u=>1+.8*u;
   const y=weighted?[.5,1.2,2.4,2.8,4.2,5.1,10.5]:x.map((u,i)=>
     q==="Constant"?2:truth(u)+noise[i]*(fan?(p==="Constant"?.75:.15+.25*(u+3)):["fit","sums"].includes(id)?p:1));
   const m=fit(x,y),w=weighted?fit(x,y,[1,1,1,1,1,1,p]):null;
   if(id==="sums"){
     const a=290*Math.sqrt(Math.max(0,1-m.rss/m.tss)),b=290*Math.sqrt(m.rss/m.tss);
     const k=175/Math.max(175,b);
     svg=line(65,218,65+a*k,218,A)+line(65+a*k,218,65+a*k,218-b*k,B)+line(65,218,65+a*k,218-b*k,C)
       +label(210,245,"√ESS")+label(65+a*k+10,218-b*k/2,"√RSS","start")+label(50+a*k/2,195-b*k/2,"√TSS");
     note=`TSS ${fmt(m.tss)} = ESS ${fmt(m.tss-m.rss)} + RSS ${fmt(m.rss)} (rounded). The legs are orthogonal fitted and residual vectors across the whole sample. Their squared lengths add.`;
   }else{
     const L=weighted?0:id==="spread"?-6:-3,R=weighted||id==="spread"?6:3;
     const values=[...y,m.predict(L),m.predict(R),truth(L),truth(R)];
     const {X,Y,svg:axes,curve}=plot(L,R,Math.floor(Math.min(...values))-1,Math.ceil(Math.max(...values))+1,"Predictor X","Response Y");
     svg=axes+curve(m.predict,A)+x.map((u,i)=>dot(X(u),Y(y[i]),ink,fan?2.3:3.5)).join("");
     note=`Solid OLS line · intercept ${fmt(m.a)}, slope ${fmt(m.b)}. `;
     if(weighted){
       svg+=curve(w.predict,B,"6 4");
       note+=`Dashed WLS line · intercept ${fmt(w.a)}, slope ${fmt(w.b)}. The first six weights equal 1.`;
     }else if(id==="fit")note+="R² = "+m.r2;
     else{
       svg+=curve(truth,B,"7 4");
       note+="Dashed population mean = 1 + 0.8X. ";
       if(id==="error"){
         const u=x[p-1],a=X(u),b=Y(y[p-1]);
         svg+=dot(a,b,ink,5)+line(a-4,b,a-4,Y(truth(u)),B,"3 2",4)+line(a+4,b,a+4,Y(m.predict(u)),A,"",4);
         note+=`Left dashed error ${fmt(y[p-1]-truth(u))}, right solid residual ${fmt(y[p-1]-m.predict(u))}.`;
       }
       if(id==="spread")note+=`Fixed errors, σ = 1. Sxx = ${fmt(m.xx)}, slope SE = 1/√Sxx = ${fmt(1/Math.sqrt(m.xx))}.`;
       if(fan)note+="Switch the spread to compare the same standardized shocks.";
     }
   }
 }else if(id==="student"){
   const g=plot(-5,5,0,.42,"Standardized value","Density");
   svg=g.svg+g.curve(x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI),A)+g.curve(student(p),B,"6 4");
   note=`Solid normal and dashed t with ${p} degrees of freedom. At zero the t density is ${fmt(student(p)(0))}.`;
 }else if(id==="interval"){
   const xx=sum(seq(p,i=>(4*i/(p-1)-2)**2)),t=critical(p-2);
   const h=x=>1/p+x*x/xx,half=(x,j)=>t*q*Math.sqrt(h(x)+j);
   const bound=Math.ceil(3+half(3,1)),g=plot(-3,3,-bound,bound,"X₀","Response");
   svg=g.svg+g.curve(x=>x,ink);
   for(const j of [1,0]){
     for(const sign of [-1,1])svg+=g.curve(x=>x+sign*half(x,j),j?B:A,j?"6 4":"");
     svg+=line(g.X(z)+j*4,g.Y(z-half(z,j)),g.X(z)+j*4,g.Y(z+half(z,j)),j?B:A,j?"3 2":"",3);
   }
   note=`Equally spaced X on [−2, 2], fitted mean X₀, illustrative s = σ. Sxx = ${fmt(xx)}, h₀ = ${fmt(h(z))}, t* = ${fmt(t)}. Solid mean interval ${fmt(z)} ± ${fmt(half(z,0))}. Dashed prediction interval ${fmt(z)} ± ${fmt(half(z,1))}.`;
 }else if(id==="projection"||id==="neutral"){
   const risk=id==="neutral",a=risk?p:3,b=risk?2:p,x=70+a*60,y=218-b*55;
   svg=line(25,218,455,218,ink,"4 5")+line(70,218,x,y,C)+line(70,218,x,218,A,"",4)+line(x,218,x,y,B,"5 3",4)
    +dot(x,y)+label(x,y-14,risk?"a":"Y")+label((70+x)/2,244,risk?"Ha":"HY")+label(x+12,(218+y)/2,risk?"Ma":"MY","start")+label(450,206,risk?"Risk space":"Design space","end");
   if(a>.2&&b>.2)svg+=path([[x-11,218],[x-11,207],[x,207]],ink);
   note=`In orthogonal coordinates, (${a}, ${b}) = (${a}, 0) + (0, ${b}). The dot product is zero. `+(risk?"Removing the fitted exposure leaves the dashed neutral signal.":"The dashed residual is perpendicular to the design space.");
 }else if(id==="bias"||id==="vif"){
   const bias=id==="bias",f=x=>bias?2+p*x:1/(1-x*x),x=bias?q:p;
   const g=bias?plot(-1,1,-1.2,5.2,"Correlation ρ","Omitted-model slope"):plot(0,.97,0,18,"Absolute correlation","Inflation factor");
   svg=g.svg+g.curve(f,A)+g.curve(u=>bias?2:Math.sqrt(f(u)),B,"5 4")+dot(g.X(x),g.Y(f(x)),C,5);
   note=bias?`Unit predictor variances. Dashed true slope 2, bias β₂ρ = ${fmt(p*q)}, fitted population slope ${fmt(f(x))}. At ±1 the full model loses rank. These endpoints represent limits.`:
    `Solid variance multiplier ${fmt(f(x))}×. Dashed standard error multiplier ${fmt(Math.sqrt(f(x)))}×.`;
 }else if(id==="fwl"||id==="covariance"){
   const f=id==="fwl";
   const rows=f?["1   Remove X₁ from Y  →  M₁Y","2   Remove X₁ from X₂  →  M₁X₂","3   Regress M₁Y on M₁X₂  →  β̂₂"]:["GLS   ·   positive definite Ω","WLS   ·   diagonal Ω","OLS   ·   Ω = σ²I"];
   rows.forEach((s,i)=>{
     const x=f?30:15+i*32,y=f?12+89*i:12+69*i;
     svg+=box(x,y,480-2*x,f?60:245-83*i,[A,B,C][i])+label(240,y+36,s);
     if(f&&i<2)svg+=label(240,y+80,"↓");
   });
   note=f?"Both residualizations use the same controls. The final slope equals the X₂ coefficient in the full model.":"Classical efficient cases nest inside GLS. With diagonal covariance, WLS uses inverse variances. Equal variances give OLS.";
 }else if(id==="ridge"){
   const d=+p,b=x=>4*x*x/(d+x)**2,r=x=>d/(d+x)**2,m=x=>b(x)+r(x);
   const g=plot(0,10,0,4,"Penalty λ","Squared error");
   svg=g.svg+g.curve(b,B,"7 4")+g.curve(r,C,"2 4")+g.curve(m,A)+dot(g.X(q),g.Y(m(q)),A,5);
   note=`β = 2, σ² = 1. Dashed bias² ${fmt(b(q))} + dotted variance ${fmt(r(q))} = solid MSE ${fmt(m(q))}. Minimum at λ = 0.25.`;
 }else if(id==="geometry"){
   const ridge=p==="Ridge",x=ridge?2/Math.sqrt(4.25):1,y=ridge?.5/Math.sqrt(4.25):0;
   const circle=(a,b,r,c)=>`<circle cx="${a}" cy="${b}" r="${r}" stroke="${c}" stroke-width="2" fill="none"/>`;
   const distance=68*Math.hypot(2-x,.5-y);
   svg=line(38,154,450,154,ink,"2 5")+line(170,20,170,251,ink,"2 5")+label(448,175,"β₁")+label(148,26,"β₂")
    +(ridge?circle(170,154,68,A):path([[102,154],[170,86],[238,154],[170,222],[102,154]],A))
    +circle(306,120,distance,B)+circle(306,120,distance*.56,B)+dot(306,120)+label(306,108,"OLS")
    +line(306,120,170+68*x,154-68*y,ink,"4 4")+dot(170+68*x,154-68*y,C,5);
   note=`For an orthonormal design, RSS contours center on (2, 0.5). The smallest contour reaching the unit ${ridge?"L₂ circle":"L₁ diamond"} touches (${fmt(x)}, ${fmt(y)}). `+(ridge?"Ridge scales both coordinates equally.":"Lasso sets the second coefficient to zero.");
 }else if(id==="acf"){
   const g=plot(0,15,-1,1,"Lag k","Autocorrelation");
   svg=g.svg+line(54,g.Y(0),456,g.Y(0))+seq(16,i=>line(g.X(i),g.Y(0),g.X(i),g.Y(p**i),A,"",5)+dot(g.X(i),g.Y(p**i),A)).join("");
   note=`ρᵏ at lags 0 through 15. First three values are 1, ${fmt(p)}, ${fmt(p*p)}. Negative ρ alternates the signs.`;
 }else if(id==="walks"){
   const walk=j=>{let a=0;return [0,...seq(120,i=>a+=noise[j+i])]};
   const a=walk(0),b=walk(120),g=plot(0,120,Math.floor(Math.min(...a,...b))-1,Math.ceil(Math.max(...a,...b))+1,"Step","Walk level");
   const points=w=>w.map((y,i)=>[g.X(i),g.Y(y)]);
   svg=g.svg+path(points(a),A)+path(points(b),B,"5 3");
   note=`Two independent 120-step Gaussian walks from zero. Pearson R² over steps 1–120 = ${fit(a.slice(1),b.slice(1)).r2}. Shared trends can arise by chance.`;
 }else if(id==="panel"){
   const row=p==="Time series";
   for(let i=1;i<=5;i++){
     svg+=label(58,35+i*40,"Asset "+i)+label(51+i*72,32,"t"+i);
     for(let j=1;j<=5;j++){
       const active=(row?i:j)===q;
       svg+=box(19+j*72,10+i*40,64,34,active?A:ink,active?.32:.025)+label(51+j*72,33+i*40,(noise[5*i+j]).toFixed(1));
     }
   }
   note=row?`Asset ${q} across five dates. Each cell is a synthetic return in percent.`:`Date ${q} across five assets. Each cell is a synthetic return in percent.`;
 }else if(id==="timeline"){
   const purge=p!=="No gaps",emb=p==="Purge and embargo";
   ["Training","Validation","Test"].forEach((t,i)=>{
     const start=24+144*i+(emb&&i?24:0),end=168+144*i-(purge&&i<2?24:0);
     svg+=box(start,90,end-start,62,[A,B,C][i])+label((start+end)/2,126,t);
     if(i<2){
       if(purge)svg+=box(end,90,24,62,B,.35)+label(end+12,82,"P");
       if(emb)svg+=box(end+24,90,24,62,C,.35)+label(end+36,176,"E");
     }
   });
   svg+=label(240,44,"Earlier observations → Later observations")+label(240,218,"P = purge     E = embargo");
   note="P removes earlier samples whose label windows cross a split. E leaves a further gap after the boundary. Choose gaps from the label horizon and dependence structure.";
 }
 return [svg,note];
}
document.querySelectorAll(".lr-lab").forEach(el=>{
 const id=el.dataset.lab,[title,...spec]=specs[id];
 let noise=seq(240,normal);
 el.innerHTML=`<small>LINEAR REGRESSION  /  SYNTHETIC EXAMPLE</small><h3>${title}</h3><div class="lr-controls"></div><svg role="img" viewBox="0 0 480 280"></svg><p aria-live="polite"></p>`;
 const controls=el.querySelector(".lr-controls"),svg=el.querySelector("svg");
 function update(){
   const values=Array.from(controls.querySelectorAll("input,select"),c=>{
     if(c.tagName==="SELECT")return c.value;
     c.nextElementSibling.value=c.value;
     return +c.value;
   });
   const [drawing,note]=draw(id,values,noise);
   svg.innerHTML=drawing;
   svg.setAttribute("aria-label",title+". "+note);
   el.querySelector("p").textContent=note;
 }
 for(const item of spec){
   if(typeof item==="string"){
     const btn=document.createElement("button");
     btn.textContent=item;
     btn.onclick=()=>{noise=seq(240,normal);update()};
     controls.append(btn);
   }else{
     const [name,min,max,step,value]=item;
     const field=document.createElement("label");
     field.innerHTML=name+(typeof min==="number"?
       `<input type="range" min="${min}" max="${max}" step="${step}" value="${value}" aria-label="${name}"><output></output>`:
       `<select>${item.slice(1).map(s=>"<option>"+s+"</option>").join("")}</select>`);
     controls.append(field);
   }
 }
 controls.oninput=update;
 update();
});
const progress=document.querySelector(".lr-progress");
if(progress){
 const key="lr-practice:"+location.pathname;
 let saved=[];
 try{saved=JSON.parse(localStorage.getItem(key)||"[]")}catch{}
 const boxes=[];
 progress.innerHTML='<span aria-live="polite"></span> <button>Reset this set</button>';
 function refresh(){
   const ids=boxes.filter(b=>b.checked).map(b=>b.value);
   progress.firstChild.textContent=ids.length+" of "+boxes.length+" mastered";
   try{localStorage.setItem(key,JSON.stringify(ids))}catch{}
 }
 document.querySelectorAll("article details.success").forEach(d=>{
   const h=d.previousElementSibling.closest("h2")||d.previousElementSibling.previousElementSibling;
   const field=document.createElement("label");
   field.innerHTML='<input type="checkbox"> Mastered';
   const checkbox=field.firstChild;
   checkbox.value=h.id;
   checkbox.checked=saved.includes(h.id);
   checkbox.onchange=refresh;
   boxes.push(checkbox);
   d.append(field);
 });
 progress.lastChild.onclick=()=>{boxes.forEach(b=>b.checked=false);refresh()};
 refresh();
}
})();
