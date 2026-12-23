(function(){
var bs=[].slice.call(document.querySelectorAll('button.say:not(.none):not(.say-part):not(.say-card)'));
var bar=document.getElementById('say-bar'),rng=bar.querySelector('input[type=range]'),tm=bar.querySelector('.sb-time'),ttl=bar.querySelector('.sb-title'),nx=bar.querySelector('.sb-next'),pp=bar.querySelector('[data-k=pp]'),rt=bar.querySelector('select'),ms=bar.querySelector('.sb-msg'),list=bar.querySelector('.sb-list'),lb=bar.querySelector('[data-k=list]'),tree=bar.querySelector('.sb-tree');
var IC={play:'<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4 2.5v11l9.5-5.5z" fill="currentColor"/></svg>',pause:'<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor"/></svg>',wait:'<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zm0 1.6a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8zM7.2 4.5v4l3 1.8.7-1.2-2.3-1.4V4.5z" fill="currentColor"/></svg>'};var cur=-1,drag=false,KEY='say-sel:'+location.pathname;
function fmt(t){t=Math.floor(t||0);return Math.floor(t/60)+':'+('0'+t%60).slice(-2)}
function rau(i){return bs[i].nextElementSibling}
function au(i){return liveOn()?LP[i]:rau(i)}
var TT={};[].forEach.call(document.querySelectorAll('.nle-toc summary>a[href^="#"],.nle-toc li>a[href^="#"]'),function(x){var id=decodeURIComponent(x.getAttribute('href').slice(1));if(!TT[id])TT[id]=x.textContent.replace(/\s+/g,' ').trim()});
function hOf(i){return bs[i].closest('h1,h2,h3')}
function name(i){var h=hOf(i);return (h&&TT[h.id])||(bs[i].getAttribute('aria-label')||'').replace('Listen to the section ','')}
bs.forEach(function(b,i){var h=hOf(i);if(h&&TT[h.id])b.setAttribute('aria-label','Listen to the section '+TT[h.id])});
function setIcon(b,on){b.classList.toggle('on',on);b.querySelector('.i-play').style.display=on?'none':'';b.querySelector('.i-pause').style.display=on?'':'none'}
function ready(a){if(a.__live||a.src)return Promise.resolve();
 if(a.dataset.b64){var bin=atob(a.dataset.b64),u=new Uint8Array(bin.length);for(var k=0;k<bin.length;k++)u[k]=bin.charCodeAt(k);a.src=URL.createObjectURL(new Blob([u],{type:'audio/mp4'}));a.removeAttribute('data-b64');return Promise.resolve()}
 if(a.__p)return a.__p;var url=a.dataset.src;
 /* fetch the whole recording first, so playback never depends on a stream that can stop early */
 a.__p=fetch(url).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);var n=+r.headers.get('content-length')||0;return r.blob().then(function(b){if(n&&b.size<n)throw new Error('short download');return b})})
  .then(function(b){if(!a.src)a.src=URL.createObjectURL(b)}).catch(function(){if(!a.src)a.src=url});
 return a.__p}
function total(i){var m=(bs[i].querySelector('.say-t').getAttribute('data-total')||'').split(':');return m.length===2?(+m[0])*60+(+m[1]):0}
/* ---------- the live voice: Kokoro run in this browser, from the same phonemes as the recordings ----------
   A section played live goes through a stand-in for its <audio> element (LP[i]) with the same properties and events,
   so the rest of the player works unchanged. The recordings stay the fallback: when the live voice cannot load, or
   this computer makes speech slower than it is heard, the section plays its recording instead. */
