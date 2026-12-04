(()=>{const root=document.documentElement;let lang="en";try{lang=localStorage.getItem("lang")==="hi"?"hi":"en"}catch(e){}
const attrs=[["data-hi-ph","placeholder"],["data-hi-alt","alt"],["data-hi-aria","aria-label"]];
function apply(){root.lang=lang;const hi=lang==="hi";
document.querySelectorAll("[data-hi]").forEach(el=>{if(el.dataset.en===undefined)el.dataset.en=el.innerHTML;el.innerHTML=hi?el.dataset.hi:el.dataset.en});
attrs.forEach(([d,a])=>document.querySelectorAll("["+d+"]").forEach(el=>{const k="en"+a.replace("-","");if(el.dataset[k]===undefined)el.dataset[k]=el.getAttribute(a);el.setAttribute(a,hi?el.getAttribute(d):el.dataset[k])}));
const b=document.getElementById("lang");if(b){b.textContent=hi?"English":"हिन्दी";b.lang=hi?"en":"hi"}
document.dispatchEvent(new Event("langchange"))}
window.LANG=()=>lang;
document.getElementById("lang").addEventListener("click",()=>{lang=lang==="hi"?"en":"hi";try{localStorage.setItem("lang",lang)}catch(e){}apply()});
if(lang==="hi")apply()})();
