const sem=document.getElementById("semInputs");
for(let i=1;i<=8;i++){sem.innerHTML+=`<div class="card"><label>Semester ${i}</label><input id=s${i} type=number step=.01 min=0 max=10></div>`;}
const year=document.getElementById("yearInputs");
["First","Second","Third","Fourth"].forEach((n,i)=>year.innerHTML+=`<div class="card"><label>${n} Year CGPA</label><input id=y${i+1} type=number step=.01 min=0 max=10></div>`);
function show(id){document.getElementById("sem").style.display=id=="sem"?"block":"none";document.getElementById("year").style.display=id=="year"?"block":"none";}
function pct(c){return (c*7.1+11).toFixed(2);}
function calcSem(){let ys=[];for(let i=1;i<=4;i++){let a=parseFloat(s['s'+(2*i-1)].value)||0,b=parseFloat(s['s'+2*i].value)||0;ys.push((a+b)/2);}let cg=ys.reduce((x,y)=>x+y,0)/4;semCg.textContent=cg.toFixed(2);semPer.textContent=pct(cg)+"%";}
function calcYear(){let t=0;for(let i=1;i<=4;i++)t+=parseFloat(document.getElementById("y"+i).value)||0;let cg=t/4;yearCg.textContent=cg.toFixed(2);yearPer.textContent=pct(cg)+"%";}
function need(){let y1=parseFloat(y1El.value)||0;}
const y1El=document.getElementById("y1"),y2El=document.getElementById("y2"),y3El=document.getElementById("y3");
function need(){let t=parseFloat(target.value);if(isNaN(t))return;let req=t*4-((parseFloat(y1El.value)||0)+(parseFloat(y2El.value)||0)+(parseFloat(y3El.value)||0));needOut.textContent=req<=10?`Required Final Year CGPA: ${req.toFixed(2)}`:"Target not achievable";}