var VOICES=[['rec','Michael (recorded)'],['am_michael','Michael (live)'],['af_heart','Heart (live)'],['af_bella','Bella (live)'],['bf_emma','Emma, British (live)'],['bm_george','George, British (live)'],['bm_fable','Fable, British (live)']];
function voicePref(){try{var v=localStorage.getItem('nle-voice');return VOICES.some(function(x){return x[0]===v})?v:'rec'}catch(e){return 'rec'}}
function liveOn(){return voicePref()!=='rec'&&!LV.off&&!!window.Worker&&!!(window.AudioContext||window.webkitAudioContext)}
function LiveA(i){this.i=i;this.__live=1;this.paused=true;this.ended=false;this._t=0;this.dataset={};this.src='';this.networkState=1;this._l={};this.muted=false;this._rate=1;this._p0=null;this._p1=null}
LiveA.prototype.addEventListener=function(t,f){(this._l[t]=this._l[t]||[]).push(f)};
LiveA.prototype.removeEventListener=function(t,f){var a=this._l[t];if(a){var k=a.indexOf(f);if(k>=0)a.splice(k,1)}};
LiveA.prototype._fire=function(t){var me=this;(this._l[t]||[]).slice().forEach(function(f){try{f.call(me,{type:t,target:me})}catch(e){console.error(e)}});if(t!=='timeupdate')document.dispatchEvent(new CustomEvent('say-live',{detail:{type:t,i:me.i}}))};
Object.defineProperty(LiveA.prototype,'currentTime',{get:function(){return LV.a===this?LV.now():this._t},set:function(v){if(LV.a===this&&!this.ended&&!LV.done)LV.seek(v);else this._t=v}});
Object.defineProperty(LiveA.prototype,'duration',{get:function(){return LV.a===this?LV.dur():(total(this.i)||0)}});
Object.defineProperty(LiveA.prototype,'playbackRate',{get:function(){return this._rate},set:function(v){var c=this._rate!==v;this._rate=v;if(c&&LV.a===this&&!this.paused)LV.restartHere()}});
LiveA.prototype.play=function(){return LV.play(this)};
LiveA.prototype.pause=function(){if(LV.a===this)LV.pause();else if(!this.paused){this.paused=true;this._fire('pause')}};
LiveA.prototype.load=function(){};
var LP=bs.map(function(b,i){return new LiveA(i)});
var LV={a:null,w:null,ctx:null,gen:0,off:false,PH:null,VOC:null,dataP:null,segs:[],vq:0,tq:0,est:0,done:false,timer:0,ids:0,pend:{},rate:{a:0,c:0,wait:0,n:0},curP:0,loaded:false};
LV.data=function(){if(LV.dataP)return LV.dataP;LV.dataP=Promise.all([fetch('live/ph.json').then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}),fetch('live/vocab.json').then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json()})]).then(function(x){LV.PH=x[0];LV.VOC=x[1]});LV.dataP.catch(function(){LV.dataP=null});return LV.dataP};
LV.jobs=function(i){var h=hOf(i),P=h&&LV.PH&&LV.PH[h.id];if(!P)return null;var J=[];
 P.forEach(function(p,pi){var cur='',out=[];p.split(/(?<=[.!?;:])\s+/).forEach(function(s){cur=(cur+' '+s).trim();if(cur.length>=60){out.push(cur);cur=''}});
  if(cur){if(out.length&&out[out.length-1].length+cur.length<400)out[out.length-1]+=' '+cur;else out.push(cur)}
  out.forEach(function(s){var ids=[];for(var c of s){var v=LV.VOC[c];if(v!==undefined)ids.push(v)}while(ids.length>500){J.push({p:pi,ids:ids.slice(0,500),n:500});ids=ids.slice(500)}if(ids.length)J.push({p:pi,ids:ids,n:ids.length})})});
 return J};
LV.worker=function(){if(LV.w)return LV.w;var w=LV.w=new Worker('live/tts-worker.js');
 w.onmessage=function(e){var m=e.data;
  if(m.type==='progress'){if(LV.a&&LV.a.i===cur&&!LV.loaded)ms.textContent=m.cached?'Starting the live voice\u2026':'Loading the live voice: '+(m.bytes/1e6).toFixed(0)+' of '+(m.total/1e6).toFixed(0)+' MB (only the first time)'}
  else if(m.type==='loaded'){LV.loaded=true;if(LV.a&&LV.a.i===cur)ms.textContent=LV.segs.length?'':'Making the first sentence\u2026'}
  else if(m.type==='audio'){var p=LV.pend[m.id];delete LV.pend[m.id];if(p)p.res(m)}
  else if(m.type==='error'){var p2=m.id&&LV.pend[m.id];if(p2){delete LV.pend[m.id];p2.rej(new Error(m.message))}if(m.fatal)LV.fallback('The live voice could not start here ('+m.message+'); playing the recording instead.')}};
 w.onerror=function(e){LV.fallback('The live voice could not start here; playing the recording instead.')};
 return w};
