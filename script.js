
const years=document.getElementById("years");
for(let y=1;y<=4;y++){
 let c=document.createElement("div");
 c.className="card";
 c.innerHTML=`<h2>Year ${y}</h2>
 <div class='grid'>
 <input id='s${2*y-1}' type='number' step='0.01' min='0' max='10' placeholder='Semester ${2*y-1} SGPA'>
 <input id='s${2*y}' type='number' step='0.01' min='0' max='10' placeholder='Semester ${2*y} SGPA'>
 </div>
 <p>Year ${y} CGPA: <span id='y${y}'>0.00</span></p>`;
 years.appendChild(c);
}
function g(id){return parseFloat(document.getElementById(id).value)||0}
function calc(){
 let yc=[];
 for(let y=1;y<=4;y++){
   let a=g("s"+(2*y-1)),b=g("s"+(2*y));
   let avg=(a+b)/2;
   yc.push(avg);
   document.getElementById("y"+y).textContent=avg.toFixed(2);
 }
 let overall=yc.reduce((a,b)=>a+b,0)/4;
 document.getElementById("overall").textContent=overall.toFixed(2);
 let per=(overall*7.1+11);
 document.getElementById("percent").textContent=per.toFixed(2)+"%";
 localStorage.data=JSON.stringify([...Array(8)].map((_,i)=>g("s"+(i+1))));
}
function load(){
 let d=JSON.parse(localStorage.data||"[]");
 d.forEach((v,i)=>document.getElementById("s"+(i+1)).value=v);
 calc();
}
function resetAll(){
 localStorage.clear();
 location.reload();
}
function toggleTheme(){document.body.classList.toggle("dark")}
function needed(){
 let y1=parseFloat(document.getElementById("y1").textContent)||0;
 let y2=parseFloat(document.getElementById("y2").textContent)||0;
 let y3=parseFloat(document.getElementById("y3").textContent)||0;
 let t=parseFloat(document.getElementById("target").value);
 if(isNaN(t))return;
 let req=(t*4)-(y1+y2+y3);
 document.getElementById("need").textContent=req<=10?`Need ${req.toFixed(2)} CGPA in Final Year`:"Target not achievable.";
}
load();
