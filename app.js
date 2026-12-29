// Paste your Apps Script web app URL (ends with /exec) between the quotes.
const API_URL='https://script.google.com/macros/s/AKfycbwjfddFxOPdWY6SBfoKg44lu5mVj9hfIfxBckyrUWrg4JgMmhNErTo4u20dGrLVUuII/exec';
if(!window.google){const runner=(ok,fail)=>{const send=(fn,arg)=>fetch(API_URL,{method:'POST',body:JSON.stringify({fn,arg})}).then(r=>r.json()).then(r=>{if(r.error)throw new Error(r.error);if(ok)ok(r.ok)}).catch(e=>{if(fail)fail(e)});
return{withSuccessHandler:f=>runner(f,fail),withFailureHandler:f=>runner(ok,f),api:a=>send('api',a),publicStats:()=>send('publicStats'),publicGallery:()=>send('publicGallery')}};
window.google={script:{run:runner()}}};
/* ===== EDIT YOUR DETAILS HERE ===== */
const SITE={name:'Plus Tech',owner:'VIKKI KUMAR',role:'Founder',phone:'+91 80575 91702',email:'vivekrathor620@gmail.com',address:'Amroha',
about:`<p>At Plus Tech, we build simple, fast, and easy-to-use software designed specifically for clinics, nursing homes, and their pharmacies.</p>
<p>Running a healthcare facility comes with enough challenges—your software shouldn't be one of them. Whether it’s managing patient records, streamlining OPD billing, or tracking pharmacy stock, our solutions keep everything connected in one place without unnecessary complexity.</p>
<h3>Why Healthcare Providers Choose Us</h3>
<ul><li><b>Easy to Learn:</b> Clean interfaces that your staff and pharmacists can start using from day one.</li>
<li><b>All-in-One Workflow:</b> Seamless coordination between the doctor’s desk, nursing station, and pharmacy counter.</li>
<li><b>Built for Reliability:</b> Fast, dependable support so your clinic never slows down.</li></ul>`};
const FILES={Home:'./',About:'about.html',Contact:'contact.html',Login:'login.html'};
let page=document.body.dataset.page,live=null;
const card=(h,p)=>`<article class="card"><h3>${h}</h3><p>${p}</p></article>`;
const pages={
Home:()=>`<section class="hero"><h2>Run your clinic from one screen</h2><p>Patients, OPD tokens, beds, billing and pharmacy stock, with your own clinic name and logo.</p><button data-p="Contact">Request a demo</button> <button data-p="Login" class="ghost">Clinic login</button>${live===null?'':`<p><b>${live}</b> active ${live==1?'clinic':'clinics'} on ${SITE.name}</p>`}</section><div class="grid">${card('OPD and patients','Register patients, give tokens and print slips.')}${card('Beds and admissions','See who is admitted and which beds are free.')}${card('Billing','Make receipts and track pending payments.')}${card('Pharmacy','Track stock, expiry dates and medicine sales.')}</div>${photos.length?'<h2>Gallery</h2>'+figs(false):''}`,
About:()=>`<h2>About us</h2>${SITE.about}<div class="grid">${card(SITE.owner,SITE.role+', '+SITE.name+'<br><br><i>“Our goal at Plus Tech is simple: remove technical friction from clinics and pharmacies so doctors and staff can focus 100% on patient care.”</i>')}</div>`,
Contact:()=>`<h2>Contact us</h2><div class="grid">${card('Phone',`<a href="tel:${SITE.phone.replace(/ /g,'')}">${SITE.phone}</a>`)}${card('WhatsApp',`<a target="_blank" href="https://wa.me/${SITE.phone.replace(/\D/g,'')}">Message us</a>`)}${card('Email',`<a target="_blank" href="mailto:${SITE.email}">${SITE.email}</a>`)}${card('Address',SITE.address)}</div>`,
Login:()=>`<form data-f="login" class="card login"><h2>Log in</h2>${inp('cid','Clinic ID or admin ID','text','')}${inp('pw','Password','password','required autocomplete="new-password"')}<button>Log in</button></form>`};
let photos=[];
const figs=admin=>`<div class="grid gallery">${photos.map(p=>`<figure><img src="${/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(p.img)?p.img:''}" alt="${esc(p.cap)}"><figcaption>${esc(p.cap)}</figcaption>${admin?`<button data-a="delphoto" data-id="${esc(p.id)}">Delete</button>`:''}</figure>`).join('')}</div>`;
const daysLeft=due=>Math.round((new Date(due)-new Date(today()))/864e5);
const dueText=n=>n<0?`overdue by ${-n} days`:n==0?'due today':`due in ${n} days`;
function waLink(c){let p=String(c.phone).replace(/\D/g,'');if(p.length==10)p='91'+p;const t=`Hello ${c.name}, your ${SITE.name} monthly fee of ₹${c.fee} is ${c.due?dueText(daysLeft(c.due))+' (date '+c.due+')':'due'}. Please pay. Thank you. ${SITE.owner}, ${SITE.phone}`;return `https://wa.me/${p}?text=${encodeURIComponent(t)}`}
const feeNote=()=>{const s=d.set;if(!s.due||!auth.cid||tab=='Admin'||tab=='Receipt'||daysLeft(s.due)>5)return '';return `<p class="feenote" role="alert">Your monthly fee of ₹${s.fee} is ${dueText(daysLeft(s.due))}. Service stops automatically 3 days after the due date. Please contact ${SITE.name}: ${SITE.phone} <button data-t="Fee">Pay now</button></p>`};
const UPI={id:'9917617902-9@ibl',name:'VIKKI KUMAR'};
const upiLink=fee=>`upi://pay?pa=${UPI.id}&pn=${encodeURIComponent(UPI.name)}&cu=INR${+fee>0?'&am='+(+fee).toFixed(2):''}&tn=${encodeURIComponent('Plus Tech fee '+auth.cid)}`;
function showQR(){const q=$('qr');if(!q||!q.dataset)return;if(window.QRCode){q.innerHTML='';new window.QRCode(q,{text:q.dataset.link,width:220,height:220});return}
const x=document.createElement('script');x.src='https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';x.onload=showQR;document.head.appendChild(x)}
const COLL=['pat','opd','bill','adm','med','pur'];
let d={set:{name:'Plus Tech',color:'#0f6b62',logo:'',beds:10},pat:[],opd:[],bill:[],adm:[],med:[],pur:[]},tab='Dashboard',msg='',rc='',cart=[],buyer={cust:'',mob:''},auth=null,isAdmin=false,clinics=[],snap={};
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const today=()=>new Date().toLocaleDateString('en-CA');
function store(n){try{return window[n]}catch(e){return null}}
function remember(a,admin){try{store('localStorage').setItem('ptAuth',JSON.stringify(a))}catch(e){}}
function forget(){['sessionStorage','localStorage'].forEach(n=>{try{store(n).removeItem('ptAuth')}catch(e){}})}
function saved(){for(const n of ['sessionStorage','localStorage']){try{const a=JSON.parse(store(n).getItem('ptAuth'));if(a)return a}catch(e){}}return null}
function login(a){auth=a;msg='Loading...';$('main').textContent=msg;google.script.run.withSuccessHandler(r=>{remember({cid:auth.cid,pw:auth.pw},r.admin&&!auth.cid);tab='Dashboard';take(r)}).withFailureHandler(e=>{if(/Wrong|inactive/.test(e.message))forget();auth=null;msg=e.message;draw()}).api(auth)}
function call(req,ok){google.script.run.withSuccessHandler(ok).withFailureHandler(e=>{msg=e.message;draw()}).api(Object.assign({},auth,req))}
function take(r){if(r.locked){msg='';isAdmin=false;clinics=[];d={locked:true,set:Object.assign({logo:'',beds:0},r.set),pat:[],opd:[],bill:[],adm:[],med:[],pur:[]};tab='Fee';return draw()}msg='';isAdmin=r.admin;clinics=r.clinics;if(r.data){cart=[];d=r.data;snap={};COLL.forEach(n=>d[n].forEach(x=>snap[n+x.id]=JSON.stringify(x)))}else tab='Admin';draw()}
function save(){const changed={},sent={};COLL.forEach(n=>changed[n]=d[n].filter(x=>{const j=JSON.stringify(x);if(snap[n+x.id]===j)return false;sent[n+x.id]=j;return true}));
call({act:'save',set:d.set,changed},()=>{Object.assign(snap,sent)})}
const who=id=>id?esc((d.pat.find(p=>p.id==id)||{}).name||'?'):'Walk-in customer';
const pick=()=>`<select name="pid" required><option value="">Select patient</option>${d.pat.map(p=>`<option value="${p.id}">${esc(p.name)} (${esc(p.phone)})</option>`).join('')}</select>`;
const inp=(n,l,t='text',r='required')=>`<input name="${n}" type="${t}" placeholder="${l}" aria-label="${l}" ${r}>`;
const row=(a,b,btn='')=>`<div class="row"><div>${a}<small>${b}</small></div>${btn}</div>`;
const act=(a,id,l)=>`<button data-a="${a}" data-id="${id}">${l}</button>`;
const list=(h,e)=>h.join('')||`<p>${e}</p>`;
const money=n=>'₹'+(+n).toFixed(2);
function receipt(b){const l=b.lines?JSON.parse(b.lines):[],g=d.set.gstin;let tax=0;
const rows=l.map(x=>{const a=x.q*x.p,t=a-a/(1+x.g/100);tax+=t;return `<tr><td>${esc(x.n)}<br>Batch ${esc(x.b)}, exp ${esc(x.e)}${g?`<br>HSN ${esc(x.h)}, GST ${x.g}%`:''}</td><td>${x.q}</td><td>${money(x.p)}</td><td>${money(a)}</td></tr>`}).join('');
return `<p><b>${g?'Tax invoice':'Bill'}</b> no. ${esc(b.no||b.id)}<br>Date: ${b.paidOn||today()}<br>Customer: ${b.cust?esc(b.cust):who(b.pid)}</p>`+(l.length?`<table><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr>${rows}</table>`:`<p>${esc(b.item)}</p>`)+(g&&l.length?`<p>Taxable value: ${money(b.amt-tax)}<br>CGST: ${money(tax/2)}<br>SGST: ${money(tax/2)}</p>`:'')+`<h2>Total: ${money(b.amt)}</h2><p>${b.paidOn?'Paid':'Payment due'}</p>`}
function sales(){const t=today(),m={};d.bill.forEach(b=>(b.lines?JSON.parse(b.lines):[]).forEach(x=>{const r=m[x.n]||(m[x.n]={tq:0,ta:0,q:0,a:0}),a=x.q*x.p;r.q+=x.q;r.a+=a;if(b.paidOn==t){r.tq+=x.q;r.ta+=a}}));
const k=Object.keys(m);return '<h3>Medicine sales</h3>'+(k.length?`<div style="overflow-x:auto"><table class="sales"><tr><th>Item</th><th>Sold today</th><th>Today ₹</th><th>Total sold</th><th>Total ₹</th></tr>${k.map(n=>`<tr><td>${esc(n)}</td><td>${m[n].tq}</td><td>${money(m[n].ta)}</td><td>${m[n].q}</td><td>${money(m[n].a)}</td></tr>`).join('')}</table></div>`:'<p>No medicine sold yet.</p>')+'<h3>Bills</h3>'}
const MODES={clinic:'Clinic',medical:'Medical store',both:'Clinic + Medical'};
const TABS={clinic:['Dashboard','Patients','OPD','Billing','Beds','Settings'],medical:['Dashboard','Pharmacy','Purchase','Billing','Customers','Settings']};
const allowed=k=>!TABS[d.set.mode]||TABS[d.set.mode].includes(k);
const opts=m=>Object.entries(MODES).map(([k,n])=>`<option value="${k}" ${k==m?'selected':''}>${n}</option>`).join('');
const views={
Fee(){const s=d.set,l=upiLink(s.fee);return `<div class="card pay"><h2>Pay monthly fee: ₹${s.fee}</h2>${d.locked?'<p class="feenote">Your service is inactive. Pay the fee and submit the UTR number.</p>':''}${s.due?`<p>Due date: ${esc(s.due)}</p>`:''}${s.utr?`<p class="feenote">UTR ${esc(s.utr)} submitted. Waiting for approval. Log in again after some time.</p>`:`<div id="qr" data-link="${esc(l)}"></div><p>Scan with any UPI app, or</p><p><a class="paylink" href="${esc(l)}">Pay by UPI</a></p><p>Name: <b>${UPI.name}</b><br>UPI ID: <b>${UPI.id}</b></p><form data-f="utr"><input name="utr" inputmode="numeric" pattern="[0-9]{12}" maxlength="12" placeholder="12 digit UTR number" aria-label="UTR number" required><button>Submit UTR</button></form>`}</div>`},
Receipt(){return `<div class="slip">${d.set.logo?`<img src="${esc(d.set.logo)}" alt="">`:''}<h2>${esc(d.set.name)}</h2><p>${esc(d.set.address)}${d.set.phone?'<br>Mobile: '+esc(d.set.phone):''}${d.set.gstin?'<br>GSTIN: '+esc(d.set.gstin):''}${d.set.dl?'<br>Drug licence no: '+esc(d.set.dl):''}</p>${rc}</div><div class="noprint">${false?'<p>To print or save as PDF, use Export, then PDF, at the top of this page.</p>':'<button data-a="print">Print</button>'}</div>`},
Admin(){return `<form data-f="clinic">${inp('name','Clinic name')}${inp('newId','Clinic ID (for login)')}${inp('newPw','Clinic password')}${inp('fee','Monthly fee ₹','number')}<select name="mode" aria-label="Mode">${opts('clinic')}</select><button>Add client</button></form><div class="stats"><div><b>${clinics.filter(c=>c.on).length}</b>Active clinics</div><div><b>${clinics.filter(c=>!c.on).length}</b>Inactive</div><div><b>${clinics.length}</b>Total</div></div><p>Monthly fees from active clinics: ₹${clinics.filter(c=>c.on).reduce((s,c)=>s+c.fee,0)}</p>`+list(clinics.map(c=>row(esc(c.name),`ID ${esc(c.id)}, ₹${c.fee} per month, ${c.on?'active':'inactive'}`,`<span><label>Fee due date <input type="date" data-due="${esc(c.id)}" value="${esc(c.due)}"></label> <button data-a="paid" data-id="${esc(c.id)}">Paid, add 1 month</button> ${c.utr?`<b>Payment pending, UTR ${esc(c.utr)}</b> <button data-a="approve" data-id="${esc(c.id)}">Approve</button> <button data-a="reject" data-id="${esc(c.id)}">Reject</button> `:''}${c.blocked?'<b>Auto-blocked: fee not paid</b> ':''}<a target="_blank" href="${waLink(c)}">Send WhatsApp reminder</a>${c.due&&daysLeft(c.due)<=5?` <b>Fee ${dueText(daysLeft(c.due))}</b>`:''} <select data-mode="${esc(c.id)}" aria-label="Mode">${opts(c.mode)}</select> <button data-a="open" data-id="${esc(c.id)}">Open</button> <button data-a="toggle" data-id="${esc(c.id)}">${c.on?'Deactivate':'Activate'}</button></span>`)),'No clinics yet.')+`<h2>Home page gallery</h2><form data-f="photo"><input name="photo" type="file" accept="image/*" aria-label="Photo" required><input name="cap" placeholder="Caption (optional)" aria-label="Caption" maxlength="80"><button>Upload photo</button></form>`+figs(true)},
Dashboard(){if(d.set.mode=='medical'){const t=today(),sum=(a,f)=>money(a.filter(f).reduce((s,x)=>s+x.amt,0)),m=d.med||[];return `<div class="stats">${[['Sales today',sum(d.bill,b=>b.paidOn==t)],['Purchases today',sum(d.pur||[],p=>p.date==t)],['Stock items',m.filter(x=>x.qty>0).length],['Low stock',m.filter(x=>x.qty<10).length],['Expired',m.filter(x=>x.qty>0&&x.exp<t).length]].map(x=>`<div><b>${x[1]}</b>${x[0]}</div>`).join('')}</div>`}
const t=today(),paid=d.bill.filter(b=>b.paidOn==t).reduce((s,b)=>s+b.amt,0),due=d.bill.filter(b=>!b.paidOn).reduce((s,b)=>s+b.amt,0),used=d.adm.filter(a=>!a.out).length;
return `<div class="stats">${[['OPD tokens today',d.opd.filter(o=>o.date==t).length],['Free beds',d.set.beds-used],['Collected today','₹'+paid],['Amount due','₹'+due],['Total patients',d.pat.length]].map(x=>`<div><b>${x[1]}</b>${x[0]}</div>`).join('')}</div>`},
Patients(){return `<form data-f="pat">${inp('name','Patient name')}${inp('age','Age','number')}<select name="sex"><option>Male</option><option>Female</option><option>Other</option></select>${inp('phone','Mobile','tel')}<button>Add patient</button></form>`+list(d.pat.map(p=>row(esc(p.name),`${esc(p.age)} years, ${esc(p.sex)}, ${esc(p.phone)}`)).reverse(),'Add your first patient above.')},
OPD(){return `<form data-f="opd">${pick()}${inp('doc','Doctor')}${inp('note','Illness / medicines / follow-up','text','')}<button>Create token</button></form>`+list(d.opd.filter(o=>o.date==today()).map(o=>row(`Token ${o.token}: ${who(o.pid)}`,`Dr. ${esc(o.doc)}. ${esc(o.note)}`,(o.done?'Seen':act('done',o.id,'Mark as seen'))+' '+act('ro',o.id,'Print slip'))),'No tokens today.')},
Billing(){return (d.set.mode=='medical'?'':`<form data-f="bill">${pick()}${inp('item','Charge for (fee, test)')}${inp('amt','Amount ₹','number','required min="1"')}<button>Create bill</button></form>`)+sales()+list(d.bill.map(b=>row(`${b.cust?esc(b.cust):who(b.pid)}: ₹${b.amt}`,esc(b.item),(b.paidOn?'Paid '+b.paidOn:act('pay',b.id,'Mark as paid'))+' '+act('rb',b.id,'Receipt'))).reverse(),'No bills yet.')},
Beds(){return `<form data-f="adm">${pick()}${inp('bed','Bed number','number',`required min="1" max="${d.set.beds}"`)}${inp('note','Diagnosis / nursing note','text','')}<button>Admit</button></form>`+list(d.adm.map(a=>row(`Bed ${esc(a.bed)}: ${who(a.pid)}`,`Admit ${a.date}. ${esc(a.note)}`,a.out?'Discharge '+a.out:act('out',a.id,'Discharge'))).reverse(),'No patients admitted.')},
Pharmacy(){const m=d.med||=[],t=today(),soon=new Date(Date.now()+90*864e5).toLocaleDateString('en-CA');
return `<h3>New sale</h3><form data-f="checkout" id="co"><input data-c="cust" placeholder="Customer name" aria-label="Customer name" value="${esc(buyer.cust)}" required><input data-c="mob" type="tel" placeholder="Customer mobile" aria-label="Customer mobile" value="${esc(buyer.mob)}"></form><form data-f="sale"><select name="mid" required><option value="">Select medicine to sell</option>${m.filter(x=>x.qty>0&&x.exp>=t).map(x=>`<option value="${x.id}">${esc(x.name)} (${esc(x.batch)}), ${x.qty} left</option>`).join('')}</select>${inp('qty','Quantity sold','number','required min="1"')}<button>Add item</button></form><div class="card">${cart.map((x,i)=>row(esc(x.n),`${x.q} × ${money(x.p)} = ${money(x.q*x.p)}`,act('rm',i,'Remove'))).join('')||'<p>Add one or more medicines to this bill.</p>'}<p><b>Total ${money(cart.reduce((t,x)=>t+x.q*x.p,0))}</b></p><button form="co">Make bill</button></div><h3>Stock</h3>`+list(m.map(x=>row(`${esc(x.name)}, batch ${esc(x.batch)}`,`${x.qty} in stock, ₹${x.price} each, expiry ${esc(x.exp)}`,`<b>${x.exp<t?'Expired':x.exp<=soon?'Expires within 90 days':x.qty<10?'Low stock':''}</b>`)),'No medicines yet. Add stock above.')},
Customers(){const m={};d.bill.forEach(b=>{const n=b.cust||(b.pid?(d.pat.find(p=>p.id==b.pid)||{}).name:'');if(n)(m[n]=m[n]||[]).push(b)});
const gst=b=>(b.lines?JSON.parse(b.lines):[]).reduce((t,x)=>t+x.q*x.p-x.q*x.p/(1+x.g/100),0);
return Object.keys(m).map(n=>`<details class="card"><summary><b>${esc(n)}</b>: ${m[n].length} bill, total ${money(m[n].reduce((t,b)=>t+b.amt,0))}${d.set.gstin?', GST '+money(m[n].reduce((t,b)=>t+gst(b),0)):''}</summary>${m[n].slice().reverse().map(b=>row(esc(b.item),`${b.paidOn||'Payment due'}, ${money(b.amt)}${d.set.gstin&&b.lines?', GST '+money(gst(b)):''}`,act('rb',b.id,'Receipt'))).join('')}</details>`).join('')||'<p>Customers appear here after you make their first bill.</p>'},
Purchase(){return `<form data-f="med">${inp('name','Medicine name')}${inp('batch','Batch number')}<label>Expiry date${inp('exp','Expiry date','date')}</label>${inp('qty','Quantity','number','required min="1"')}${inp('price','Price per unit ₹','number','required min="0" step="0.01"')}${inp('hsn','HSN code','text','')}${inp('gst','GST % (included in price)','number','min="0" step="0.01"')}${inp('supplier','Supplier name')}${inp('invoice','Supplier invoice no.')}${inp('cost','Purchase price per unit ₹','number','required min="0" step="0.01"')}<button>Add purchase</button></form>`+list((d.pur||[]).slice().reverse().map(p=>row(`${esc(p.name)} × ${p.qty}`,`${esc(p.date)}, ${esc(p.supplier)}, invoice ${esc(p.invoice)}, ${money(p.amt)}`,act('pr',p.id,'Purchase bill'))),'No purchases yet.')},
Settings(){const s=d.set;return `<form data-f="set"><label>Clinic name<input name="name" value="${esc(s.name)}" required></label><label>Total beds<input name="beds" type="number" min="0" value="${s.beds}"></label><label>Color<input name="color" type="color" value="${esc(s.color)}"></label><label>Address<input name="address" value="${esc(s.address)}"></label><label>Mobile no.<input name="phone" type="tel" value="${esc(s.phone)}"></label><label>GSTIN<input name="gstin" maxlength="15" value="${esc(s.gstin)}"></label><label>Drug licence no.<input name="dl" value="${esc(s.dl)}"></label><label>Logo<input name="logo" type="file" accept="image/*"></label><button>Save settings</button></form>`}};
const labels={Fee:'Pay fee',Pharmacy:'Sale and stock',Beds:'Beds and admissions'};
function draw(){if(!auth){$('name').textContent=SITE.name;document.title=page+' | '+SITE.name;document.documentElement.style.setProperty('--c','#0f6b62');$('logo').hidden=true;$('nav').innerHTML=Object.keys(pages).map(k=>`<button data-p="${k}" ${k==page?'aria-current="page"':''}>${k}</button>`).join('');$('main').innerHTML=(msg?`<p role="alert">${esc(msg)}</p>`:'')+pages[page]();$('foot').textContent=SITE.name+', '+SITE.address+'. Phone '+SITE.phone;return}$('foot').textContent='Powered by '+SITE.name;$('name').textContent=d.set.name;document.title='Plus Tech: '+d.set.name;document.documentElement.style.setProperty('--c',d.set.color);
$('logo').hidden=!d.set.logo;if(d.set.logo)$('logo').src=d.set.logo;
$('nav').innerHTML=Object.keys(views).filter(k=>k!='Receipt'&&(k=='Admin'||k=='Fee'||allowed(k))&&(!d.locked||k=='Fee'||k=='Admin')&&(k!='Admin'||isAdmin)&&(k=='Admin'||auth.cid)).map(k=>`<button data-t="${k}" ${k==tab?'aria-current="page"':''}>${labels[k]||k}</button>`).join('')+'<button data-a="logout">Log out</button>';
$('main').innerHTML=(msg?`<p role="alert">${esc(msg)}</p>`:'')+feeNote()+views[tab]();showQR()}
function done(){save();draw()}
function setDue(id,due){call({act:'due',target:id,due,cid:''},r=>{clinics=r.clinics;draw()})}
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.due)return setDue(e.target.dataset.due,e.target.value);const id=e.target.dataset&&e.target.dataset.mode;if(id)call({act:'mode',target:id,mode:e.target.value,cid:''},r=>{clinics=r.clinics;if(auth.cid==id)d.set.mode=e.target.value;draw()})});
document.addEventListener('input',e=>{const c=e.target.dataset.c;if(c)buyer[c]=e.target.value});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target,k=f.dataset.f;let v=Object.fromEntries(new FormData(f));
if(k=='login'){const id=v.cid.trim();return login({cid:id.toLowerCase()==='plus tech'?'':id,pw:v.pw})}
if(k=='photo'){const img=new Image();img.onload=()=>{const c=document.createElement('canvas');let w=700,q=.7,out;do{const r=Math.min(1,w/Math.max(img.width,img.height));c.width=img.width*r;c.height=img.height*r;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);out=c.toDataURL('image/jpeg',q);w*=.85;q=Math.max(.4,q-.05)}while(out.length>45000);
msg='Uploading...';draw();call({act:'addPhoto',img:out,cap:v.cap,cid:''},r=>{photos=r.gallery;msg='';draw()})};img.onerror=()=>{msg='This photo could not be read. Use a JPG or PNG.';draw()};img.src=URL.createObjectURL(v.photo);return}
if(k=='utr')return call({act:'utr',utr:v.utr},r=>{d.set.utr=r.utr;msg='';draw()});
if(k=='clinic')return call(Object.assign({act:'addClinic'},v,{cid:''}),take);
if(k=='sale'){const m=d.med.find(x=>x.id==v.mid),q=+v.qty,used=cart.filter(x=>x.id==v.mid).reduce((t,x)=>t+x.q,0);if(!m||q+used>m.qty){msg='Not enough stock.';return draw()}msg='';cart.push({id:m.id,n:m.name,b:m.batch,e:m.exp,h:m.hsn||'',g:+m.gst||0,p:+m.price,q});return draw()}
if(k=='checkout'){if(!cart.length){msg='Add at least one medicine first.';return draw()}v={cust:buyer.cust.trim(),mob:buyer.mob.trim()};buyer={cust:'',mob:''};msg='';cart.forEach(x=>d.med.find(m=>m.id==x.id).qty-=x.q);const b={id:Date.now(),no:d.bill.length+1,pid:'',cust:[v.cust,v.mob].filter(Boolean).join(', '),item:cart.map(x=>x.n+' x '+x.q).join(', '),lines:JSON.stringify(cart),amt:Math.round(cart.reduce((t,x)=>t+x.q*x.p,0)*100)/100,paidOn:today()};d.bill.push(b);cart=[];save();rc=receipt(b);tab='Receipt';return draw()}
if(k=='med'){v.qty=+v.qty;v.price=+v.price;(d.pur||=[]).push({id:Date.now(),date:today(),supplier:v.supplier,invoice:v.invoice,name:v.name,batch:v.batch,qty:v.qty,cost:+v.cost,amt:Math.round(v.qty*v.cost*100)/100})}
if(k=='set'){const file=v.logo;Object.assign(d.set,{name:v.name,color:v.color,beds:+v.beds,address:v.address,phone:v.phone,gstin:v.gstin.trim().toUpperCase(),dl:v.dl});
if(file&&file.size){const img=new Image();img.onload=()=>{const c=document.createElement('canvas'),r=Math.min(1,120/Math.max(img.width,img.height));c.width=img.width*r;c.height=img.height*r;c.getContext('2d').drawImage(img,0,0,c.width,c.height);d.set.logo=c.toDataURL();done()};img.src=URL.createObjectURL(file);return}return done()}
v.id=Date.now();
if(k=='opd'){v.date=today();v.token=d.opd.filter(o=>o.date==v.date).length+1}
if(k=='bill')v.amt=+v.amt;
if(k=='adm'){if(d.adm.some(a=>!a.out&&(+a.bed==+v.bed||a.pid==v.pid))){msg='This bed is occupied or the patient is already admitted.';return draw()}v.date=today()}
d[k].push(v);done()});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
if(b.id=='menu'){const o=$('nav').classList.toggle('open');b.setAttribute('aria-expanded',o);return}
if(b.dataset.t||b.dataset.p||b.dataset.a=='logout'){$('nav').classList.remove('open');$('menu').setAttribute('aria-expanded',false)}
if(b.dataset.p){location.href=FILES[b.dataset.p];return}
if(b.dataset.t){tab=b.dataset.t;msg='';return draw()}
const a=b.dataset.a,id=b.dataset.id;if(!a)return;
if(a=='print')return window.print();
if(a=='logout'){forget();auth=null;isAdmin=false;tab='Dashboard';msg='';return draw()}
if(a=='paid'){const c=clinics.find(c=>c.id==id),x=new Date((c.due||today())+'T12:00');x.setMonth(x.getMonth()+1);return setDue(id,x.toLocaleDateString('en-CA'))}
if(a=='approve'||a=='reject')return call({act:a,target:id,cid:''},r=>{clinics=r.clinics;draw()});
if(a=='delphoto')return call({act:'delPhoto',target:id,cid:''},r=>{photos=r.gallery;draw()});
if(a=='open'){auth.cid=id;return call({},r=>{tab='Dashboard';take(r)})}
if(a=='toggle'){const c=auth.cid;return call({act:'toggle',target:id,cid:''},r=>{clinics=r.clinics;draw()})}
if(a=='rb'){rc=receipt(d.bill.find(x=>x.id==id));tab='Receipt';return draw()}
if(a=='pr'){const p=d.pur.find(x=>x.id==id),l=d.pur.filter(x=>x.supplier==p.supplier&&x.invoice==p.invoice);rc=`<p><b>Purchase record</b><br>Supplier: ${esc(p.supplier)}<br>Invoice: ${esc(p.invoice)}<br>Date: ${p.date}</p><table><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr>${l.map(x=>`<tr><td>${esc(x.name)}<br>Batch ${esc(x.batch)}</td><td>${x.qty}</td><td>${money(x.cost)}</td><td>${money(x.amt)}</td></tr>`).join('')}</table><h2>Total: ${money(l.reduce((t,x)=>t+x.amt,0))}</h2>`;tab='Receipt';return draw()}
if(a=='rm'){cart.splice(+id,1);return draw()}
if(a=='clear'){cart=[];return draw()}
if(a=='ro'){const o=d.opd.find(x=>x.id==id);rc=`<p>Date: ${o.date}<br>Token: ${o.token}<br>Patient: ${who(o.pid)}<br>Doctor: ${esc(o.doc)}</p><p>${esc(o.note)}</p><p style="height:220px">Rx</p><p>Signature:</p>`;tab='Receipt';return draw()}
if(a=='done')d.opd.find(o=>o.id==id).done=true;
if(a=='pay')d.bill.find(o=>o.id==id).paidOn=today();
if(a=='out')d.adm.find(o=>o.id==id).out=today();
done()});
if(document.querySelector)document.querySelector('header').insertAdjacentHTML('beforeend','<button id="menu" aria-label="Menu" aria-expanded="false">☰</button>');
draw();
if(saved()){if(page=='Login')login(saved());else if(page=='Home')location.replace('login.html')}
if(window.google)google.script.run.withSuccessHandler(n=>{live=n;if(!auth&&page=='Home')draw()}).publicStats();
if(window.google)google.script.run.withSuccessHandler(g=>{photos=g||[];if(auth?tab=='Admin':page=='Home')draw()}).publicGallery();;
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