LV.synth=function(ids,g){var id=++LV.ids;return new Promise(function(res,rej){LV.pend[id]={res:res,rej:rej};LV.worker().postMessage({type:'say',id:id,gen:g,ids:ids,voice:voicePref(),speed:LV.a?LV.a._rate:1})})};
LV.ensureCtx=function(){if(!LV.ctx){var C=window.AudioContext||window.webkitAudioContext;LV.ctx=new C({sampleRate:24000})}if(LV.ctx.state!=='running')LV.ctx.resume();return LV.ctx};
LV.now=function(){if(!LV.ctx||!LV.segs.length)return LV.vq0||0;var t=LV.ctx.currentTime,s=null;for(var k=LV.segs.length-1;k>=0;k--)if(LV.segs[k].ct<=t){s=LV.segs[k];break}
 if(!s)return LV.segs[0].vt;return s.vt+Math.min(t-s.ct,s.d)};
LV.dur=function(){return LV.done?LV.vq:Math.max(LV.est,LV.now()+1)};
LV.stopAudio=function(){LV.gen++;if(LV.w)LV.w.postMessage({type:'gen',gen:LV.gen});LV.srcs&&LV.srcs.forEach(function(s){try{s.stop()}catch(e){}});LV.srcs=[];LV.segs=[];clearInterval(LV.timer);LV.timer=0};
LV.paraAt=function(i,v){var J=LV.jobs(i);if(!J||!J.length)return 0;var tot=0;J.forEach(function(j){tot+=j.n});var est=LV.est||total(i)||1,acc=0;for(var k=0;k<J.length;k++){if(acc/tot*est>=v)return J[k].p;acc+=J[k].n}return J[J.length-1].p};
LV.play=function(a){LV.ensureCtx();
 if(LV.a===a&&a.paused&&!a.ended&&!LV.done&&LV.segs.length){LV.ctx.resume();a.paused=false;a._fire('play');a._fire('playing');LV.tick();return Promise.resolve()}
 var p0=a._p0!=null?a._p0:(a._t>0.5?LV.paraAt(a.i,a._t):0),p1=a._p1!=null?a._p1:Infinity;a._p0=a._p1=null;
 LV.begin(a,p0,p1);return Promise.resolve()};
LV.pause=function(){var a=LV.a;if(!a||a.paused)return;if(LV.ctx)LV.ctx.suspend();a.paused=true;a._fire('pause');clearInterval(LV.timer);LV.timer=0};
LV.tick=function(){clearInterval(LV.timer);LV.timer=setInterval(function(){if(LV.a&&!LV.a.paused)LV.a._fire('timeupdate')},250)};
LV.restartHere=function(){var a=LV.a;if(!a)return;var p=LV.curP||0;LV.begin(a,p,Infinity)};
LV.seek=function(v){var a=LV.a;LV.begin(a,LV.paraAt(a.i,v),Infinity)};
LV.fallback=function(msg){var a=LV.a;LV.off=true;LV.stopAudio();if(!a){ms.textContent=msg;return}
 var i=a.i,p=LV.curP||0;a.paused=true;a.ended=false;LV.a=null;a._fire('pause');
 var J=LV.jobs(i),frac=0;if(J&&J.length){var tot=0,bef=0;J.forEach(function(j){tot+=j.n;if(j.p<p)bef+=j.n});frac=bef/tot}
 var r=rau(i),at=frac*(total(i)||0),f=function(){r.removeEventListener('playing',f);if(at>1&&Math.abs(r.currentTime-at)>1)r.currentTime=at;setTimeout(function(){ms.textContent=msg},0)};r.addEventListener('playing',f);
 if(i===cur)start(i);else ms.textContent=msg};
