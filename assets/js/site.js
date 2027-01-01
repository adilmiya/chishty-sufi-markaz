(function(){
'use strict';
var d=document,$=function(s,r){return(r||d).querySelector(s)},$$=function(s,r){return[].slice.call((r||d).querySelectorAll(s))};
d.documentElement.classList.add('js');

// what is still below the screen rises gently when you reach it; without this script everything is simply there
var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
if('IntersectionObserver' in window&&!still){
  var known=new WeakSet(),seen=new IntersectionObserver(function(l){l.forEach(function(x){
    var t=x.target,below=!known.has(t)&&x.boundingClientRect.top>innerHeight;known.add(t);
    if(below)t.classList.add('pre');else if(x.isIntersecting||!t.classList.contains('pre')){seen.unobserve(t);t.classList.remove('pre')}
  })},{rootMargin:'0px 0px -14% 0px'});
  $$('[data-in]').forEach(function(x){seen.observe(x)});
}

// navigation
var burger=$('.burger'),nav=$('#nav'),subs=[];
// on a phone the menu opens with the part of the website the visitor is in
function setNav(o){nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);if(o)subs.forEach(function(s){if(s.here)s.set(true)})}
if(burger)burger.addEventListener('click',function(){setNav(!nav.classList.contains('open'))});
function folded(){return burger&&getComputedStyle(burger).display!=='none'}
$$('.has').forEach(function(li){
  var b=$('button',li);
  function set(o){li.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}
  subs.push({set:set,here:b.classList.contains('on')});
  b.addEventListener('click',function(){set(!li.classList.contains('open'))});
  li.addEventListener('focusout',function(e){if(!folded()&&!li.contains(e.relatedTarget))set(false)});
  d.addEventListener('click',function(e){if(!folded()&&!li.contains(e.target))set(false)});
  li.addEventListener('keydown',function(e){if(e.key==='Escape'&&li.classList.contains('open')){set(false);b.focus();e.stopPropagation()}});
});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav&&nav.classList.contains('open')){setNav(false);burger.focus()}});
// a tablet turned on its side gets the long menu, with nothing open
var wideNav=burger&&window.matchMedia&&matchMedia('(min-width:79.01rem)');
if(wideNav&&wideNav.addEventListener)wideNav.addEventListener('change',function(e){if(e.matches){setNav(false);subs.forEach(function(s){s.set(false)})}});

// shijra
var sh=$('[data-shijra]'),tools=$('[data-tools]');
function press(b){$$('button',b.parentNode).forEach(function(x){x.setAttribute('aria-pressed',x===b)})}
function all(o){$$('details',sh).forEach(function(x){x.open=o})}
if(sh){
  if(tools){
    tools.hidden=false;
    tools.addEventListener('click',function(e){
      var b=e.target.closest('button');if(!b)return;
      if(b.dataset.view){press(b);sh.classList.toggle('text-only',b.dataset.view==='text');all(b.dataset.view==='text')}
      if(b.dataset.names){press(b);sh.dataset.nShow=b.dataset.names}
      if(b.dataset.all)all(b.dataset.all==='open');
    });
  }
  var openHash=function(){var id=decodeURIComponent(location.hash.slice(1)),n=id&&d.getElementById(id),x=n&&n.matches('.node')&&$('details',n);if(x){x.open=true;n.scrollIntoView()}};
  window.addEventListener('hashchange',openHash);openHash();
}
// the Shijra to read: one script, the other, or both
var seg=$('[data-seg]');
if(seg){
  var sl=$('.sj-l'),see=function(v){sl.dataset.see=v;press($('[data-v='+v+']',seg))};
  seg.hidden=false;see(matchMedia('(max-width:50rem)').matches?'own':'both');
  seg.addEventListener('click',function(e){var b=e.target.closest('button');if(b)see(b.dataset.v)});
}

