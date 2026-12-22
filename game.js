(function(){
"use strict";
var TOTAL=50, NDIFF=10, KEY="luchsauge.v1";
var LANG=(navigator.language||"de").toLowerCase().indexOf("de")===0?"de":"en";
var TX={
de:{tagline:"Finde die 10 Unterschiede in 50 Szenen.",play:"Spielen",cont:"Weiter · Level ",allLevels:"Alle Level",settings:"Einstellungen",info:"Info",close:"Schließen",
 sound:"Ton",haptics:"Vibration",reset:"Fortschritt zurücksetzen",resetQ:"Gesamten Fortschritt wirklich löschen?",original:"Original",variant:"Variante",
 level:"Level ",tiers:["Leicht","Mittel","Schwer","Sehr schwer"],mist:"Fehltipps: ",hintsLeft:"Hinweise übrig",noHints:"Keine Hinweise mehr",
 done:"Geschafft!",found:"Alle 10 Unterschiede gefunden",next:"Nächstes Level",replay:"Nochmal spielen",stars:"Sterne ",
 allDone:"Alle 50 Level gemeistert!",allDoneInfo:"Du hast echte Adleraugen. Spiele Level erneut, um mehr Sterne zu sammeln.",
 soon:"Dieses Level ist noch nicht verfügbar.",locked:"Schließe zuerst das vorherige Level ab.",tap:"Tippe auf einen Unterschied",
 found1:"Gefunden!",oops:"Daneben",hintShown:"Hinweis angezeigt",
 info1:"<p><b>Bilderrätsel</b> – Finde die Unterschiede. Oben siehst du das Original, unten die Variante mit genau 10 Unterschieden. Tippe in eines der Bilder auf eine Stelle, die abweicht. Mit zwei Fingern zoomst du, mit einem Finger verschiebst du das Bild.</p><p>Sterne: 3 Sterne bei höchstens 3 Fehltipps und höchstens einem Hinweis, 2 Sterne bei höchstens 8 Fehltipps, sonst 1 Stern. Es gibt kein Game Over.</p><p><b>KI-generierte Bilder:</b> Alle Szenenbilder wurden mit KI-Bildgeneratoren erzeugt.</p><p><b>Datenschutz:</b> Die App erhebt keine Daten, enthält keine Werbung, keine Käufe und keine Tracker. Dein Spielstand liegt nur auf deinem Gerät.</p><details><summary><b>Datenschutzerklärung</b></summary><p>Stand 22.12.2026. Bilderrätsel erhebt, speichert und überträgt keine personenbezogenen Daten. Die App enthält keine Werbung, keine Analyse- oder Tracking-Dienste, keine Drittanbieter-SDKs, keine Käufe und kein Benutzerkonto. Gespeichert werden ausschließlich dein Spielfortschritt (Level, Sterne) und deine Einstellungen (Ton, Vibration) lokal auf deinem Gerät; sie verlassen das Gerät nie und werden beim Löschen der App oder über „Fortschritt zurücksetzen“ entfernt. Alle Inhalte sind in der App enthalten; es gibt keine Netzwerkverbindungen. Es werden keine Berechtigungen (Kamera, Mikrofon, Standort, Fotos, Kontakte) benötigt. Die vollständige Erklärung findest du auch auf der Support-Webseite der App im App Store.</p></details>"},
en:{tagline:"Spot the 10 differences in 50 richly detailed scenes.",play:"Play",cont:"Continue · Level ",allLevels:"All levels",settings:"Settings",info:"About",close:"Close",
 sound:"Sound",haptics:"Haptics",reset:"Reset progress",resetQ:"Really delete all progress?",original:"Original",variant:"Variant",
 level:"Level ",tiers:["Easy","Medium","Hard","Very hard"],mist:"Misses: ",hintsLeft:"hints left",noHints:"No hints left",
 done:"Well done!",found:"All 10 differences found",next:"Next level",replay:"Play again",stars:"Stars ",
 allDone:"All 50 levels complete!",allDoneInfo:"Nothing escapes your eyes. Replay levels to collect more stars.",
 soon:"This level is not available yet.",locked:"Finish the previous level first.",tap:"Tap a difference",
 found1:"Found!",oops:"Miss",hintShown:"Hint shown",
 info1:"<p><b>Bilderrätsel</b> – spot the differences. The original is shown on top, the variant with exactly 10 differences below. Tap any spot that differs in either picture. Pinch with two fingers to zoom, drag with one finger to move the picture.</p><p>Stars: 3 stars for at most 3 misses and at most one hint, 2 stars for at most 8 misses, otherwise 1 star. There is no game over.</p><p><b>AI-generated images:</b> All scene pictures were created with AI image generators.</p><p><b>Privacy:</b> The app collects no data and contains no ads, purchases or trackers. Your progress is stored on your device only.</p><details><summary><b>Privacy policy</b></summary><p>Last updated 22 Dec 2026. Bilderrätsel does not collect, store remotely or transmit any personal data. The app contains no ads, no analytics or tracking, no third-party SDKs, no purchases and no account. Only your game progress (levels, stars) and settings (sound, haptics) are stored locally on your device; they never leave the device and are removed when you delete the app or use “Reset progress”. All content is bundled in the app and it makes no network connections. No permissions (camera, microphone, location, photos, contacts) are needed. The full policy is also available on the app’s support website listed in the App Store.</p></details>"}
};
function t(k){return (TX[LANG][k]!==undefined?TX[LANG][k]:TX.de[k]);}
var $=function(id){return document.getElementById(id);};
var save={done:{},sound:true,haptics:true};
try{var raw=localStorage.getItem(KEY);if(raw){var o=JSON.parse(raw);if(o&&typeof o==="object"){save.done=o.done||{};save.sound=o.sound!==false;save.haptics=o.haptics!==false;}}}catch(e){}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(save));}catch(e){}}
function stars(n){return save.done[n]?save.done[n].stars:0;}
function maxDone(){var m=0;for(var i=1;i<=TOTAL;i++){if(save.done[i])m=i;}return m;}
function isUnlocked(n){if(n===1)return true;return !!save.done[n-1]||!!save.done[n];}
function nextLevel(){for(var i=1;i<=TOTAL;i++){if(!save.done[i])return i;}return TOTAL;}
function tierOf(n){return n<=10?0:n<=25?1:n<=40?2:3;}
function hasLevel(n){return window.LEVELS&&window.LEVELS[n];}

