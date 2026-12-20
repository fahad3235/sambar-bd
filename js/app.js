(function(){
"use strict";
var C=window.SambarCore,lang=localStorage.getItem("sambardb-lang")||"en",tab="guide";
var T={
sub:{en:"Sambar Horin — Bangladesh's biggest deer, Critically Endangered here and recorded only in north-east and south-east evergreen forest. Guide, deer comparison, ID helper, places & threats, size tool, sighting log and quiz. Fully offline.",bn:"সম্বর হরিণ — বাংলাদেশের সবচেয়ে বড় হরিণ, এখানে মহাবিপন্ন, রেকর্ড শুধু উত্তর-পূর্ব ও দক্ষিণ-পূর্বের চিরসবুজ বনে। গাইড, হরিণ তুলনা, শনাক্ত সহায়ক, জায়গা ও হুমকি, আকার যাচাই, দেখার খাতা ও কুইজ। সম্পূর্ণ অফলাইন।"},
tabs:{guide:{en:"Guide",bn:"গাইড"},compare:{en:"Compare deer",bn:"হরিণ তুলনা"},identify:{en:"ID helper",bn:"শনাক্ত সহায়ক"},places:{en:"Places & threats",bn:"জায়গা ও হুমকি"},size:{en:"Size tool",bn:"আকার যাচাই"},log:{en:"My log",bn:"আমার খাতা"},quiz:{en:"Quiz",bn:"কুইজ"}},
search:{en:"Search English / বাংলা / scientific…",bn:"খুঁজুন English / বাংলা / বৈজ্ঞানিক…"},
all:{en:"All",bn:"সব"},place:{en:"Places",bn:"জায়গা"},threat:{en:"Threats",bn:"হুমকি"},
compareNote:{en:"Compare only: chital, hog deer and muntjac are here so you do not mistake them for sambar. All shoulder and weight figures are typical ranges — individual animals vary, and young animals are smaller. The muntjac weight bar is not shown because no verified typical range is used here.",bn:"শুধু তুলনার জন্য: চিত্রা, পাড়া ও মায়া হরিণ এখানে যাতে সম্বর বলে ভুল না হয়। কাঁধ ও ওজনের সব সংখ্যা সাধারণ পরিসর — প্রাণীভেদে বদলায়, ছোটরা আরও ছোট। মায়া হরিণের ওজনের বার দেখানো হয়নি, কারণ এখানে যাচাই করা সাধারণ পরিসর ব্যবহার করা হয়নি।"},
shoulder:{en:"cm typical shoulder",bn:"সেমি সাধারণ কাঁধ"},weight:{en:"kg typical weight",bn:"কেজি সাধারণ ওজন"},weightNA:{en:"weight not shown (no verified typical range used)",bn:"ওজন দেখানো হয়নি (যাচাই করা সাধারণ পরিসর ব্যবহার করা হয়নি)"},
habitat:{en:"Habitat / note",bn:"আবাস / নোট"},
safetyT:{en:"🦌 If you see one — keep it wild and keep the spot private",bn:"🦌 দেখলে — বন্য রাখুন, জায়গা গোপন রাখুন"},
safety:{en:"Watch from far, never chase, corner, feed or handle a sambar, and never share the exact spot publicly — this deer is Critically Endangered in Bangladesh, with mature individuals assessed in 2015 as not exceeding 250. Never buy sambar meat: overhunting is a main threat, and demand is what hunting supplies.",bn:"দূর থেকে দেখুন, কখনো তাড়া করবেন না, কোণঠাসা করবেন না, খাওয়াবেন না, ধরবেন না, আর সঠিক জায়গা প্রকাশ্যে জানাবেন না — এই হরিণ বাংলাদেশে মহাবিপন্ন, ২০১৫ সালের মূল্যায়নে পরিণত প্রাণী ২৫০-এর বেশি নয়। সম্বর হরিণের মাংস কখনো কিনবেন না: অতিরিক্ত শিকার প্রধান হুমকি, আর চাহিদাই শিকারকে জোগান দেয়।"},
idNote:{en:"A clue-ranking helper, not a certain identification — young sambar are smaller than the typical 110–160 cm shoulder, and the smaller deer overlap each other (hog deer 55–75 cm typical meets muntjac 40–62 cm). Never approach or chase a wild deer to check; photograph from far and let it leave.",bn:"এটি সূত্র মিলিয়ে ক্রম সাজানোর সহায়ক, নিশ্চিত শনাক্তকরণ নয় — ছোট সম্বর সাধারণ ১১০–১৬০ সেমি কাঁধের চেয়ে ছোট, আর ছোট হরিণদের পরিসর পরস্পর মিলে যায় (পাড়া হরিণ সাধারণ ৫৫–৭৫ সেমি, মায়া হরিণ ৪০–৬২ সেমি)। যাচাই করতে বন্য হরিণের কাছে যাবেন না, তাড়া করবেন না; দূর থেকে ছবি তুলে চলে যেতে দিন।"},
rank:{en:"Best matches",bn:"সবচেয়ে মিল"},
sizeIntro:{en:"Check an estimated shoulder height and weight against typical sambar ranges. Typical shoulder is 110–160 cm for all sexes — the source gives no separate male/female shoulder split, so none is invented here. Typical weight: males 180–270 kg (up to 350 kg reported), females 130–230 kg. This is a rough field check, not an identification — estimate from a safe distance, never approach to measure.",bn:"আনুমানিক কাঁধের উচ্চতা ও ওজন সম্বর হরিণের সাধারণ পরিসরের সঙ্গে মেলান। সাধারণ কাঁধ দুই লিঙ্গের জন্যই ১১০–১৬০ সেমি — উৎসে পুরুষ/স্ত্রীর আলাদা কাঁধের হিসাব নেই, তাই এখানে বানানো হয়নি। সাধারণ ওজন: পুরুষ ১৮০–২৭০ কেজি (৩৫০ কেজি পর্যন্ত জানা), স্ত্রী ১৩০–২৩০ কেজি। এটি মোটামুটি মাঠ-যাচাই, শনাক্তকরণ নয় — নিরাপদ দূরত্ব থেকে অনুমান করুন, মাপতে কাছে যাবেন না।"},
sex:{en:"Sex (if known)",bn:"লিঙ্গ (জানা থাকলে)"},male:{en:"Male",bn:"পুরুষ"},female:{en:"Female",bn:"স্ত্রী"},unknownSex:{en:"Not sure",bn:"নিশ্চিত নই"},
shoulderIn:{en:"Shoulder height (cm)",bn:"কাঁধের উচ্চতা (সেমি)"},weightIn:{en:"Weight (kg)",bn:"ওজন (কেজি)"},
band:{below:{en:"below typical",bn:"সাধারণের নিচে"},within:{en:"within typical",bn:"সাধারণের মধ্যে"},above:{en:"above typical",bn:"সাধারণের ওপরে"},invalid:{en:"invalid",bn:"অবৈধ"}},
sizeOut:{invalid:{en:"Enter a shoulder height and weight above 0.",bn:"০-এর বেশি কাঁধের উচ্চতা ও ওজন দিন।"},
within:{en:"Both within the typical sambar range for this sex — consistent with sambar size, but size alone never identifies a deer. Check look, group and habitat in the ID helper.",bn:"দুটোই এই লিঙ্গের সাধারণ সম্বর পরিসরের মধ্যে — আকারে মেলে, তবে শুধু আকারে হরিণ শনাক্ত হয় না। শনাক্ত সহায়কে চেহারা, দল ও আবাস দেখুন।"},
below:{en:"Both below typical — a young sambar, or a smaller deer: chital (typical shoulder about 90 cm), hog deer (55–75 cm) or muntjac (40–62 cm). Do not approach it.",bn:"দুটোই সাধারণের নিচে — ছোট সম্বর, অথবা ছোট হরিণ: চিত্রা (সাধারণ কাঁধ প্রায় ৯০ সেমি), পাড়া (৫৫–৭৫ সেমি) বা মায়া (৪০–৬২ সেমি)। কাছে যাবেন না।"},
above:{en:"Both above typical — beyond the typical sambar range. Re-estimate from a safe distance; note males up to 350 kg are reported, so weight alone can mislead, but a shoulder over 160 cm is outside the typical range used here.",bn:"দুটোই সাধারণের ওপরে — সাধারণ সম্বর পরিসরের বাইরে। নিরাপদ দূরত্ব থেকে আবার অনুমান করুন; পুরুষ ৩৫০ কেজি পর্যন্ত জানা আছে, তাই শুধু ওজনে ভুল হতে পারে, তবে ১৬০ সেমির বেশি কাঁধ এখানে ব্যবহৃত সাধারণ পরিসরের বাইরে।"},
mixed:{en:"Mixed result — one measure fits typical sambar size and the other does not. Estimates from a distance are rough; re-estimate safely and use the ID helper clues.",bn:"মিশ্র ফল — একটি মাপ সাধারণ সম্বরের আকারে মেলে, অন্যটি মেলে না। দূর থেকে অনুমান মোটামুটি হয়; নিরাপদে আবার অনুমান করে শনাক্ত সহায়কের সূত্র ব্যবহার করুন।"}},
logIntro:{en:"Your private log — stored only in this browser, ships empty. General area only, please: keep exact spots of this Critically Endangered deer private, and never buy sambar meat.",bn:"আপনার ব্যক্তিগত খাতা — শুধু এই ব্রাউজারেই থাকে, খালি অবস্থায় আসে। শুধু সাধারণ এলাকা লিখুন: এই মহাবিপন্ন হরিণের সঠিক জায়গা গোপন রাখুন, আর সম্বর হরিণের মাংস কখনো কিনবেন না।"},
date:{en:"Date",bn:"তারিখ"},placeL:{en:"Place (general area only)",bn:"জায়গা (শুধু সাধারণ এলাকা)"},count:{en:"How many (1–20)",bn:"কয়টি (১–২০)"},note:{en:"Note (optional)",bn:"নোট (ঐচ্ছিক)"},speciesL:{en:"Deer",bn:"হরিণ"},unknown:{en:"Not sure",bn:"নিশ্চিত নই"},
add:{en:"Add sighting",bn:"দেখা যোগ করুন"},del:{en:"Delete",bn:"মুছুন"},
total:{en:"sightings · animals counted",bn:"বার দেখা · মোট প্রাণী গোনা"},
empty:{en:"Nothing here yet.",bn:"এখানে এখনো কিছু নেই।"},
emptyLog:{en:"No sightings yet. A sambar sighting in Bangladesh would be extraordinary — log only the general area.",bn:"এখনো কোনো দেখা নেই। বাংলাদেশে সম্বর হরিণ দেখা অসাধারণ ঘটনা — শুধু সাধারণ এলাকা লিখুন।"},
err:{en:"Please fix: ",bn:"ঠিক করুন: "},
exportB:{en:"Export JSON",bn:"JSON রপ্তানি"},importB:{en:"Import JSON",bn:"JSON আমদানি"},eraseB:{en:"Erase all",bn:"সব মুছুন"},
eraseQ:{en:"Type DELETE to erase the whole log:",bn:"পুরো খাতা মুছতে DELETE লিখুন:"},
importErr:{en:"Import rejected: not a valid sambar-bd log.",bn:"আমদানি বাতিল: বৈধ sambar-bd খাতা নয়।"},
quizGo:{en:"Check answers",bn:"উত্তর যাচাই"},best:{en:"Best score",bn:"সেরা স্কোর"},score:{en:"You scored",bn:"আপনার স্কোর"}
};
function t(o){return o[lang]||o.en;}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function num(n){return C.fmt(n,lang);}
var main=document.getElementById("main"),tabsEl=document.getElementById("tabs");
function renderTabs(){tabsEl.innerHTML=Object.keys(T.tabs).map(function(k){return '<button type="button" data-tab="'+k+'" class="'+(tab===k?"on":"")+'">'+esc(t(T.tabs[k]))+"</button>";}).join("");
tabsEl.querySelectorAll("button").forEach(function(b){b.onclick=function(){tab=b.dataset.tab;render();};});
document.getElementById("sub").textContent=t(T.sub);
document.getElementById("lang").textContent=lang==="en"?"বাংলা":"English";
document.documentElement.lang=lang==="bn"?"bn":"en";}
function card(html,cls){return '<article class="card '+(cls||"")+'">'+html+"</article>";}
function viewGuide(){main.innerHTML='<section class="grid">'+C.FACTS.map(function(f){return card('<div class="icon">'+f.icon+'</div><h2>'+esc(t(f.t))+'</h2><p>'+esc(t(f.b))+'</p><p class="src">'+esc(f.s)+"</p>","fact");}).join("")+"</section>"+
card("<h2>"+esc(t(T.safetyT))+"</h2><p>"+esc(t(T.safety))+"</p>","safety");}
function rangeText(r){return r[0]===r[1]?num(r[0]):num(r[0])+"–"+num(r[1]);}
function viewCompare(){
main.innerHTML=card("<p>"+esc(t(T.compareNote))+'</p>')+'<input id="q" type="search" placeholder="'+esc(t(T.search))+'" aria-label="search"><section class="grid" id="list"></section>';
var q=document.getElementById("q"),list=document.getElementById("list");
function draw(){var items=C.searchItems(C.SPECIES,q.value);
list.innerHTML=items.length?items.map(function(c){var sp=Math.round(c.shoulder[1]/160*100);
var wHtml=c.weight?'<div class="bar"><span style="width:'+Math.round(c.weight[1]/300*100)+'%"></span></div><p class="src">'+rangeText(c.weight)+" "+esc(t(T.weight))+"</p>":'<p class="src">'+esc(t(T.weightNA))+"</p>";
return card("<h2>"+esc(t(c.name))+'</h2><p class="sci">'+esc(c.sci)+'</p><p>'+esc(t(c.marks))+'</p><p><b>'+esc(t(T.habitat))+":</b> "+esc(t(c.habitat))+'</p><div class="bar"><span style="width:'+sp+'%"></span></div><p class="src">'+rangeText(c.shoulder)+" "+esc(t(T.shoulder))+"</p>"+wHtml);}).join(""):card("<p>"+esc(t(T.empty))+"</p>");}
q.oninput=draw;draw();}
function viewIdentify(){var answers={};
main.innerHTML=card("<p>"+esc(t(T.idNote))+"</p>")+C.CLUES.map(function(cl){return card("<h2>"+esc(t(cl.q))+'</h2><div class="chips" data-clue="'+cl.id+'">'+cl.opts.map(function(o){return '<button type="button" data-v="'+o.v+'">'+esc(t(o))+"</button>";}).join("")+"</div>");}).join("")+
card("<h2>"+esc(t(T.rank))+'</h2><ol id="rank"></ol>');
function drawRank(){var r=C.idRank(answers);document.getElementById("rank").innerHTML=r.map(function(x){var c=C.SPECIES.filter(function(y){return y.id===x.id;})[0];return "<li>"+esc(t(c.name))+" — "+num(x.score)+"</li>";}).join("");}
main.querySelectorAll("[data-clue]").forEach(function(box){box.querySelectorAll("button").forEach(function(b){b.onclick=function(){answers[box.dataset.clue]=b.dataset.v;box.querySelectorAll("button").forEach(function(x){x.classList.toggle("on",x===b);});drawRank();};});});
drawRank();}
function viewPlaces(){var kind="all";
main.innerHTML='<input id="q" type="search" placeholder="'+esc(t(T.search))+'"><div class="chips" id="chips"></div><section class="grid" id="list"></section>';
var q=document.getElementById("q"),list=document.getElementById("list"),chips=document.getElementById("chips");
function drawChips(){chips.innerHTML=["all","place","threat"].map(function(k){return '<button type="button" data-k="'+k+'" class="'+(kind===k?"on":"")+'">'+esc(t(T[k]))+"</button>";}).join("");
chips.querySelectorAll("button").forEach(function(b){b.onclick=function(){kind=b.dataset.k;drawChips();draw();};});}
function draw(){var items=C.searchItems(C.PLACES.filter(function(p){return kind==="all"||p.kind===kind;}),q.value);
list.innerHTML=items.length?items.map(function(p){return card('<p class="tag">'+esc(t(T[p.kind]))+"</p><h2>"+esc(t(p.name))+"</h2><p>"+esc(t(p.note))+"</p>");}).join(""):card("<p>"+esc(t(T.empty))+"</p>");}
q.oninput=draw;drawChips();draw();}
function viewSize(){
main.innerHTML=card("<p>"+esc(t(T.sizeIntro))+'</p><label>'+esc(t(T.sex))+'<select id="sex"><option value="unknown">'+esc(t(T.unknownSex))+'</option><option value="male">'+esc(t(T.male))+'</option><option value="female">'+esc(t(T.female))+'</option></select></label><label>'+esc(t(T.shoulderIn))+'<input id="shoulder" type="number" min="0" step="1" value="130"></label><label>'+esc(t(T.weightIn))+'<input id="weight" type="number" min="0" step="1" value="200"></label><p id="sizeBands"></p><p id="sizeOut"></p>');
var sex=document.getElementById("sex"),sh=document.getElementById("shoulder"),wt=document.getElementById("weight");
function draw(){var r=C.sizeCheck(sh.value,wt.value,sex.value);
document.getElementById("sizeOut").textContent=t(T.sizeOut[r.overall]);
document.getElementById("sizeBands").textContent=r.overall==="invalid"?"":t(T.shoulderIn)+": "+t(T.band[r.shoulder])+" ("+rangeText(r.range.shoulder)+" cm) · "+t(T.weightIn)+": "+t(T.band[r.weight])+" ("+rangeText(r.range.weight)+" kg)";}
sex.onchange=draw;sh.oninput=draw;wt.oninput=draw;draw();}
function loadLog(){try{var v=JSON.parse(localStorage.getItem("sambardb-log")||"[]");return Array.isArray(v)?v:[];}catch(e){return[];}}
function saveLog(v){localStorage.setItem("sambardb-log",JSON.stringify(v));}
function today(){var d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function speciesName(id){var c=C.SPECIES.filter(function(y){return y.id===id;})[0];return c?t(c.name):t(T.unknown);}
function viewLog(){var log=loadLog();
var opts=C.SPECIES.map(function(c){return '<option value="'+c.id+'">'+esc(t(c.name))+"</option>";}).join("")+'<option value="unknown">'+esc(t(T.unknown))+"</option>";
main.innerHTML=card("<p>"+esc(t(T.logIntro))+'</p><form id="f"><label>'+esc(t(T.date))+'<input name="date" type="date" required></label><label>'+esc(t(T.placeL))+'<input name="place" type="text" maxlength="120"></label><label>'+esc(t(T.speciesL))+'<select name="species">'+opts+'</select></label><label>'+esc(t(T.count))+'<input name="count" type="number" min="1" max="20" value="1"></label><label>'+esc(t(T.note))+'<input name="note" type="text" maxlength="300"></label><button class="primary" type="submit">'+esc(t(T.add))+'</button><p id="err" role="alert"></p></form>')+
card('<p id="tot"></p><div id="entries"></div><div class="row"><button id="exp" type="button">'+esc(t(T.exportB))+'</button><label class="filebtn">'+esc(t(T.importB))+'<input id="imp" type="file" accept="application/json" hidden></label><button id="erase" type="button">'+esc(t(T.eraseB))+"</button></div>");
function draw(){var animals=log.reduce(function(s,x){return s+Number(x.count||0);},0);
document.getElementById("tot").textContent=num(log.length)+" / "+num(animals)+" — "+t(T.total);
document.getElementById("entries").innerHTML=log.length?log.map(function(x,i){return '<div class="entry"><span>'+esc(x.date)+" · "+esc(x.place)+" · "+esc(speciesName(x.species))+" · ×"+num(x.count)+(x.note?" · "+esc(x.note):"")+'</span><button type="button" data-del="'+i+'">'+esc(t(T.del))+"</button></div>";}).join(""):"<p>"+esc(t(T.emptyLog))+"</p>";
main.querySelectorAll("[data-del]").forEach(function(b){b.onclick=function(){log.splice(+b.dataset.del,1);saveLog(log);draw();};});}
document.getElementById("f").onsubmit=function(e){e.preventDefault();var fd=new FormData(e.target);
var x={date:fd.get("date"),place:String(fd.get("place")||"").trim(),species:fd.get("species"),count:Number(fd.get("count")),note:String(fd.get("note")||"").trim()};
var errs=C.validateSighting(x,today());
if(errs.length){document.getElementById("err").textContent=t(T.err)+errs.join(", ");return;}
log.push(x);log.sort(function(a,b){return a.date<b.date?1:-1;});saveLog(log);e.target.reset();document.getElementById("err").textContent="";draw();};
document.getElementById("exp").onclick=function(){var blob=new Blob([JSON.stringify(log,null,2)],{type:"application/json"});var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="sambar-bd-sightings.json";a.click();URL.revokeObjectURL(a.href);};
document.getElementById("imp").onchange=function(e){var file=e.target.files[0];if(!file)return;file.text().then(function(txt){var parsed;try{parsed=JSON.parse(txt);}catch(err){parsed=null;}
var valid=C.validateImport(parsed,today());
if(!valid){document.getElementById("err").textContent=t(T.importErr);return;}
log=valid;saveLog(log);draw();});};
document.getElementById("erase").onclick=function(){if(prompt(t(T.eraseQ))==="DELETE"){log=[];saveLog(log);draw();}};
draw();}
function viewQuiz(){var best=Number(localStorage.getItem("sambardb-best")||0);
main.innerHTML=card('<p>'+esc(t(T.best))+": "+num(best)+" / "+num(C.QUIZ.length)+'</p><form id="qf">'+C.QUIZ.map(function(q,i){return "<fieldset><legend>"+num(i+1)+". "+esc(t(q.q))+"</legend>"+q.opts.map(function(o,j){return '<label class="opt"><input type="radio" name="q'+i+'" value="'+j+'"> '+esc(t(o))+"</label>";}).join("")+'<p class="why" id="why'+i+'"></p></fieldset>';}).join("")+'<button class="primary" type="submit">'+esc(t(T.quizGo))+'</button><p id="out"></p></form>');
document.getElementById("qf").onsubmit=function(e){e.preventDefault();var picked=C.QUIZ.map(function(q,i){var el=document.querySelector('input[name="q'+i+'"]:checked');return el?Number(el.value):-1;});
var s=C.quizScore(picked);
C.QUIZ.forEach(function(q,i){document.getElementById("why"+i).textContent=(picked[i]===q.ans?"✓ ":"✗ ")+t(q.why);});
if(s>best){best=s;localStorage.setItem("sambardb-best",String(best));}
document.getElementById("out").textContent=t(T.score)+": "+num(s)+" / "+num(C.QUIZ.length);};
}
function render(){renderTabs();({guide:viewGuide,compare:viewCompare,identify:viewIdentify,places:viewPlaces,size:viewSize,log:viewLog,quiz:viewQuiz})[tab]();}
document.getElementById("lang").onclick=function(){lang=lang==="en"?"bn":"en";localStorage.setItem("sambardb-lang",lang);render();};
render();
})();