// text folding for search: case, Latin accents and apostrophes
function fold(s){return(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u093c\u064b-\u065f\u0670\u0612-\u0614\u2018\u2019\u02bb\u02bc'`]/g,'').replace(/\u064a/g,'\u06cc').replace(/\u0643/g,'\u06a9').replace(/\s+/g,' ').trim()}

// library
var lib=$('[data-lib]');
if(lib){
  lib.hidden=false;
  var items=$$('[data-items] li'),sel=$$('select',lib),q=$('input',lib),cnt=$('[data-count]'),none=$('[data-none]');
  sel.forEach(function(s){
    var f=s.dataset.f,seen={};
    items.forEach(function(i){var v=i.dataset[f];if(v&&v!=='All periods')seen[v]=1});
    var keys=Object.keys(seen);if(f!=='period')keys.sort();else keys.sort(function(a,b){return parseInt(a,10)-parseInt(b,10)});
    keys.forEach(function(v){s.add(new Option(v,v))});
  });
  var run=function(){
    var w=fold(q.value).split(' '),n=0;
    items.forEach(function(i){
      var t=fold(i.textContent+' '+i.dataset.subject+' '+i.dataset.person),ok=w.every(function(x){return t.indexOf(x)>-1})&&sel.every(function(s){return!s.value||i.dataset[s.dataset.f]===s.value});
      i.hidden=!ok;if(ok)n++;
    });
    cnt.textContent=n+(n===1?' item':' items');none.hidden=n>0;
  };
  lib.addEventListener('input',run);lib.addEventListener('submit',function(e){e.preventDefault()});run();
}

// site search
var sf=$('[data-search]');
if(sf){
  var out=$('[data-results]'),c2=$('[data-count]'),box=$('input',sf),idx=null;
  var same='gharib garib gareeb ghareeb|khwaja khawaja khaja|nawaz navaz|moinuddin muinuddin moeenuddin mueenuddin moin-ud-din|chishti chishty chisti chishtiya|zikr dhikr zikar zikir jikr|pir peer|murshid murshad shaykh sheikh|khatm khatam khatme|khwajgan khwajagan khawajgan|durood darood durud darud|bayat baiat bait baiyat|silsila silsilah|shijra shajra shijrah|qawwali qawali|fatiha fateha|dargah darga|chhati chatti chhatti chhathi|muraqaba meditation|sabir sabri|awliya auliya aulia|love mohabbat ishq|pehchan pehchaan pahchan|peace sukoon|awrad aurad wazifa wazaif wird vazifa|tasbih tasbeeh tasbeh|tahajjud tahajud tahajjut|shariat sharia shariah shariyat|haqiqat haqiqa haqeeqat hakikat|marifat marifa maarifat maarfat irfan|khadim khaddam khadims khuddam|mureed murid|quran koran|salah salat namaz prayer|dua duaa duain|manqabat naat qasida|hidayat hidayah|gaddi gadi|nashin nasheen nashi|sajjada sajjadah|urs uras'.split('|').map(function(g){return g.split(' ')});
  var show=function(){
    var raw=box.value.trim(),w=fold(raw).split(/[\s?.,!؟،।]+/).filter(Boolean).map(function(x){return same.filter(function(g){return g.indexOf(x)>-1})[0]||[x]});out.textContent='';
    if(!w.length){c2.textContent='';return}
    var hits=idx.map(function(p){
      var t=fold(p.t),x=fold(p.d+' '+p.x),s=0,m=0;
      w.forEach(function(g){var a=0,b=0;g.forEach(function(y){if(t.indexOf(y)>-1)a=10;b+=x.split(y).length-1});if(a||b)m++;s+=a+Math.min(b,8)});
      return{p:p,s:s,m:m};
    }),full=hits.filter(function(h){return h.m===w.length}),near=!full.length;
    hits=(near?hits.filter(function(h){return h.m>=w.length/2}):full).sort(function(a,b){return b.m-a.m||b.s-a.s}).slice(0,near?10:40);
    c2.textContent=hits.length?near?'No page has all of these words. These come closest.':hits.length+(hits.length===1?' result':' results'):'Nothing found. Try another spelling, for example Moinuddin or Fariduddin.';
    hits.forEach(function(h){
      var li=d.createElement('li'),a=d.createElement('a'),l=(h.p.u.match(/(?:^|\/)(ur|hi)\//)||[])[1];a.href=h.p.u;if(l)a.lang=l;if(l==='ur')a.dir='rtl';
      [['small',h.p.k],['b',h.p.t],['span',h.p.d]].forEach(function(x){var e=d.createElement(x[0]);e.textContent=x[1];a.appendChild(e)});
      li.appendChild(a);out.appendChild(li);
    });
  };
  var go=function(){if(idx)return show();fetch(out.dataset.index).then(function(r){return r.json()}).then(function(j){idx=j;show()}).catch(function(){c2.textContent='Search could not be loaded. Please try the Library page.'})};
  sf.addEventListener('submit',function(e){e.preventDefault();go();try{history.replaceState(null,'','?q='+encodeURIComponent(box.value))}catch(x){}});
  var q0=new URLSearchParams(location.search).get('q');if(q0){box.value=q0;go()}
}

// contact
var cf=$('.cform');
var ab=cf&&(location.search.match(/[?&]about=(path|dua|live|visit)/)||[])[1];
if(ab)$('[data-about='+ab+']',cf).selected=true;
if(cf)cf.addEventListener('submit',function(e){
  e.preventDefault();
  var n=cf.elements.name,m=cf.elements.message,bad=[n,m].filter(function(x){var b=!x.value.trim();x.setAttribute('aria-invalid',b);return b});
  $('.err',cf).hidden=!bad.length;if(bad.length){bad[0].focus();return}
  var pl=cf.elements.place&&cf.elements.place.value.trim();
  location.href='https://wa.me/'+cf.dataset.wa+'?text='+encodeURIComponent('Assalamu alaikum. My name is '+n.value.trim()+(pl?', from '+pl:'')+'.\nSubject: '+cf.elements.topic.value+'\n\n'+m.value.trim());
});

// today: Ajmer time, one verse and one act a day
var today=Math.floor((Date.now()+198e5)/864e5),lang=d.documentElement.lang;
// the visitor's own day, so that a count kept abroad does not start again in the evening
var here2=new Date(),mine=here2.getFullYear()*1e4+here2.getMonth()*100+here2.getDate();
$$('[data-days]').forEach(function(ol){$$('li',ol).forEach(function(li,i,a){li.hidden=i!==today%a.length})});

// Islamic date for India: one day after Umm al-Qura
var loc={en:'en-GB',ur:'ur-PK-u-nu-latn',hi:'hi-IN-u-nu-latn'}[lang]||'en-GB',hm={
  en:['Muharram','Safar','Rabi al-awwal','Rabi al-thani','Jumada al-ula','Jumada al-thani','Rajab','Sha\u2018ban','Ramadan','Shawwal','Dhu al-qa\u2018da','Dhu al-hijja'],
  ur:['محرم','صفر','ربیع الاول','ربیع الثانی','جمادی الاول','جمادی الثانی','رجب','شعبان','رمضان','شوال','ذی القعدہ','ذی الحجہ'],
  hi:['मुहर्रम','सफ़र','रबीउल अव्वल','रबीउस्सानी','जमादिउल अव्वल','जमादिउस्सानी','रजब','शाबान','रमज़ान','शव्वाल','ज़िलक़ादा','ज़िलहिज्जा']}[lang];
var hf;try{hf=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'numeric',year:'numeric',timeZone:'UTC'});if(hf.resolvedOptions().calendar!=='islamic-umalqura')hf=null}catch(x){hf=null}
if(hf&&$('[data-hijri],[data-next],[data-chhati],[data-next-chhati]')){
  var hij=function(n){var o={};hf.formatToParts(new Date((n-1)*864e5)).forEach(function(p){o[p.type]=parseInt(p.value,10)});return o};
  var greg=function(n,o){return new Intl.DateTimeFormat(loc,Object.assign({timeZone:'UTC',day:'numeric',month:'long'},o)).format(new Date(n*864e5))};
  var h0=hij(today);
  $$('[data-hijri]').forEach(function(e){e.textContent=greg(today,{weekday:'long',year:'numeric'})+' \u00b7 '+h0.day+' '+hm[h0.month-1]+' '+h0.year});
  var nx=$('[data-next]');
  if(nx){
    var when={};for(var n=today;n<today+356;n++){var h=hij(n),k=h.month+'-'+h.day;if(!when[k])when[k]=n}
    var best=JSON.parse($('[data-urs]').textContent).map(function(u){return{n:when[u[0]+'-'+u[1]],u:u}}).filter(function(x){return x.n}).sort(function(a,b){return a.n-b.n})[0];
    if(best){var na=$('a',nx);na.textContent=best.u[2];na.href=best.u[3];$('em',nx).textContent=best.u[1]+' '+hm[best.u[0]-1]+' \u00b7 '+greg(best.n);nx.hidden=false}
    $$('.cal li').forEach(function(li){var w=when[li.dataset.m+'-'+li.dataset.d];if(w){$('time',li).textContent=greg(w,{year:'numeric'});if(best&&w===best.n)li.classList.add('soon')}});
  }
  $$('[data-next-chhati]').forEach(function(e){
    var n=today,h=h0;while(h.day!==6)h=hij(++n);
    $('b',e).textContent=greg(n,{weekday:'long',year:'numeric'});$('em',e).textContent='6 '+hm[h.month-1]+' '+h.year;
  });
  $$('[data-chhati]').forEach(function(ol){
    for(var n=today,c=0;c<12;n++){var h=hij(n);if(h.day===6){c++;var li=d.createElement('li'),b=d.createElement('b'),t=d.createElement('span');b.textContent=greg(n,{year:'numeric'});t.textContent='6 '+hm[h.month-1]+(h.month===7?' \u00b7 '+({ur:'عرس',hi:'उर्स'}[lang]||'Urs'):'');li.appendChild(b);li.appendChild(t);ol.appendChild(li)}}
  });
}

// dhikr counter, kept on this device only
var ca=$('[data-count-app]');
if(ca){
  var tapper=$('.tapper',ca),num=$('.num',ca),of=$('.of',ca),ring=$('.ring',ca),tl=$('.tap-l',ca),cur,st={};
  try{st=JSON.parse(localStorage.getItem('dhikr'))||{}}catch(x){}
  if(st.day!==mine)st={day:mine,c:{}};
  var draw=function(){var c=st.c[cur.dataset.k]||0,g=+cur.dataset.n;num.textContent=c;of.textContent='/ '+g;ring.style.strokeDashoffset=100-Math.min(c/g,1)*100;var s=c>=g?tl.dataset.done:tl.dataset.tap;if(tl.textContent!==s)tl.textContent=s;ca.classList.toggle('full',c>=g)};
  var keep=function(){try{localStorage.setItem('dhikr',JSON.stringify(st))}catch(x){}};
  var pick=function(b){cur=b;press(b);$$('.dv',ca).forEach(function(v){v.toggleAttribute('data-off',v.dataset.v!==b.dataset.k)});draw()};
  tapper.hidden=false;ca.classList.add('live');
  $$('.dk button',ca).forEach(function(b){b.addEventListener('click',function(){pick(b)})});
  $('.tap',ca).addEventListener('click',function(){var k=cur.dataset.k;st.c[k]=(st.c[k]||0)+1;draw();keep();if(navigator.vibrate)navigator.vibrate(st.c[k]===+cur.dataset.n?[60,60,120]:12)});
  $('.again',ca).addEventListener('click',function(){st.c[cur.dataset.k]=0;draw();keep()});
  pick($('.dk button',ca));
}

// one wird at a time with its count: Khatm-e-Khwajgan (shared by the people who sit), the awrad of the day, the twelve tasbih
var ka=$('[data-sheet]');
if(ka){
  var key=ka.dataset.sheet,day=ka.hasAttribute('data-daily')?mine:0,rows=$$('li[data-n]'),tabs=$$('[data-tab]',ka),ks={p:1,i:0,c:{}},kn=$('.num',ka),kl=$('.tap-l',ka),kth=$('.thread',ka),ke=$('.kh-end',ka),now=$('[data-now]',ka),bk=$('[data-go="-1"]',ka),fw=$('[data-go="1"]',ka),awake,rest;
  try{var s0=JSON.parse(localStorage.getItem(key));if(s0&&s0.c&&rows[s0.i]&&(s0.day||0)===day)ks=s0}catch(x){}
  ks.day=day;
  var part=function(r){return r.closest('[data-g]')},set=function(r){var g=part(r);return rows.filter(function(x){return part(x)===g})};
  var share=function(r){return Math.ceil(+r.dataset.n/ks.p)},done=function(r){return(ks.c[rows.indexOf(r)]||0)>=share(r)};
  var ksave=function(){try{localStorage.setItem(key,JSON.stringify(ks))}catch(x){}};
  var kdraw=function(){
    var r=rows[ks.i],c=ks.c[ks.i]||0,g=share(r),full=c>=g,t=full?kl.dataset.done:kl.dataset.tap;
    kn.textContent=c;$('.of',ka).textContent='/ '+g;$('.ring',ka).style.strokeDashoffset=100-Math.min(c/g,1)*100;
    if(kl.textContent!==t)kl.textContent=t;
    ka.classList.toggle('full',full);fw.classList.toggle('gold',full);fw.classList.toggle('line',!full);
    rows.forEach(function(x){x.classList.toggle('ok',done(x))});
    tabs.forEach(function(b){b.classList.toggle('all',$$('[data-g='+b.dataset.tab+'] li').every(done))});
  };
  var kshow=function(){
    var r=rows[ks.i],g=set(r),k=g.indexOf(r),src=r.dataset.x?d.getElementById('w-'+r.dataset.x):r,a=$('.kh-a',src),st=$('.kh-step',ka),h;
    now.textContent='';
    if(r.parentNode.dataset.w){var w=d.createElement('p');w.className='kh-when';w.textContent=r.parentNode.dataset.w;now.appendChild(w)}
    [].forEach.call($('.kh-w',src).children,function(x){var y=x.cloneNode(true);if(y.nodeName==='H3'){y=h=d.createElement('h2');h.textContent=x.textContent}now.appendChild(y)});
    if(a){a=a.cloneNode(true);a.classList.remove('rep');now.insertBefore(a,h.nextSibling)}
    now.classList.toggle('long',src.classList.contains('long'));
    if(now.classList.contains('in')){now.classList.remove('in');void now.offsetWidth}now.classList.add('in');
    st.textContent=st.dataset.step.replace('{a}',k+1).replace('{b}',g.length);
    kth.textContent='';g.forEach(function(x,i){var b=d.createElement('i');b.className=i===k?'at':i<k||done(x)?'on':'';kth.appendChild(b)});
    rows.forEach(function(x){x.classList.toggle('at',x===r)});
    tabs.forEach(function(b){b.setAttribute('aria-pressed',part(r).dataset.g===b.dataset.tab)});
    bk.disabled=!k;kdraw();
  };
  var kpeople=function(){
    if(!$('output',ka))return;
    $('output',ka).textContent=ks.p;$('[data-p="-1"]',ka).disabled=ks.p<2;
    rows.forEach(function(r){var e=$('[data-each]',r);e.hidden=ks.p<2;e.textContent=e.dataset.each.replace('{n}',share(r))});
  };
  var kend=function(o){ke.hidden=!o;$('.kh-now',ka).hidden=o;if(o)$$('i',kth).forEach(function(b){b.className='on'})};
  var kgo=function(i){ks.i=i;kend(false);kshow();ksave()};
  var open1=function(id){var g=$$('[data-g='+id+'] li'),f=g.filter(function(r){return!done(r)})[0]||g[0];kgo(rows.indexOf(f))};
  // the screen stays lit while you count, and for two minutes after the last touch
  var lit=function(){
    clearTimeout(rest);rest=setTimeout(function(){if(awake){awake.release().catch(function(){});awake=null}},12e4);
    if(!awake&&navigator.wakeLock)navigator.wakeLock.request('screen').then(function(l){awake=l;l.addEventListener('release',function(){awake=null})}).catch(function(){});
  };
  ka.hidden=false;
  $$('[data-p]',ka).forEach(function(b){b.addEventListener('click',function(){ks.p=Math.min(99,Math.max(1,ks.p+Number(b.dataset.p)));kpeople();kdraw();ksave()})});
  tabs.forEach(function(b){b.addEventListener('click',function(){open1(b.dataset.tab)})});
  $('.tap',ka).addEventListener('click',function(){ks.c[ks.i]=(ks.c[ks.i]||0)+1;kdraw();ksave();lit();if(navigator.vibrate)navigator.vibrate(ks.c[ks.i]===share(rows[ks.i])?[60,60,120]:12)});
  $$('[data-go]',ka).forEach(function(b){b.addEventListener('click',function(){
    var g=set(rows[ks.i]),n=g.indexOf(rows[ks.i])+Number(b.dataset.go);if(n<0)return;
    if(n>=g.length){kend(true);ke.focus();return}
    kgo(rows.indexOf(g[n]));
  })});
  $('[data-reset]',ka).addEventListener('click',function(){var g=set(rows[ks.i]);g.forEach(function(r){delete ks.c[rows.indexOf(r)]});kgo(rows.indexOf(g[0]));$('.tap',ka).focus()});
  rows.forEach(function(r,i){var a=r.dataset.x&&$('a',r);if(a)a.addEventListener('click',function(e){e.preventDefault();kgo(i);ka.scrollIntoView();$('.tap',ka).focus({preventScroll:true})})});
  kpeople();
  if(tabs.length){var hr=new Date().getHours();open1(hr<4?'sleep':hr<12?'fajr':hr<16?'zuhr':hr<18?'asr':hr<20?'maghrib':hr<22?'isha':'sleep')}else kshow();
}
$$('[data-print]').forEach(function(b){b.hidden=false;b.addEventListener('click',function(){window.print()})});

// Sit by the lamp: a silent timer
var la=$('[data-lamp]');
if(la){
  var ln=JSON.parse($('[data-lines]',la).textContent),lc=$('.lamp-c',la),lt=$('.lamp-t',la),ls=$('.lamp-s',la),ld=$('.lamp-d',la),line=$('.lamp-line',la),timer,lock,others;
  var say=function(t){if(line.textContent!==t){line.classList.remove('in');line.textContent=t;void line.offsetWidth;line.classList.add('in')}};
  var still=function(o){
    d.documentElement.classList.toggle('sitting',o);
    others=others||[$('.top'),$('.foot')].concat($$('#main>*').filter(function(x){return x!==la}));
    others.forEach(function(x){if(x)x.inert=o});
  };
  var stop=function(done){
    clearInterval(timer);if(lock){lock.release().catch(function(){});lock=null}
    still(false);ls.hidden=true;lt.hidden=done;ld.hidden=!done;
    if(done){ld.focus();if(navigator.vibrate)navigator.vibrate(200)}else $('[data-light]',la).focus();
  };
  var sit=function(){
    var total=$('input:checked',la).value*60,t0=Date.now(),left=$('.lamp-left span',la),ended=0;
    lt.hidden=ld.hidden=true;ls.hidden=false;still(true);window.scrollTo(0,0);$('[data-out]',la).focus();
    if(navigator.wakeLock)navigator.wakeLock.request('screen').then(function(w){lock=w}).catch(function(){});
    var run=function(){
      var s=(Date.now()-t0)/1000,r=Math.max(0,Math.ceil(total-s));
      left.textContent=Math.floor(r/60)+':'+('0'+r%60).slice(-2);
      if(s<total){var q=total>60?14:11,i=Math.floor(s/q);if(i<ln.l.length)say(ln.l[i]);else if(total>60&&s>total/2&&s<total/2+20)say(ln.m);else say('')}
      else{say(ln.e);if(++ended>12)stop(true)}
    };
    run();timer=setInterval(run,500);
  };
  lc.hidden=false;
  $('[data-light]',la).addEventListener('click',sit);
  $('[data-again]',la).addEventListener('click',function(){ld.hidden=true;lt.hidden=false;$('[data-light]',la).focus()});
  $('[data-out]',la).addEventListener('click',function(){stop(false)});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&!ls.hidden)stop(false)});
}

