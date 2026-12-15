// Mobile menu
var m=document.getElementById('menu'),l=document.getElementById('links');
if(m&&l){
m.onclick=function(){
var o=l.classList.toggle('open');
m.setAttribute('aria-expanded',o)
};
l.onclick=function(e){
if(e.target.tagName==='A'){
l.classList.remove('open');
m.setAttribute('aria-expanded','false')
}};
}

// Carousels
function carousel(id,ms){
var c=document.getElementById(id);
if(!c)return;
var t=c.querySelector('.track'),
n=t.children.length,i=0,
ctl=document.querySelector('[data-for='+id+']');
if(!ctl)return;
var dw=ctl.querySelector('.dots'),
b=ctl.querySelectorAll('.arrow'),ds=[],timer;

for(var k=0;k<n;k++)(function(k){
var d=document.createElement('button');
d.className='dot';
d.setAttribute('aria-label','Slide '+(k+1));
d.onclick=function(){go(k);rs()};
dw.appendChild(d);
ds.push(d)
})(k);

function go(x){
i=(x+n)%n;
t.style.transform='translateX(-'+i*100+'%)';
ds.forEach(function(d,j){
d.classList.toggle('on',j===i)
})
}
function rs(){
clearInterval(timer);
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)
timer=setInterval(function(){go(i+1)},ms)
}
b[0].onclick=function(){go(i-1);rs()};
b[1].onclick=function(){go(i+1);rs()};
var x0;
c.addEventListener('touchstart',function(e){
x0=e.touches[0].clientX
},{passive:true});
c.addEventListener('touchend',function(e){
var d=e.changedTouches[0].clientX-x0;
if(Math.abs(d)>40){go(i+(d<0?1:-1));rs()}
});
go(0);rs();
}
carousel('car1',6000);
carousel('car2',5000);