LV.begin=function(a,p0,p1){if(LV.a&&LV.a!==a){var o=LV.a;LV.stopAudio();if(!o.paused){o.paused=true;o._fire('pause')}}
 LV.stopAudio();var g=LV.gen;LV.a=a;a.paused=false;a.ended=false;LV.done=false;LV.curP=p0;LV.est=(total(a.i)||0)/(a._rate||1);
 var ctx=LV.ensureCtx();a._fire('play');
 LV.data().then(function(){if(g!==LV.gen)return;var J=LV.jobs(a.i);if(!J||!J.length){LV.fallback('This section has no live voice yet; playing the recording.');return}
  if(a._frac!=null){var T0=0;J.forEach(function(j){T0+=j.n});var acc=0;p0=J[0].p;for(var q=0;q<J.length;q++){if(acc/T0>=a._frac){p0=J[q].p;break}acc+=J[q].n}p1=Infinity;a._frac=null}
  var s0=0;while(s0<J.length&&J[s0].p<p0)s0++;var e0=s0;while(e0<J.length&&J[e0].p<p1)e0++;if(s0>=J.length){s0=0}
  var tot=0,bef=0;J.forEach(function(j,k){tot+=j.n;if(k<s0)bef+=j.n});LV.vq=LV.vq0=bef/tot*LV.est;LV.tq=0;
  var made=[],AHEAD=4;function want(k){for(var j=k;j<Math.min(e0,k+AHEAD);j++)if(!made[j]){made[j]=LV.synth(J[j].ids,g);made[j].catch(function(){})}}
  want(s0);LV.tick();
  (async function(){
   if(a.i===cur&&!ms.textContent)ms.textContent=LV.loaded?'Making the first sentence\u2026':'Starting the live voice\u2026';
   if(J[s0].n<40&&s0+1<e0){try{await made[s0+1]}catch(e){}}
   for(var k=s0;k<e0;k++){var w0=performance.now(),late=setTimeout(function(){if(g===LV.gen&&a.i===cur&&!a.paused)ms.textContent='Making the next sentence\u2026'},700),m;
    try{m=await made[k]}catch(e){clearTimeout(late);if(g===LV.gen)LV.fallback('The live voice stopped ('+e.message+'); playing the recording instead.');return}
    clearTimeout(late);if(g!==LV.gen||m.skipped)return;if(a.i===cur&&/Making the next/.test(ms.textContent))ms.textContent='';
    var secs=m.audio.length/24000,waited=performance.now()-w0;LV.rate.a+=secs;LV.rate.c+=m.ms/1000;LV.rate.n++;if(k>s0)LV.rate.wait+=waited/1000;
    var rr=LV.rate.a/LV.rate.c;if((LV.rate.n>=2&&rr<0.7&&LV.rate.wait>2)||(LV.rate.n>=4&&rr<0.95&&LV.rate.wait>3)){LV.fallback('This computer makes the live voice at '+(LV.rate.a/LV.rate.c).toFixed(1)+'\u00d7 real time, too slow to play without pauses; playing the recording instead.');return}
    want(k+1);
    var buf=ctx.createBuffer(1,m.audio.length,24000);buf.copyToChannel(m.audio,0);var src=ctx.createBufferSource();src.buffer=buf;src.connect(ctx.destination);
    var ts=Math.max(LV.tq,ctx.currentTime+0.03),gap=(k+1<J.length&&J[k+1].p!==J[k].p)?0.6:0.05;src.start(ts);LV.srcs.push(src);
    LV.segs.push({ct:ts,vt:LV.vq,d:secs+gap});var pk=J[k].p,first=k===s0||J[k-1].p!==pk;
    if(k===s0)setTimeout(function(){if(g===LV.gen)a._fire('playing')},Math.max(0,(ts-ctx.currentTime)*1000));
    if(first)(function(pk,ts){var go=function(){if(g!==LV.gen)return;if(ctx.state!=='running'||ctx.currentTime<ts-0.05){setTimeout(go,120);return}LV.curP=pk;if(window.__nleFollowLive){var h=hOf(a.i);if(h)window.__nleFollowLive(h,pk)}};setTimeout(go,Math.max(0,(ts-ctx.currentTime)*1000))})(pk,ts);
    LV.vq+=secs+gap;LV.tq=ts+secs+gap;if(LV.vq>LV.est)LV.est=LV.vq+1;
    while(g===LV.gen&&LV.tq-ctx.currentTime>30)await new Promise(function(r){setTimeout(r,250)})}
   if(g!==LV.gen)return;LV.done=e0>=J.length;if(LV.done)LV.est=LV.vq;
   while(g===LV.gen&&ctx.currentTime<LV.tq-0.1)await new Promise(function(r){setTimeout(r,150)});
   if(g!==LV.gen)return;clearInterval(LV.timer);LV.timer=0;a._fire('timeupdate');a.paused=true;
   if(e0<J.length){a._t=LV.now();a._fire('pause')}else{a.ended=true;a._fire('pause');a._fire('ended');a.ended=false;a._t=0}
  })()}).catch(function(e){if(g===LV.gen)LV.fallback('The live voice could not load here; playing the recording instead.')})};