// sunset at Ajmer (26.456 N, 74.628 E), from the sunrise equation
function ajmerSunset(day){
  var r=Math.PI/180,sin=function(x){return Math.sin(x*r)},cos=function(x){return Math.cos(x*r)};
  var j=day-10957-74.628/360,m=(357.5291+.98560028*j)%360,c=1.9148*sin(m)+.02*sin(2*m)+.0003*sin(3*m),l=(m+c+282.9372)%360;
  var noon=2451545+j+.0053*sin(m)-.0069*sin(2*l),sd=sin(l)*sin(23.4397),w=Math.acos((sin(-.833)-sin(26.456)*sd)/(cos(26.456)*Math.sqrt(1-sd*sd)))/r;
  return(noon+w/360-2440587.5)*864e5;
}
$$('[data-ajmer]').forEach(function(aj){
  var f=new Intl.DateTimeFormat(loc,{timeZone:'Asia/Kolkata',hour:'numeric',minute:'2-digit',hour12:true}),set=ajmerSunset(today);
  var up=function(){
    var m=Math.round((set-Date.now())/6e4);
    $('[data-now]',aj).textContent=f.format(new Date());
    $('[data-set]',aj).textContent=aj.dataset.about+' '+f.format(new Date(set));
    $('[data-left]',aj).textContent=m>0?aj.dataset.before.replace('{h}',Math.floor(m/60)).replace('{m}',m%60):aj.dataset.after;
  };
  aj.hidden=false;up();setInterval(up,2e4);
});