/* ---------- Ton & Haptik ---------- */
var actx=null;
function ac(){if(!actx){try{actx=new (window.AudioContext||window.webkitAudioContext)();}catch(e){actx=false;}}if(actx&&actx.state==="suspended")actx.resume();return actx;}
function tone(f,d,when,type,vol){var c=ac();if(!c||!save.sound)return;var t0=c.currentTime+(when||0);var o=c.createOscillator(),g=c.createGain();o.type=type||"sine";o.frequency.value=f;g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(vol||0.2,t0+0.015);g.gain.exponentialRampToValueAtTime(0.0001,t0+d);o.connect(g);g.connect(c.destination);o.start(t0);o.stop(t0+d+0.05);}
var SND={ok:function(){tone(660,.14,0);tone(990,.22,.09);},bad:function(){tone(180,.22,0,"triangle",.22);},hint:function(){tone(520,.1,0);tone(520,.1,.14);},
 win:function(){[523,659,784,1047].forEach(function(f,i){tone(f,.3,i*.13,"sine",.22);});},tap:function(){tone(420,.05,0,"sine",.08);}};
function snd(k){try{SND[k]();}catch(e){}}
function haptic(kind){
  if(!save.haptics)return;
  try{
    var H=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.Haptics;
    if(H){if(kind==="ok")H.notification({type:"SUCCESS"});else if(kind==="bad")H.notification({type:"ERROR"});else if(kind==="win")H.notification({type:"SUCCESS"});else H.impact({style:"LIGHT"});return;}
    if(navigator.vibrate){navigator.vibrate(kind==="bad"?[40,40,40]:kind==="win"?[30,50,30,50,80]:kind==="ok"?25:10);}
  }catch(e){}
}

