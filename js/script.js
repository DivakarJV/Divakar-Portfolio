// Add your profile URLs here; only filled ones are shown
const LINKS={GitHub:"",LinkedIn:"https://www.linkedin.com/in/divakar-j-v-ba1867379",LeetCode:"https://leetcode.com/u/DIVAKARJV/",GeeksforGeeks:"https://www.geeksforgeeks.org/profile/divakar17",HackerRank:"https://www.hackerrank.com/profile/divakarjv07"};
const $=id=>document.getElementById(id), still=matchMedia('(prefers-reduced-motion: reduce)').matches;
for(const [n,u] of Object.entries(LINKS)) if(u) $('profiles').insertAdjacentHTML('beforeend',`<a class="btn" href="${u}" target="_blank" rel="noopener">${n}</a>`);

const C=[["Programming Languages","💻",{Java:"OOP,Classes and Objects,Inheritance,Polymorphism,Collections,Exception Handling,Multithreading",Python:"Fundamentals,Functions,OOP,NumPy,Pandas",C:"Pointers,Arrays,Functions,Memory Management","C++":"OOP,STL,Templates,Data Structures"},'<div class="pc"><span class="type">public class Divakar {</span>&nbsp;&nbsp;String role = "AI Engineer";<br>}</div>'],
["AI and Machine Learning","🧠",{"Artificial Intelligence":"Intelligent Systems,Search Algorithms,Knowledge Representation","Machine Learning":"Supervised,Unsupervised,Reinforcement,Regression,Classification,Clustering","Deep Learning":"Neural Networks,CNN,RNN,Transformers","ML Libraries":"NumPy,Pandas,Scikit-learn,TensorFlow,PyTorch","Generative AI":"LLMs,RAG,LangGraph,AI Agents"},'<div class="brain">🧠</div>'],
["Web Development","🌐",{Frontend:"HTML,CSS,JavaScript,React,Tailwind CSS",HTML:"Elements,Forms,Semantic HTML",CSS:"Flexbox,Grid,Animations,Responsive Design",JavaScript:"DOM,Events,Functions,ES6",React:"Components,Props,State,Hooks",Backend:"Spring Boot,Spring Security,REST APIs"},'<div class="web">● ● ●<i></i><i></i><i></i></div>'],
["Database Technologies","🗄️",{SQL:"SELECT,INSERT,UPDATE,DELETE","Advanced SQL":"Joins,Subqueries,Aggregate Functions,Window Functions","Database Concepts":"Primary Key,Foreign Key,Normalization,Relationships",MySQL:"Tables,Queries,Database Design"},'<div class="db"><i></i><i></i><i></i></div>'],
["Development Tools","🛠️",{Git:"Commits,Branches,Merging",GitHub:"Repositories,Pull Requests,Issues","VS Code":"Editing,Debugging,Extensions",Postman:"Requests,Collections,API Testing",Linux:"Terminal,Files,Permissions",Flask:"Routes,Requests,APIs",FastAPI:"Routes,Validation,API Docs",Docker:"Images,Containers",AWS:"Deployment,Monitoring",Deployment:"Build,Release,Troubleshooting"},'<div class="term"><span class="type">$ git checkout -b feature</span>$ git push origin feature<br>$ docker build .</div>']];
let active=-1,timer;
function mind(title,items,pick,back){const m=$('mind');m.innerHTML='<svg viewBox="0 0 100 100" aria-hidden="true"></svg>';
const add=(t,x,y,f,cls)=>{const b=document.createElement('button');b.type='button';b.className='nd'+(cls||'');b.textContent=t;b.style.left=x+'%';b.style.top=y+'%';b.onclick=f;m.append(b)};
items.forEach((t,i)=>{const a=i/items.length*2*Math.PI-Math.PI/2,x=50+38*Math.cos(a),y=50+38*Math.sin(a);m.firstChild.insertAdjacentHTML('beforeend',`<path d="M50 50 Q ${(50+x)/2+(y-50)*.18} ${(50+y)/2-(x-50)*.18} ${x} ${y}"/>`);add(t,x,y,()=>pick(t))});add(title,50,50,back,' root')}
function root(c){const[name,,tree]=C[c];$('info').textContent='Tap a node to expand it.';mind(name,Object.keys(tree),k=>{$('info').textContent=k+': tap the centre to go back.';mind(k,tree[k].split(','),t=>$('info').textContent=t+' is part of '+k+'.',()=>root(c))},()=>toggle(c))}
function toggle(c){const env=$('env');clearTimeout(timer);const closing=active===c;active=closing?-1:c;[...$('cats').children].forEach((b,i)=>b.setAttribute('aria-expanded',i===active));
if(closing){env.classList.add('closing');timer=setTimeout(()=>env.hidden=true,300);return}
env.classList.remove('closing');env.hidden=true;env.offsetWidth;env.hidden=false;$('scene').innerHTML=C[c][3];root(c);env.scrollIntoView({block:'start'})}
C.forEach(([name,icon],c)=>{const b=document.createElement('button');b.type='button';b.className='cat';b.setAttribute('aria-expanded',false);b.innerHTML=`<b>${icon}</b>${name}`;b.onclick=()=>toggle(c);$('cats').append(b)});



