const $=s=>document.querySelector(s),root=document.documentElement;
try{root.dataset.theme=localStorage.getItem("theme")||"dark"}catch(e){root.dataset.theme="dark"}
$("#theme").addEventListener("click",()=>{const t=root.dataset.theme==="dark"?"light":"dark";root.dataset.theme=t;try{localStorage.setItem("theme",t)}catch(e){}});
const yr=$("#yr");if(yr)yr.textContent=new Date().getFullYear();
const rows=[...document.querySelectorAll(".row")],q=$("#q"),cat=$("#cat"),st=$("#st");
if(q){q.value="";cat.value="";st.value="";
 const run=()=>{const t=q.value.trim().toLowerCase();let n=0;
  rows.forEach(r=>{const ok=(!t||r.dataset.t.includes(t))&&(!cat.value||r.dataset.c===cat.value)&&(!st.value||r.dataset.s===st.value);r.hidden=!ok;if(ok)n++});
  const f=t||cat.value||st.value,hi=window.LANG()==="hi";
  $("#count").textContent=f?(hi?`${rows.length} में से ${n} प्रोजेक्ट दिख रहे हैं। सभी देखने के लिए खोज और फ़िल्टर हटाएँ।`:`Showing ${n} of ${rows.length} projects. Clear the search and filters to see all.`):(hi?"10 प्रोजेक्ट: 9 पूरे, 1 जारी।":"10 projects: 9 Completed, 1 In Progress.");
  $("#none").hidden=n>0};
 [q,cat,st].forEach(e=>e.addEventListener("input",run));document.addEventListener("langchange",run);run()}
const els=document.querySelectorAll(".rv");
if("IntersectionObserver"in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.08});els.forEach(e=>io.observe(e))}else els.forEach(e=>e.classList.add("in"));