/* ---------- Bildschirme ---------- */
function show(id){["home","levels","game"].forEach(function(s){$(s).classList.toggle("active",s===id);});}
function openM(id){$(id).classList.add("open");}
function closeM(id){$(id).classList.remove("open");}

function applyI18n(){
  document.documentElement.lang=LANG;
  document.title="Bilderrätsel";
  $("appTitle").textContent=document.title;
  var els=document.querySelectorAll("[data-i]");
  for(var i=0;i<els.length;i++)els[i].textContent=t(els[i].getAttribute("data-i"));
  $("infoText").innerHTML=t("info1");
}
function totalStars(){var s=0;for(var i=1;i<=TOTAL;i++)s+=stars(i);return s;}
function renderHome(){
  var n=nextLevel();
  var started=maxDone()>0;
  $("btnPlay").textContent=started?t("cont")+n:t("play");
  $("homeStats").textContent="★ "+totalStars()+" / "+(TOTAL*3)+"   ·   "+Object.keys(save.done).length+" / "+TOTAL;
  $("optSound").checked=save.sound;$("optHaptics").checked=save.haptics;
}
var LOCK='<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2.5" fill="#cfd9ea"/><path d="M8 11V8a4 4 0 018 0v3" fill="none" stroke="#cfd9ea" stroke-width="2.4" stroke-linecap="round"/></svg>';
function renderLevels(){
  var g=$("levelGrid");g.innerHTML="";
  var nl=nextLevel();
  var tiers=[[1,10],[11,25],[26,40],[41,50]];
  tiers.forEach(function(tr,ti){
    var h=document.createElement("div");h.className="tierhead";h.textContent=t("tiers")[ti];g.appendChild(h);
    var gr=document.createElement("div");gr.className="grid";
    for(var n=tr[0];n<=tr[1];n++){(function(n){
      var b=document.createElement("button");var un=isUnlocked(n);
      b.className="lv"+(un?"":" locked")+(n===nl&&un?" next":"");
      b.setAttribute("aria-label",t("level")+n);
      var im=document.createElement("img");im.alt="";im.loading="lazy";im.src="thumb/t"+(n<10?"0":"")+n+".jpg";im.draggable=false;b.appendChild(im);
      var sh=document.createElement("div");sh.className="shade";b.appendChild(sh);
      var nn=document.createElement("div");nn.className="n";nn.textContent=n;b.appendChild(nn);
      if(un){var s=stars(n);var st=document.createElement("div");st.className="st";st.textContent=s?"★".repeat(s)+"☆".repeat(3-s):"";b.appendChild(st);}
      else{var lk=document.createElement("div");lk.className="lock";lk.innerHTML=LOCK;b.appendChild(lk);}
      b.onclick=function(){if(!un){haptic("bad");snd("bad");flashLocked();return;}startLevel(n);};
      gr.appendChild(b);})(n);}
    g.appendChild(gr);
  });
  $("levelsStars").textContent="★ "+totalStars()+"/"+(TOTAL*3);
}
function flashLocked(){var s=$("levelsStars");var old=s.textContent;s.textContent=t("locked");setTimeout(function(){s.textContent=old;},1800);}

