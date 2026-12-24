// Neural network background (Canvas API). Load after script.js.
const cv=$('net'),x=cv.getContext('2d'),m={x:-999,y:-999};let P=[];
function size(){cv.width=innerWidth;cv.height=innerHeight;P=Array.from({length:innerWidth<760?30:75},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,a:Math.random()-.5,b:Math.random()-.5}))}
function draw(){x.clearRect(0,0,cv.width,cv.height);P.forEach((p,i)=>{p.x=(p.x+p.a*.4+cv.width)%cv.width;p.y=(p.y+p.b*.4+cv.height)%cv.height;x.fillStyle='#00e5ff';x.fillRect(p.x,p.y,2,2);
for(const q of [...P.slice(i+1),m]){const d=Math.hypot(p.x-q.x,p.y-q.y);if(d<130){x.strokeStyle=`rgba(139,92,246,${1-d/130})`;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}});if(!still)requestAnimationFrame(draw)}
addEventListener('mousemove',e=>{m.x=e.clientX;m.y=e.clientY});addEventListener('resize',()=>{size();if(still)draw()});size();draw();
