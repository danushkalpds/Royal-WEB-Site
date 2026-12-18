/* ====== SETTINGS: edit these ====== */
const CFG={
  name:"Rayal Walking Woods (Pvt) Ltd",
  wa:"94771284760",                       // WhatsApp number (no + or spaces)
  delivery:0, freeOver:0,                 // delivery charge (Rs); 0 = free delivery
  wsMin:12,                               // pieces per design for wholesale price
  bank:"Bank: [ADD BANK] · Branch: Warakapola · Account name: Rayal Walking Woods (Pvt) Ltd · Account no: [ADD ACCOUNT NO]"
};
const COLORS={natural:{n:"Natural",c:"#b98a55"},mahogany:{n:"Mahogany Brown",c:"#7b3f26"},ebony:{n:"Ebony Black",c:"#33261b"}};
/* r = retail price, w = wholesale price (per piece, at wsMin or more) */
const SK=(id,n,d,img)=>({id,t:"stick",n,d,r:1250,w:950,was:1800,img});
const PJ=(id,n,d,r,w)=>({id,t:"pooja",n,d,r,w});
const P=[
 SK("derby","Derby Handle","Our classic handle, shaped to sit comfortably in the hand.","images/stick-handle.jpg"),
 SK("crook","Classic Crook","The traditional curved handle. Hooks over an arm or chair."),
 SK("knob","Round Knob","A smooth round top that sits in the palm."),
 SK("t","T-Grip","A flat cross handle that spreads weight across the hand."),
 SK("slant","Slant Grip","An angled handle that keeps the wrist straight."),
 SK("ring","Ring Top","A loop handle you can hang up or hold with two fingers."),
 PJ("tray","Pooja Flower Tray","Footed wooden tray for flowers and offerings.",2500,1900),
 PJ("table","Pooja Table","Two-level wooden table for the home shrine.",14500,11500),
 PJ("lamp","Oil Lamp Stand","Tall wooden stand with a lamp bowl on top.",4800,3800),
 PJ("incense","Incense Holder","Long wooden holder for incense sticks.",950,700),
 PJ("pedestal","Statue Pedestal","Tiered wooden stand for a Buddha statue.",6500,5000),
 PJ("shrine","Mini Wall Shrine","Small wooden shrine with an arched opening.",9800,7800),
 PJ("bowls","Offering Bowl Set","Set of three wooden bowls for offerings.",2200,1700),
 PJ("bell","Bell Stand","Wooden frame with a hanging pooja bell.",3600,2800),
 PJ("vase","Flower Vase Stand","Turned wooden vase stand for fresh flowers.",2900,2200),
 PJ("rest","Book Rest","Folding wooden rest for books and prayer texts.",1800,1400)
];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rs=n=>"Rs. "+n.toLocaleString("en-LK");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const load=k=>{try{return JSON.parse(localStorage.getItem(k))||[]}catch(e){return[]}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};