// Donations and preliminary food-safety screening
(function(){
var KEY='secondplate_donations',
form=document.getElementById('dform');
if(!form)return;

var msg=document.getElementById('ok'),
preview=document.getElementById('preview'),
list=document.getElementById('donations'),
photo='',loading=false;

var safetyBtn=document.getElementById('checkSafety'),
safetyResult=document.getElementById('safetyResult');
var safetyChecked=false,safetySignature='';

function load(){
try{return JSON.parse(localStorage.getItem(KEY))||[]}
catch(e){return []}
}

function add(parent,tag,text){
var el=document.createElement(tag);
el.textContent=text;
parent.appendChild(el);
return el;
}

function currentSafetySignature(){
var f=new FormData(form),
keys=['foodName','food','cookDate','cookTime',
'freshness','storage','spoilage'];
return keys.map(function(k){
return String(f.get(k)||'')
}).join('|');
}

function invalidateSafety(){
safetyChecked=false;
safetySignature='';
if(safetyResult){
safetyResult.className='safety-result';
safetyResult.textContent='Details changed. Run the safety check again.';
}
}

function setStatus(i,s){
var items=load();
if(!items[i])return;
items[i].status=s;
try{localStorage.setItem(KEY,JSON.stringify(items))}
catch(e){}
show();
}

function show(){
var items=load();
list.textContent='';
var impact=document.getElementById('impact');

if(impact)
impact.textContent='Meals collected so far: '+
items.filter(function(d){
return d.status==='Collected'
}).reduce(function(s,d){
return s+Number(d.servings)
},0);

if(!items.length){
add(list,'p','No donations yet.');
return;
}

items.forEach(function(d,i){
var card=add(list,'div','');
card.className='dcard';

if(d.photo){
var img=add(card,'img','');
img.src=d.photo;
img.alt=d.foodName||'Donated food';
}

add(card,'h3',(d.foodName||'Food')+' · '+d.servings+' servings');
add(card,'b',d.status||'Available');
add(card,'p','Donation ID: '+(d.id||'Legacy donation'));
add(card,'p','Provider: '+d.provider);
add(card,'p','Type: '+d.food);
add(card,'p',d.description);
add(card,'p','Cooked: '+d.cookDate+' at '+d.cookTime);
add(card,'p','Freshness (provider-reported): '+d.freshness);
add(card,'p','Storage (provider-reported): '+(d.storage||'Not recorded'));
add(card,'p','Food safety screening: '+(d.safetyLabel||'Not recorded'));

if(d.safetyLevel==='red'||d.safetyLevel==='yellow')
add(card,'p','Safety warning: '+(d.safetyMessage||'Review before collection.')).className='warn';

add(card,'p','Pickup: '+d.address);
add(card,'p','Contact: '+d.contact);

if(d.status==='Available'){
var a=add(card,'button','Accept pickup');
a.className='btn blue';
a.onclick=function(){setStatus(i,'Accepted')};
}else if(d.status==='Accepted'){
var c=add(card,'button','Mark collected');
c.className='btn blue';
c.onclick=function(){setStatus(i,'Collected')};
}
});
}

// Compress uploaded donation photo
function pick(){
var input=this,file=input.files[0];
if(!file)return;

document.getElementById(
input.id==='foodFile'?'foodCamera':'foodFile'
).value='';

photo='';
preview.hidden=true;
loading=true;

var url=URL.createObjectURL(file),
img=new Image();

img.onload=function(){
var k=Math.min(1,700/Math.max(img.width,img.height)),
c=document.createElement('canvas');

c.width=Math.round(img.width*k);
c.height=Math.round(img.height*k);
c.getContext('2d').drawImage(img,0,0,c.width,c.height);

photo=c.toDataURL('image/jpeg',0.7);
preview.src=photo;
preview.hidden=false;
loading=false;
msg.textContent='';
URL.revokeObjectURL(url);
};

img.onerror=function(){
loading=false;
msg.textContent='This photo could not be read. Please try a JPG or PNG.';
URL.revokeObjectURL(url);
};

img.src=url;
}

document.getElementById('foodFile').onchange=pick;
document.getElementById('foodCamera').onchange=pick;

form.addEventListener('input',invalidateSafety);
form.addEventListener('change',invalidateSafety);

if(safetyBtn)safetyBtn.onclick=function(){
var f=new FormData(form),
date=f.get('cookDate'),
time=f.get('cookTime'),
freshness=f.get('freshness'),
storage=f.get('storage'),
spoilage=f.get('spoilage');

if(!date||!time||!freshness||!storage||!spoilage){
safetyResult.className='safety-result safety-yellow';
safetyResult.textContent='🟡 Complete cooking date, time, freshness, storage and spoilage details first.';
safetyChecked=false;
return;
}

var cooked=new Date(date+'T'+time),
now=new Date(),
hours=(now-cooked)/3600000;

if(!Number.isFinite(hours)||hours<0){
safetyResult.className='safety-result safety-red';
safetyResult.textContent='🔴 Invalid cooking date or time. Check the entered details.';
safetyChecked=false;
return;
}

var level='green',
message='No warning signs were reported in this form. This does NOT confirm the food is safe. Check handling, temperature and local food-safety requirements before donation.';

var spoilageConcern=[
'Bad smell',
'Mould or fungus',
'Unusual colour or texture'
].includes(spoilage);

var uncertain=(
spoilage==='Not sure'||
freshness==='Not sure'||
storage==='Not sure'
);

var roomTemp=storage==='Room temperature';
var hot=storage==='Hot-held (at or above 60°C)';
var cold=storage==='Refrigerated (at or below 5°C)';

if(spoilageConcern){
level='red';
message='Do not donate or serve this food. Reported spoilage signs are a serious warning. Discard it safely.';
}else if(hours>4&&!cold&&!hot){
level='red';
message='Do not donate this food. It has reportedly spent more than 4 hours since cooking without reported controlled hot or cold holding.';
}else if(uncertain){
level='yellow';
message='Caution: some safety details are unknown. Do not donate until a responsible person has verified safe handling and storage.';
}else if(roomTemp&&hours>2){
level='red';
message='Do not donate this food. It has reportedly been at room temperature for more than 2 hours.';
}else if(roomTemp||(hours>2&&!cold&&!hot)||(freshness==='Cooked 2–4 hours ago'&&!cold&&!hot)){
level='yellow';
message='Caution: verify the time and temperature history before donation. If safe holding cannot be confirmed, do not donate.';
}else if(cold&&hours>24){
level='yellow';
message='Caution: confirm the food was promptly cooled and continuously kept at or below 5°C. This form cannot verify that.';
}else if(hot&&hours>4){
level='yellow';
message='Caution: confirm it was continuously held at or above 60°C. This form cannot verify the actual temperature.';
}

var labels={
green:'No reported warning signs',
yellow:'Caution — verification needed',
red:'Do not donate'
};

safetyResult.className='safety-result safety-'+level;
safetyResult.textContent=(level==='green'?'🟢 ':level==='yellow'?'🟡 ':'🔴 ')+message;

safetyChecked=level!=='red';
safetySignature=currentSafetySignature();
};

// Donation submit
form.onsubmit=function(e){
e.preventDefault();

if(loading||!photo){
msg.textContent='Please add a food photo.';
return;
}

if(!safetyChecked||safetySignature!==currentSafetySignature()){
msg.textContent='Please run the food safety check again after completing the details.';
return;
}

if(safetyResult.classList.contains('safety-red')){
msg.textContent='Donation blocked due to a serious safety warning.';
return;
}

var d={};
new FormData(form).forEach(function(v,k){d[k]=v});

var cooked=new Date(d.cookDate+'T'+d.cookTime);

if(cooked>new Date()){
msg.textContent='Cooking date and time cannot be in the future.';
return;
}

d.id='SP-'+Date.now().toString(36).toUpperCase()+'-'+Math.random().toString(36).slice(2,6).toUpperCase();
d.photo=photo;
d.status='Available';

d.safetyLevel=safetyResult.classList.contains('safety-yellow')?'yellow':'green';
d.safetyLabel=d.safetyLevel==='yellow'?'Caution — verification needed':'No reported warning signs';
d.safetyMessage=safetyResult.textContent;

try{
var items=load();
items.unshift(d);
localStorage.setItem(KEY,JSON.stringify(items));
}catch(err){
msg.textContent='Could not save. Browser storage may be full or blocked.';
return;
}

form.reset();
photo='';
preview.hidden=true;
invalidateSafety();
show();

msg.textContent='Donation saved in this browser demo. Donation ID: '+d.id;
};

var clearBtn=document.getElementById('clearAll');

if(clearBtn)clearBtn.onclick=function(){
if(!confirm('Delete all donations from this browser? This cannot be undone.'))return;
localStorage.removeItem(KEY);
show();
msg.textContent='All demo donations cleared.';
};

show();
})();