/* ---------- Spiel ---------- */
var cur=null;
var view={s:1,x:0,y:0,bw:0,bh:0,w:0};
var board=$("board"),world=$("world");
function layout(){
  var r=board.getBoundingClientRect();
  var bw=r.width,bh=r.height;if(bw<10||bh<10)return;
  var w=Math.min(bw,bh/1.5);
  var rel=view.w?w/view.w:1;
  var oldW=view.w;
  view.bw=bw;view.bh=bh;view.w=w;
  world.style.width=w+"px";world.style.height=(w*1.5)+"px";
  if(oldW){view.x*=rel;view.y*=rel;}else{view.s=1;view.x=0;view.y=0;}
  clampView();apply();
}
function clampView(){
  var SW=view.w*view.s,SH=view.w*1.5*view.s;
  if(SW<=view.bw+0.5)view.x=(view.bw-SW)/2;else view.x=Math.min(0,Math.max(view.bw-SW,view.x));
  if(SH<=view.bh+0.5)view.y=(view.bh-SH)/2;else view.y=Math.min(0,Math.max(view.bh-SH,view.y));
}
function apply(){world.style.transform="translate("+view.x+"px,"+view.y+"px) scale("+view.s+")";}
function resetView(){view.s=1;view.x=0;view.y=0;clampView();apply();}
function zoomAt(px,py,ns){
  ns=Math.max(1,Math.min(5,ns));
  var k=ns/view.s;
  view.x=px-(px-view.x)*k;view.y=py-(py-view.y)*k;view.s=ns;
  clampView();apply();
}
function startLevel(n){
  if(!hasLevel(n)){$("gMsg").textContent=t("soon");return;}
  cur={n:n,d:window.LEVELS[n],found:{},cnt:0,mist:0,hints:3,hintsUsed:0,over:false};
  show("game");
  $("gLevel").textContent=t("level")+n;$("gTier").textContent=t("tiers")[tierOf(n)];
  $("marks").innerHTML="";
  updateHud();
  $("gMsg").textContent=t("tap");
  var pad=(n<10?"0":"")+n;
  var L=$("loading");L.classList.remove("hide");
  var ia=$("imgA"),ib=$("imgB");
  var ready=0;function one(){ready++;if(ready===2){layout();resetView();L.classList.add("hide");}}
  ia.onload=one;ib.onload=one;ia.onerror=one;ib.onerror=one;
  ia.src="img/l"+pad+"_a.jpg";ib.src="img/l"+pad+"_b.jpg";
  setTimeout(function(){layout();resetView();},30);
  saveLast(n);
}
function saveLast(n){try{sessionStorage.setItem("bilderraetsel.last",String(n));}catch(e){}}
function updateHud(){
  $("gCounter").textContent=cur.cnt+"/"+NDIFF;
  $("hintCount").textContent=cur.hints;
  $("btnHint").disabled=cur.over||cur.hints<=0||cur.cnt>=NDIFF;
  $("gMist").textContent=t("mist")+cur.mist;
}
function addRing(d,cls){
  var marks=$("marks");
  [0,50].forEach(function(off){
    var e=document.createElement("div");e.className="ring"+(cls?" "+cls:"");
    var rr=(cls==="hint"?d.r*1.35:d.r)*2/ (cur.d.w||1280)*100;
    e.style.width=rr+"%";
    e.style.left=(d.x/(cur.d.w||1280)*100)+"%";
    e.style.top=(off+(d.y/(cur.d.h||960))*50)+"%";
    marks.appendChild(e);if(cls==="hint")setTimeout(function(){if(e.parentNode)e.parentNode.removeChild(e);},3200);
  });
}
function addX(px,py){
  var e=document.createElement("div");e.className="xmark";
  e.style.left=(px/view.w*100)+"%";e.style.top=(py/(view.w*1.5)*100)+"%";
  var sc=1/view.s;e.style.width=e.style.height=(44*sc)+"px";
  $("marks").appendChild(e);setTimeout(function(){if(e.parentNode)e.parentNode.removeChild(e);},750);
}
function handleTap(cx,cy){
  if(!cur||cur.over)return;
  var r=board.getBoundingClientRect();
  var wx=(cx-r.left-view.x)/view.s,wy=(cy-r.top-view.y)/view.s;
  var W=view.w,H2=view.w*1.5;
  if(wx<0||wy<0||wx>W||wy>H2)return;
  var half=H2/2;
  var iy=(wy%half)/half*(cur.d.h||960),ix=wx/W*(cur.d.w||1280);
  var best=-1,bd=1e9;
  for(var i=0;i<cur.d.diffs.length;i++){
    if(cur.found[i])continue;
    var d=cur.d.diffs[i];var dist=Math.hypot(ix-d.x,iy-d.y);
    var lim=Math.max(d.r,34)*1.05+8;
    if(dist<=lim&&dist<bd){bd=dist;best=i;}
  }
  if(best>=0){
    cur.found[best]=true;cur.cnt++;
    addRing(cur.d.diffs[best]);
    snd("ok");haptic("ok");
    var c=$("gCounter");c.classList.add("pop");setTimeout(function(){c.classList.remove("pop");},220);
    $("gMsg").textContent=t("found1");
    updateHud();
    if(cur.cnt>=NDIFF)setTimeout(win,650);
  }else{
    cur.mist++;snd("bad");haptic("bad");addX(wx,wy);
    $("gMsg").textContent=t("oops");updateHud();
  }
}
function calcStars(){
  if(cur.mist<=3&&cur.hintsUsed<=1)return 3;
  if(cur.mist<=8)return 2;
  return 1;
}
function win(){
  cur.over=true;
  var s=calcStars();var old=stars(cur.n);
  save.done[cur.n]={stars:Math.max(s,old)};persist();
  snd("win");haptic("win");
  var all=Object.keys(save.done).length>=TOTAL;
  $("winTitle").textContent=(cur.n===TOTAL||all)?t("allDone"):t("done");
  var h="";for(var i=0;i<3;i++)h+=(i<s?"<b style='animation-delay:"+(i*0.18)+"s'>★</b>":"☆");
  $("winStars").innerHTML=h;
  $("winInfo").textContent=(cur.n===TOTAL?t("allDoneInfo"):t("found"))+" · "+t("mist")+cur.mist;
  var hasNext=cur.n<TOTAL&&hasLevel(cur.n+1);
  $("winNext").style.display=hasNext?"":"none";
  $("winNext").textContent=t("next");
  openM("win");
  updateHud();
}
function useHint(){
  if(!cur||cur.over||cur.hints<=0)return;
  var open=[];for(var i=0;i<cur.d.diffs.length;i++)if(!cur.found[i])open.push(i);
  if(!open.length)return;
  // Hinweis auf einen noch offenen Unterschied (der dem Bildschirmmittelpunkt am naechsten liegt, sonst zufaellig)
  var pick=open[Math.floor(Math.random()*open.length)];
  var d=cur.d.diffs[pick];
  // bei Zoom: Ausschnitt auf den Hinweis zentrieren
  if(view.s>1){
    var px=d.x/(cur.d.w||1280)*view.w,py=d.y/(cur.d.h||960)*view.w*0.75*1; // oberes Bild
    view.x=view.bw/2-px*view.s;view.y=view.bh/2-py*view.s;clampView();apply();
  }
  addRing(d,"hint");
  cur.hints--;cur.hintsUsed++;
  snd("hint");haptic("tap");
  $("gMsg").textContent=t("hintShown");updateHud();
}

