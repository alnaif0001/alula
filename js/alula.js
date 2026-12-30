/* AlUla only: write a name in Dadanitic or Nabataean letters */
(function(){
'use strict';
var d=document,f=d.getElementById('cv-form');if(!f)return;
var ONA={'ه':'𐪀','ة':'𐪀','ل':'𐪁','ح':'𐪂','م':'𐪃','ق':'𐪄','و':'𐪅','ؤ':'𐪅','ش':'𐪆','ر':'𐪇','ب':'𐪈','ت':'𐪉','س':'𐪊','ك':'𐪋','ن':'𐪌','خ':'𐪍','ص':'𐪎','ف':'𐪐','ا':'𐪑','أ':'𐪑','ع':'𐪒','ض':'𐪓','ج':'𐪔','د':'𐪕','غ':'𐪖','ط':'𐪗','ز':'𐪘','ذ':'𐪙','ي':'𐪚','ث':'𐪛','ظ':'𐪜'};
/* Nabataean had 22 letters: the dotted Arabic pairs share one shape */
var NAB={'ا':'𐢁','أ':'𐢁','ب':'𐢃','ج':'𐢄','د':'𐢅','ذ':'𐢅','ه':'𐢇','ة':'𐢇','و':'𐢈','ؤ':'𐢈','ز':'𐢉','ح':'𐢊','خ':'𐢊','ط':'𐢋','ظ':'𐢋','ي':'𐢍','ك':'𐢏','ل':'𐢑','م':'𐢓','ن':'𐢕','ع':'𐢗','غ':'𐢗','ف':'𐢘','ص':'𐢙','ض':'𐢙','ق':'𐢚','ر':'𐢛','س':'𐢝','ش':'𐢝','ت':'𐢞','ث':'𐢞'};
var FIN={'𐢁':'𐢀','𐢃':'𐢂','𐢇':'𐢆','𐢍':'𐢌','𐢏':'𐢎','𐢑':'𐢐','𐢓':'𐢒','𐢕':'𐢔','𐢝':'𐢜'};
var WHY={ona:'أهل دادان كانوا يسقطون الألف الطويلة في وسط الكلمة، فأسقطناها. الحروف كما في الترميز الدولي للخطوط، وهي تقريب للمتعة وليست نقشًا.',nab:'حروف الأنباط أقل من حروفنا، فالدال والذال شكل واحد، ومثلهما السين والشين. النقط جاء بعدهم. وهذا تقريب للمتعة وليس نقشًا.'};
var inp=d.getElementById('cv-in'),out=d.getElementById('cv-out'),sub=d.getElementById('cv-sub'),slab=d.getElementById('slab'),note=d.getElementById('cv-note'),why=d.getElementById('cv-why'),abc=d.getElementById('abc'),sc='ona';
function norm(t){return t.replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[إٱءآ]/g,'أ').replace(/[ىئ]/g,'ي').replace(/پ/g,'ب').replace(/ڤ/g,'ف').replace(/چ/g,'ج').replace(/گ/g,'ك')}
function word(w,m){var a=w.split(''),o=[];
 a.forEach(function(c,i){if(c==='ا'&&i>0&&w.slice(0,i)!=='عبد')return;if(m[c])o.push(m[c])});
 if(m===NAB&&o.length>1){var l=o.length-1;o[l]=FIN[o[l]]||o[l]}
 return o.join('')}
function draw(){var raw=inp.value.trim(),m=sc==='ona'?ONA:NAB,t=norm(raw).split(/\s+/).map(function(w){return word(w,m)}).filter(Boolean).join(sc==='ona'?' 𐪝 ':' ');
 out.textContent=t||'؟';sub.textContent=t?raw:'اكتب الاسم بحروف عربية';slab.className='slab '+sc;slab.style.setProperty('--n',Math.max(4,Array.from(t).length));why.textContent=WHY[sc]}
function table(){var m=sc==='ona'?ONA:NAB;abc.textContent='';'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'.split('').forEach(function(c){var b=d.createElement('span'),i=d.createElement('i'),s=d.createElement('small');i.className=sc;i.textContent=m[c];s.textContent=c;b.appendChild(i);b.appendChild(s);abc.appendChild(b)})}
inp.addEventListener('input',function(){note.textContent='';draw()});
[].forEach.call(d.querySelectorAll('[data-sc]'),function(b){b.addEventListener('click',function(){sc=b.dataset.sc;[].forEach.call(d.querySelectorAll('[data-sc]'),function(x){x.setAttribute('aria-pressed',String(x===b))});draw();table()})});
f.addEventListener('submit',function(e){e.preventDefault();var ok=function(){note.textContent='انتسخت. بعض الأجهزة ما فيها هذي الخطوط فتظهر مربعات.'},no=function(){note.textContent='ما قدرنا ننسخ من هنا، ظلل الحروف وانسخها بيدك.'};
 try{navigator.clipboard.writeText(out.textContent).then(ok,no)}catch(x){no()}});
draw();table();
})();