window.__sayLive={on:liveOn,read:function(b,p0,p1,frac){var i=bs.indexOf(b);if(i<0)return;LP[i]._p0=p0;LP[i]._p1=p1;LP[i]._frac=frac==null?null:frac;bar.__userHid=false;if(i!==cur||!sel[i])queueFrom(i);start(i)},state:function(){var a=LV.a;return {playing:!!(a&&!a.paused),paused:!!(a&&a.paused&&!a.ended&&LV.segs.length)}}};

/* which sections are ticked */
var sel=bs.map(function(){return false}),seq=[];
function save(){}
/* default queue: section i and everything below it, up to the next heading at its own level or higher */
function queueFrom(i){var p=-1,lv=0;for(var q=0;q<seq.length;q++)if(seq[q].idx===i){p=q;lv=seq[q].lv;break}
 sel=bs.map(function(){return false});if(p<0){sel[i]=true;return}sel[i]=true;
 for(q=p+1;q<seq.length;q++){if(seq[q].lv<=lv)break;if(seq[q].idx>=0)sel[seq[q].idx]=true}}
function nextSel(i){for(var j=i+1;j<bs.length;j++)if(sel[j])return j;return -1}
function prevSel(i){for(var j=i-1;j>=0;j--)if(sel[j])return j;return -1}
/* the outline: parts (h1), chapters (h2), sections (h3) */
var nodes=[],boxes=[],items=[];
function text(h){if(TT[h.id])return TT[h.id];var c=h.cloneNode(true);[].slice.call(c.querySelectorAll('button,audio,.say-t')).forEach(function(x){x.remove()});return c.textContent.trim()}
function mk(level,label,idx){var li=document.createElement('li'),row=document.createElement('div');row.className='sb-item';
 var caret=document.createElement(level<3?'button':'span');if(level<3){caret.type='button';caret.className='sb-caret';caret.innerHTML='&#9662;';caret.title='Fold or unfold'}else caret.className='sb-pad';
 var cb=document.createElement('input');cb.type='checkbox';cb.setAttribute('aria-label','Play '+label);
 var go=document.createElement('span');go.className='sb-go';go.textContent=label;
 row.appendChild(caret);row.appendChild(cb);row.appendChild(go);
 if(idx>=0){var d=document.createElement('span');d.className='sb-dur';d.textContent=bs[idx].querySelector('.say-t').getAttribute('data-total')||'';row.appendChild(d);items[idx]=row}
 li.appendChild(row);var n={li:li,row:row,cb:cb,idx:idx,level:level,kids:[],ul:null,go:go,caret:caret};
 if(level<3){n.ul=document.createElement('ul');li.appendChild(n.ul);li.className='sb-group';caret.addEventListener('click',function(){var h=n.ul.hidden=!n.ul.hidden;caret.innerHTML=h?'&#9656;':'&#9662;'})}
 nodes.push(n);return n}