/* ---------- Eingaben: Tippen, Verschieben, Pinch ---------- */
var ptrs={},pinch=null,moved=false,downT=0,startPt=null,wasMulti=false;
function dist2(a,b){return Math.hypot(a.x-b.x,a.y-b.y);}
board.addEventListener("pointerdown",function(e){
  if(e.target.closest&&e.target.closest(".zoomctl"))return;
  try{board.setPointerCapture(e.pointerId);}catch(_){}
  ptrs[e.pointerId]={x:e.clientX,y:e.clientY};
  var ids=Object.keys(ptrs);
  if(ids.length===1){moved=false;wasMulti=false;downT=Date.now();startPt={x:e.clientX,y:e.clientY};}
  if(ids.length===2){
    wasMulti=true;var a=ptrs[ids[0]],b=ptrs[ids[1]];
    var r=board.getBoundingClientRect();
    pinch={d:dist2(a,b),s:view.s,cx:(a.x+b.x)/2-r.left,cy:(a.y+b.y)/2-r.top};
  }
});
board.addEventListener("pointermove",function(e){
  if(!ptrs[e.pointerId])return;
  var prev=ptrs[e.pointerId];var nx=e.clientX,ny=e.clientY;
  ptrs[e.pointerId]={x:nx,y:ny};
  var ids=Object.keys(ptrs);
  if(ids.length>=2&&pinch){
    var a=ptrs[ids[0]],b=ptrs[ids[1]];var r=board.getBoundingClientRect();
    var cx=(a.x+b.x)/2-r.left,cy=(a.y+b.y)/2-r.top;
    var ns=pinch.s*dist2(a,b)/pinch.d;
    var ox=view.x,oy=view.y;
    zoomAt(pinch.cx,pinch.cy,ns);
    view.x+=cx-pinch.cx;view.y+=cy-pinch.cy;pinch.cx=cx;pinch.cy=cy;clampView();apply();
    moved=true;return;
  }
  if(ids.length===1){
    if(!moved&&startPt&&Math.hypot(nx-startPt.x,ny-startPt.y)>9)moved=true;
    if(moved&&view.s>1){view.x+=nx-prev.x;view.y+=ny-prev.y;clampView();apply();}
  }
});
function endPtr(e,cancel){
  if(!ptrs[e.pointerId])return;
  var n=Object.keys(ptrs).length;
  delete ptrs[e.pointerId];
  if(n===2)pinch=null;
  if(n===1&&!cancel&&!moved&&!wasMulti&&Date.now()-downT<700)handleTap(e.clientX,e.clientY);
  if(Object.keys(ptrs).length===0){wasMulti=false;}
}
board.addEventListener("pointerup",function(e){endPtr(e,false);});
board.addEventListener("pointercancel",function(e){endPtr(e,true);});
board.addEventListener("wheel",function(e){
  e.preventDefault();var r=board.getBoundingClientRect();
  zoomAt(e.clientX-r.left,e.clientY-r.top,view.s*(e.deltaY<0?1.15:1/1.15));
},{passive:false});
$("zIn").onclick=function(){zoomAt(view.bw/2,view.bh/2,view.s*1.4);};
$("zOut").onclick=function(){zoomAt(view.bw/2,view.bh/2,view.s/1.4);};
window.addEventListener("resize",function(){setTimeout(layout,60);});
window.addEventListener("orientationchange",function(){setTimeout(layout,250);});
document.addEventListener("gesturestart",function(e){e.preventDefault();});
document.addEventListener("contextmenu",function(e){e.preventDefault();});