const shade=(h,f)=>{const n=parseInt(h.slice(1),16),m=f<0?0:255,k=Math.abs(f);return"#"+[n>>16,n>>8&255,n&255].map(v=>Math.round(v+(m-v)*k).toString(16).padStart(2,"0")).join("")};
let uid=0;
function stick(id,c){
 const k="g"+(++uid),s=`stroke="url(#${k})" stroke-linecap="round" fill="none"`;
 const h={derby:`<path d="M34 66V56C34 44 42 40 54 40H68" ${s} stroke-width="9"/>`,
  crook:`<path d="M34 70V52a20 20 0 0 1 40 0" ${s} stroke-width="8"/>`,
  knob:`<circle cx="34" cy="46" r="14" fill="url(#${k})"/>`,
  t:`<path d="M10 56H58" ${s} stroke-width="10"/>`,
  slant:`<path d="M34 72L70 46" ${s} stroke-width="9"/>`,
  ring:`<circle cx="34" cy="46" r="13" ${s} stroke-width="7"/>`}[id];
 return `<svg viewBox="0 0 84 320" role="img" aria-label="${id} handle walking stick"><defs><linearGradient id="${k}" gradientUnits="userSpaceOnUse" x1="0" x2="84"><stop offset="0" stop-color="${shade(c,-.5)}"/><stop offset=".38" stop-color="${shade(c,.28)}"/><stop offset=".62" stop-color="${c}"/><stop offset="1" stop-color="${shade(c,-.55)}"/></linearGradient></defs><ellipse cx="34" cy="312" rx="17" ry="3" fill="#000" fill-opacity=".4"/><path d="M34 58V298" ${s} stroke-width="8"/>${h}<path d="M32 92V282M36 130V250" stroke="#000" stroke-opacity=".14" stroke-width=".8"/><path d="M31 96V290" stroke="#fff" stroke-opacity=".2" stroke-width="1.5"/><rect x="29" y="80" width="10" height="5" rx="2" fill="#d9a62e"/><path d="M30 296h8l2 14H28z" fill="#16110d"/></svg>`;
}
function pooja(id){
 const c="#c8924f",d="#7b4a28",g="#d9a62e";
 const a={tray:`<ellipse cx="100" cy="120" rx="80" ry="22" fill="${c}"/><ellipse cx="100" cy="114" rx="66" ry="14" fill="#fff" fill-opacity=".2"/><rect x="62" y="138" width="10" height="28" fill="${d}"/><rect x="128" y="138" width="10" height="28" fill="${d}"/><circle cx="80" cy="108" r="9" fill="#e48fa0"/><circle cx="104" cy="104" r="9" fill="#f3d36b"/><circle cx="126" cy="109" r="9" fill="#fff"/>`,
 table:`<rect x="30" y="70" width="140" height="14" rx="2" fill="${c}"/><rect x="40" y="84" width="10" height="90" fill="${d}"/><rect x="150" y="84" width="10" height="90" fill="${d}"/><rect x="50" y="130" width="100" height="8" fill="${c}"/>`,
 lamp:`<ellipse cx="100" cy="170" rx="38" ry="8" fill="${d}"/><rect x="95" y="80" width="10" height="90" fill="${c}"/><path d="M60 78Q100 110 140 78Z" fill="${d}"/><path d="M100 32q14 20 0 36q-14-16 0-36" fill="#ffae42"/>`,
 incense:`<rect x="30" y="130" width="140" height="26" rx="4" fill="${c}"/><path d="M60 130L48 60M100 130V50M140 130l12-70" stroke="#e8d9c0" stroke-width="3"/>`,
 pedestal:`<rect x="55" y="50" width="90" height="14" rx="3" fill="${c}"/><rect x="68" y="64" width="64" height="56" fill="${d}"/><rect x="48" y="120" width="104" height="18" rx="3" fill="${c}"/><rect x="40" y="138" width="120" height="14" rx="3" fill="${d}"/>`,
 shrine:`<path d="M35 74L100 30l65 44z" fill="${d}"/><rect x="45" y="74" width="110" height="88" fill="${c}"/><path d="M78 162v-52a22 22 0 0 1 44 0v52z" fill="#1c120a"/><circle cx="100" cy="146" r="6" fill="#ffae42"/>`,
 bowls:`<path d="M10 96h56q-4 40-28 40t-28-40z" fill="${c}"/><path d="M72 96h56q-4 40-28 40t-28-40z" fill="${d}"/><path d="M134 96h56q-4 40-28 40t-28-40z" fill="${c}"/>`,
 bell:`<path d="M48 172V48h104v124" stroke="${d}" stroke-width="9" fill="none"/><path d="M86 82h28q3 30 13 42H73q10-12 13-42z" fill="${g}"/><circle cx="100" cy="130" r="5" fill="${g}"/><path d="M100 52v30" stroke="${c}" stroke-width="3"/>`,
 vase:`<path d="M78 100h44q10 40-4 72H82q-14-32-4-72z" fill="${c}"/><rect x="72" y="94" width="56" height="10" rx="3" fill="${d}"/><path d="M92 94L78 40M108 94l14-54M100 94V30" stroke="#3f9b5f" stroke-width="3"/><circle cx="78" cy="38" r="9" fill="#e48fa0"/><circle cx="122" cy="38" r="9" fill="#f3d36b"/><circle cx="100" cy="28" r="9" fill="#fff"/>`,
 rest:`<rect x="40" y="40" width="120" height="14" rx="3" fill="${c}"/><path d="M58 54L140 170M142 54L60 170" stroke="${d}" stroke-width="11" stroke-linecap="round"/><rect x="62" y="22" width="76" height="20" rx="3" fill="#e8d9c0"/>`}[id];
 return `<svg viewBox="0 0 200 200" role="img" aria-label="${id}">${a}</svg>`;
}
const art=(p,c)=>p.img?`<img src="${p.img}" alt="${p.n} walking stick" loading="lazy">`:p.t=="stick"?stick(p.id,COLORS[c||"natural"].c):pooja(p.id);