// words of the path: find one
var wl=$('[data-wds]');
if(wl){
  var wf=$('.wds-f',wl),wi=$('input',wf),wc=$('.count',wf),ws=$$('.wg dl>div',wl).map(function(e){return{e:e,t:fold($('dt',e).textContent+' '+e.dataset.k),x:fold($('dd',e).textContent)}});
  wf.hidden=false;
  var wrun=function(){
    var q=fold(wi.value),n=0,hit=q&&ws.some(function(w){return w.t.indexOf(q)>-1});
    ws.forEach(function(w){var ok=!q||w.t.indexOf(q)>-1||(!hit&&w.x.indexOf(q)>-1);w.e.hidden=!ok;if(ok)n++});
    $$('.wg',wl).forEach(function(g){g.hidden=!$('dl>div:not([hidden])',g)});
    wc.textContent=n?n+' '+(n===1?wc.dataset.one:wc.dataset.many):wc.dataset.none;
  };
  wi.addEventListener('input',wrun);wf.addEventListener('submit',function(e){e.preventDefault()});wrun();
}

// words of the path: touch a word in the text to see what it means
var wu=d.body.dataset.words,wp=$('.prose');
if(wu&&wp&&!wl)fetch(wu).then(function(r){return r.json()}).then(function(list){
  var base=new URL(wu,location.href),by={},keys=[],used={},left=14,here=location.pathname.replace(/index\.html$/,''),ix=list.some(function(w){return/index\.html/.test(w.l||'')})?'index.html':'';
  list.forEach(function(w){
    w.to=w.l&&new URL(w.l,base);
    if(w.to&&w.to.pathname.replace(/index\.html$/,'')===here)return;
    w.m.forEach(function(k){by[fold(k)]=w;keys.push(k.replace(/[\u2018\u2019']/g,'[\u2018\u2019\']'))});
  });
  var re=new RegExp('(^|[^A-Za-z\u00c0-\u024f\u2018\u2019\'-])('+keys.sort(function(a,b){return b.length-a.length}).join('|')+')(?![A-Za-z\u00c0-\u024f-]|[\u2018\u2019\'][a-z])','gi');
  var tw=d.createTreeWalker(wp,4,null),ns=[],n;
  while((n=tw.nextNode())){var p=n.parentNode;if(n.data.trim()&&!p.closest('a,button,h1,h2,h3,h4,figure,blockquote,dt,th,summary,script,style,label,form,.signs b,.triad b,.mirrors,.lights,.answer,.more,.refs,[data-ajmer]')&&p.closest('[lang]').lang==='en')ns.push(n)}
  ns.forEach(function(t){
    var m;re.lastIndex=0;
    while(left&&(m=re.exec(t.data))){
      var s=m.index+m[1].length,w=by[fold(m[2])],rest=t.data.slice(s+m[2].length);
      if(!w||used[w.i]||(/^[A-Z]/.test(m[2])&&(/^ [A-Z]/.test(rest)||/[A-Z]\S* $/.test(t.data.slice(0,s))))||/^ al-/.test(rest)){re.lastIndex=s+m[2].length;continue}
      used[w.i]=1;left--;
      var mid=t.splitText(s),b=d.createElement('button');t=mid.splitText(m[2].length);
      b.type='button';b.className='term-b';b.dataset.w=w.i;b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-expanded','false');
      mid.parentNode.replaceChild(b,mid);b.appendChild(mid);b._w=w;re.lastIndex=0;
      // a comma or a full stop never stands alone at the start of a line
      var pu=/^[.,;:!?)\u2019\u201d]+/.exec(t.data);
      if(pu){var nb=d.createElement('span'),more=t.splitText(pu[0].length);nb.className='nb';b.parentNode.insertBefore(nb,b);nb.appendChild(b);nb.appendChild(t);t=more}
    }
  });
  if(!$('.term-b'))return;
  var pop=d.createElement('div'),cur=null;pop.className='pop';pop.hidden=true;pop.tabIndex=-1;pop.setAttribute('role','dialog');pop.setAttribute('aria-labelledby','pop-t');
  pop.innerHTML='<p class="pop-h"><b id="pop-t"></b><span lang="ur" dir="rtl"></span><span lang="hi"></span></p><p class="pop-d"></p><p class="pop-l"><a data-to>Read more</a> <a data-all>All the words</a></p><button type="button" class="pop-x">Close</button>';
  d.body.appendChild(pop);
  var shut=function(back){if(!cur)return;var b=cur;cur=null;pop.hidden=true;b.setAttribute('aria-expanded','false');if(back)b.focus()};
  var open=function(b){
    shut();cur=b;var w=b._w,a=$('[data-to]',pop);b.setAttribute('aria-expanded','true');
    $('b',pop).textContent=w.r;$('[lang=ur]',pop).textContent=w.u;$('[lang=hi]',pop).textContent=w.h;$('.pop-d',pop).textContent=w.d;
    a.hidden=!w.to;if(w.to)a.href=w.to;$('[data-all]',pop).href=new URL('words/'+ix+'#w-'+w.i,base);
    pop.hidden=false;
    if(innerWidth>640){var r=b.getBoundingClientRect(),W=pop.offsetWidth;pop.style.left=Math.max(16,Math.min(r.left+scrollX-12,d.documentElement.clientWidth-W-16))+'px';pop.style.top=r.bottom+scrollY+10+'px'}else{pop.style.left=pop.style.top=''}
    pop.focus({preventScroll:true});
  };
  wp.addEventListener('click',function(e){var b=e.target.closest('.term-b');if(!b)return;if(cur===b)shut(true);else open(b)});
  $('.pop-x',pop).addEventListener('click',function(){shut(true)});
  d.addEventListener('click',function(e){if(cur&&!pop.contains(e.target)&&!e.target.closest('.term-b'))shut()});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&cur)shut(true)});
  pop.addEventListener('focusout',function(e){if(e.relatedTarget&&!pop.contains(e.relatedTarget)&&e.relatedTarget!==cur)shut()});
}).catch(function(){});