// React recipe finder
var h=React.createElement,
ING=['Rice','Bread','Potato','Dal','Tomato','Onion','Egg','Paneer','Roti','Spinach'],
REC=[
{n:'Veg fried rice',i:['Rice','Onion','Egg'],t:'15 min',d:'Stir-fry cold rice with onion and scrambled egg.'},
{n:'Bread upma',i:['Bread','Onion','Tomato'],t:'10 min',d:'Crumble bread and toss with onion, tomato and spices.'},
{n:'Aloo tikki',i:['Potato','Onion'],t:'20 min',d:'Mash potato, shape into patties and pan-fry until crisp.'},
{n:'Dal paratha',i:['Dal','Roti','Onion'],t:'15 min',d:'Stuff leftover dal into roti dough and roast on a tawa.'},
{n:'Egg bhurji toast',i:['Egg','Bread','Tomato'],t:'10 min',d:'Spiced scrambled egg served on crisp toasted bread.'},
{n:'Paneer roti roll',i:['Paneer','Roti','Onion'],t:'12 min',d:'Wrap sautéed paneer and onion in a leftover roti.'},
{n:'Palak rice bowl',i:['Spinach','Rice','Tomato'],t:'18 min',d:'Fold cooked spinach and tomato through rice.'},
{n:'Potato dal curry',i:['Potato','Dal','Tomato'],t:'25 min',d:'Simmer diced potato into dal for a thick curry.'}
];

function App(){
var s=React.useState([]),
sel=s[0],set=s[1];

window.pickItems=set;

function tog(x){
set(sel.includes(x)?sel.filter(function(y){return y!==x}):sel.concat(x))
}

var res=REC.map(function(r){
var k=r.i.filter(function(x){return sel.includes(x)}).length;
return{r:r,k:k}
})
.filter(function(o){return o.k>0})
.sort(function(a,b){return b.k/b.r.i.length-a.k/a.r.i.length})
.slice(0,4);

return h(React.Fragment,null,
h('div',{className:'chips'},ING.map(function(x){
return h('button',{
key:x,
className:'chip',
'aria-pressed':sel.includes(x),
onClick:function(){tog(x)}
},x)
})),
res.length?res.map(function(o){
return h('div',{className:'rec',key:o.r.n},
h('h3',null,o.r.n,
h('small',null,o.k+' of '+o.r.i.length+' ingredients · '+o.r.t)),
h('p',null,o.r.d))
})
:h('p',{className:'lead'},'Choose at least one ingredient to see recipes.')
);
}