var part=null,chap=null,first=true,root=null;
[].slice.call(document.querySelectorAll('h1,h2,h3')).forEach(function(h){var lv=+h.tagName[1],b=h.querySelector('button.say:not(.none)'),idx=b?bs.indexOf(b):-1;
 seq.push({lv:lv,idx:idx});
 if(lv===1){if(first){first=false;root=mk(0,text(h),-1);root.li.classList.add('sb-root');tree.appendChild(root.li);return}part=mk(1,text(h),-1);chap=null;root.ul.appendChild(part.li);root.kids.push(part);return}
 if(idx<0)return;
 var n=mk(lv,text(h),idx),parent=lv===2?part:(chap||part);
 parent=parent||root;if(parent){parent.ul.appendChild(n.li);parent.kids.push(n)}else tree.appendChild(n.li);
 if(lv===2)chap=n});
nodes.forEach(function(n){if(n.level===1&&!n.kids.length){n.li.remove();if(root)root.kids=root.kids.filter(function(k){return k!==n})}});
function under(n){var r=n.idx>=0?[n.idx]:[];n.kids.forEach(function(k){r=r.concat(under(k))});return r}
nodes.forEach(function(n){n.all=under(n);
 n.cb.addEventListener('change',function(){var v=n.cb.checked;n.all.forEach(function(i){sel[i]=v});save();paint();prime()});
 n.go.addEventListener('click',function(){var i=n.idx>=0?n.idx:(n.all.filter(function(j){return sel[j]})[0]);if(i===undefined)i=n.all[0];if(i!==undefined){var f0=spot0();stopAll();queueFrom(i);start(i);goSec(i,f0)}})});
/* a button on every part (h1) and on the title: it plays everything under it */
(function(){var hs=[].slice.call(document.querySelectorAll('h1,h2,h3')),firstH1=true;
 hs.forEach(function(h,k){if(h.tagName!=='H1'||h.id==='sources')return;var isBook=firstH1;firstH1=false;
  var list=[];for(var q=k+1;q<hs.length;q++){if(!isBook&&hs[q].tagName==='H1')break;if(hs[q].id==='sources')break;var b=hs[q].querySelector('button.say:not(.none):not(.say-part)');if(b)list.push(bs.indexOf(b))}
  if(!list.length)return;var T=0;list.forEach(function(i){T+=total(i)});
  var lab=T>=3600?Math.floor(T/3600)+' h '+('0'+Math.floor(T%3600/60)).slice(-2)+' min':Math.round(T/60)+' min';
  var b=document.createElement('button');b.type='button';b.className='say say-part';b.title=isBook?'Play the whole book':'Play this part';b.setAttribute('aria-label',(isBook?'Play the whole book':'Play the part ')+(isBook?'':text(h)));
  b.innerHTML=bs[list[0]].querySelector('svg').outerHTML+'<span class="say-t">'+lab+'</span>';
  b.addEventListener('click',function(){var f0=spot0();stopAll();sel=bs.map(function(){return false});list.forEach(function(i){sel[i]=true});start(list[0]);goSec(list[0],f0)});
  h.appendChild(b)})})();
function paint(){if(window.__say&&window.__say.hook)try{window.__say.hook()}catch(e){}nodes.forEach(function(n){var on=n.all.filter(function(i){return sel[i]}).length;n.cb.checked=on===n.all.length&&on>0;n.cb.indeterminate=on>0&&on<n.all.length});
 items.forEach(function(r,i){if(r)r.classList.toggle('cur',i===cur)});
 if(cur>=0){var j=nextSel(cur);nx.textContent=j>=0?'Next: '+name(j):''}}
