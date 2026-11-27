const $=s=>document.querySelector(s);
const screens=[...document.querySelectorAll('.screen')];
const data={date:"",time:"",movie:"",flavor:"",wish:""};
function show(id){screens.forEach(s=>s.classList.toggle('active',s.id===id));window.scrollTo({top:0,behavior:'smooth'})}
const quips=["طب استني بس اسمعي العرض الأول 😂","إنتِ رفضتي الفشار نفسه ولا أنا؟ 😭","هنختلف على الفيلم مش على النزول!","أنا عامل دراسة جدوى للفشار دي 🌚","الزرار بيجري من الإحراج مش أكتر 😂"];
let noCount=0;
$('#noBtn').addEventListener('click',()=>{const b=$('#noBtn');$('#quip').textContent=quips[noCount++%quips.length];const x=Math.random()*110-55,y=Math.random()*60-30;b.style.transform=`translate(${x}px,${y}px)`;});
$('#yesBtn').onclick=()=>show('schedule');
const dateInput=$('#dateInput'); const today=new Date(); const min=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);dateInput.min=min;
function blocked(date){const d=new Date(date+'T12:00:00').getDay();return [1,2,5,6].includes(d)}
dateInput.addEventListener('change',()=>{data.date=dateInput.value;data.time="";$('#timeInput').value="";$('#toMovie').disabled=true;if(!data.date)return;
 if(blocked(data.date)){const d=new Date(data.date+'T12:00:00').getDay();const why={1:"الاثنين: سكاشن ومحاضرات من الصبح، اليوم محجوز أكاديميًا 😂📚",2:"الثلاثاء: عندي معاد الدكتور، ممنوع حجز المواعيد الطبية المنافسة 🩺",5:"الجمعة: للأسف التصريح بالنزول مش في إيدي 🙈",6:"السبت: الشغل حاجزني بالحجز المؤكد 💼"};$('#dateHint').textContent=why[d];$('#dateInput').value="";data.date="";return;}
 $('#dateHint').textContent="اختيار موفق! دلوقتي اختاري الساعة ✨";
});
$('#timeInput').addEventListener('change',()=>{
 const t=$('#timeInput').value;data.time="";
 if(!data.date){$('#timeHint').textContent="اختاري اليوم الأول يا فندم 🗓️";$('#toMovie').disabled=true;return;}
 if(!t){$('#timeHint').textContent="اختاري وقت مناسب من 8 الصبح لحد 8 بالليل.";$('#toMovie').disabled=true;return;}
 if(t<"08:00"){const msgs=["ده معاد بيع لبن مش فشار يا هموسه 😂🥛","إحنا هنروح السينما ولا هنلحق الفجرية؟ 🌚","السينما لسه بتفرك عينيها، اصبري شوية 😂"];$('#timeHint').textContent=msgs[Math.floor(Math.random()*msgs.length)];$('#toMovie').disabled=true;return;}
 if(t>"20:00"){const msgs=["بعد 8 بالليل الفشار بيقفل المحل 😂🍿","الساعة دي هنكون رجعنا بنحلم بالفيلم مش بنتفرج عليه 🌚","السينما مش فاتحة وردية ليلية مخصوص لينا 😂"];$('#timeHint').textContent=msgs[Math.floor(Math.random()*msgs.length)];$('#toMovie').disabled=true;return;}
 data.time=t;$('#timeHint').textContent="تمام! كده الميعاد داخل حدود الفشار الرسمية 🍿";$('#toMovie').disabled=false;
});
$('#toMovie').onclick=()=>show('movie');
document.querySelectorAll('.movie-card').forEach(b=>b.onclick=()=>{document.querySelectorAll('.movie-card').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');data.movie=b.dataset.movie;$('#toPopcorn').disabled=false;});
$('#toPopcorn').onclick=()=>show('popcorn');
document.querySelectorAll('.flavor').forEach(b=>b.onclick=()=>{document.querySelectorAll('.flavor').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');data.flavor=b.dataset.flavor;$('#toWish').disabled=false;});
$('#toWish').onclick=()=>show('wish');
function prettyDate(s){return new Date(s+'T12:00:00').toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}
$('#finishBtn').onclick=async()=>{
 data.wish=$('#wishInput').value.trim();
 $('#ticketMovie').textContent='فيلم '+data.movie;
 $('#ticketDate').textContent=prettyDate(data.date)+' — '+data.time;
 $('#ticketFlavor').textContent='الفشار: '+data.flavor;
 $('#ticketWish').textContent=data.wish?('والاقتراح السري: '+data.wish):'تم تسجيل الحجز... والباقي مفاجآت 🤍';
 show('ticket');$('#saveStatus').textContent='جاري حفظ اختياراتك...';
 try{
  if(!window.APP_CONFIG?.SCRIPT_URL){$('#saveStatus').textContent='التجربة جاهزة، لكن الحفظ السحابي لم يُفعّل بعد. اربط Google Apps Script من ملف config.js.';return;}
  const payload={...data,createdAt:new Date().toISOString()};
  await fetch(window.APP_CONFIG.SCRIPT_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload)});
  $('#saveStatus').textContent='تم إرسال اختياراتك للحفظ 🤍';
 }catch(e){$('#saveStatus').textContent='الحفظ لم يكتمل. جربي تاني أو بلّغي صاحب الدعوة.';}
};
$('#againBtn').onclick=()=>show('schedule');
