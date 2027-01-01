const yes=["Technology","AI","AI music","AI video","AI tools","Making money on YouTube","Making money on Facebook"];
const no=["Comedy","Tamil content","Hindi content","Dancing","Entertainment","Time-waste content"];
yes.forEach(x=>document.querySelector("#yes").innerHTML+=`<li>✅ ${x}</li>`);
no.forEach(x=>document.querySelector("#no").innerHTML+=`<li>🚫 ${x}</li>`);
let reels=JSON.parse(localStorage.getItem("reels")||"[]");
const reset=document.querySelector("#reset");
reset.checked=localStorage.getItem("reset")==="1";
function score(r){return Math.min(100,Math.round((r.likes*3+r.comments*8+r.shares*10+r.watch*4)/Math.max(1,r.views)*1000))}
function render(){
 localStorage.setItem("reels",JSON.stringify(reels));
 localStorage.setItem("reset",reset.checked?"1":"0");
 document.querySelector("#trainScore").textContent=reset.checked?"Feed training: Reset done ✅ Now save AI/tech reels and tap Not interested on waste content.":"Feed training: Reset suggested content pending ⚠️";
 const total=reels.reduce((a,r)=>a+r.views,0), likes=reels.reduce((a,r)=>a+r.likes,0);
 const best=reels.length?reels.reduce((a,r)=>r.views>a.views?r:a):null;
 document.querySelector("#stats").innerHTML=`
 <div class="stat"><b>${reels.length}</b>Reels tracked</div>
 <div class="stat"><b>${total.toLocaleString()}</b>Total views</div>
 <div class="stat"><b>${likes.toLocaleString()}</b>Total likes</div>
 <div class="stat"><b>${best?best.title:"-"}</b>Best reel</div>`;
 const max=Math.max(1,...reels.map(r=>r.views));
 document.querySelector("#chart").innerHTML=reels.map(r=>`<div>${r.title}<div class="bar" style="width:${r.views/max*100}%"></div></div>`).join("");
 document.querySelector("#rows").innerHTML=reels.map((r,i)=>`<tr><td>${r.title}</td><td>${r.views}</td><td>${r.likes}</td><td>${r.comments}</td><td>${r.shares}</td><td>${r.watch}s</td><td>${score(r)}/100</td><td><button onclick="del(${i})">Delete</button></td></tr>`).join("");
}
function del(i){reels.splice(i,1);render()}
reset.onchange=render;
document.querySelector("#form").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
reels.push({title:f.get("title"),views:+f.get("views"),likes:+f.get("likes")||0,comments:+f.get("comments")||0,shares:+f.get("shares")||0,watch:+f.get("watch")||0});
e.target.reset();render()};
render();