if(document.getElementById('app')&&window.React&&window.ReactDOM)
ReactDOM.createRoot(document.getElementById('app')).render(h(App));

// UI motion, scroll reveal and progress bar
(function(){
var root=document.documentElement;
root.classList.add('js');

var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
var groups=['.stats>div','.steps li','.feats .feat','details'];
var sel='section h2,section .lead,.stats,.finder,.split>div,form,.tcar,footer .wrap>div';

document.querySelectorAll(sel).forEach(function(el){
if(!el.closest('.hero .slide'))el.classList.add('reveal')
});

groups.forEach(function(g){
document.querySelectorAll(g).forEach(function(el,i){
el.classList.add('reveal');
el.style.setProperty('--d',(i%4)*.09+'s')
})
});

if('IntersectionObserver' in window){
var io=new IntersectionObserver(function(es){
es.forEach(function(e){
if(e.isIntersecting){
e.target.classList.add('in');
io.unobserve(e.target)
}
})
},{threshold:.12,rootMargin:'0px 0px -6% 0px'});

document.querySelectorAll('.reveal').forEach(function(el){
io.observe(el)
});

var cio=new IntersectionObserver(function(es){
es.forEach(function(e){
if(!e.isIntersecting)return;
cio.unobserve(e.target);

var b=e.target,
m=b.textContent.match(/^(\d+)(.*)$/);

if(!m||reduce)return;

var n=+m[1],t0=null;

function f(t){
t0=t0||t;
var p=Math.min((t-t0)/1200,1),
v=Math.round(n*(1-Math.pow(1-p,3)));

b.textContent=v+m[2];
if(p<1)requestAnimationFrame(f)
}

requestAnimationFrame(f)
})
},{threshold:.6});

document.querySelectorAll('.stats b').forEach(function(b){
if(b.textContent.indexOf('/')<0)cio.observe(b)
});
}

var bar=document.createElement('div');
bar.id='progress';
document.body.appendChild(bar);

var hdr=document.querySelector('header'),tick=false;

function upd(){
var height=root.scrollHeight-innerHeight;
bar.style.transform='scaleX('+(height>0?scrollY/height:0)+')';
hdr.classList.toggle('scrolled',scrollY>8);
tick=false
}

addEventListener('scroll',function(){
if(!tick){
tick=true;
requestAnimationFrame(upd)
}
},{passive:true});

upd();

document.addEventListener('click',function(e){
var a=e.target.closest('a[href^="#"]');
if(!a)return;

var target=document.querySelector(a.getAttribute('href'));
if(!target)return;

e.preventDefault();
target.scrollIntoView({
behavior:reduce?'auto':'smooth',
block:'start'
});
history.replaceState(null,'',a.getAttribute('href'))
});
})();

// Photo ingredient detection
// Flask server must be running on this same computer.
// Endpoint expects multipart/form-data with field name "image".

var ingredientPhoto=document.getElementById('photo');

if(ingredientPhoto)ingredientPhoto.onchange=async function(){
var status=document.getElementById('status');
if(!this.files[0])return;

var data=new FormData();
data.append('image',this.files[0]);

status.textContent='Detecting ingredients...';

try{
var res=await fetch('http://127.0.0.1:5000/detect',{
method:'POST',
body:data
});

if(!res.ok)throw new Error('Detection request failed');

var result=await res.json();

var found=Array.isArray(result)?result:Object.keys(result||{});

var names=found.map(function(x){
var raw=typeof x==='string'?x:x.name||'';
return raw.charAt(0).toUpperCase()+raw.slice(1).toLowerCase()
});

var valid=names.filter(function(x){
return ING.indexOf(x)>=0
});

if(window.pickItems)window.pickItems(valid);

status.textContent=valid.length?
'Detected: '+valid.join(', '):
'No supported ingredients detected.';

}catch(e){
status.textContent='Could not detect. Check that the Python Flask server and Flask-CORS are running.'
}
};