/* go to a section because the reader asked for it: recorded, so Back returns; under an open view the text moves quietly */
function goSec(i,from){var h=hOf(i);if(h&&window.__nleGo&&!(window.__nleMetaOpen&&window.__nleMetaOpen()))window.__nleGo(h,from);else bs[i].scrollIntoView({block:'start'})}
/* where the reader is, taken before the player's row changes the height of the bar */
function spot0(){return window.__nleSpot?window.__nleSpot():null}
function stopAll(){bs.forEach(function(b,j){var a=rau(j);if(!a.paused)a.pause();if(!LP[j].paused)LP[j].pause()})}
function fail(i,msg){if(i===cur){ms.textContent=msg;tm.textContent='0:00 / 0:00';pp.innerHTML=IC.play}setIcon(bs[i],false)}
function prime(){bs.forEach(function(b,j){var a=rau(j);if(!sel[j]||a.__ok||!a.paused||(j===cur&&a.src))return;a.__ok=1;a.__prim=Date.now();var m=a.muted;a.muted=true;var p;try{p=a.play()}catch(e){}if(p&&p.catch)p.catch(function(e){if(e&&e.name==='NotAllowedError')a.__ok=0});a.pause();a.muted=m})}
function start(i){if(i<0||i>=bs.length)return;setTimeout(prime,0);bs.forEach(function(b,j){if(j!==i){rau(j).pause();LP[j].pause()}});if(liveOn())rau(i).pause();else LP[i].pause();cur=i;var a=au(i);var rd=ready(a);a.playbackRate=+rt.value;if(!bar.__userHid)bar.hidden=false;ttl.textContent=name(i);paint();
 if(!list.hidden&&items[i])items[i].scrollIntoView({block:'nearest'});
 tm.textContent='loading\u2026';ms.textContent='';pp.innerHTML=IC.pause;rd.then(function(){if(i!==cur)return;a.playbackRate=+rt.value;var p=a.play();if(p&&p.catch)p.catch(function(e){fail(i,'This recording cannot be played here ('+(e&&e.name||'error')+').')});var j=nextSel(i);if(j>=0)ready(au(j))});
 clearTimeout(window.__sayT);if(!a.__live)window.__sayT=setTimeout(function(){if(i===cur&&a.paused&&a.currentTime===0)fail(i,a.networkState===3?'This recording is not available on this page.':'Still loading after 15 seconds. Press \u25B6 to try again.')},15000)}
function wire(b,i,a){var t=b.querySelector('.say-t'),t0=t.__t0||(t.__t0=t.textContent);
 a.addEventListener('timeupdate',function(){t.textContent=fmt(a.currentTime)+' / '+fmt(a.duration);if(i===cur){tm.textContent=t.textContent;if(!drag&&a.duration)rng.value=Math.round(1000*a.currentTime/a.duration)}});
 a.addEventListener('error',function(){if(i===cur&&a.currentTime>1&&(a.__retry||0)<3){var at=a.currentTime;a.__retry=(a.__retry||0)+1;ms.textContent='The recording broke off at '+fmt(at)+'; reloading and resuming there.';a.addEventListener('loadedmetadata',function f(){a.removeEventListener('loadedmetadata',f);a.currentTime=at;a.play()});a.load();return}fail(i,a.networkState===3?'This recording is not available on this page.':'This recording cannot be played here.')});
 a.addEventListener('ended',function(){var T=total(i)||a.duration||0,full=a.__live?true:T>1&&a.currentTime>=T-1.5;
  if(i===cur&&!full&&a.currentTime>1&&(a.__retry||0)<3){var at=a.currentTime;a.__retry=(a.__retry||0)+1;ms.textContent='The recording stopped early at '+fmt(at)+' of '+fmt(a.duration)+'; reloading and resuming there.';
   var src0=a.dataset.src||a.src;a.addEventListener('loadedmetadata',function f(){a.removeEventListener('loadedmetadata',f);a.currentTime=at;a.play()});if(a.src.indexOf('blob:')===0){a.load()}else{a.src=src0}return}
  setIcon(b,false);a.currentTime=0;t.textContent=t0;if(i===cur){pp.innerHTML=IC.play;var j=nextSel(i);if(full&&j>=0){var fo=!window.__nleFollowing||window.__nleFollowing();start(j);if(fo)bs[j].scrollIntoView({behavior:'smooth',block:'start'})}}});
 a.addEventListener('pause',function(){if(Date.now()-(a.__prim||0)<400)return;setIcon(b,false);if(i===cur)pp.innerHTML=IC.play});
 a.addEventListener('play',function(){if(Date.now()-(a.__prim||0)<400)return;setIcon(b,true);if(i===cur)pp.innerHTML=IC.pause});
 a.addEventListener('playing',function(){if(i===cur){ms.textContent='';clearTimeout(window.__sayT)}});
}
bs.forEach(function(b,i){wire(b,i,rau(i));wire(b,i,LP[i]);
 b.addEventListener('click',function(){var a=au(i);if(!a.paused){a.pause();return}bar.__userHid=false;if(i!==cur||!sel[i])queueFrom(i);start(i)})});
