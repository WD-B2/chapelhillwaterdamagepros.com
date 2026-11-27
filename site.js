(function(){
var b=document.getElementById("burger"),d=document.getElementById("mobdrawer");
function setOpen(o){if(!b||!d)return;d.classList.toggle("open",o);b.setAttribute("aria-expanded",o?"true":"false");document.documentElement.style.overflow=o?"hidden":"";b.textContent=o?"Close":"Menu";}
if(b&&d){b.addEventListener("click",function(){setOpen(!d.classList.contains("open"));});
document.addEventListener("keydown",function(e){if(e.key==="Escape")setOpen(false);});
window.addEventListener("resize",function(){if(window.innerWidth>768)setOpen(false);});
d.addEventListener("click",function(e){if(e.target.tagName==="A")setOpen(false);});}
})();