function card(p){
 const sw=p.img?`<label class="sw">Finish <select class="csel">${Object.entries(COLORS).map(([k,v])=>`<option value="${k}">${v.n}</option>`).join("")}</select></label>`:p.t=="stick"?`<div class="sw" aria-label="Colour">Colour: ${Object.entries(COLORS).map(([k,v],i)=>`<button type="button" class="dot${i?"":" on"}" data-c="${k}" style="--c:${v.c}" title="${v.n}" aria-label="${v.n}"></button>`).join("")}<span class="cn">Natural</span></div>`:"";
 return `<article class="card" data-id="${p.id}" data-c="natural"><div class="art ${p.t=="pooja"?"p":""}">${art(p)}</div><div class="cb"><h3>${p.n}</h3><p>${p.d}</p>${sw}<div class="price">${rs(p.r)}${p.was?` <s>${rs(p.was)}</s>`:""}<small>${CFG.wsMin}+ pieces: ${rs(p.w)} each</small></div><div class="buy"><input type="number" min="1" value="1" aria-label="Quantity"><button class="btn" data-add>Add to cart</button></div></div></article>`;
}
function render(el,list){
 el.innerHTML=list.map(card).join("");
 el.onchange=e=>{const c=e.target.closest(".card");if(c&&e.target.classList.contains("csel"))c.dataset.c=e.target.value};
 el.onclick=e=>{
  const c=e.target.closest(".card");if(!c)return;const p=P.find(x=>x.id==c.dataset.id);
  const dot=e.target.closest(".dot");
  if(dot){c.dataset.c=dot.dataset.c;$$(".dot",c).forEach(d=>d.classList.toggle("on",d==dot));$(".art",c).innerHTML=art(p,dot.dataset.c);$(".cn",c).textContent=COLORS[dot.dataset.c].n}
  if(e.target.closest("[data-add]")){add(p.id,p.t=="stick"?c.dataset.c:"",Math.max(1,parseInt($("input",c).value)||1))}
 };
}
/* ---- cart ---- */
const cart=()=>load("rww_cart");
function add(id,c,q){const k=cart(),f=k.find(i=>i.id==id&&i.c==c);f?f.q+=q:k.push({id,c,q});save("rww_cart",k);count();toast("Added to cart")}
function count(){const n=cart().reduce((a,i)=>a+i.q,0);$$("#cartCount").forEach(e=>e.textContent=n)}
function toast(m){let t=$("#toast");if(!t){t=document.createElement("div");t.id="toast";t.setAttribute("role","status");document.body.append(t)}t.textContent=m;t.classList.add("show");clearTimeout(t.h);t.h=setTimeout(()=>t.classList.remove("show"),1800)}
function totals(){let sub=0;const items=cart().map(i=>{const p=P.find(x=>x.id==i.id),ws=i.q>=CFG.wsMin,u=ws?p.w:p.r;sub+=u*i.q;return{...i,p,u,ws}});const d=!items.length||sub>=CFG.freeOver?0:CFG.delivery;return{items,sub,d,total:sub+d}}
/* ---- shared layout ---- */
function chrome(){
 const pg=document.body.dataset.page,N=[["index.html","Home","home"],["shop.html","Shop","shop"],["about.html","About us","about"],["contact.html","Contact","contact"]];
 $("#hdr").outerHTML=`<header><div class="ann">Limited offer: walking sticks Rs. 1,250 (usually Rs. 1,800+) · Free delivery</div><div class="wrap"><a class="logo" href="index.html">Rayal Walking Woods<small>Heramiti &amp; pooja items · Warakapola</small></a><button id="menuBtn" aria-expanded="false">Menu</button><nav id="nav">${N.map(n=>`<a href="${n[0]}" ${pg==n[2]?'aria-current="page"':""}>${n[1]}</a>`).join("")}<a href="cart.html" ${pg=="cart"?'aria-current="page"':""}>Cart <span id="cartCount">0</span></a></nav></div></header>`;
 $("#ftr").outerHTML=`<footer><div class="wrap"><div><h3>${CFG.name}</h3><p>Makers of wooden walking sticks (Heramiti) and pooja items since 2022. Wholesale and retail.</p></div><div><h3>Visit or call</h3><p>Mirigama Road, Warakapola<br><a href="tel:+94771284760">077 128 4760</a><br><a href="tel:+94332275192">033 2275192</a></p></div><div><h3>Ordering</h3><p>Free delivery, within 7 days<br>Pay by cash on delivery, card or bank deposit</p></div><p class="c">© 2022–${new Date().getFullYear()} ${CFG.name}. All rights reserved.</p></div></footer>`;
 $("#menuBtn").onclick=e=>{const o=$("#nav").classList.toggle("open");e.target.setAttribute("aria-expanded",o)};
 count();
}
/* ---- pages ---- */
function home(){
 render($("#feat"),P.filter(p=>p.t=="stick"));
 render($("#poojaGrid"),P.filter(p=>p.t=="pooja").slice(0,4));
}
function shop(){
 const g=$("#grid"),draw=f=>render(g,P.filter(p=>f=="all"||p.t==f));draw("all");
 $$(".tabs button").forEach(b=>b.onclick=()=>{$$(".tabs button").forEach(x=>x.setAttribute("aria-pressed",x==b));draw(b.dataset.f)});
}
function cartPage(){
 const L=$("#lines");
 const fin=(i,x)=>i.p.t=="stick"?`<select data-f="${x}" aria-label="Finish">${Object.entries(COLORS).map(([k,v])=>`<option value="${k}"${k==i.c?" selected":""}>${v.n}</option>`).join("")}</select>`:"";
 function draw(){const T=totals();
  L.innerHTML=T.items.length?T.items.map((i,x)=>`<div class="line"><div class="t">${art(i.p,i.c)}</div><div><b>${i.p.n}</b><br>${fin(i,x)}<small>${rs(i.u)} each${i.ws?" (wholesale price)":""}</small><div class="qty"><button type="button" data-q="${x}" data-d="-1" aria-label="Less">−</button><input type="number" min="1" max="999" value="${i.q}" data-n="${x}" aria-label="Quantity"><button type="button" data-q="${x}" data-d="1" aria-label="More">+</button><button type="button" class="rm" data-r="${x}">Remove</button></div></div><b>${rs(i.u*i.q)}</b></div>`).join(""):`<div class="empty"><p>Your cart is empty.</p><p><a class="btn" href="shop.html">Browse the shop</a></p></div>`;
  $("#sum").innerHTML=`<div><span>Subtotal</span><span>${rs(T.sub)}</span></div><div><span>Delivery</span><span>${T.d?rs(T.d):"Free"}</span></div><div class="tot"><span>Total</span><span>${rs(T.total)}</span></div>`;
  $("#placeBtn").disabled=!T.items.length;$("#clearBtn").hidden=!T.items.length;$("#clearBtn").textContent="Clear cart";count()}
 L.onclick=e=>{const b=e.target.closest("button");if(!b)return;const k=cart(),q=b.dataset.q,r=b.dataset.r;if(q!=null){k[q].q=Math.min(999,Math.max(1,k[q].q+ +b.dataset.d))}else if(r!=null){k.splice(r,1)}else return;save("rww_cart",k);draw()};
 L.onchange=e=>{const k=cart(),t=e.target;
  if(t.dataset.n!=null){k[t.dataset.n].q=Math.min(999,Math.max(1,parseInt(t.value)||1))}
  else if(t.dataset.f!=null){const it=k[t.dataset.f];it.c=t.value;const m=k.findIndex((o,j)=>j!=t.dataset.f&&o.id==it.id&&o.c==it.c);if(m>-1){k[m].q+=it.q;k.splice(t.dataset.f,1)}}
  else return;save("rww_cart",k);draw()};
 $("#clearBtn").onclick=e=>{if(e.target.dataset.sure){save("rww_cart",[]);e.target.dataset.sure="";draw()}else{e.target.dataset.sure=1;e.target.textContent="Click again to clear the cart"}};
 $$("input[name=pay]").forEach(r=>r.onchange=()=>$$(".info").forEach(i=>i.classList.toggle("show",i.dataset.for==r.value)));
 $("#bankInfo").textContent=CFG.bank;
 $("#orderForm").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),T=totals();if(!T.items.length)return;
  const no="RWW-"+Date.now().toString().slice(-6),pay={cod:"Cash on delivery",card:"Card payment",bank:"Bank deposit"}[f.get("pay")];
  const lines=T.items.map(i=>`• ${i.p.n}${i.c?" ("+COLORS[i.c].n+")":""} × ${i.q} = ${rs(i.u*i.q)}`).join("\n");
  const msg=`New order ${no}\n${lines}\nDelivery: ${T.d?rs(T.d):"Free"}\nTotal: ${rs(T.total)}\nPayment: ${pay}\n\nName: ${f.get("name")}\nPhone: ${f.get("phone")}\nAddress: ${f.get("addr")}, ${f.get("city")}\nNotes: ${f.get("notes")||"-"}`;
  const o=load("rww_orders");o.push({no,msg,at:new Date().toISOString()});save("rww_orders",o);save("rww_cart",[]);count();
  $("#checkout").hidden=true;$("#done").hidden=false;
  $("#doneNo").textContent=no;$("#doneMsg").textContent=msg;
  $("#doneNext").textContent=f.get("pay")=="bank"?"Please deposit "+rs(T.total)+" to: "+CFG.bank+". Then send the deposit slip on WhatsApp with your order number.":f.get("pay")=="card"?"We will send you a secure card payment link on WhatsApp or by phone to complete this order.":"Pay the rider in cash when your order arrives within 7 days.";
  $("#waBtn").href="https://wa.me/"+CFG.wa+"?text="+encodeURIComponent(msg);window.scrollTo(0,0)};
 draw();
}
function contactPage(){
 $("#enq").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
  window.open("https://wa.me/"+CFG.wa+"?text="+encodeURIComponent(`Enquiry (${f.get("type")})\nName: ${f.get("name")}\nPhone: ${f.get("phone")}\n${f.get("msg")}`),"_blank")};
}
chrome();({home,shop,cart:cartPage,contact:contactPage})[document.body.dataset.page]?.();