bar.addEventListener('click',function(e){var k=e.target.closest('button[data-k]');if(!k)return;k=k.getAttribute('data-k');
  if(k==='list'){if(window.__nleMeta){var ov=function(){window.__nleMeta('contents')};if(window.__nleJump)window.__nleJump(ov);else ov();return}list.hidden=!list.hidden;lb.setAttribute('aria-pressed',String(!list.hidden));if(!list.hidden&&cur>=0&&items[cur])items[cur].scrollIntoView({block:'center'});return}
 if(k==='all'||k==='clear'){sel=sel.map(function(){return k==='all'});save();paint();return}
 if(cur<0)return;var a=au(cur);
 if(k==='pp'){a.paused?start(cur):a.pause()}
 else if(k==='back'){a.currentTime=Math.max(0,a.currentTime-6)}
 else if(k==='fwd'){a.currentTime=Math.min(a.duration||0,a.currentTime+6)}
 else if(k==='prev'){if(a.currentTime>3)a.currentTime=0;else{var j=prevSel(cur);if(j<0)j=cur-1;if(j>=0){a.pause();a.currentTime=0;start(j);goSec(j)}}}
 else if(k==='next'){var j=nextSel(cur);if(j<0&&cur+1<bs.length)j=cur+1;if(j>=0){a.pause();a.currentTime=0;start(j);goSec(j)}}});
rt.addEventListener('change',function(){if(cur>=0)au(cur).playbackRate=+rt.value});
var vs=bar.querySelector('.sb-voice');vs.innerHTML=VOICES.map(function(v){return '<option value="'+v[0]+'">'+v[1]+'</option>'}).join('');vs.value=voicePref();
/* another voice takes effect at once: the paragraph being heard starts again in it */
vs.addEventListener('change',function(){var was=cur>=0?au(cur):null,playing=was&&!was.paused,p=0;
 if(was){if(was.__live)p=LV.curP||0;else{var J=LV.PH?LV.jobs(cur):null,fr=(total(cur)?was.currentTime/total(cur):0);if(J&&J.length){var tot=0;J.forEach(function(j){tot+=j.n});var acc=0;for(var k=0;k<J.length;k++){if(acc/tot>=fr)break;p=J[k].p;acc+=J[k].n}}}}
 try{localStorage.setItem('nle-voice',vs.value)}catch(e){}LV.off=false;
 if(!playing)return;stopAll();var i=cur;
 if(liveOn()){LV.ensureCtx();LP[i]._p0=p;start(i)}else{var r=rau(i),at=was.__live?(function(){var J=LV.jobs(i);if(!J)return 0;var tot=0,bef=0;J.forEach(function(j){tot+=j.n;if(j.p<p)bef+=j.n});return bef/tot*(total(i)||0)})():was.currentTime;if(at>1){var f=function(){r.removeEventListener('playing',f);r.currentTime=at};r.addEventListener('playing',f)}start(i)}});
rng.addEventListener('input',function(){drag=true});rng.addEventListener('change',function(){drag=false;if(cur<0)return;var a=au(cur);if(a.duration)a.currentTime=a.duration*rng.value/1000});
document.addEventListener('keydown',function(e){if(cur<0||bar.hidden||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;if(e.code==='Space'){e.preventDefault();var a=au(cur);a.paused?start(cur):a.pause()}});
window.__say={n:bs.length,idOf:function(i){var h=hOf(i);return h&&h.id},sel:function(i,v){if(v===undefined)return !!sel[i];sel[i]=!!v},paint:paint,prime:prime,secs:total,cur:function(){return cur},play:function(i){stopAll();bar.__userHid=false;sel[i]=true;start(i);var h=hOf(i);if(h&&window.__nleGo)window.__nleGo(h);else bs[i].scrollIntoView({block:'start'})},hook:null};
paint()})();