// sayings: one for today, and a picture to send
(function(){
  var dlg=$('.sy-d'),says=$$('.say');
  if(!dlg||!dlg.showModal||!window.Path2D||!d.fonts)return;
  var low={ur:'Nastaliq,Gentium',hi:'Tiro,Gentium'}[lang]||'Gentium',fam=lang==='en'?'Garamond':low,lh={ur:2.05,hi:1.5}[lang]||1.24,
    arch='M0 520V214c0-44 16-64 38-78 4-36 32-58 66-60C119 44 150 28 200 0c50 28 81 44 96 76 34 2 62 24 66 60 22 14 38 34 38 78v306z',
    jali='M48 14l10 24 24 10-24 10-10 24-10-24-24-10 24-10zM24 24h48v48H24zM0 48h14M82 48h14M48 0v14M48 82v14M0 0l24 24M96 0L72 24M0 96l24-24M96 96L72 72';
  function wrap(c,t,w){var L=[],l='';t.split(' ').forEach(function(x){var n=l?l+' '+x:x;if(l&&c.measureText(n).width>w){L.push(l);l=x}else l=n});L.push(l);return L}
  function even(c,t,w){var L=wrap(c,t,w),k=L.length,m;while(w>240&&(m=wrap(c,t,w-12)).length===k){L=m;w-=12}return L}
  function wide(c,L){return Math.max.apply(0,L.map(function(x){return c.measureText(x).width}))}
  function draw(cv,t,by){
    var c=cv.getContext('2d');
    return Promise.all([d.fonts.load('500 60px '+fam,t),d.fonts.load('36px '+low,by),d.fonts.load('500 40px Garamond'),d.fonts.load('28px Gentium')]).then(function(){
      var p=d.createElement('canvas'),q=p.getContext('2d'),s,L,B,h,y,i,a;
      p.width=p.height=144;q.scale(1.5,1.5);q.strokeStyle='#c8a55a2b';q.stroke(new Path2D(jali));
      c.fillStyle='#0b3329';c.fillRect(0,0,1080,1350);c.fillStyle=c.createPattern(p,'repeat');c.fillRect(0,0,1080,1350);
      c.save();c.translate(110,76);c.scale(2.15,2.15);c.strokeStyle='#c8a55a';c.lineWidth=1.3;c.stroke(new Path2D(arch));c.restore();
      c.save();c.translate(132,112);c.scale(2.04,2.04);c.fillStyle='#f6f0e1';c.fill(new Path2D(arch));c.restore();
      c.beginPath();for(i=0;i<16;i++){a=i*Math.PI/8-Math.PI/2;s=i%2?16:27;c.lineTo(540+s*Math.cos(a),304+s*Math.sin(a))}c.closePath();c.fillStyle='#c8a55a';c.fill();
      c.textAlign='center';c.textBaseline='middle';c.direction=lang==='ur'?'rtl':'ltr';
      for(s=lang==='en'?84:68;s>30;s-=2){c.font='500 '+s+'px '+fam;L=wrap(c,t,620);if(L.length*s*lh<=560&&wide(c,L)<=640)break}
      L=even(c,t,620);h=s*lh;
      c.font='36px '+low;B=even(c,by,600);a=lang==='ur'?74:48;
      y=742-(L.length*h+74+B.length*a)/2;
      c.font='500 '+s+'px '+fam;c.fillStyle='#0b3329';L.forEach(function(x){y+=h;c.fillText(x,540,y-h/2)});
      y+=38;c.fillStyle='#c8a55a';c.fillRect(490,y-1,100,2);y+=36;
      c.font='36px '+low;c.fillStyle='#75591d';B.forEach(function(x){y+=a;c.fillText(x,540,y-a/2)});
      c.direction='ltr';c.font='500 42px Garamond';c.fillStyle='#f6f0e1';c.fillText('Chishty Sufi Markaz',540,1256);
      c.font='28px Gentium';c.fillStyle='#d8c6a4';c.fillText('chishtysufimarkaz.com',540,1304);
    });
  }
  function name(box,li){
    var t=$('blockquote p',li).textContent,by=$('figcaption',li).textContent;
    $('canvas',box).setAttribute('aria-label',t+' '+by);
    $('[data-wa]',box).href='https://wa.me/?text='+encodeURIComponent(t+'\n'+by+'\n\n'+dlg.dataset.url+'#'+li.id);
  }
  function fill(box,li){
    var t=$('blockquote p',li).textContent,by=$('figcaption',li).textContent,cv=$('canvas',box),b=$('[data-pic]',box),f=null,can=false;
    if(!b.dataset.save)b.dataset.save=b.textContent;
    name(box,li);
    b.disabled=true;
    draw(cv,t,by).then(function(){cv.toBlob(function(x){
      if(!x)return;
      try{f=new File([x],'chishty-sufi-markaz-'+li.id.slice(2)+'.png',{type:'image/png'});can=!!(navigator.canShare&&navigator.canShare({files:[f]}))}catch(e){f=x}
      b.textContent=can?b.dataset.send:b.dataset.save;b.disabled=false;
      b.onclick=function(){
        if(can)return navigator.share({files:[f]}).catch(function(){});
        var l=d.createElement('a'),u=URL.createObjectURL(f);l.href=u;l.download='chishty-sufi-markaz-'+li.id.slice(2)+'.png';d.body.appendChild(l);l.click();l.remove();setTimeout(function(){URL.revokeObjectURL(u)},4e3);
      };
    },'image/png')});
  }
  says.forEach(function(li){var b=$('.say-b',li);b.hidden=false;b.addEventListener('click',function(){fill(dlg,li);dlg.showModal()})});
  $('.sy-x',dlg).addEventListener('click',function(){dlg.close()});
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
  var tb=$('.sy-today');
  if(tb){
    var li=says[today*17%says.length];
    $('.sy-big p',tb).textContent=$('blockquote p',li).textContent;$('.sy-big figcaption',tb).textContent=$('figcaption',li).textContent;
    tb.hidden=false;name(tb,li);$('[data-pic]',tb).disabled=true;
    if(!('IntersectionObserver' in window))fill(tb,li);
    else{var near=new IntersectionObserver(function(l){if(l.some(function(x){return x.isIntersecting})){near.disconnect();fill(tb,li)}},{rootMargin:'900px'});near.observe(tb)}
  }
})();
})();