/* ---------- Buttons ---------- */
$("btnPlay").onclick=function(){ac();var n=nextLevel();if(!hasLevel(n))n=1;startLevel(n);};
$("btnLevels").onclick=function(){ac();renderLevels();show("levels");};
$("levelsBack").onclick=function(){renderHome();show("home");};
$("gameBack").onclick=function(){cur=null;closeM("win");renderLevels();show("levels");};
$("btnHint").onclick=useHint;
$("btnSettings").onclick=function(){openM("settingsM");};
$("btnInfo").onclick=function(){openM("infoM");};
var cl=document.querySelectorAll("[data-close]");
for(var i=0;i<cl.length;i++)cl[i].onclick=function(){closeM("settingsM");closeM("infoM");};
$("optSound").onchange=function(){save.sound=this.checked;persist();if(save.sound){ac();snd("tap");}};
$("optHaptics").onchange=function(){save.haptics=this.checked;persist();haptic("tap");};
$("btnReset").onclick=function(){if(window.confirm(t("resetQ"))){save.done={};persist();closeM("settingsM");renderHome();}};
$("winNext").onclick=function(){closeM("win");startLevel(cur.n+1);};
$("winRetry").onclick=function(){closeM("win");startLevel(cur.n);};
$("winMenu").onclick=function(){closeM("win");cur=null;renderLevels();show("levels");};
document.addEventListener("keydown",function(e){if(e.key==="h"||e.key==="H")useHint();});

/* Test-Zugriff (nur Lesen/Steuern fuer automatische Tests) */
window.__game={get:function(){return cur;},startLevel:startLevel,tap:handleTap,view:view,save:save,hint:useHint};

applyI18n();renderHome();
if("serviceWorker" in navigator&&location.protocol.indexOf("http")===0){navigator.serviceWorker.register("sw.js").catch(function(){});}
})();
