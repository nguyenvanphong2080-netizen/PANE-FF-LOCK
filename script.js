const sndOn=document.getElementById("sndOn");
const sndOff=document.getElementById("sndOff");
const log=document.getElementById("log");
function setLog(t){log.innerText=t}
function vibrate(ms=30){if(navigator.vibrate)navigator.vibrate(ms)}
document.querySelectorAll(".fn-checkbox").forEach(cb=>{
 cb.addEventListener("change",()=>{
  const name=cb.dataset.key;
  if(cb.checked){
   try{sndOn.currentTime=0;sndOn.play();}catch(e){}
   vibrate(60);
   setLog(`✅ ${name.toUpperCase()} BẬT`);
   cb.parentElement.classList.add("active");
  }else{
   try{sndOff.currentTime=0;sndOff.play();}catch(e){}
   vibrate(30);
   setLog(`❌ ${name.toUpperCase()} TẮT`);
   cb.parentElement.classList.remove("active");
  }
 });
});
document.getElementById("enableAll").onclick=()=>{
 document.querySelectorAll(".fn-checkbox:not(:checked)").forEach(cb=>cb.click());
 setLog("🔥 ĐÃ BẬT TOÀN BỘ");
 vibrate(80);
};
document.getElementById("disableAll").onclick=()=>{
 document.querySelectorAll(".fn-checkbox:checked").forEach(cb=>cb.click());
 setLog("🧊 ĐÃ TẮT TOÀN BỘ");
 vibrate(80);
};
