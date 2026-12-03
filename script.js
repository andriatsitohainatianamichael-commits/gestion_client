const KEY="clienthub:clients";
const seed=[
 {id:1,n:"Sophie Martin",c:"Atelier Lumière",e:"sophie@lumiere.fr",t:"06 12 34 56 78",s:"actif",r:12400},
 {id:2,n:"Karim Benali",c:"Nova Digital",e:"karim@novadigital.com",t:"06 98 76 54 32",s:"prospect",r:0},
 {id:3,n:"Claire Dubois",c:"Maison Verte",e:"claire@maisonverte.fr",t:"07 11 22 33 44",s:"actif",r:8650},
 {id:4,n:"Lucas Petit",c:"Petit & Fils",e:"lucas@petitfils.fr",t:"06 55 44 33 22",s:"inactif",r:3200}
];
let clients;
try{clients=JSON.parse(localStorage.getItem(KEY))||seed}catch(e){clients=seed}
function save(){try{localStorage.setItem(KEY,JSON.stringify(clients))}catch(e){}}
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const eur=n=>new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR",maximumFractionDigits:0}).format(n);
const colors=["#5b5bf0","#8b5cf6","#0ea5a4","#e8590c","#d6336c","#2f9e44"];
const label={actif:"Actif",prospect:"Prospect",inactif:"Inactif"};
function render(){
  const q=$("q").value.toLowerCase(),f=$("f").value;
  const list=clients.filter(c=>(!f||c.s===f)&&(c.n+c.c+c.e).toLowerCase().includes(q));
  $("rows").innerHTML=list.map(c=>{
    const ini=c.n.split(" ").map(w=>w[0]).slice(0,2).join("").toUpperCase();
    return `<tr><td><div class="who"><div class="av" style="background:${colors[c.id%colors.length]}">${esc(ini)}</div><div><b>${esc(c.n)}</b><small>${esc(c.c)}</small></div></div></td>
    <td>${esc(c.e)}<small style="display:block;color:var(--muted)">${esc(c.t||"—")}</small></td>
    <td><span class="badge ${c.s}">${label[c.s]}</span></td><td><b>${eur(c.r)}</b></td>
    <td><button class="del" data-id="${c.id}" title="Supprimer" aria-label="Supprimer">✕</button></td></tr>`}).join("");
  $("empty").style.display=list.length?"none":"block";
  const act=clients.filter(c=>c.s==="actif").length,pro=clients.filter(c=>c.s==="prospect").length;
  $("stats").innerHTML=[["Clients au total",clients.length],["Clients actifs",act],["Prospects",pro],["Chiffre d’affaires",eur(clients.reduce((a,c)=>a+c.r,0))]]
   .map(([l,v])=>`<div class="card stat"><span>${l}</span><b>${v}</b></div>`).join("");
}
$("q").oninput=render;$("f").onchange=render;
$("add").onclick=()=>{$("form").reset();$("dlg").showModal()};
$("cancel").onclick=()=>$("dlg").close();
$("form").onsubmit=()=>{
  clients.unshift({id:Date.now(),n:$("n").value.trim(),c:$("c").value.trim(),e:$("e").value.trim(),t:$("t").value.trim(),s:$("s").value,r:+$("r").value||0});
  save();render();
};
$("rows").onclick=e=>{
  const b=e.target.closest(".del");if(!b)return;
  if(confirm("Supprimer ce client ?")){clients=clients.filter(c=>c.id!=b.dataset.id);save();render()}
};
render();