const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const el=e.target,n=+el.dataset.n,t0=performance.now();
(function step(t){const k=Math.min((t-t0)/1200,1);el.textContent=(n*k).toFixed(n%1?1:0)+(el.dataset.s||'');if(k<1)requestAnimationFrame(step)})(t0)}));
if(!still)document.querySelectorAll('[data-n]').forEach(e=>io.observe(e));

if(!still&&matchMedia('(hover:hover)').matches)document.querySelectorAll('.card').forEach(c=>{c.onmousemove=e=>{const b=c.getBoundingClientRect();c.style.transform=`perspective(900px) rotateY(${((e.clientX-b.left)/b.width-.5)*6}deg) rotateX(${(.5-(e.clientY-b.top)/b.height)*6}deg)`};c.onmouseleave=()=>c.style.transform=''});

addEventListener('scroll',()=>$('bar').style.width=100*scrollY/(document.documentElement.scrollHeight-innerHeight)+'%',{passive:true});

$('form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);location.href=`mailto:divakarjv07@gmail.com?subject=${encodeURIComponent(f.get('subject'))}&body=${encodeURIComponent(f.get('message')+'\n\n'+f.get('name')+' ('+f.get('email')+')')}`;$('status').textContent='If no email app opened, write to divakarjv07@gmail.com'};
$('copy').onclick=()=>navigator.clipboard.writeText('divakarjv07@gmail.com').then(()=>$('status').textContent='Email copied',()=>$('status').textContent='Copy it manually: divakarjv07@gmail.com');

const DEMOS={sos:['SOS triggered','Sample GPS fix: 13.0827, 80.2707','SMS queued for 5 sample contacts','Nearest police station found (sample)','Emergency workflow complete'],brute:['Ingested: 240 failed SSH logins from 203.0.113.7','Classified: brute force (MITRE ATT&CK T1110)','Enriched: IP flagged in sample threat data','Report drafted, severity high','Playbook: block IP, reset credentials, enable MFA'],phish:['Ingested: email with a link to login-example.test','Classified: phishing (MITRE ATT&CK T1566)','Enriched: URL flagged in sample threat data','Report drafted, severity medium','Playbook: quarantine email, block domain, warn user']};
document.querySelectorAll('[data-demo]').forEach(b=>b.onclick=()=>{const box=b.parentNode,list=box.querySelector('ol');(box.timers||[]).forEach(clearTimeout);list.textContent='';box.timers=DEMOS[b.dataset.demo].map((t,i)=>setTimeout(()=>{const li=document.createElement('li');li.textContent=t;list.append(li)},i*700))});

document.body.insertAdjacentHTML('beforeend','<dialog id="viewer" aria-label="Project walkthrough"><div id="pic"></div><small id="count"></small><br><button type="button" class="btn" id="prev">Back</button><button type="button" class="btn" id="next">Next</button><button type="button" class="btn" id="close">Close</button></dialog>');
const STORY=[[['Sign in','form','Secure login with JWT','Email','Password'],['Emergency contacts','list','Up to five contacts','Contact 1','Contact 2','Contact 3'],['One-tap SOS','sos','Press once in an emergency'],['Location captured','map','Real-time GPS coordinates'],['Alerts sent','list','Sent through Twilio','Contact 1: alerted','Contact 2: alerted','Contact 3: alerted'],['Nearest police station','map','Found with Google Maps']],[['Log ingestion','list','Raw security logs','Failed login x240','Unknown source IP','Port scan seen'],['ML classification','bars','Alert severity scored'],['Threat enrichment','list','External intelligence','VirusTotal lookup','AbuseIPDB lookup'],['MITRE ATT&amp;CK mapping','flow','RAG over techniques','Logs','Qdrant','T1110'],['Incident report','list','Generated automatically','Severity: high','Type: brute force'],['Containment playbook','flow','Draft for analyst review','Block IP','Reset','MFA']]];
const T=(x,y,t,s,f)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="sans-serif" font-size="${s||14}" fill="${f||'#f8fafc'}">${t}</text>`,R=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${f||'#1d1d33'}" stroke="#8b5cf6"/>`;
function art([title,kind,note,...a]){let g='';
if(kind==='form'||kind==='list')g=a.map((t,i)=>R(70,70+i*46,220,36)+T(180,93+i*46,t)).join('')+(kind==='form'?R(110,172,140,34,'#6d3be8')+T(180,194,'Log in'):'');
if(kind==='sos')g='<circle cx="180" cy="140" r="74" fill="#ef444433"/><circle cx="180" cy="140" r="54" fill="#ef4444"/>'+T(180,150,'SOS',30);
if(kind==='map')g=R(50,64,260,156,'#0f2a33')+'<path d="M50 180L140 130L210 150L310 90M110 64L170 220M250 64L230 220" stroke="#3b82f6" stroke-width="5" fill="none"/><circle cx="180" cy="140" r="24" fill="#00e5ff44"/><circle cx="180" cy="140" r="9" fill="#00e5ff"/>';
if(kind==='bars')g=[['Low',50,'#22c55e'],['Medium',90,'#f59e0b'],['High',145,'#ef4444']].map(([n,h,f],i)=>R(75+i*80,200-h,50,h,f)+T(100+i*80,220,n,12)).join('');
if(kind==='flow')g=a.map((t,i)=>(i?`<path d="M${i*115+5} 140h25" stroke="#00e5ff" stroke-width="3"/>`:'')+R(30+i*115,112,90,56)+T(75+i*115,145,t,13)).join('');
return `<svg viewBox="0 0 360 270" role="img" aria-label="${title}"><rect width="360" height="270" fill="#0a0a14"/>${T(180,36,title,19,'#00e5ff')}${g}${T(180,250,note,13,'#a1a1aa')}</svg>`}
let story,step,play;
const go=n=>{step=(n+story.length)%story.length;$('pic').innerHTML=art(story[step]);$('count').textContent=`Step ${step+1} of ${story.length}. Illustration with sample data.`};
document.querySelectorAll('[data-story]').forEach(b=>{const s=STORY[b.dataset.story];b.onclick=()=>{story=s;go(0);$('viewer').showModal();clearInterval(play);play=setInterval(()=>step<story.length-1?go(step+1):clearInterval(play),2200)}});
$('prev').onclick=()=>{clearInterval(play);go(step-1)};$('next').onclick=()=>{clearInterval(play);go(step+1)};$('close').onclick=()=>$('viewer').close();$('viewer').onclose=()=>clearInterval(play);

const vid=$('aboutbg');if(still){vid.removeAttribute('autoplay');vid.pause()}else vid.play().catch(()=>{});
