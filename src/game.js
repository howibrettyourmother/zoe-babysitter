/* Zoe Babysitter — a gentle babysitting game for Zoe. Games by Dad. No fail states. */
(function(){'use strict';
var AR={"b0":0.4425,"b1":0.4375,"b2":0.435,"c_diaper":1.16,"c_dirty":1.055,"c_mat":1.235,"c_pail":0.775,"c_powder":0.63,"c_stack":0.93,"c_stink":1.015,"c_wipes":1.3,"cr0":0.8692,"cr1":0.8654,"cr2":0.8654,"doodle_herd":0.9667,"doodle_leap":1.16,"doodle_peek":1.26,"doodle_play":1.11,"doodle_run":1.5433,"doodle_wave":0.9767,"f_apple":0.9765,"f_banana":0.8941,"f_berry":0.8529,"f_bottle":0.5588,"f_cookie":1.0176,"f_juice":1.0353,"f_muffin":0.9882,"f_yogurt":1.0882,"h_bear":1.2533,"h_berry":1.0467,"h_bow":1.3267,"h_bunny":0.9067,"h_flowers":1.8667,"h_horn":0.88,"h_kitty":1.1867,"h_rainbow":1.46,"h_star":1.4267,"h_tiara":1.3867,"j0":0.7556,"j1":0.7278,"j2":0.725,"k_cloth":1.0222,"k_cloud":1.2778,"k_flower":0.9778,"k_heart":1.0056,"k_moon":0.9944,"k_spark":1.0333,"k_star":0.9944,"k_starface":0.9833,"mat":1.8133,"nb_awake":0.9265,"nb_giggle":0.9176,"nb_sleep":0.9265,"nb_yawn":0.9206,"o1_0":0.4392,"o1_1":0.4342,"o1_2":0.4342,"o2_0":0.4342,"o2_1":0.4307,"o2_2":0.4243,"o3_0":0.4694,"o3_1":0.4659,"o3_2":0.4597,"o4_0":0.461,"o4_1":0.4574,"o4_2":0.4501,"p_balloons":0.77,"p_disco":0.765,"p_maracas":0.88,"p_mic":0.57,"p_popper":0.84,"p_speaker":0.915,"p_tambo":1.13,"p_wand":0.62,"s0":0.525,"s1":0.4417,"s2":0.5278,"s_bomb":1.15,"s_brush":0.625,"s_cuke":1.33,"s_lotion":0.54,"s_mirror":0.71,"s_slip":1.27,"s_spray":0.775,"s_towel":1.08,"st0":1.0889,"st1":1.4222,"st10":0.8167,"st11":1.2722,"st12":0.7833,"st13":0.6056,"st14":0.9889,"st15":0.8611,"st16":0.6,"st17":0.9222,"st18":0.95,"st19":0.8611,"st2":0.8611,"st20":1.1389,"st21":0.9278,"st22":1.0611,"st23":0.85,"st24":0.9222,"st25":1.0722,"st26":0.7389,"st27":1.1389,"st28":1.0222,"st29":0.8167,"st3":0.6056,"st30":0.8611,"st31":0.9167,"st4":0.8722,"st5":0.9944,"st6":1.0056,"st7":0.7889,"st8":0.9167,"st9":1.15,"stroller":0.8643,"t_blanket":1.235,"t_bubble":0.99,"t_duck":0.885,"t_lamp":0.975,"t_rattle":0.755,"t_soap":1.12,"t_teddy":0.86,"t_wand":0.705,"tent":1.2767,"unicorn":1.3217,"w_ball":1.0,"w_balloon":0.715,"w_basket":1.005,"w_bee":0.865,"w_bird":1.05,"w_bunny":0.645,"w_butterfly":1.18,"w_castle":0.92,"w_crab":1.135,"w_cupcake":0.755,"w_duck":0.64,"w_flower":0.92,"w_gull":0.74,"w_hedge":0.945,"w_icecream":0.545,"w_kite":0.745,"w_lady":0.91,"w_lolly":0.67,"w_melon":1.395,"w_puppy":0.86,"w_shell":1.055,"w_squirrel":0.85,"w_star":1.03,"w_turtle":1.135,"zoe":0.7079,"zoe_hold":0.7,"zoe_push":0.6942};
var D=document,W=window,$=function(s){return D.querySelector(s)};
var ST=KIDS.store('zbs',{kid:'zoe'}),SND=KIDS.sound('zbs');
var stage=$('#stage'),bgo=$('#bgo'),sc=1,sx=0,sy=0;
function fit(){var w=innerWidth,h=innerHeight;sc=Math.min(w/1280,h/800);sx=(w-1280*sc)/2;sy=(h-800*sc)/2;
  stage.style.left=sx+'px';stage.style.top=sy+'px';stage.style.transform='scale('+sc+')'}
addEventListener('resize',fit);fit();setTimeout(fit,300);
function pt(e){var t=e.touches&&e.touches[0]||e.changedTouches&&e.changedTouches[0]||e;return{x:(t.clientX-sx)/sc,y:(t.clientY-sy)/sc}}
function rnd(a,b){return a+Math.random()*(b-a)}function ri(n){return Math.floor(Math.random()*n)}
function pick(a){return a[ri(a.length)]}function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=ri(i+1),t=a[i];a[i]=a[j];a[j]=t}return a}

/* ---------- save ---------- */
/* one-time wipe at/after 4:00am ET Sat Nov 28, 2026 so Zoe starts fresh in the morning. Flag keeps it from repeating. */
(function(){var FLAG='zbs_reset_20261128_done',AT=Date.parse('2026-11-28T04:00:00-05:00');
  try{if(Date.now()<AT||localStorage.getItem(FLAG))return;
    var rm=[],i,k;for(i=0;i<localStorage.length;i++){k=localStorage.key(i);if(k&&k.indexOf('zbs_')===0&&k!=='zbs_muted'&&k!==FLAG)rm.push(k)}
    rm.forEach(function(k){localStorage.removeItem(k)});localStorage.setItem(FLAG,'1')}catch(e){}})();
var S=ST.json('save',null)||{};
S.names=S.names||[0,0,0];S.hats=S.hats||[0,1,2];S.st=S.st||[];S.uni=S.uni||0;S.walk=S.walk||0;S.out=S.out||[0,0,0];
function save(){ST.setJSON('save',S)}W.hubSave=save;addEventListener('hubsave',save);addEventListener('pagehide',save);
var NAMES=[['Rosie','Lily','Poppy','Daisy'],['Coco','Benny','Sunny','Bean'],['Teddy','Milo','Bella','Lulu']];
function nm(i){return NAMES[i][S.names[i]%4]}
var HATS=['h_bow','h_flowers','h_bunny','h_tiara','h_horn','h_kitty','h_berry','h_star','h_bear','h_rainbow'];
var HAT_AT=[0,0,0,1,2,4,6,8,10,12];
var UNI_AT=[0,3,5,7,9,11];
var UNI_F=['none','hue-rotate(75deg) saturate(1.7)','hue-rotate(150deg) saturate(1.9)','hue-rotate(205deg) saturate(2.1)','hue-rotate(-45deg) saturate(2.4)','sepia(.55) saturate(3.2) hue-rotate(-12deg) brightness(1.05)'];
var UNI_GLOW=['#ffb3e0','#c5ff9e','#8ff3e8','#9ec8ff','#ff9b9b','#ffe27a'];
var OUT_AT=[0,3,7,11,18];function outOK(o){return S.st.length>=OUT_AT[o]}
function hatOK(h){return S.st.length>=HAT_AT[h]}function uniOK(u){return S.st.length>=UNI_AT[u]}

/* ---------- audio ---------- */
var VOICE={},cur=null,curEnd=null,musG=null,mus=null,musName='',songOn=false,amb=[];
function C(){return SND.ctx()}
function url(k){var p=k.split(':');if(p[0]==='v')return'a/v/'+p[1]+'.mp3';if(p[0]==='s')return'a/s/'+p[1]+(p[1]==='birds'||p[1]==='stroller'||p[1]==='waves'?'.m4a':'.mp3');return'a/m/'+p[1]+(p[1]==='song'?'.mp3':'.m4a')}
function load(k){return SND.load(k,url(k))}
function sfx(n,o){o=o||{};var k='s:'+n,t=Date.now();load(k).then(function(b){if(b&&Date.now()-t<900)SND.play(k,o)})}
function musGain(){var c=C();if(!c)return null;if(!musG){musG=c.createGain();musG.gain.value=.5;musG.connect(SND.out())}return musG}
function duck(on){var g=musGain();if(!g)return;g.gain.setTargetAtTime(on?.16:(musName==='bed'?.42:.5),C().currentTime,.12)}
var vq=0;
function say(k,cb){var my=++vq,t=Date.now();if(cur){try{cur.onended=null;cur.stop()}catch(e){}cur=null}
  load('v:'+k).then(function(b){if(my!==vq)return;var s=b&&Date.now()-t<2500?SND.play('v:'+k):null;
    if(!s){if(cb)after(900,cb);return}cur=s;duck(1);s.onended=function(){if(cur===s){cur=null;duck(0)}if(cb)cb()}})}
var lastSay={};function sayT(k,ms,cb){var n=Date.now();if(lastSay[k]&&n-lastSay[k]<(ms||4000))return;lastSay[k]=n;say(k,cb)}
function music(n){var c=C();if(!c)return;if(songOn&&(n==='play'))return;if(n===musName&&mus)return;musName=n;var g=musGain();
  if(mus){var o=mus;try{o.g.gain.setTargetAtTime(0,c.currentTime,.4);setTimeout(function(){try{o.s.stop()}catch(e){}},2000)}catch(e){}mus=null}
  if(!n)return;if(n==='song')songOn=true;load('m:'+n).then(function(b){if(!b||musName!==n||mus){if(n==='song'&&musName!=='song')songOn=false;return}var s=c.createBufferSource(),gg=c.createGain();s.buffer=b;s.loop=n!=='song';
    gg.gain.value=0;gg.gain.setTargetAtTime(1,c.currentTime,.5);s.connect(gg);gg.connect(g);s.start();mus={s:s,g:gg};
    if(n==='song'){songOn=true;s.onended=function(){songOn=false;if(mus&&mus.s===s){mus=null;musName='';music(sceneMusic)}}}
    duck(!!cur)})}
var sceneMusic='play';
function ambient(list){amb.forEach(function(a){try{a.stop()}catch(e){}});amb=[];var c=C();if(!c)return;
  (list||[]).forEach(function(p){load('s:'+p[0]).then(function(b){if(!b||curScene!==p[2])return;var s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.loop=true;g.gain.value=p[1];s.connect(g);g.connect(SND.out());s.start();amb.push(s)})})}
function giggle(){sfx(pick(['giggle1','giggle1b','giggle2','giggle2b','squeal','squeal2','babble','coo']),{vol:.9})}
var PRE=['v:title','v:welcome','v:home_hint','v:home_menu','v:pick_baby','v:yay','v:great','v:cute','s:giggle1','s:giggle2','s:sparkle','s:x_ui_tap','s:pop','s:tada','m:play'];
function preloadAll(){PRE.forEach(load);var all=["v:again", "v:all_happy", "v:bath_done", "v:bath_duck", "v:bath_intro", "v:bath_rinse", "v:bed_done", "v:bed_intro", "v:bed_lamp", "v:best", "v:blocks_crash", "v:blocks_intro", "v:book2_intro", "v:book2_new", "v:bub_done", "v:bub_intro", "v:cute", "v:dance_disco", "v:dance_done", "v:dance_doodle", "v:dance_intro", "v:dance_more", "v:dance_wow", "v:diaper_achoo", "v:diaper_bin", "v:diaper_done", "v:diaper_fresh", "v:diaper_gone", "v:diaper_intro", "v:diaper_powder", "v:diaper_wipe", "v:doodle", "v:dp_done", "v:dp_found", "v:dp_hide", "v:dp_intro", "v:dp_where", "v:dress_clothes", "v:dress_intro", "v:dress_love", "v:feed_full", "v:feed_intro", "v:great", "v:home_hint", "v:home_menu", "v:idle", "v:locked", "v:loves", "v:match_done", "v:match_intro", "v:match_yes", "v:name_hint", "v:need_bath", "v:need_diaper", "v:need_hungry", "v:need_newborn", "v:need_play", "v:need_sleepy", "v:need_unicorn", "v:need_walk", "v:new_clothes", "v:new_outfit", "v:new_unicorn", "v:newb_coo", "v:newb_done", "v:newb_hello", "v:newb_intro", "v:newb_pacifier", "v:newb_rock", "v:newb_sleep", "v:newb_stars", "v:newb_wake", "v:nm_bean", "v:nm_bella", "v:nm_benny", "v:nm_coco", "v:nm_daisy", "v:nm_lily", "v:nm_lulu", "v:nm_milo", "v:nm_peanut", "v:nm_poppy", "v:nm_rosie", "v:nm_sunny", "v:nm_teddy", "v:paused", "v:peek_intro", "v:peekaboo", "v:pick_baby", "v:play_pick", "v:round_done", "v:round_doodle", "v:round_doodle_help", "v:round_got1", "v:round_got2", "v:round_got3", "v:round_hint", "v:round_intro", "v:spa_brush", "v:spa_cuke", "v:spa_done", "v:spa_intro", "v:spa_lotion", "v:spa_slip", "v:spa_spray", "v:spa_tap", "v:spa_towel", "v:sticker_got", "v:stickers_intro", "v:tap_play", "v:title", "v:uni_done", "v:uni_intro", "v:uni_pick", "v:unicorn_color", "v:walk_ball", "v:walk_balloon", "v:walk_basket", "v:walk_beach", "v:walk_bee", "v:walk_bird", "v:walk_bunny", "v:walk_butterfly", "v:walk_castle", "v:walk_crab", "v:walk_cupcake", "v:walk_done", "v:walk_doodle", "v:walk_duck", "v:walk_flower", "v:walk_gull", "v:walk_hedge", "v:walk_icecream", "v:walk_intro", "v:walk_kite", "v:walk_lady", "v:walk_melon", "v:walk_park", "v:walk_picnic", "v:walk_pond", "v:walk_puppy", "v:walk_shell", "v:walk_squirrel", "v:walk_star", "v:walk_town", "v:walk_turtle", "v:welcome", "v:wonderful", "v:yay", "v:yum1", "v:yum2", "v:yum3", "v:yum4", "s:babble", "s:babble2", "s:birds", "s:block", "s:burp", "s:buzz", "s:clack", "s:click", "s:conf", "s:coo", "s:crash", "s:flip", "s:giggle1", "s:giggle1b", "s:giggle2", "s:giggle2b", "s:hide", "s:kiss", "s:magic", "s:meow", "s:munch", "s:munch2", "s:patter", "s:plop", "s:poof", "s:pop", "s:purr", "s:quack", "s:rinse", "s:scoop", "s:scrub", "s:shake", "s:slide", "s:slurp", "s:slurp2", "s:snore", "s:sparkle", "s:squeak", "s:squeal", "s:squeal2", "s:stroller", "s:tada", "s:tamb", "s:toot", "s:toot2", "s:tuck", "s:tweet", "s:velcro", "s:waves", "s:whinny", "s:wings", "s:wipe", "s:x_boing", "s:x_collect", "s:x_correct", "s:x_jump", "s:x_levelup", "s:x_pop", "s:x_sparkle", "s:x_splash", "s:x_star", "s:x_ui_tap", "s:x_whoosh", "s:x_win", "s:yawn", "s:yip", "m:bed", "m:party", "m:unicorn"];var i=0;(function step(){for(var n=0;n<6&&i<all.length;n++,i++)load(all[i]);if(i<all.length)setTimeout(step,250)})()}

/* ---------- time / loop ---------- */
var paused=false,gt=0,timers=[],last=0,tickers=[],curScene='';
function after(ms,fn){var t={at:gt+ms,fn:fn,sc:curScene};timers.push(t);return t}
function every(ms,fn){var t={every:ms,at:gt+ms,fn:fn,sc:curScene};timers.push(t);return t}
function onTick(fn){tickers.push({fn:fn,sc:curScene})}
function loop(t){requestAnimationFrame(loop);var dt=Math.min(50,t-(last||t));last=t;if(paused)return;gt+=dt;
  var due=timers.filter(function(x){return x.at<=gt});due.forEach(function(x){if(x.sc!==curScene){x.dead=1;return}if(x.every)x.at+=x.every;else x.dead=1;try{x.fn()}catch(e){console.error(e)}});
  timers=timers.filter(function(x){return!x.dead&&x.sc===curScene});
  tickers.forEach(function(x){if(x.sc===curScene)try{x.fn(dt/1000)}catch(e){console.error(e)}})}
requestAnimationFrame(loop);

/* ---------- dom helpers ---------- */
function el(tag,cls,par,css,html){var e=D.createElement(tag);if(cls)e.className=cls;if(css)e.style.cssText=css;if(html!=null)e.innerHTML=html;(par||stage).appendChild(e);return e}
function I(n){return'img/'+n+(/^bg_/.test(n)?'.jpg':'.webp')}
function sp(n,x,y,h,par,cls){var e=el('img','spr '+(cls||''),par);e.src=I(n);e.draggable=false;var w=Math.round(h*(AR[n]||1));e.style.cssText='left:'+x+'px;top:'+y+'px;height:'+h+'px;width:'+w+'px';e.w=w;e.h=h;return e}
function wsp(n,x,y,h,par,cls){var w=Math.round(h*(AR[n]||1)),d=el('div','spr '+(cls||''),par,'left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px');var im=el('img','',d,'width:100%;height:100%;display:block');im.src=I(n);im.draggable=false;d.img=im;d.w=w;d.h=h;return d}
function tapOn(e,fn){e.classList.add('tap');var dn=0;e.addEventListener('pointerdown',function(ev){ev.preventDefault();ev.stopPropagation();dn=1;fn(ev)});return e}
function anim(e,kf,o){try{return e.animate(kf,o)}catch(x){return null}}
function re(e,c){e.classList.remove(c);void e.offsetWidth;e.classList.add(c)}
function fx(x,y,set,n,par,size){set=set||['💖','✨','💗','⭐','🌸'];n=n||8;for(var i=0;i<n;i++){var f=el('div','fx',par||curEl,'left:'+x+'px;top:'+y+'px;font-size:'+(size||rnd(30,56))+'px',pick(set));
  var a=rnd(0,Math.PI*2),d=rnd(80,190),dx=Math.cos(a)*d,dy=Math.sin(a)*d-60;
  var an=anim(f,[{transform:'translate(-50%,-50%) scale(.3)',opacity:1},{transform:'translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px)) scale(1.1)',opacity:1,offset:.7},{transform:'translate(calc(-50% + '+dx+'px),calc(-50% + '+(dy+40)+'px)) scale(.8)',opacity:0}],{duration:rnd(900,1400),easing:'cubic-bezier(.2,.8,.3,1)'});
  (function(f){setTimeout(function(){f.remove()},1500)})(f)}}
function confetti(n){for(var i=0;i<(n||40);i++){var f=el('div','fx',curEl,'left:'+rnd(0,1280)+'px;top:-60px;font-size:'+rnd(28,54)+'px;z-index:950',pick(['💖','⭐','🌈','🌸','✨','🦄','💗','🎀']));
  var an=anim(f,[{transform:'translateY(0) rotate(0)'},{transform:'translateY('+rnd(860,980)+'px) rotate('+rnd(-360,360)+'deg)'}],{duration:rnd(1800,3200),delay:rnd(0,700),easing:'ease-in',fill:'both'});(function(f){setTimeout(function(){f.remove()},4200)})(f)}}
function hand(fromX,fromY,toX,toY,par){var h=el('div','fx',par||curEl,'font-size:84px;z-index:800;left:0;top:0','👆');
  var a=anim(h,[{transform:'translate('+fromX+'px,'+fromY+'px)',opacity:0},{opacity:1,offset:.15},{transform:'translate('+toX+'px,'+toY+'px)',opacity:1,offset:.75},{transform:'translate('+toX+'px,'+toY+'px)',opacity:0}],{duration:1800,iterations:2});
  setTimeout(function(){h.remove()},3700);return h}
function drag(e,o){e.classList.add('tap');e.addEventListener('pointerdown',function(ev){ev.preventDefault();ev.stopPropagation();if(paused||e.locked)return;
  var id=ev.pointerId,p0=pt(ev),ox=parseFloat(e.style.left),oy=parseFloat(e.style.top),moved=0;e.style.zIndex=500;
  if(o.start)o.start(p0);
  function mv(v){if(v.pointerId!==id)return;var q=pt(v);moved=Math.max(moved,Math.hypot(q.x-p0.x,q.y-p0.y));e.style.left=(ox+q.x-p0.x)+'px';e.style.top=(oy+q.y-p0.y)+'px';if(o.move)o.move(q)}
  function up(v){if(v.pointerId!==id)return;W.removeEventListener('pointermove',mv);W.removeEventListener('pointerup',up);W.removeEventListener('pointercancel',up);e.style.zIndex='';
    if(o.end)o.end(pt(v),{x:ox,y:oy},moved<12)}
  W.addEventListener('pointermove',mv);W.addEventListener('pointerup',up);W.addEventListener('pointercancel',up)})}
function home(e,o,ms){e.locked=1;var a=anim(e,[{left:e.style.left,top:e.style.top},{left:o.x+'px',top:o.y+'px'}],{duration:ms||350,easing:'cubic-bezier(.3,1.4,.5,1)'});e.style.left=o.x+'px';e.style.top=o.y+'px';setTimeout(function(){e.locked=0},(ms||350))}

/* ---------- babies & hats ---------- */
var HWF={h_bow:.8,h_flowers:1.05,h_bunny:.72,h_tiara:.78,h_horn:.52,h_kitty:.92,h_berry:.98,h_star:.85,h_bear:1.08,h_rainbow:.9};
var KNIT={h_berry:1,h_bear:1};
var HA={b:[.66,.125],j:[.5,.19],s:[.62,.14]};
function addHat(d,i,type){if(d.hat){d.hat.remove();d.hat=null}var hn=HATS[S.hats[i]];if(!hn)return;var A=HA[type],hw=d.w*A[0]*HWF[hn],hh=hw/(AR[hn]||1),bot=d.h*(A[1]+(KNIT[hn]?.055:0));
  var e=el('img','',d,'position:absolute;left:'+(d.w/2-hw/2)+'px;top:'+(bot-hh)+'px;width:'+hw+'px;height:'+hh+'px');e.src=I(hn);d.hat=e;return e}
function bname(type,i){return(type==='b'&&S.out&&S.out[i])?'o'+S.out[i]+'_'+i:type+i}
function baby(i,type,x,y,h,par,cls){var d=wsp(bname(type,i),x,y,h,par,cls);d.bi=i;d.bt=type;addHat(d,i,type);return d}
function babyC(i,type,cx,bottom,h,par,cls){var w=h*(AR[bname(type,i)]||.6);return baby(i,type,cx-w/2,bottom-h,h,par,cls)}
function happy(d,big){re(d,'hop');giggle();var r=d.getBoundingClientRect();fx(parseFloat(d.style.left)+d.w/2,parseFloat(d.style.top)+d.h*.3,null,big?12:7,d.parentNode)}

/* ---------- needs ---------- */
var NEEDS=[{k:'hungry',img:'f_bottle',a:'feed'},{k:'sleepy',img:'st8',a:'bed'},{k:'play',img:'t_teddy',a:'play'},{k:'walk',img:'stroller',a:'walk'},{k:'bath',img:'t_duck',a:'bath'},{k:'unicorn',img:'st2',a:'uni'},{k:'diaper',img:'c_diaper',a:'diaper'}];
var need=[-1,-1,-1],needAt=[0,0,0];
function freshNeed(i){var used=need.filter(function(n,j){return j!==i&&n>=0}),opts=[];for(var n=0;n<NEEDS.length;n++)if(used.indexOf(n)<0)opts.push(n);need[i]=pick(opts)}
(function(){for(var i=0;i<3;i++)freshNeed(i)})();
function done(i,act){var list=i==null?[0,1,2]:[i];list.forEach(function(j){if(need[j]<0||NEEDS[need[j]].a===act||i!=null){need[j]=-1;needAt[j]=Date.now()+rnd(20000,32000)}})}

/* ---------- scenes ---------- */
var sid=0,backHook=null,curEl=null;
function scene(name,bg,mu){if(W.__bsz)W.__bsz();curScene=name+'#'+(++sid);timers=[];tickers=[];backHook=null;ambient([]);
  if(curEl){var old=curEl;old.style.pointerEvents='none';anim(old,[{opacity:1},{opacity:0}],{duration:260});setTimeout(function(){old.remove()},250)}
  curEl=el('div','scene',stage);curEl.dataset.scene=name;anim(curEl,[{opacity:0},{opacity:1}],{duration:260});
  if(bg){var b=el('img','bg',curEl);b.src=I(bg);bgo.style.backgroundImage='url('+I(bg)+')'}
  sceneMusic=mu||'play';music(sceneMusic);
  $('#bBack').style.display=(name==='home'||name==='title')?'none':'flex';
  W.__zbs={scene:name};return curEl}
$('#bBack').addEventListener('click',function(){sfx('x_ui_tap');if(paused)return;if(backHook){var h=backHook;backHook=null;h()}else goHome()});
/* pause + sound */
var pauseEl=null;
function setPause(p){if(p===paused)return;paused=p;if(p){try{D.getAnimations().forEach(function(a){a.pause()})}catch(e){}
  pauseEl=el('div','dim',stage,'z-index:3000');var b=el('button','big pulse',pauseEl,'position:relative;width:240px;height:240px;font-size:120px','▶️');
  tapOn(b,function(){setPause(false)});say('paused');setTimeout(function(){if(paused)SND.setPaused(true)},1900)}
  else{SND.setPaused(false);if(pauseEl){pauseEl.remove();pauseEl=null}try{D.getAnimations().forEach(function(a){if(a.playState==='paused')a.play()})}catch(e){}sfx('x_ui_tap')}}
$('#bPause').addEventListener('click',function(){setPause(!paused)});
function sndIcon(){$('#bSnd').textContent=SND.muted?'🔇':'🔊'}sndIcon();
$('#bSnd').addEventListener('click',function(){SND.toggleMute();sndIcon();if(!SND.muted)sfx('x_ui_tap')});
D.addEventListener('visibilitychange',function(){if(D.hidden)save()});

/* ---------- pick a baby ---------- */
function pickBaby(v,cb){var dm=el('div','dim',curEl);say(v||'pick_baby');
  [0,1,2].forEach(function(i){var b=el('button','big',dm,'position:relative;width:230px;height:230px;margin:0 26px;overflow:hidden;background:radial-gradient(circle at 50% 40%,#fff,#ffe3f2 60%,#ffb6dc)');
    var bb=baby(i,'b',0,0,380,b);bb.style.left=(115-bb.w/2)+'px';bb.style.top='22px';bb.classList.add('bob');bb.style.animationDelay=(i*.3)+'s';
    var t=el('div','',b,'position:absolute;left:0;right:0;bottom:8px;font-size:30px;color:#e0418f;text-shadow:0 2px 0 #fff',nm(i));
    if(need[i]>=0){var ni=el('img','',b,'position:absolute;right:10px;top:10px;width:64px;height:64px;object-fit:contain');ni.src=I(NEEDS[need[i]].img)}
    tapOn(b,function(){sfx('x_ui_tap');giggle();dm.remove();cb(i)});
    anim(b,[{transform:'scale(.3)'},{transform:'scale(1.08)'},{transform:'scale(1)'}],{duration:450,delay:i*90,fill:'backwards'})})}

/* ---------- stickers / awards ---------- */
function award(cb){var next=-1;for(var k=0;k<32;k++)if(S.st.indexOf(k)<0){next=k;break}
  var n0=S.st.length;if(next>=0){S.st.push(next);save()}var n1=S.st.length;
  var dm=el('div','dim',curEl,'z-index:950;flex-direction:row;gap:40px');confetti(46);sfx('tada');sfx('sparkle',{vol:.7});
  var box=el('div','',dm,'position:relative;width:340px;height:340px;border-radius:50%;background:radial-gradient(circle,#fff 0,#fff6c9 50%,#ffd36e 70%,rgba(255,211,110,0) 72%);display:flex;align-items:center;justify-content:center');
  var s=el('img','',box,'height:250px;max-width:300px;object-fit:contain');s.src=next>=0?I('st'+next):I('k_starface');
  anim(box,[{transform:'scale(.1) rotate(-30deg)'},{transform:'scale(1.15) rotate(6deg)'},{transform:'scale(1) rotate(0)'}],{duration:700,easing:'ease-out'});
  anim(s,[{transform:'rotate(-6deg)'},{transform:'rotate(6deg)'}],{duration:900,iterations:Infinity,direction:'alternate',easing:'ease-in-out'});
  var nh=-1,nu=-1,no=-1;for(var h=3;h<HATS.length;h++)if(HAT_AT[h]>n0&&HAT_AT[h]<=n1)nh=h;for(var u=1;u<UNI_AT.length;u++)if(UNI_AT[u]>n0&&UNI_AT[u]<=n1)nu=u;for(var o=1;o<OUT_AT.length;o++)if(OUT_AT[o]>n0&&OUT_AT[o]<=n1)no=o;
  var closed=false;function close(){if(closed)return;closed=true;dm.remove();cb&&cb()}
  function extra(img,filter,v,next){var b2=el('div','',dm,'position:relative;width:260px;height:260px;border-radius:50%;background:#fff;box-shadow:0 0 0 8px #ffd36e,0 0 40px #fff;display:flex;align-items:center;justify-content:center');
    if(img==='unicorn')uniImg(b2,nu,'width:210px;height:'+Math.round(210/AR.unicorn)+'px');else{var im=el('img','',b2,'max-width:210px;max-height:200px;object-fit:contain');im.src=I(img)}anim(b2,[{transform:'scale(0)'},{transform:'scale(1.15)'},{transform:'scale(1)'}],{duration:600});sfx('magic');say(v,next)}
  function fin(){after(1200,close)}
  var ex=[];if(nh>=0)ex.push(function(n){extra(HATS[nh],'','new_outfit',n)});if(nu>0)ex.push(function(n){extra('unicorn',UNI_F[nu],'new_unicorn',n)});if(no>0)ex.push(function(n){extra('o'+no+'_0','','new_clothes',n)});if(n0<16&&n1>=16)ex.push(function(n){extra('st16','','book2_new',n)});
  function run(k){if(k>=ex.length)return fin();ex[k](function(){run(k+1)})}
  say(next>=0?'sticker_got':'best',function(){if(ex.length)run(0);else say(pick(['best','great','wonderful']),fin)});
  setTimeout(function(){tapOn(dm,close)},1800)}
/* ---------- title ---------- */
var started=false;
function title(){var c=scene('title','bg_nursery','');
  el('div','',c,'position:absolute;inset:0;background:rgba(255,220,238,.35)');
  var fr=el('div','',c,'position:absolute;left:70px;top:80px;width:620px;height:620px;border-radius:44px;overflow:hidden;box-shadow:0 0 0 12px #fff,0 0 0 20px #ff9ccf,0 20px 50px rgba(150,0,80,.35);transform:rotate(-2.5deg)');
  var ci=el('img','',fr,'width:100%;height:100%;object-fit:cover');ci.src='img/cover.jpg';
  var t=el('div','title',c,'left:700px;top:120px;width:560px','Zoe<br><span style="font-size:84px">Babysitter</span>');
  anim(t,[{transform:'rotate(-2deg) scale(1)'},{transform:'rotate(2deg) scale(1.04)'}],{duration:1600,iterations:Infinity,direction:'alternate',easing:'ease-in-out'});
  var b=el('button','big pulse',c,'left:870px;top:420px;width:230px;height:230px;font-size:110px;color:#fff','<span style="margin-left:14px;filter:drop-shadow(0 4px 0 #e0418f)">▶</span>');
  b.style.color='#ff5fae';
  songMusicBtn(c,1120,430,130);
  every(900,function(){fx(rnd(80,1240),rnd(60,760),['✨','💖','⭐','🌸'],1)});
  function first(){if(started)return;started=true;SND.unlock();music('song');preloadAll();say('title')}
  c.addEventListener('pointerdown',function(){first();if(!b.tapped)after(2600,function(){if(curEl===c)sayT('tap_play',9000)})});
  tapOn(b,function(){b.tapped=1;first();sfx('x_ui_tap');sfx('sparkle');goHome(true)})}

/* ---------- home ---------- */
var BX=[430,690,950],firstHome=true,idleT=0;
function goHome(fromTitle){var c=scene('home','bg_nursery','play');
  var z=sp('zoe',30,300,400,c,'bob');tapOn(z,function(){re(z,'hop');sfx('sparkle');fx(180,380);sayT(pick(['best','yay']),2500)});
  var bab=[],bub=[],tags=[];
  [0,1,2].forEach(function(i){var d=babyC(i,'b',BX[i],600,280,c);d.style.animation='bob 2.6s '+(i*.4)+'s ease-in-out infinite';bab.push(d);
    tapOn(d,function(){happy(d);if(Math.random()<.35)after(500,function(){sayT(pick(['cute','loves']),3000)})});
    var t=el('div','tag',c,'left:'+(BX[i]-90)+'px;top:604px;min-width:180px',nm(i));tags.push(t);
    tapOn(t,function(){S.names[i]=(S.names[i]+1)%4;save();t.textContent=nm(i);re(t,'hop');sfx('sparkle');say('nm_'+nm(i).toLowerCase());re(d,'hop')});
    var bb=el('div','bubble',c,'left:'+(BX[i]-75)+'px;top:150px');bub.push(bb);
    tapOn(bb,function(){var n=need[i];sfx('x_ui_tap');if(n<0){happy(d);sayT('loves',2500);return}go(NEEDS[n].a,i)})});
  function paint(){[0,1,2].forEach(function(i){if(need[i]<0&&Date.now()>needAt[i]){freshNeed(i);re(bub[i],'hop');sfx('x_pop');sayT('need_'+NEEDS[need[i]].k,5000)}
    var n=need[i],bb=bub[i],key=n<0?'heart':NEEDS[n].img;if(bb.dataset.k===key)return;bb.dataset.k=key;bb.innerHTML='';
    if(n<0){el('div','',bb,'font-size:76px;position:relative;z-index:1','💖');bb.classList.remove('pulse')}else{var im=el('img','',bb);im.src=I(NEEDS[n].img);bb.classList.add('pulse')}})}
  paint();every(1000,paint);
  var ACTS=[['feed','f_bottle'],['diaper','c_diaper'],['walk','stroller'],['play','t_rattle'],['uni','st2'],['bath','t_duck'],['bed','st8'],['dress','h_tiara'],['stickers','st6']];
  ACTS.forEach(function(a,k){var b=el('button','big',c,'left:'+(54+k*128)+'px;top:676px;width:112px;height:112px');var im=el('img','',b);im.src=I(a[1]);
    if(a[0]==='stickers'){el('div','',b,'position:absolute;right:-6px;top:-8px;min-width:40px;height:40px;border-radius:20px;background:#ff5fae;color:#fff;font-size:26px;line-height:40px;box-shadow:0 0 0 3px #fff',''+S.st.length)}
    anim(b,[{transform:'translateY(160px)'},{transform:'translateY(-10px)'},{transform:'translateY(0)'}],{duration:500,delay:k*60,fill:'backwards',easing:'ease-out'});
    tapOn(b,function(){sfx('x_ui_tap');go(a[0])})});
  songMusicBtn(c,1128,92,112);newbornBtn(c,1042,392);
  var dood=null;after(rnd(7000,12000),function(){dood=sp('doodle_wave',1290,215,200,c);anim(dood,[{left:'1290px'},{left:'1068px'}],{duration:900,easing:'ease-out',fill:'forwards'});dood.style.left='1068px';sfx('meow',{vol:.7});
    tapOn(dood,function(){re(dood,'hop');sfx(pick(['meow','purr']));sayT('doodle',4000);fx(1150,420,['🧡','✨','🐾'],7)})});
  if(fromTitle&&firstHome){after(700,function(){say('welcome',function(){say('home_hint',function(){say('home_menu')})})})}
  else if(need.every(function(n){return n<0})){after(500,function(){say('all_happy');confetti(30)})}
  else after(600,function(){var n=need.filter(function(x){return x>=0});if(n.length)sayT('need_'+NEEDS[pick(n)].k,6000)});
  firstHome=false;idleT=Date.now();
  c.addEventListener('pointerdown',function(){idleT=Date.now()});
  every(5000,function(){if(Date.now()-idleT>26000){idleT=Date.now();say('idle');bub.forEach(function(b){re(b,'wig')})}})}

function go(a,i){if(a==='bed')return bed();if(a==='dress')return dress(i||0);if(a==='stickers')return stickers();
  var fn={feed:feed,walk:walk,play:playMenu,uni:uniStart,bath:bath,diaper:diaper}[a];
  if(i!=null)return fn(i);pickBaby(a==='uni'?'uni_pick':'pick_baby',fn)}
/* ---------- feeding ---------- */
var FOODS=['f_bottle','f_banana','f_berry','f_cookie','f_yogurt','f_apple','f_muffin','f_juice'];
function feed(i){var c=scene('feed','bg_kitchen','play'),fed=0,GOAL=5;
  var m=el('div','meter',c);var mi=el('i','',m);el('b','',m,'','💖');
  var bb=babyC(i,'j',540,500,270,c);bb.style.animation='bob 2.4s ease-in-out infinite';
  var mouth={x:540,y:500-270*.6};tapOn(bb,function(){happy(bb)});
  var tray=el('div','',c,'position:absolute;left:60px;top:618px;width:1160px;height:170px;border-radius:40px;background:rgba(255,255,255,.75);box-shadow:0 0 0 6px #fff,0 8px 20px rgba(0,0,0,.12)');
  var used=0;
  FOODS.forEach(function(f,k){var h=130,w=h*(AR[f]||1);if(w>150){h=150/(AR[f]);w=150}var home0={x:110+k*140-w/2+30,y:703-h/2};
    function make(){var e=sp(f,home0.x,home0.y,h,c);e.style.zIndex=20;
      drag(e,{start:function(){sfx('x_ui_tap',{vol:.5});re(bb,'wig')},
        end:function(p,o,tap){var cx=parseFloat(e.style.left)+w/2,cy=parseFloat(e.style.top)+h/2;
          if(Math.hypot(cx-mouth.x,cy-mouth.y)<200||(tap&&false)){e.locked=1;used++;
            anim(e,[{transform:'scale(1)',opacity:1},{transform:'translate('+(mouth.x-cx)+'px,'+(mouth.y-cy)+'px) scale(.15)',opacity:.2}],{duration:420,easing:'ease-in',fill:'forwards'});
            setTimeout(function(){e.remove()},440);after(1300,function(){var n=make();anim(n,[{transform:'scale(0)'},{transform:'scale(1.15)'},{transform:'scale(1)'}],{duration:400})});
            sfx(/bottle|juice/.test(f)?pick(['slurp','slurp2']):pick(['munch','munch2']));fed++;mi.style.width=Math.min(100,fed/GOAL*100)+'%';
            after(450,function(){happy(bb,true);if(fed<GOAL)say(pick(['yum1','yum2','yum3','yum4']))});
            if(fed===GOAL)after(1500,function(){sfx('burp');after(700,giggle);say('feed_full',function(){done(i,'feed');award(goHome)});confetti(30)})}
          else{if(tap){re(e,'wig');sayT('feed_intro',5000)}home(e,home0)}}});return e}
    make()});
  after(500,function(){say('feed_intro')});
  after(4200,function(){if(!used)hand(150,650,mouth.x-30,mouth.y-20)})}

/* ---------- walk ---------- */
var WALKS=[{bg:'bg_park',v:'walk_park',amb:'birds',things:['w_flower','w_butterfly','w_bunny','w_bird','w_balloon','w_puppy']},
  {bg:'bg_town',v:'walk_town',amb:'',things:['w_balloon','w_lolly','w_puppy','w_bird','w_butterfly','w_flower']},
  {bg:'bg_pond',v:'walk_pond',amb:'birds',things:['w_duck','w_butterfly','w_flower','w_bird','w_bunny','w_duck']},
  {gy:60,bg:'bg_beach',v:'walk_beach',amb:'waves',things:['w_crab','w_shell','w_star','w_ball','w_icecream','w_turtle','w_gull','w_castle']},
  {gy:70,bg:'bg_picnic',v:'walk_picnic',amb:'birds',things:['w_lady','w_cupcake','w_bee','w_squirrel','w_melon','w_hedge','w_kite','w_basket']}];
var TH={w_flower:['walk_flower','sparkle',0],w_butterfly:['walk_butterfly','wings',1],w_duck:['walk_duck','quack',0],w_puppy:['walk_puppy','yip',0],w_bird:['walk_bird','tweet',1],w_bunny:['walk_bunny','x_boing',0],w_balloon:['walk_balloon','x_pop',1],w_lolly:['yay','sparkle',1],doodle_run:['walk_doodle','meow',0],
  w_crab:['walk_crab','clack',0],w_shell:['walk_shell','sparkle',0],w_star:['walk_star','x_sparkle',0],w_ball:['walk_ball','x_boing',0],w_icecream:['walk_icecream','slurp',0],w_turtle:['walk_turtle','squeak',0],w_gull:['walk_gull','tweet',1],w_castle:['walk_castle','x_collect',0],
  w_lady:['walk_lady','x_star',0],w_cupcake:['walk_cupcake','munch',0],w_bee:['walk_bee','buzz',1],w_squirrel:['walk_squirrel','squeak',0],w_melon:['walk_melon','slurp2',0],w_hedge:['walk_hedge','x_pop',0],w_kite:['walk_kite','x_whoosh',1],w_basket:['walk_basket','x_collect',0]};
function scroller(c,bgn,speed,y){var tiles=[],off=0,par=0;for(var k=0;k<3;k++){var t=el('img','',c,'position:absolute;left:0;top:'+(y||0)+'px;width:1424px;height:800px;will-change:transform');t.src=I(bgn);tiles.push(t)}
  function place(){tiles.forEach(function(t,k){var mir=(k+par)%2===1;t.style.transform='translateX('+(off+k*1422-71)+'px)'+(mir?' scaleX(-1)':'')})}
  place();var o={speed:speed,off:0};onTick(function(dt){off-=o.speed*dt;if(off<=-1422){off+=1422;par^=1}place()});return o}
function walk(i){var w=WALKS[S.walk%WALKS.length];S.walk++;save();var c=scene('walk',null,'play');bgo.style.backgroundImage='url('+I(w.bg)+')';
  var scr=scroller(c,w.bg,95);ambient([['stroller',.35,curScene]].concat(w.amb?[[w.amb,.45,curScene]]:[]));
  var m=el('div','meter',c,'z-index:40');var mi=el('i','',m);el('b','',m,'','🌸');
  var grp=el('div','spr',c,'left:120px;top:425px;width:520px;height:340px;z-index:30');
  var zz=sp('zoe_push',0,10,330,grp);zz.style.animation='bob .7s ease-in-out infinite';
  var st=sp('stroller',165,100,260,grp);st.style.animation='bob .7s .35s ease-in-out infinite';
  var bw=el('div','spr',grp,'left:236px;top:96px;width:160px;height:124px;overflow:hidden');bw.style.animation='bob .7s .35s ease-in-out infinite';var bbx=babyC(i,'j',80,160,160,bw);bbx.style.top='4px';
  tapOn(grp,function(){happy(bbx)});
  var things=[],got=0,GOAL=8,n=0,seq=shuffle(w.things);seq.splice(3,0,'doodle_run');var finished=false;
  function spawn(){if(finished)return;var k=seq[n%seq.length];n++;var info=TH[k],fly=info[2],h=k==='doodle_run'?170:(fly?150:150),y=fly?rnd(110,330):rnd(360,450)+(w.gy||0);if(k==='doodle_run')y=470;
    var d=wsp(k,1300,y,h,c);d.style.zIndex=k==='doodle_run'?35:20;if(k==='doodle_run')d.img.style.transform='scaleX(-1)';
    d.vx=k==='doodle_run'?-260:-(95+(fly?rnd(20,60):0));d.t0=rnd(0,6);d.by=y;d.fly=fly;things.push(d);
    tapOn(d,function(){if(d.got)return;d.got=1;got++;sfx(info[1]);sfx('sparkle',{vol:.6});say(info[0]);if(k==='doodle_run'){sfx('purr',{vol:.6});d.vx=-120}
      re(d.img,'hop');fx(parseFloat(d.style.left)+d.w/2,d.by+h/2,null,9,c);d.img.style.filter='drop-shadow(0 0 16px #fff) drop-shadow(0 0 10px #ff9ad1)';after(600,function(){happy(bbx)});
      mi.style.width=Math.min(100,got/GOAL*100)+'%';
      if(got===GOAL){finished=true;after(1800,function(){scr.speed=0;sfx('x_win');say('walk_done',function(){done(i,'walk');award(goHome)});confetti(30)})}})}
  onTick(function(dt){things=things.filter(function(d){var x=parseFloat(d.style.left)+d.vx*dt;d.t0+=dt;d.style.left=x+'px';
    d.style.top=(d.by+(d.fly?Math.sin(d.t0*2.2)*24:0))+'px';if(x<-260){d.remove();return false}return true})});
  after(800,function(){say(w.v,function(){say('walk_intro')})});
  after(2200,spawn);every(3300,spawn);
  after(7000,function(){if(!got&&things[0])hand(900,560,parseFloat(things[0].style.left)+40,things[0].by+40)})}
/* ---------- play ---------- */
function playMenu(i){var c=scene('play','bg_nursery','play');el('div','',c,'position:absolute;inset:0;background:rgba(255,230,245,.35)');
  var bb=babyC(i,'j',640,790,230,c,'bob');tapOn(bb,function(){happy(bb)});
  var G=[['peek','k_cloth',peek],['bub','t_bubble',bubbles],['blocks','k_heart',blocks],['match','w_butterfly',match],['dance','p_disco',dance],['dpeek','doodle_wave',dpeek],['round','cr1',roundup]];
  G.forEach(function(g,k){var row=k<4?0:1,col=row?k-4:k,n=row?G.length-4:4,x=640-(n*210+(n-1)*60)/2+col*270,y=row?360:130;
    var b=el('button','big',c,'left:'+x+'px;top:'+y+'px;width:210px;height:210px');var im=el('img','',b);im.src=I(g[1]);
    if(g[0]==='match'){im.style.cssText='max-width:60%;max-height:60%';el('div','',b,'position:absolute;left:30px;top:40px;width:80px;height:110px;border-radius:14px;background:#ff8fc8;transform:rotate(-14deg);box-shadow:0 0 0 5px #fff;z-index:-1')}
    b.style.animation='bob 2.4s '+(k*.3)+'s ease-in-out infinite';tapOn(b,function(){sfx('x_ui_tap');g[2](i)})});
  after(400,function(){say('play_pick')});backHook=goHome}
function gameDone(i,v){after(300,function(){sfx('x_win');confetti(34);say(v,function(){done(i,'play');award(goHome)})})}
function peek(i){var c=scene('peek','bg_nursery','play');backHook=function(){playMenu(i)};el('div','',c,'position:absolute;inset:0;background:rgba(255,230,245,.25)');
  var m=el('div','meter',c);var mi=el('i','',m);el('b','',m,'','🙈');
  var bb=babyC(i,'j',640,700,430,c);var cl=sp('k_cloth',640-190,170,380,c);cl.style.zIndex=10;cl.style.transformOrigin='50% 100%';
  var n=0,busy=false,GOAL=5;
  function go(){if(busy)return;busy=true;sfx('x_whoosh');anim(cl,[{transform:'translateY(0) rotate(0)'},{transform:'translateY(420px) rotate(-12deg)'}],{duration:380,easing:'ease-in',fill:'forwards'});
    after(330,function(){say('peekaboo');after(450,function(){giggle();happy(bb,true)});n++;mi.style.width=(n/GOAL*100)+'%'});
    after(2100,function(){if(n>=GOAL){gameDone(i,'great');return}sfx('x_whoosh',{vol:.6});anim(cl,[{transform:'translateY(420px) rotate(-12deg)'},{transform:'translateY(0) rotate(0)'}],{duration:420,easing:'ease-out',fill:'forwards'});after(450,function(){busy=false;re(cl,'wig')})})}
  tapOn(cl,go);tapOn(bb,go);after(400,function(){say('peek_intro')});after(4500,function(){if(!n)hand(700,600,640,330)})}
function bubbles(i){var c=scene('bub','bg_nursery','play');backHook=function(){playMenu(i)};el('div','',c,'position:absolute;inset:0;background:linear-gradient(rgba(190,230,255,.25),rgba(255,220,245,.3))');
  var m=el('div','meter',c,'z-index:40');var mi=el('i','',m);el('b','',m,'','🫧');
  var bb=babyC(i,'j',640,800,250,c);bb.style.zIndex=5;var popped=0,GOAL=15,list=[],fin=false;
  
  function spawn(){if(fin||list.length>9)return;var s=rnd(95,170),b=wsp('t_bubble',rnd(80,1200-s),820,s,c);b.vy=-rnd(70,120);b.ph=rnd(0,6);b.bx=parseFloat(b.style.left);b.style.zIndex=20;list.push(b);
    tapOn(b,function(){if(b.p)return;b.p=1;popped++;sfx(pick(['pop','x_pop']),{rate:rnd(.85,1.25)});fx(b.bx+s/2,parseFloat(b.style.top)+s/2,['✨','💧','💖'],6,c,30);
      anim(b,[{transform:'scale(1)',opacity:1},{transform:'scale(1.5)',opacity:0}],{duration:220,fill:'forwards'});setTimeout(function(){b.remove()},230);
      mi.style.width=Math.min(100,popped/GOAL*100)+'%';if(popped%4===0){happy(bb)}if(popped===GOAL){fin=true;gameDone(i,'bub_done')}})}
  onTick(function(dt){list=list.filter(function(b){if(b.p)return false;b.ph+=dt;var y=parseFloat(b.style.top)+b.vy*dt;b.style.top=y+'px';b.style.left=(b.bx+Math.sin(b.ph*1.6)*30)+'px';if(y<-200){b.remove();return false}return true})});
  every(650,spawn);spawn();after(300,function(){say('bub_intro')});
  after(5000,function(){if(!popped&&list[0])hand(640,650,list[0].bx+40,parseFloat(list[0].style.top)+30)})}
var BLK=['k_heart','k_star','k_flower','k_moon'];
function blocks(i){var c=scene('blocks','bg_nursery','play');backHook=function(){playMenu(i)};el('div','',c,'position:absolute;inset:0;background:rgba(255,230,245,.3)');
  var tr=el('div','',c,'position:absolute;left:30px;top:100px;width:200px;height:640px;border-radius:40px;background:rgba(255,255,255,.75);box-shadow:0 0 0 6px #fff');
  var m=el('div','meter',c);var mi=el('i','',m);el('b','',m,'','🧸');
  var bb=babyC(i,'j',1050,760,240,c);tapOn(bb,function(){happy(bb)});
  var tower=[],GOAL=6,BS=104,TX=600,GY=760,crashing=false,placed=0;
  BLK.forEach(function(k,j){var h0={x:130-BS*.55,y:130+j*150};
    function make(){var e=sp(k,h0.x,h0.y,BS,c);e.style.zIndex=20;drag(e,{start:function(){sfx('x_ui_tap',{vol:.5})},end:function(p,o,tap){
      var cx=parseFloat(e.style.left)+e.w/2;if(!crashing&&cx>250&&tower.length<GOAL){e.locked=1;var ty=GY-(tower.length+1)*(BS-8),tx=TX-e.w/2+rnd(-6,6);home(e,{x:tx,y:ty},300);tower.push(e);placed++;
        after(260,function(){sfx('block');re(e,'wig');fx(TX,ty+20,['✨','⭐'],4,c,30)});mi.style.width=(tower.length/GOAL*100)+'%';e.style.zIndex=10+tower.length;
        after(500,make);if(tower.length===GOAL)after(900,crash);else if(tower.length%2===0)after(400,function(){sayT(pick(['great','yay','wonderful']),2500)})}
      else home(e,h0)}});return e}
    make()});
  function crash(){crashing=true;sayT('yay',100);var x0=parseFloat(bb.style.left);anim(bb,[{transform:'translateX(0)'},{transform:'translateX(-280px)'}],{duration:900,easing:'ease-in-out',fill:'forwards'});
    after(850,function(){sfx('crash');giggle();tower.forEach(function(e,k){var dx=rnd(-420,420),r=rnd(-200,200);anim(e,[{transform:'translate(0,0) rotate(0)'},{transform:'translate('+dx*.6+'px,-'+rnd(60,200)+'px) rotate('+r/2+'deg)',offset:.4},{transform:'translate('+dx+'px,'+(GY-parseFloat(e.style.top)-BS+10)+'px) rotate('+r+'deg)'}],{duration:900,easing:'ease-in',fill:'forwards'})});
      after(600,function(){say('blocks_crash',function(){gameDone(i,'great')})});after(900,function(){happy(bb,true)})})}
  after(300,function(){say('blocks_intro')});after(4500,function(){if(!placed)hand(120,200,TX-40,GY-120)})}
var MPICS=['w_butterfly','w_duck','w_bunny','w_puppy','w_bird','w_flower','w_balloon','w_lolly'];
function match(i){var c=scene('match','bg_nursery','play');backHook=function(){playMenu(i)};el('div','',c,'position:absolute;inset:0;background:rgba(255,230,245,.35)');
  var bb=babyC(i,'j',1160,790,170,c);var pics=shuffle(MPICS).slice(0,4),deck=shuffle(pics.concat(pics)),open=[],found=0,lock=false;
  deck.forEach(function(p,k){var x=180+(k%4)*215,y=110+Math.floor(k/4)*290;var cd=el('div','card',c,'left:'+x+'px;top:'+y+'px;width:190px;height:250px');
    var back=el('div','',cd,'position:absolute;inset:10px;border-radius:18px;background:repeating-linear-gradient(45deg,#ff8fc8 0 18px,#ffb3da 18px 36px);display:flex;align-items:center;justify-content:center;font-size:80px','💗');
    var face=el('img','',cd,'position:absolute;left:15px;top:25px;width:160px;height:200px;object-fit:contain;display:none');face.src=I(p);
    cd.p=p;cd.show=function(on){anim(cd,[{transform:'scaleX(1)'},{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:320});setTimeout(function(){back.style.display=on?'none':'flex';face.style.display=on?'block':'none'},160)};
    anim(cd,[{transform:'scale(0)'},{transform:'scale(1)'}],{duration:350,delay:k*60,fill:'backwards'});
    tapOn(cd,function(){if(lock||cd.up||cd.ok)return;sfx('flip');cd.up=1;cd.show(true);open.push(cd);
      if(open.length===2){lock=true;var a=open[0],b=open[1];open=[];
        if(a.p===b.p){after(450,function(){a.ok=b.ok=1;sfx('x_correct');say('match_yes');[a,b].forEach(function(q){re(q,'hop');q.style.boxShadow='0 0 0 8px #ffd36e,0 0 30px #fff';fx(parseFloat(q.style.left)+95,parseFloat(q.style.top)+125,null,8,c)});happy(bb);found++;lock=false;
          if(found===4)after(900,function(){gameDone(i,'match_done')})})}
        else after(1000,function(){sfx('flip');a.up=b.up=0;a.show(false);b.show(false);after(330,function(){lock=false})})}})});
  after(300,function(){say('match_intro')})}
function uniImg(par,u,css){var w=el('div','',par,'position:relative;'+(css||''));var a=el('img','',w,'display:block;width:100%;height:100%;filter:'+UNI_F[u]+' drop-shadow(0 0 12px '+UNI_GLOW[u]+')');a.src=I('unicorn');
  if(u){var h=el('img','',w,'position:absolute;left:0;top:0;width:100%;height:100%;-webkit-mask-image:radial-gradient(ellipse 8% 11% at 93% 10%,#000 65%,transparent 100%);mask-image:radial-gradient(ellipse 8% 11% at 93% 10%,#000 65%,transparent 100%)');h.src=I('unicorn')}return w}
/* ---------- unicorn ---------- */
function uniStart(i){var ok=UNI_AT.filter(function(a,u){return uniOK(u)}).length;if(ok<2)return uni(i);
  var c=scene('unipick','bg_sky','unicorn');var row=el('div','',c,'position:absolute;left:0;right:0;top:190px;display:flex;justify-content:center;flex-wrap:wrap;gap:26px;padding:0 120px');
  UNI_F.forEach(function(f,u){var b=el('button','big',row,'position:relative;width:250px;height:250px'+(uniOK(u)?'':';filter:grayscale(.8) opacity(.6)'));uniImg(b,u,'width:180px;height:'+Math.round(180/AR.unicorn)+'px');
    if(!uniOK(u))el('div','lock',b,'','🔒');if(u===S.uni)b.style.boxShadow='0 8px 0 #e264a8,0 0 0 10px #ffd36e,inset 0 0 0 6px #fff';
    tapOn(b,function(){if(!uniOK(u)){re(b,'wig');sayT('locked',2500);return}S.uni=u;save();sfx('whinny');sfx('magic',{vol:.6});re(b,'hop');after(900,function(){uni(i)})})});
  after(300,function(){say('unicorn_color')});backHook=goHome}
function uni(i){var c=scene('uni',null,'unicorn');bgo.style.backgroundImage='url('+I('bg_sky')+')';var scr=scroller(c,'bg_sky',170);
  var m=el('div','meter',c,'z-index:40');var mi=el('i','',m);el('b','',m,'','⭐');
  var g=el('div','spr',c,'left:160px;top:250px;width:330px;height:330px;z-index:30');
  var zw=el('div','',g,'position:absolute;left:86px;top:20px;width:170px;height:168px;overflow:hidden');var zp=sp('zoe_push',0,0,240,zw);zp.style.left='-4px';
  var bab=babyC(i,'j',212,190,92,g);
  var u=uniImg(g,S.uni,'position:absolute;left:0;top:105px;height:225px;width:'+Math.round(225*AR.unicorn)+'px');
  g.insertBefore(u,zw);
  var tx=160,ty=250,x=160,y=250,t=0,got=0,GOAL=10,stars=[],fin=false,touching=false;
  c.addEventListener('pointerdown',function(e){touching=true;var p=pt(e);tx=Math.max(20,Math.min(560,p.x-165));ty=Math.max(70,Math.min(470,p.y-200))});
  c.addEventListener('pointermove',function(e){if(!touching&&e.pointerType!=='mouse')return;if(e.pointerType==='mouse'&&!e.buttons)return;var p=pt(e);tx=Math.max(20,Math.min(560,p.x-165));ty=Math.max(70,Math.min(470,p.y-200))});
  W.addEventListener('pointerup',function(){touching=false});
  var trail=0;
  onTick(function(dt){t+=dt;x+=(tx-x)*Math.min(1,dt*5);y+=(ty-y)*Math.min(1,dt*5);var bob=Math.sin(t*3)*10;g.style.left=x+'px';g.style.top=(y+bob)+'px';g.style.transform='rotate('+Math.max(-12,Math.min(12,(ty-y)*.08))+'deg)';
    trail+=dt;if(trail>.07){trail=0;var r=el('div','',c,'position:absolute;left:'+(x+40)+'px;top:'+(y+bob+225)+'px;width:46px;height:46px;border-radius:50%;z-index:25;pointer-events:none;background:'+pick(['#ff8fc8','#ffd36e','#9ee6a8','#8fd0ff','#c69cff','#ffb3e0']));
      anim(r,[{transform:'translateX(0) scale(1)',opacity:.9},{transform:'translateX(-260px) scale(.3)',opacity:0}],{duration:900,fill:'forwards'});setTimeout(function(){r.remove()},920)}
    var cx=x+190,cy=y+bob+190;
    stars=stars.filter(function(s){if(s.got)return false;var sx2=parseFloat(s.style.left)+50,sy2=parseFloat(s.style.top)+50,d=Math.hypot(sx2-cx,sy2-cy);
      var vx=-230;if(d<260){vx+=(cx-sx2)*2.4;s.style.top=(parseFloat(s.style.top)+(cy-sy2)*2.4*dt)+'px'}
      s.style.left=(parseFloat(s.style.left)+vx*dt)+'px';
      if(d<120){s.got=1;got++;sfx(pick(['x_star','x_collect','sparkle']),{rate:rnd(.95,1.2)});fx(sx2,sy2,['⭐','✨','🌟'],7,c);s.remove();mi.style.width=Math.min(100,got/GOAL*100)+'%';
        if(got%3===0&&got<GOAL){giggle();if(Math.random()<.5)sfx('whinny',{vol:.5})}
        if(got===GOAL&&!fin){fin=true;after(500,function(){sfx('whinny');sfx('x_win');confetti(40);say('uni_done',function(){done(i,'uni');award(goHome)})})}return false}
      if(parseFloat(s.style.left)<-140){s.remove();return false}return true})});
  every(1150,function(){if(fin)return;var s=sp('k_starface',1300,rnd(110,640),100,c);s.style.zIndex=28;s.style.animation='pulse 1s ease-in-out infinite';stars.push(s)});
  every(2600,function(){sfx('wings',{vol:.35})});
  after(400,function(){sfx('whinny');say('uni_intro')});after(5500,function(){if(!got)hand(330,600,330,250)})}

/* ---------- bath ---------- */
function bath(i){var c=scene('bath','bg_bath','play');var bb=babyC(i,'j',690,540,250,c);bb.style.animation='bob 2.6s ease-in-out infinite';
  var suds=el('div','',c,'position:absolute;left:0;top:0;width:1280px;height:800px;pointer-events:none;z-index:8');
  for(var k=0;k<17;k++){var s=rnd(60,110);el('div','foam',c,'left:'+(430+k*32+rnd(-10,10))+'px;top:'+(468+rnd(-14,18))+'px;width:'+s+'px;height:'+s*.8+'px;z-index:9')}
  var duckE=sp('t_duck',870,430,100,c);duckE.style.zIndex=10;duckE.style.animation='bob 1.8s ease-in-out infinite';tapOn(duckE,function(){re(duckE,'hop');sfx('squeak');sayT('bath_duck',2500)});
  tapOn(bb,function(){happy(bb)});
  var m=el('div','meter',c);var mi=el('i','',m);el('b','',m,'','🫧');
  var soap0={x:1060,y:560},soap=sp('t_soap',soap0.x,soap0.y,120,c);soap.style.zIndex=30;var sc2=0,last=null,lastS=0,phase=1,nS=0,GOAL=2600;
  var br={l:parseFloat(bb.style.left)-30,t:parseFloat(bb.style.top)-20,r:parseFloat(bb.style.left)+bb.w+30,b:540};
  drag(soap,{start:function(p){last=p;sfx('x_ui_tap',{vol:.4})},move:function(p){if(phase!==1)return;var cx=parseFloat(soap.style.left)+soap.w/2,cy=parseFloat(soap.style.top)+60;
      if(cx>br.l&&cx<br.r&&cy>br.t&&cy<br.b){var d=Math.hypot(p.x-last.x,p.y-last.y);sc2+=d;mi.style.width=Math.min(100,sc2/GOAL*100)+'%';
        if(Date.now()-lastS>380){lastS=Date.now();sfx('scrub',{vol:.8,rate:rnd(.9,1.15)});if(nS<40){nS++;var z=rnd(30,70),f=el('div','foam',suds,'left:'+(cx-z/2+rnd(-30,30))+'px;top:'+(cy-z/2+rnd(-30,30))+'px;width:'+z+'px;height:'+z+'px;opacity:.95');anim(f,[{transform:'scale(0)'},{transform:'scale(1)'}],{duration:250})}
          if(Math.random()<.18)giggle()}
        if(sc2>GOAL&&phase===1){phase=2;home(soap,soap0);after(400,rinse)}}last=p},end:function(){if(phase===1)home(soap,soap0)}});
  function rinse(){sfx('x_correct');happy(bb);say('bath_rinse');var sh=el('button','big pulse',c,'left:250px;top:200px;width:200px;height:200px;font-size:110px;z-index:40','🚿');
    tapOn(sh,function(){if(phase!==2)return;phase=3;sh.classList.remove('pulse');sfx('rinse');sfx('x_splash',{vol:.6});
      for(var k=0;k<40;k++){var d=el('div','fx',c,'left:'+rnd(br.l,br.r)+'px;top:'+rnd(-40,120)+'px;font-size:'+rnd(26,44)+'px;z-index:45','💧');anim(d,[{transform:'translateY(0)',opacity:1},{transform:'translateY('+rnd(300,420)+'px)',opacity:0}],{duration:rnd(700,1200),delay:rnd(0,700),fill:'both'});(function(d){setTimeout(function(){d.remove()},2000)})(d)}
      Array.prototype.forEach.call(suds.children,function(f,k){anim(f,[{opacity:.95},{opacity:0}],{duration:900,delay:300+k*15,fill:'forwards'})});
      after(1500,function(){sh.remove();fx(690,400,['✨','🌟','💖','🫧'],16,c);sfx('sparkle');happy(bb,true);say('bath_done',function(){done(i,'bath');spa(i)})})})}
  after(400,function(){say('bath_intro')});after(4500,function(){if(sc2<50)hand(1080,580,700,400)})}

/* ---------- bed ---------- */
var CRIB=[200,582,929];
function bed(){var c=scene('bed','bg_bed','bed');var tucked=0,lampOn=false;
  [0,1,2].forEach(function(i){var a=babyC(i,'j',CRIB[i],545,165,c);a.style.animation='bob 2s '+(i*.3)+'s ease-in-out infinite';var z=null;
    tapOn(a,function(){if(a.t)return;a.t=1;tucked++;sfx('tuck');after(300,function(){sfx('yawn',{vol:.8})});
      var s=baby(i,'s',0,0,215,c);s.style.left=(CRIB[i]-s.w/2)+'px';s.style.top=(470-s.h/2+12)+'px';s.style.transform='rotate(-90deg)';
      anim(a,[{opacity:1},{opacity:0}],{duration:300,fill:'forwards'});setTimeout(function(){a.remove()},310);anim(s,[{opacity:0},{opacity:1}],{duration:400});
      var bl=sp('t_blanket',CRIB[i]-20,438,120,c);bl.style.transform='rotate(-6deg)';anim(bl,[{transform:'translateY(-80px) rotate(-6deg)',opacity:0},{transform:'translateY(0) rotate(-6deg)',opacity:1}],{duration:500,easing:'ease-out'});
      fx(CRIB[i],460,['💤','💜','✨'],5,c,34);
      every(2200,function(){var zz=el('div','fx',c,'left:'+(CRIB[i]-80)+'px;top:420px;font-size:40px','💤');anim(zz,[{transform:'translate(0,0)',opacity:0},{opacity:1,offset:.3},{transform:'translate(30px,-110px)',opacity:0}],{duration:2000,fill:'forwards'});setTimeout(function(){zz.remove()},2050)});
      if(tucked<3)after(700,function(){sayT(pick(['cute','loves']),1500)});else after(900,function(){say('bed_lamp');lamp.style.display='block'})})});
  var lamp=el('div','pulse tap',c,'position:absolute;left:1105px;top:300px;width:150px;height:150px;border-radius:50%;display:none;background:radial-gradient(circle,rgba(255,240,170,.7),rgba(255,220,120,.25) 60%,rgba(255,220,120,0) 72%);z-index:20');
  var dark=el('div','',c,'position:absolute;inset:0;background:radial-gradient(circle at 1180px 380px,rgba(255,220,140,.25) 0,rgba(10,8,40,.62) 220px);opacity:0;pointer-events:none;z-index:15');
  tapOn(lamp,function(){if(lampOn)return;lampOn=true;sfx('click');anim(dark,[{opacity:0},{opacity:1}],{duration:900,fill:'forwards'});lamp.classList.remove('pulse');
    for(var k=0;k<14;k++){var s=el('div','fx',c,'left:'+rnd(300,700)+'px;top:'+rnd(20,330)+'px;font-size:'+rnd(18,34)+'px;z-index:16','✨');anim(s,[{opacity:.2},{opacity:1}],{duration:rnd(700,1400),iterations:Infinity,direction:'alternate'})}
    after(900,function(){sfx('snore',{vol:.6});say('bed_done',function(){after(1500,function(){done(null,'bed');award(goHome)})})})});
  after(500,function(){say('bed_intro')});after(5000,function(){if(!tucked)hand(CRIB[1]+20,600,CRIB[1],470)})}

/* ---------- dress up ---------- */
function dress(i){var c=scene('dress','bg_nursery','play');el('div','',c,'position:absolute;inset:0;background:rgba(255,230,245,.3)');var changed=false,b=null,tag=null;
  function show(){if(b)b.remove();b=babyC(i,'b',380,690,470,c);tapOn(b,function(){happy(b)});if(tag)tag.textContent=nm(i);sel()}
  tag=el('div','tag',c,'left:290px;top:700px;min-width:180px','');
  var pane=el('div','',c,'position:absolute;left:690px;top:90px;width:560px;height:690px;border-radius:40px;background:rgba(255,255,255,.8);box-shadow:0 0 0 6px #fff,0 10px 24px rgba(0,0,0,.12)');
  var cells=[],hatCells=[],outCells=[],tab=0;
  var tbH=el('button','big',c,'left:700px;top:6px;width:120px;height:80px;border-radius:30px'),tbO=el('button','big',c,'left:840px;top:6px;width:120px;height:80px;border-radius:30px');var ih=el('img','',tbH);ih.src=I('h_tiara');ih.style.maxHeight='62px';var io=el('img','',tbO);io.src=I('o3_'+i);io.style.maxHeight='68px';
  HATS.forEach(function(h,k){var x=20+(k%3)*180,y=20+Math.floor(k/3)*165;if(k===9)x=200;
    var cl=el('button','big',pane,'left:'+x+'px;top:'+y+'px;width:160px;height:150px;border-radius:36px'+(hatOK(k)?'':';filter:grayscale(.9) opacity(.55)'));var im=el('img','',cl);im.src=I(h);if(!hatOK(k))el('div','lock',cl,'','🔒');cells.push(cl);
    tapOn(cl,function(){if(!hatOK(k)){re(cl,'wig');sayT('locked',2500);return}S.hats[i]=S.hats[i]===k?-1:k;save();changed=true;addHat(b,i,'b');re(b,'hop');sfx('sparkle');sfx('kiss',{vol:.6});giggle();fx(380,300,null,10,c);sayT(pick(['dress_love','cute','dress_love']),1200);sel()})});
  var ohold=el('div','',pane,'position:absolute;inset:0;display:none');
  for(var k=0;k<5;k++)(function(k){var x=20+(k%3)*180,y=20+Math.floor(k/3)*330,ok=outOK(k);
    var cl=el('button','big',ohold,'left:'+x+'px;top:'+y+'px;width:160px;height:310px;border-radius:36px'+(ok?'':';filter:grayscale(.9) opacity(.55)'));var im=el('img','',cl,'max-height:270px;max-width:140px;object-fit:contain');im.src=I(k?'o'+k+'_'+i:'b'+i);if(!ok)el('div','lock',cl,'','🔒');outCells.push(cl);
    tapOn(cl,function(){if(!outOK(k)){re(cl,'wig');sayT('locked',2500);return}S.out[i]=k;save();changed=true;show();re(b,'hop');sfx('sparkle');sfx('velcro',{vol:.5});giggle();fx(380,400,null,10,c);sayT(pick(['dress_love','cute']),1200)})})(k);
  function setTab(t){tab=t;cells.forEach(function(cl){cl.style.display=t?'none':''});ohold.style.display=t?'block':'none';
    tbH.style.boxShadow=t?'':'0 8px 0 #e264a8,0 0 0 8px #ffd36e,inset 0 0 0 6px #fff';tbO.style.boxShadow=t?'0 8px 0 #e264a8,0 0 0 8px #ffd36e,inset 0 0 0 6px #fff':''}
  tapOn(tbH,function(){sfx('x_ui_tap');setTab(0)});tapOn(tbO,function(){sfx('x_ui_tap');setTab(1);sayT('dress_clothes',6000)});setTab(0);
  function sel(){cells.forEach(function(cl,k){cl.style.boxShadow=k===S.hats[i]?'0 8px 0 #e264a8,0 0 0 8px #ffd36e,inset 0 0 0 6px #fff':''});outCells.forEach(function(cl,k){cl.style.boxShadow=k===(S.out[i]||0)?'0 8px 0 #e264a8,0 0 0 8px #ffd36e,inset 0 0 0 6px #fff':''});if(outCells.length)outCells.forEach(function(cl,k){cl.firstChild.src=I(k?'o'+k+'_'+i:'b'+i)});io.src=I('o3_'+i)}
  var fb=el('div','',c,'position:absolute;left:30px;top:100px;display:flex;flex-direction:column;gap:20px');
  [0,1,2].forEach(function(j){var q=el('button','big',fb,'position:relative;width:120px;height:120px;overflow:hidden');var bb=baby(j,'b',0,14,250,q);bb.style.left=(60-bb.w/2)+'px';
    tapOn(q,function(){i=j;sfx('x_ui_tap');show();re(b,'hop');giggle();say('nm_'+nm(i).toLowerCase())})});
  show();after(400,function(){say('dress_intro')});
  backHook=function(){if(changed){done(i,'dress');award(goHome)}else goHome()}}

/* ---------- sticker book ---------- */
function stickers(pg){pg=pg||(S.st.length>=16&&S.st.some(function(k){return k>=16})?1:0);var c=scene('stickers','bg_nursery','play');el('div','',c,'position:absolute;inset:0;background:rgba(255,230,245,.35)');
  var bk=el('div','',c,'position:absolute;left:70px;top:130px;width:1140px;height:600px;border-radius:44px;background:#fff;box-shadow:0 0 0 10px '+(pg?'#c9b3ff':'#ffb6dc')+',0 16px 40px rgba(150,0,80,.25)');
  var tabs=[['st6',0],['st16',1]];tabs.forEach(function(t){var open=t[1]<1||S.st.length>=16;var b=el('button','big',c,'left:'+(500+t[1]*150)+'px;top:20px;width:100px;height:100px;z-index:20'+(open?'':';filter:grayscale(.9) opacity(.55)'));var im=el('img','',b);im.src=I(t[0]);if(!open)el('div','lock',b,'','🔒');
    if(t[1]===pg)b.style.boxShadow='0 8px 0 #e264a8,0 0 0 8px #ffd36e,inset 0 0 0 6px #fff';
    tapOn(b,function(){if(!open){re(b,'wig');sayT('locked',2500);return}if(t[1]===pg)return;sfx('flip');stickers(t[1])})});
  var base=pg*16;
  for(var q=0;q<16;q++)(function(q){var k=base+q,x=30+(q%8)*137,y=40+Math.floor(q/8)*280,has=S.st.indexOf(k)>=0;
    var slot=el('div','',bk,'position:absolute;left:'+x+'px;top:'+y+'px;width:127px;height:240px;border-radius:26px;background:'+(has?'#fff4fa':'#f6eef2')+';display:flex;align-items:center;justify-content:center');
    var im=el('img','',slot,'max-width:118px;max-height:150px;object-fit:contain'+(has?'':';filter:brightness(0);opacity:.1'));im.src=I('st'+k);
    if(has){slot.style.animation='bob 2.4s '+(q*.15)+'s ease-in-out infinite';tapOn(slot,function(){re(im,'hop');sfx(pick(['sparkle','x_pop','x_boing']));fx(x+130,y+190,null,6,c);sayT(pick(['cute','wonderful','yay']),1500)})}})(q);
  after(300,function(){say(pg?'book2_intro':'stickers_intro')})}

/* ---------- extra helpers (new features) ---------- */
function jump(e,h,ms){anim(e,[{transform:'translateY(0) scale(1)'},{transform:'translateY(-'+(h||40)+'px) scale(1.06,.95)',offset:.4},{transform:'translateY(0) scale(1)'}],{duration:ms||550,easing:'cubic-bezier(.3,1.4,.5,1)'})}
function happy2(d,big){jump(d,big?60:40);giggle();fx(parseFloat(d.style.left)+d.w/2,parseFloat(d.style.top)+d.h*.3,null,big?12:7,d.parentNode)}
function popIn(e,ms){anim(e,[{transform:'scale(0)'},{transform:'scale(1.15)'},{transform:'scale(1)'}],{duration:ms||450,easing:'ease-out'})}
function puff(x,y,n,par,col){for(var k=0;k<(n||14);k++){var s=rnd(40,90),d=el('div','fx',par||curEl,'left:'+x+'px;top:'+y+'px;width:'+s+'px;height:'+s+'px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#fff,'+(col||'#fff0f7')+' 55%,rgba(255,255,255,0) 72%);z-index:60');
  var dx=rnd(-180,180),dy=rnd(-170,-20);anim(d,[{transform:'translate(-50%,-50%) scale(.2)',opacity:.95},{transform:'translate(calc(-50% + '+dx*.6+'px),calc(-50% + '+dy*.6+'px)) scale(1)',opacity:.9,offset:.4},{transform:'translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px)) scale(1.5)',opacity:0}],{duration:rnd(900,1500),delay:rnd(0,160),fill:'both'});
  (function(d){setTimeout(function(){d.remove()},1900)})(d)}}

/* ---------- diaper change ---------- */
function diaper(i){var c=scene('diaper','bg_nursery','play');el('div','',c,'position:absolute;inset:0;background:rgba(255,230,245,.25)');
  var m=el('div','meter',c);var mi=el('i','',m);el('b','',m,'','💖');var ph=0;function adv(){ph++;mi.style.width=Math.min(100,ph/5*100)+'%'}
  var mat=sp('c_mat',410,508,250,c);mat.style.zIndex=3;
  var bb=babyC(i,'j',560,640,330,c);bb.style.zIndex=5;bb.style.animation='bob 2.6s ease-in-out infinite';tapOn(bb,function(){happy2(bb)});
  var pail=sp('c_pail',940,470,250,c);pail.style.zIndex=6;
  var bl=parseFloat(bb.style.left),bt=parseFloat(bb.style.top);
  function near(e,pad){var cx=parseFloat(e.style.left)+e.w/2,cy=parseFloat(e.style.top)+e.h/2;return cx>bl-pad&&cx<bl+bb.w+pad&&cy>bt+bb.h*.2-pad&&cy<bt+bb.h+pad}
  function guide(x0,y0,x1,y1,ms,chk){after(ms||5200,function(){if(!chk||!chk())hand(x0,y0,x1,y1)})}
  /* 1: stinky cloud */
  var hits=0,cloud;
  function stink(){after(500,function(){sfx('toot');after(150,function(){jump(bb,26,420)});
    cloud=wsp('c_stink',440,90,260,c);cloud.style.zIndex=20;cloud.style.animation='bob 1.3s ease-in-out infinite';popIn(cloud.img,500);
    after(900,function(){say('diaper_intro')});
    tapOn(cloud,function(){if(hits>=3)return;hits++;sfx('pop',{rate:.9+hits*.15});sfx('poof',{vol:.5});
      anim(cloud.img,[{transform:'scale(1)'},{transform:'scale(1.18) rotate(-6deg)'},{transform:'scale('+(1-hits*.24)+') rotate(0)'}],{duration:300,fill:'forwards'});
      puff(parseFloat(cloud.style.left)+cloud.w/2,parseFloat(cloud.style.top)+cloud.h/2,5,c,'#d8f0a0');
      if(hits===3){cloud.locked=1;anim(cloud,[{opacity:1},{opacity:0}],{duration:420,fill:'forwards'});setTimeout(function(){cloud.remove()},440);fx(560,220,['✨','💖'],9,c);giggle();sfx('sparkle');adv();say('diaper_gone',function(){after(300,dirty)})}})});
    after(6500,function(){if(!hits)hand(760,420,570,260)})}
  /* 2: dirty diaper into the pail */
  function dirty(){var h0={x:170,y:560},d=wsp('c_dirty',h0.x,h0.y,160,c);d.style.zIndex=22;popIn(d.img);sfx('pop');d.style.animation='bob 1.6s ease-in-out infinite';var gone=0;
    function fly(){if(gone)return;gone=1;d.locked=1;d.style.animation='';home(d,{x:1005,y:470},520);after(540,function(){anim(d,[{opacity:1},{opacity:0}],{duration:160,fill:'forwards'});sfx('plop');sfx('clack',{vol:.6});re(pail,'wig');fx(1030,520,['✨','💖'],6,c);adv();after(500,function(){say('great')});after(1400,wipe)})}
    drag(d,{start:function(){sfx('x_ui_tap',{vol:.5});d.style.animation=''},end:function(p,o,tap){var cx=parseFloat(d.style.left)+d.w/2,cy=parseFloat(d.style.top)+d.h/2;if(tap||Math.hypot(cx-1030,cy-560)<200)fly();else{home(d,h0);d.style.animation='bob 1.6s ease-in-out infinite'}}});
    after(300,function(){say('diaper_bin')});guide(250,640,1030,540,5200,function(){return gone})}
  /* 3: wipes */
  function wipe(){var h0={x:140,y:610},w=wsp('c_wipes',h0.x,h0.y,140,c);w.style.zIndex=30;popIn(w.img);sfx('pop');var sc2=0,last=null,lastS=0,fin=0,GOAL=1500;
    function swish(){sfx('wipe');var cx=parseFloat(w.style.left)+w.w/2,cy=parseFloat(w.style.top)+w.h/2;fx(cx,cy,['✨','🫧'],3,c,28)}
    function finish(){if(fin)return;fin=1;w.locked=1;anim(w,[{opacity:1},{opacity:0}],{duration:400,fill:'forwards'});setTimeout(function(){w.remove()},420);fx(560,430,['✨','🌟','💖'],12,c);sfx('sparkle');happy2(bb,true);adv();after(1100,powder)}
    drag(w,{start:function(p){last=p;sfx('x_ui_tap',{vol:.4})},move:function(p){if(fin)return;if(near(w,0)){sc2+=Math.hypot(p.x-last.x,p.y-last.y);mi.style.width=Math.min(100,(ph+Math.min(1,sc2/GOAL))/5*100)+'%';
        if(Date.now()-lastS>380){lastS=Date.now();swish();if(Math.random()<.2)giggle()}if(sc2>GOAL)finish()}last=p},
      end:function(p,o,tap){if(fin)return;if(tap){w.locked=1;swish();anim(w,[{transform:'translate(0,0) rotate(0)'},{transform:'translate(330px,-120px) rotate(-8deg)',offset:.35},{transform:'translate(250px,-90px) rotate(8deg)',offset:.6},{transform:'translate(330px,-120px) rotate(-8deg)',offset:.8},{transform:'translate(0,0) rotate(0)'}],{duration:1500,easing:'ease-in-out'});
        after(500,swish);after(1000,swish);after(1500,function(){w.locked=0});sc2+=GOAL*.45;if(sc2>GOAL)after(1100,finish)}else home(w,h0)}});
    after(300,function(){say('diaper_wipe')});guide(200,680,560,520,5200,function(){return sc2>40})}
  /* 4: powder */
  function powder(){var p=wsp('c_powder',150,590,180,c);p.style.zIndex=30;popIn(p.img);sfx('pop');p.style.animation='bob 1.5s ease-in-out infinite';var used=0;
    tapOn(p,function(){if(used)return;used=1;p.style.animation='';sfx('x_ui_tap',{vol:.5});
      anim(p,[{transform:'translate(0,0) rotate(0)'},{transform:'translate(330px,-190px) rotate(-120deg)',offset:.35},{transform:'translate(330px,-190px) rotate(-130deg)',offset:.75},{transform:'translate(0,0) rotate(0)'}],{duration:1600,easing:'ease-in-out'});
      after(560,function(){sfx('poof');puff(560,470,16,c)});after(860,function(){sfx('poof',{vol:.6});puff(520,500,10,c)});
      after(1300,function(){say('diaper_achoo');anim(bb,[{transform:'scale(1)'},{transform:'scale(1.07,.93)'},{transform:'scale(.96,1.05) translateY(-18px)'},{transform:'scale(1)'}],{duration:520});after(500,function(){giggle()})});
      adv();after(2700,function(){p.remove();fresh()})});
    after(300,function(){say('diaper_powder')});guide(220,680,240,640,5000,function(){return used})}
  /* 5: fresh diaper */
  function fresh(){var h0={x:150,y:620},f=wsp('c_diaper',h0.x,h0.y,130,c);f.style.zIndex=30;popIn(f.img);sfx('pop');var on=0;
    function put(){if(on)return;on=1;f.locked=1;home(f,{x:bl+bb.w/2-f.w/2,y:bt+bb.h*.62},480);after(500,function(){sfx('velcro');anim(f,[{opacity:1},{opacity:0}],{duration:300,fill:'forwards'});setTimeout(function(){f.remove()},320);
        fx(560,500,['💖','✨','⭐'],12,c);sfx('sparkle');happy2(bb,true);adv();after(500,function(){confetti(26);sfx('tada')});after(900,function(){say('diaper_done',function(){done(i,'diaper');award(goHome)})})})}
    drag(f,{start:function(){sfx('x_ui_tap',{vol:.5})},end:function(p,o,tap){if(tap||near(f,10))put();else home(f,h0)}});
    after(300,function(){say('diaper_fresh')});guide(210,690,560,520,5200,function(){return on})}
  stink()}

/* ---------- baby dance party ---------- */
function dance(i){var c=scene('dance','bg_party','party');backHook=function(){playMenu(i)};
  var lt=el('div','',c,'position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen;opacity:.5;background:radial-gradient(circle at 18% 28%,#ff4fb8 0,transparent 34%),radial-gradient(circle at 82% 24%,#4fd0ff 0,transparent 34%),radial-gradient(circle at 50% 78%,#ffe14f 0,transparent 40%);animation:lights 6s linear infinite;z-index:2');
  var m=el('div','meter',c,'z-index:40');var mi=el('i','',m);el('b','',m,'','🎶');
  var n=0,GOAL=10,fin=false,doodled=false;
  function prog(){n++;mi.style.width=Math.min(100,n/GOAL*100)+'%';if(n===4)after(500,doodle);if(n>=GOAL&&!fin)finish()}
  var ball=wsp('p_disco',960,70,190,c);ball.style.zIndex=30;anim(ball.img,[{transform:'rotate(-5deg) scale(1)'},{transform:'rotate(5deg) scale(1.04)'}],{duration:1000,iterations:Infinity,direction:'alternate',easing:'ease-in-out'});
  every(700,function(){fx(1050+rnd(-90,90),200+rnd(-70,70),['✨','⭐','💫'],1,c,rnd(22,36))});
  var bflash=0;tapOn(ball,function(){sfx('sparkle');sfx('tamb',{vol:.6});anim(lt,[{opacity:.5},{opacity:.9},{opacity:.5}],{duration:900});anim(ball.img,[{transform:'rotate(0) scale(1)'},{transform:'rotate(360deg) scale(1.2)'},{transform:'rotate(720deg) scale(1)'}],{duration:1000,easing:'ease-in-out'});
    for(var k=0;k<14;k++)fx(1050,210,['✨','⭐','💖','🎵'],1,c,rnd(28,50));if(!bflash){bflash=1;prog()}});
  var PROPS=['p_maracas','p_tambo','p_wand','p_mic','p_popper','p_balloons'],SFXS=['shake','tamb','conf','slide','x_boing','shake'];
  var MOVES=[
   function(w){sfx('slide');anim(w,[{transform:'rotate(0) scale(1)'},{transform:'rotate(360deg) scale(1.15)'},{transform:'rotate(720deg) scale(1)'}],{duration:1100,easing:'ease-in-out'})},
   function(w){sfx('x_boing');anim(w,[{transform:'translateY(0) scale(1)'},{transform:'translateY(-90px) scale(1.06,.95)',offset:.22},{transform:'translateY(0) scale(1.1,.9)',offset:.44},{transform:'translateY(-90px) scale(1.06,.95)',offset:.66},{transform:'translateY(0) scale(1)'}],{duration:1200})},
   function(w){sfx('shake');anim(w,[{transform:'rotate(0)'},{transform:'rotate(-14deg)'},{transform:'rotate(14deg)'},{transform:'rotate(-14deg)'},{transform:'rotate(14deg)'},{transform:'rotate(-10deg)'},{transform:'rotate(0)'}],{duration:1000})},
   function(w){sfx('tamb');anim(w,[{transform:'translateX(0) rotate(0)'},{transform:'translateX(-110px) rotate(-8deg)',offset:.3},{transform:'translateX(110px) rotate(8deg)',offset:.7},{transform:'translateX(0) rotate(0)'}],{duration:1300,easing:'ease-in-out'})}];
  var BXs=[430,700,970],bw=[];
  [0,1,2].forEach(function(k){var b=babyC(k,'b',BXs[k],722,330,c);b.style.zIndex=10;bw.push(b);b.moves=k;
    anim(b,[{transform:'rotate(-5deg) translateY(0)'},{transform:'rotate(5deg) translateY(-16px)'}],{duration:500,iterations:Infinity,direction:'alternate',easing:'ease-in-out',delay:-k*170});
    var tg=el('div','tag',c,'left:'+(BXs[k]-90)+'px;top:728px;min-width:180px;z-index:11',nm(k));
    tapOn(b,function(){go(b,k)})});
  function go(b,k){var mv=MOVES[b.moves%MOVES.length];b.moves++;mv(b);giggle();
    var pi=ri(PROPS.length),px=BXs[k]+rnd(-30,30),pr=sp(PROPS[pi],px-45,300,130,c);pr.style.zIndex=20;anim(pr,[{transform:'translateY(60px) scale(0)',opacity:0},{transform:'translateY(-20px) scale(1.15)',opacity:1,offset:.3},{transform:'translateY(-30px) rotate(-12deg)',opacity:1,offset:.5},{transform:'translateY(-30px) rotate(12deg)',opacity:1,offset:.7},{transform:'translateY(-50px) scale(.6)',opacity:0}],{duration:1500,fill:'forwards'});setTimeout(function(){pr.remove()},1600);
    sfx(SFXS[pi],{vol:.8});fx(BXs[k],420,['🎵','🎶','✨','💖'],8,c,40);anim(lt,[{opacity:.5},{opacity:.8},{opacity:.5}],{duration:700});
    if(Math.random()<.5)after(600,function(){sayT(pick(['dance_wow','dance_more','yay','wonderful']),2500)});prog()}
  var z=sp('zoe',30,400,390,c);z.style.zIndex=9;anim(z,[{transform:'rotate(-4deg) translateY(0)'},{transform:'rotate(4deg) translateY(-14px)'}],{duration:500,iterations:Infinity,direction:'alternate',easing:'ease-in-out'});
  tapOn(z,function(){MOVES[0](z);sfx('sparkle');fx(160,480,['🎵','💖','✨'],8,c,40);sayT(pick(['yay','best']),2500);prog()});
  function doodle(){if(doodled||fin)return;doodled=true;var d=wsp('doodle_herd',1300,470,300,c);d.style.zIndex=9;sfx('meow',{vol:.7});anim(d,[{left:'1300px'},{left:'1010px'}],{duration:800,easing:'ease-out',fill:'forwards'});d.style.left='1010px';d.locked=1;
    after(800,function(){say('dance_doodle');anim(d.img,[{transform:'rotate(-5deg) translateY(0)'},{transform:'rotate(5deg) translateY(-14px)'}],{duration:500,iterations:Infinity,direction:'alternate',easing:'ease-in-out'})});
    tapOn(d,function(){MOVES[0](d.img);sfx('meow');fx(1130,520,['🧡','🎵','✨'],8,c,40);prog()})}
  function finish(){fin=true;bw.forEach(function(b,k){after(k*180,function(){MOVES[0](b)})});sfx('conf');after(300,function(){confetti(60)});gameDone(i,'dance_done')}
  after(400,function(){say('dance_intro')});after(6500,function(){if(!n)hand(700,760,700,520)});after(14000,function(){if(n<3)sayT('dance_disco',20000)})}
/* ---------- Doodle blanket peekaboo ---------- */
function dpeek(i){var c=scene('dpeek','bg_nursery','play');backHook=function(){playMenu(i)};el('div','',c,'position:absolute;inset:0;background:rgba(255,230,245,.25)');
  var m=el('div','meter',c,'z-index:40');var mi=el('i','',m);el('b','',m,'','🐱');
  var n=0,GOAL=5,busy=false,up=false,spot=0;
  var bb=babyC(i,'j',1060,770,260,c);bb.style.zIndex=12;bb.style.animation='bob 2.6s ease-in-out infinite';tapOn(bb,function(){happy2(bb)});
  var tent=wsp('tent',330,400,320,c);tent.style.zIndex=10;
  var clip=el('div','',c,'position:absolute;left:0;top:0;width:1280px;height:800px;pointer-events:none;z-index:8');
  var dd=wsp('doodle_peek',0,0,230,clip);dd.style.display='none';dd.style.pointerEvents='auto';dd.img.style.transformOrigin='50% 100%';
  var SP=[{x:238,y:560,r:-8},{x:555,y:560,r:8},{x:420,y:535,r:0}];   // left, right, middle-low
  function peek(){if(busy||up)return;busy=true;sfx('x_whoosh',{vol:.5});anim(tent,[{transform:'translateY(0) rotate(0)'},{transform:'translateY(-26px) rotate(-3deg)'},{transform:'translateY(0) rotate(0)'}],{duration:520,easing:'ease-out'});
    var s=SP[spot%SP.length];spot++;dd.style.display='block';dd.style.left=s.x+'px';dd.style.top=s.y+'px';dd.style.zIndex=8;
    anim(dd,[{transform:'translateY(130px) rotate('+s.r+'deg)'},{transform:'translateY(-14px) rotate('+s.r+'deg)',offset:.7},{transform:'translateY(0) rotate('+s.r+'deg)'}],{duration:520,easing:'ease-out',fill:'forwards'});
    after(280,function(){sfx('meow');say('dp_found');giggle();happy2(bb)});after(600,function(){up=true;busy=false;tent.style.pointerEvents='none'});
    after(5200,function(){if(up&&n<GOAL)sayT('dp_hide',9000)})}
  function tapD(){if(!up||busy)return;busy=true;up=false;tent.style.pointerEvents='';n++;mi.style.width=(n/GOAL*100)+'%';sfx('x_pop');fx(parseFloat(dd.style.left)+160,parseFloat(dd.style.top)+40,['🧡','✨','🐾'],8,c,40);
    sfx('hide');anim(dd,[{transform:'translateY(0)'},{transform:'translateY(150px)'}],{duration:420,easing:'ease-in',fill:'forwards'});
    after(500,function(){dd.style.display='none';busy=false;
      if(n>=GOAL){leap();return}
      say('dp_where');re(tent,'wig');after(1800,function(){sayT('dp_intro',7000);hand(560,560,540,580)})})}
  function leap(){busy=true;var d=wsp('doodle_leap',470,380,260,c);d.style.zIndex=14;sfx('meow');sfx('x_boing');anim(d,[{transform:'translate(0,60px) scale(.2)',opacity:0},{transform:'translate(-80px,-40px) scale(1.1)',opacity:1,offset:.5},{transform:'translate(-60px,90px) scale(1)',opacity:1}],{duration:900,easing:'ease-out',fill:'forwards'});
    anim(tent,[{transform:'translateY(0) rotate(0)'},{transform:'translateY(-200px) rotate(-25deg)',opacity:0}],{duration:700,fill:'forwards'});
    after(500,function(){happy2(bb,true);confetti(36);sfx('tada')});after(800,function(){sfx('purr')});after(900,function(){say('dp_done',function(){done(i,'play');award(goHome)})})}
  tapOn(tent,peek);tapOn(dd,tapD);
  after(400,function(){say('dp_intro')});after(5000,function(){if(!n&&!up)hand(560,620,540,560)})}

/* ---------- baby roundup ---------- */
function roundup(i){var c=scene('roundup','bg_nursery','play');backHook=function(){playMenu(i)};el('div','',c,'position:absolute;inset:0;background:rgba(255,230,245,.28)');
  var m=el('div','meter',c,'z-index:900');var mi=el('i','',m);el('b','',m,'','🤗');
  var mat=wsp('mat',395,410,380,c);mat.style.zIndex=1;mat.style.pointerEvents='none';
  var z=sp('zoe',10,420,380,c);z.style.zIndex=2;z.style.animation='bob 2.6s ease-in-out infinite';tapOn(z,function(){happy2(z);giggle()});
  var HOME=[{x:505,y:632},{x:640,y:676},{x:775,y:632}],ESC=[[170,640],[1130,620],[330,780],[950,780],[250,500],[1040,500]];
  var BH=190,B=[],n=0,GOAL=9,fin=false,tm=0,lastTap=0,coolUntil=0,hinted=0,dHint=0,hhint=0;
  function setPos(b){b.style.left=(b.x-b.w/2)+'px';b.style.top=(b.y-b.h)+'px';b.style.zIndex=10+Math.floor(b.y/10)}
  [0,1,2].forEach(function(k){var b=wsp('cr'+k,0,0,BH,c);b.k=k;b.x=HOME[k].x;b.y=HOME[k].y;b.st='mat';b.ph=rnd(0,6);b.dir=1;b.sp=rnd(46,66);setPos(b);
    var pad=el('div','',b,'position:absolute;left:-40px;top:-30px;right:-40px;bottom:-20px;z-index:5');tapOn(pad,function(){scoop(b)});B.push(b)});
  function away(){return B.filter(function(b){return b.st==='crawl'||b.st==='edge'||b.st==='wob'}).length}
  function flip(b,d){b.dir=d;b.img.style.scale=d<0?'-1 1':'1 1'}
  function leave(){if(fin||away()>=2)return;var cand=B.filter(function(b){return b.st==='mat'});if(!cand.length)return;var b=pick(cand);b.st='wob';b.t=0;
    var far=ESC.filter(function(e){return Math.abs(e[0]-b.x)>300||Math.abs(e[1]-b.y)>100});var e=pick(far.length?far:ESC);b.tx=e[0]+rnd(-30,30);b.ty=e[1]+rnd(-10,10);flip(b,b.tx<b.x?-1:1);sfx(pick(['babble','coo','babble2']),{vol:.7})}
  function carry(b,tx,ty,dur,cb){b.st='carried';b.t=0;b.fx=b.x;b.fy=b.y;b.tx=tx;b.ty=ty;b.dur=dur;b.cb=cb;flip(b,tx<b.x?-1:1)}
  function scoop(b){if(b.st!=='crawl'&&b.st!=='edge'&&b.st!=='wob')return;lastTap=tm;sfx('scoop');happy2(z);giggle();
    var h=HOME[b.k];anim(b.img,[{transform:'scale(1)'},{transform:'scale(1.2,.85)',offset:.15},{transform:'scale(1)'}],{duration:400});
    fx(b.x,b.y-110,['💖','✨','🤗'],6,c,40);var home=h;carry(b,home.x,home.y,750,function(){flip(b,1);anim(b.img,[{transform:'scale(1.15,.85)'},{transform:'scale(.95,1.08)',offset:.5},{transform:'scale(1)'}],{duration:450});sfx('x_pop',{vol:.7});fx(b.x,b.y-100,['💗','✨'],5,c,36);b.st='mat';b.ph=0});
    if(Math.random()<.6)sayT('round_got'+(1+ri(3)),2500);progress()}
  function progress(){n++;mi.style.width=Math.min(100,n/GOAL*100)+'%';if(n>=GOAL&&!fin)finish()}
  /* Doodle helper button */
  var db=el('button','big',c,'right:36px;top:590px;width:190px;height:190px;z-index:900');var dim_=el('img','',db);dim_.src=I('doodle_wave');db.style.animation='bob 2.4s ease-in-out infinite';
  tapOn(db,function(){sfx('x_ui_tap');if(fin||tm<coolUntil){return}coolUntil=tm+3.5;db.style.opacity='.55';after(3500,function(){db.style.opacity='1';anim(db,[{transform:'scale(1)'},{transform:'scale(1.15)'},{transform:'scale(1)'}],{duration:400})});
    var aw=B.filter(function(b){return b.st==='crawl'||b.st==='edge'||b.st==='wob'});
    sfx('meow');
    if(!aw.length){say('doodle');anim(db,[{transform:'rotate(-8deg)'},{transform:'rotate(8deg)'},{transform:'rotate(0)'}],{duration:500});after(1200,leave);return}
    var tgt=aw.sort(function(a,b){return Math.hypot(b.x-640,b.y-660)-Math.hypot(a.x-640,a.y-660)})[0];
    tgt.st='held';tgt.lockT=0;
    var d=wsp('doodle_run',1330,tgt.y-210,210,c);d.style.zIndex=900;var fromL=false;
    d.img.style.scale='-1 1';var dx=tgt.x+70;anim(d,[{transform:'translateX(0)'},{transform:'translateX('+(dx-1330)+'px)'}],{duration:850,easing:'ease-out',fill:'forwards'});
    after(150,function(){say('round_doodle_help')});sfx('x_whoosh');
    after(900,function(){sfx('meow');fx(tgt.x,tgt.y-120,['🐾','🧡','✨'],6,c,40);var hh=HOME[tgt.k];
      var ex=hh.x+170-1330;anim(d,[{transform:'translateX('+(dx-1330)+'px)'},{transform:'translateX('+ex+'px) translateY('+(hh.y-tgt.y)+'px)'}],{duration:900,easing:'ease-in-out',fill:'forwards'});
      carry(tgt,hh.x,hh.y,900,function(){flip(tgt,1);sfx('purr',{vol:.7});anim(tgt.img,[{transform:'scale(1.15,.85)'},{transform:'scale(1)'}],{duration:450});fx(tgt.x,tgt.y-100,['💗','🧡'],6,c,36);tgt.st='mat';tgt.ph=0;
        anim(d,[{transform:'translateX('+ex+'px) translateY('+(hh.y-tgt.y)+'px)',opacity:1},{transform:'translateX('+ex+'px) translateY('+(hh.y-tgt.y)+'px)',opacity:0}],{duration:500,fill:'forwards'});setTimeout(function(){d.remove()},600)});
      progress()})});
  /* motion */
  onTick(function(dt){tm+=dt;
    B.forEach(function(b){b.ph+=dt*(b.st==='crawl'?9:b.st==='edge'?7:b.st==='wob'?14:3);var bob=Math.abs(Math.sin(b.ph));
      if(b.st==='mat'){b.style.transform='translateY('+(-bob*5)+'px) rotate('+Math.sin(b.ph*.7)*3+'deg)'}
      else if(b.st==='wob'){b.t+=dt;b.style.transform='rotate('+Math.sin(b.ph)*9+'deg)';if(b.t>1.1){b.st='crawl'}}
      else if(b.st==='crawl'){var dx=b.tx-b.x,dy=b.ty-b.y,dd=Math.hypot(dx,dy);if(dd<10){b.st='edge';b.ph=0}else{b.x+=dx/dd*b.sp*dt;b.y+=dy/dd*b.sp*dt;setPos(b)}
        b.style.transform='translateY('+(-bob*10)+'px) rotate('+Math.sin(b.ph)*4+'deg)'}
      else if(b.st==='edge'){b.style.transform='translateY('+(-bob*14)+'px) rotate('+Math.sin(b.ph*1.3)*8+'deg)'}
      else if(b.st==='held'){b.style.transform='translateY('+(-bob*8)+'px)';}
      else if(b.st==='carried'){b.t+=dt*1000;var u=Math.min(1,b.t/b.dur),e=u*u*(3-2*u);b.x=b.fx+(b.tx-b.fx)*e;b.y=b.fy+(b.ty-b.fy)*e;setPos(b);b.style.transform='translateY('+(-Math.sin(u*Math.PI)*130)+'px) rotate('+Math.sin(u*Math.PI*2)*10+'deg)';if(u>=1){b.style.transform='';b.st='arrived';var cb=b.cb;b.cb=null;if(cb)cb()}}
      });
    if(!fin&&B.some(function(b){return b.st==='crawl'||b.st==='edge'})&&tm-lastTap>7&&tm-hinted>12){hinted=tm;say('round_hint')}
    if(!fin&&tm-lastTap>13&&tm-dHint>20&&away()){dHint=tm;say('round_doodle');anim(db,[{transform:'scale(1)'},{transform:'scale(1.2)'},{transform:'scale(1)'},{transform:'scale(1.2)'},{transform:'scale(1)'}],{duration:1200})}
    if(!fin&&n===0&&tm>9&&!hhint&&away()){hhint=1;hand(b0x(),b0y()-40,b0x(),b0y()+10)}});
  function b0x(){var b=B.filter(function(b){return b.st==='crawl'||b.st==='edge'})[0];return b?b.x:640}function b0y(){var b=B.filter(function(b){return b.st==='crawl'||b.st==='edge'})[0];return b?b.y-90:560}
  every(2400,leave);after(900,function(){say('round_intro')});after(1700,leave);after(3600,leave);
  function finish(){fin=true;db.style.display='none';
    B.forEach(function(b,k){if(b.st==='mat')return;if(b.st==='carried'){var cb=b.cb;return}b.st='held';carry(b,HOME[k].x,HOME[k].y,1100,function(){flip(b,1);b.st='mat'})});
    after(2300,function(){B.forEach(function(b,k){b.st='huddle';var tx=[595,650,705][k],ty=[640,668,640][k];b.fx=b.x;b.fy=b.y;b.tx=tx;b.ty=ty;carry(b,tx,ty,700,function(){b.st='huddle';anim(b.img,[{transform:'rotate(-4deg) scale(1.02)'},{transform:'rotate(4deg) scale(1)'}],{duration:900,iterations:Infinity,direction:'alternate',easing:'ease-in-out'})})});
      sfx('conf');sfx('purr');var d=wsp('doodle_play',810,520,230,c);d.style.zIndex=900;anim(d,[{transform:'scale(0) translateY(40px)',opacity:0},{transform:'scale(1.1)',opacity:1,offset:.6},{transform:'scale(1)',opacity:1}],{duration:700,fill:'forwards'});
      every(500,function(){fx(rnd(520,780),560,['💗','🧡','✨','🤗'],1,c,rnd(30,50))});
      after(900,function(){gameDone(i,'round_done')})})}}

/* ---------- after-bath spa ---------- */
function spa(i){var c=scene('spa','bg_nursery','bed');
  el('div','',c,'position:absolute;inset:0;background:linear-gradient(rgba(235,215,255,.5),rgba(255,225,240,.4))');
  var m=el('div','meter',c,'z-index:40');var mi=el('i','',m);el('b','',m,'','🧖');
  var H=300,B=560,bb=babyC(i,'j',640,B,H,c);bb.style.animation='bob 2.8s ease-in-out infinite';bb.style.zIndex=10;var L=parseFloat(bb.style.left),T=parseFloat(bb.style.top),W=bb.w;
  tapOn(bb,function(){happy2(bb)});
  every(900,function(){fx(rnd(120,1160),rnd(120,620),['✨','🫧','💖'],1,c,rnd(24,40))});
  var used=0,N=6,fin=false;
  function got(){used++;mi.style.width=(used/N*100)+'%';if(used>=N&&!fin){fin=true;after(900,finale)}}
  function prop(n,x,y,h,z){var e=sp(n,x,y,h,c);e.style.zIndex=z||20;return e}
  var ITEMS={
   towel:function(){sfx('velcro');var e=prop('s_towel',L-W*.1,T+H*.52,H*.62,20);e.style.width='auto';e.style.height=(H*.62)+'px';var w=H*.62*(AR.s_towel||1);e.style.width=w+'px';e.style.left=(640-w/2)+'px';
     anim(e,[{transform:'translate(-400px,-60px) rotate(-30deg)',opacity:0},{transform:'translate(0,-10px) rotate(4deg)',opacity:1,offset:.7},{transform:'translate(0,0) rotate(0)',opacity:1}],{duration:700,easing:'ease-out',fill:'forwards'});e.style.animation='';after(700,function(){fx(640,T+H*.7,['💖','🧸'],6,c,40);giggle()});return e},
   cuke:function(){sfx('squeak',{vol:.6});var w=H*.46,h=w/(AR.s_cuke||1.33),e=prop('s_cuke',640-w/2,T+H*.045,h,21);e.style.width=w+'px';
     anim(e,[{transform:'translateY(-200px) scale(.3)',opacity:0},{transform:'translateY(6px) scale(1.1)',opacity:1,offset:.7},{transform:'translateY(0) scale(1)',opacity:1}],{duration:600,easing:'ease-out',fill:'forwards'});
     after(700,function(){sfx('coo');fx(640,T+H*.2,['😌','✨'],4,c,36)});after(3400,function(){anim(e,[{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-40px) rotate(10deg)'}],{duration:500,fill:'forwards'});setTimeout(function(){e.remove()},600)});return e},
   lotion:function(){sfx('squeak',{vol:.5});var h=H*.5,e=prop('s_lotion',L+W+10,T+H*.1,h,22);anim(e,[{transform:'translate(120px,0) rotate(10deg)',opacity:0},{transform:'translate(-60px,0) rotate(-14deg)',opacity:1,offset:.4},{transform:'translate(-70px,8px) rotate(-14deg) scale(.94)',offset:.55},{transform:'translate(-60px,0) rotate(-14deg)',offset:.65},{transform:'translate(120px,0) rotate(10deg)',opacity:0}],{duration:1700,fill:'forwards'});
     after(750,function(){sfx('sparkle');for(var k=0;k<3;k++)fx(L+W*(.25+k*.25),T+H*.45,['💗','✨'],2,c,38);giggle()});setTimeout(function(){e.remove()},1800)},
   brush:function(){var h=H*.42,e=prop('s_brush',L-60,T-10,h,22);sfx('x_whoosh',{vol:.5});anim(e,[{transform:'translate(-100px,40px) rotate(-30deg)',opacity:0},{transform:'translate(40px,-6px) rotate(-10deg)',opacity:1,offset:.25},{transform:'translate(150px,-6px) rotate(10deg)',offset:.45},{transform:'translate(40px,-6px) rotate(-10deg)',offset:.65},{transform:'translate(150px,-6px) rotate(10deg)',offset:.85},{transform:'translate(300px,60px) rotate(20deg)',opacity:0}],{duration:2000,fill:'forwards'});
     after(500,function(){sfx('scrub',{vol:.4,rate:1.5})});after(1100,function(){sfx('scrub',{vol:.4,rate:1.6});fx(640,T+10,['✨','💖'],4,c,34)});after(1600,function(){giggle()});setTimeout(function(){e.remove()},2100)},
   slip:function(){sfx('x_boing',{vol:.6});var w=W*.78,h=w/(AR.s_slip||1.27),e=prop('s_slip',640-w/2,B-h*.3,h,23);e.style.width=w+'px';
     anim(e,[{transform:'translateY(260px) scale(.4)',opacity:0},{transform:'translateY(-18px) scale(1.08)',opacity:1,offset:.6},{transform:'translateY(0) scale(1)',opacity:1}],{duration:700,easing:'ease-out',fill:'forwards'});after(800,function(){sfx('giggle1');fx(640,B,['🐰','💖'],5,c,38)});return e},
   spray:function(){var h=H*.4,e=prop('s_spray',L+W+20,T+H*.2,h,22);sfx('x_whoosh',{vol:.4});anim(e,[{transform:'translateX(100px) rotate(8deg)',opacity:0},{transform:'translateX(-40px) rotate(-18deg)',opacity:1,offset:.3},{transform:'translateX(-40px) rotate(-18deg)',offset:.8},{transform:'translateX(100px) rotate(8deg)',opacity:0}],{duration:1600,fill:'forwards'});
     after(500,function(){sfx('poof',{vol:.6});sfx('sparkle',{vol:.6});for(var k=0;k<6;k++)fx(L+W*.6+rnd(-80,40),T+H*.3+rnd(-50,60),['💨','✨','🌸','💫'],1,c,rnd(32,52))});after(950,function(){sfx('x_pop',{vol:.6});say('diaper_achoo')});setTimeout(function(){e.remove()},1700)}};
  var names=['towel','cuke','lotion','brush','slip','spray'],imgs=['s_towel','s_cuke','s_lotion','s_brush','s_slip','s_spray'],btns=[];
  var tray=el('div','',c,'position:absolute;left:150px;top:612px;width:980px;height:164px;border-radius:40px;background:rgba(255,255,255,.78);box-shadow:0 0 0 6px #fff,0 8px 20px rgba(0,0,0,.12);z-index:30');
  names.forEach(function(nm,k){var b=el('button','big',tray,'left:'+(24+k*158)+'px;top:16px;width:132px;height:132px');var im=el('img','',b);im.src=I(imgs[k]);btns.push(b);b.style.animation='bob 2.4s '+(k*.25)+'s ease-in-out infinite';
    tapOn(b,function(){if(b.used||fin)return;b.used=1;sfx('x_ui_tap');b.style.animation='';b.style.filter='grayscale(.5) opacity(.55)';b.style.pointerEvents='none';say('spa_'+nm);ITEMS[nm]();happy2(bb);got()})});
  function finale(){var h=H*.6,w=h*(AR.s_mirror||.7),e=prop('s_mirror',L-w-40,T+H*.2,h,30);sfx('magic');anim(e,[{transform:'translateX(-300px) scale(.3)',opacity:0},{transform:'translateX(0) scale(1.15)',opacity:1,offset:.7},{transform:'translateX(0) scale(1)',opacity:1}],{duration:800,fill:'forwards'});
    after(500,function(){fx(L-w*.5-40,T+H*.4,['✨','💖','🌟'],10,c,40);confetti(24)});
    after(1300,function(){sfx('x_win');say('spa_done',function(){award(goHome)})})}
  after(500,function(){say('spa_intro')});after(7500,function(){if(!used){sayT('spa_tap',9000);hand(180,700,200,690)}})}

/* ---------- Babysitter Zoe! song player ---------- */
var BSZ_LY=[[2.5,4.0,"Shhh... the babies are waking up..."],[5.3,9.3,"Zoe's on duty! Ready? Go!"],[15.8,17.8,"Rise and shine, the babies say, \"Goo!\""],[17.8,19.9,"Three little tummies, \"Feed us too!\""],[19.8,23.4,"Bottle for the sleepy one, banana for the bean,"],[24.0,27.5,"Muffin for the wiggly one, the messiest you've seen!"],[27.5,31.6,"Yogurt on a nose, a berry in her hair,"],[31.6,36.6,"Doodle licks the crumbs up, \"Meow! I don't care!\""],[37.5,40.8,"Ba-ba-ba, Babysitter Zoe!"],[41.3,44.5,"Everywhere the babies go, I go!"],[44.5,47.4,"Bottles, bubbles, kisses, too,"],[48.0,51.8,"Ba-ba-ba, I take care of you!"],[52.5,56.2,"Push, push, push the pink stroller along,"],[56.2,60.5,"Through the flower park, singing our song!"],[60.5,64.3,"Quack, quack, quack at the sparkly pond,"],[64.3,68.4,"Doodle leans in too far... SPLASH! He's gone!"],[68.9,72.5,"Wet orange kitty from his ears to his toes,"],[72.5,76.5,"\"Meow! I meant to do that!\" Everybody knows!"],[76.9,79.8,"Ba-ba-ba, Babysitter Zoe!"],[80.2,83.5,"Everywhere the babies go, I go!"],[84.5,87.5,"Bottles, bubbles, kisses, too,"],[88.1,91.5,"Ba-ba-ba, I take care of you!"],[92.4,96.5,"Bubble bath, bubble bath, splish, splash, splee!"],[96.5,100.4,"Bubbles on a baby and a bubble crown on me!"],[101.0,104.5,"Scrub-a-dub the toes, rinse-a-dub the hair,"],[104.5,108.3,"Rubber duckie floating, bubbles in the air!"],[108.3,112.3,"Doodle peeks around the door, \"No bath! I'm dry!\""],[112.3,113.8,"Then a baby splashes him... SPLISH! Oh my!"],[113.9,116.5,"Uh-oh... sniff, sniff... what's that smell?"],[117.0,120.2,"Pee-yew! Pee-yew! Baby went... PFFT! Oh well!"],[120.5,124.4,"Doodle holds his nose and runs out the door,"],[124.4,128.3,"\"It wasn't me!\" like he's done before!"],[128.9,132.4,"Zoe says, \"Don't worry, I'm brave and I'm bold,"],[132.4,136.4,"Wipe, wipe, wipe, a fresh diaper, good as gold!\""],[136.4,138.8,"Fresh and clean and ready to play,"],[139.1,142.8,"Zoe turns the music up, it's a dance party day!"],[142.8,146.2,"Wiggle, wiggle, giggle, giggle, shake, shake, shake!"],[146.2,148.9,"Spin around like a little cupcake!"],[149.6,151.8,"Peek-a-boo! Where's Doodle? Meow!"],[152.0,153.7,"Peek-a-boo! There he is!"],[155.0,158.4,"Ba-ba-ba, Babysitter Zoe!"],[158.9,162.3,"Everywhere the babies go, I go!"],[162.3,166.3,"Dancing, singing, silly, too,"],[166.9,169.5,"Ba-ba-ba, I love you!"],[170.7,174.4,"Hush now, little babies, the moon is up high,"],[174.4,178.4,"Doodle's purring softly, a kitty lullaby."],[178.4,182.4,"Teddy's tucked in tight, blankets to your chin,"],[182.4,186.4,"Close your sleepy eyes... let the dreams begin."],[192.7,194.4,"...good night."]];
var bszAu=null;W.__bsz=function(){if(bszAu){try{bszAu.pause();bszAu.src=''}catch(e){}bszAu=null}};
function songMusicBtn(c,x,y,s){var b=el('button','big pulse',c,'left:'+x+'px;top:'+y+'px;width:'+s+'px;height:'+s+'px;z-index:60;background:radial-gradient(circle at 50% 35%,#fff,#ffd0ea 55%,#ff8fc8);font-size:'+Math.round(s*.55)+'px');
  b.innerHTML='<svg viewBox="0 0 64 64" style="width:62%;height:62%;filter:drop-shadow(0 3px 0 #b8246e)"><path d="M24 8v34.5a10 8 0 1 0 6 7.5V20l22-5v22.5a10 8 0 1 0 6 7.5V6z" fill="#ff3fa4" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>';tapOn(b,function(){sfx('x_ui_tap');var back=(curEl&&curEl.dataset.scene==='title')?title:goHome;songParty(back)});return b}
function songParty(back){var c=scene('song','bg_party','');sceneMusic='';music('');W.__bsz();
  backHook=function(){back()};
  var lt=el('div','',c,'position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen;opacity:.5;background:radial-gradient(circle at 18% 28%,#ff4fb8 0,transparent 34%),radial-gradient(circle at 82% 24%,#4fd0ff 0,transparent 34%),radial-gradient(circle at 50% 78%,#ffe14f 0,transparent 40%);animation:lights 6s linear infinite;z-index:2');
  var m=el('div','meter',c,'z-index:40');var mi=el('i','',m);el('b','',m,'','🎶');
  var ball=wsp('p_disco',960,70,190,c);ball.style.zIndex=30;anim(ball.img,[{transform:'rotate(-5deg)'},{transform:'rotate(5deg) scale(1.04)'}],{duration:1000,iterations:Infinity,direction:'alternate',easing:'ease-in-out'});
  var BXs=[430,700,970],ws=[];
  [0,1,2].forEach(function(k){var b=babyC(k,'b',BXs[k],722,330,c);b.style.zIndex=10;ws.push(b);anim(b,[{transform:'rotate(-6deg) translateY(0)'},{transform:'rotate(6deg) translateY(-18px)'}],{duration:480,iterations:Infinity,direction:'alternate',easing:'ease-in-out',delay:-k*160});
    tapOn(b,function(){jump(b,70);giggle();fx(BXs[k],420,['🎵','🎶','✨','💖'],8,c,40)})});
  var z=sp('zoe',30,400,390,c);z.style.zIndex=9;anim(z,[{transform:'rotate(-4deg) translateY(0)'},{transform:'rotate(4deg) translateY(-14px)'}],{duration:480,iterations:Infinity,direction:'alternate',easing:'ease-in-out'});
  tapOn(z,function(){jump(z,70);sfx('sparkle');fx(160,480,['🎵','💖','✨'],8,c,40)});
  var d=sp('doodle_herd',1010,470,300,c);d.style.zIndex=9;anim(d,[{transform:'rotate(-5deg) translateY(0)'},{transform:'rotate(5deg) translateY(-14px)'}],{duration:480,iterations:Infinity,direction:'alternate',easing:'ease-in-out',delay:-200});
  tapOn(d,function(){jump(d,60);sfx('meow');fx(1130,520,['🧡','🎵','✨'],8,c,40)});
  var ly=el('div','tag',c,'left:140px;top:128px;width:1000px;min-width:0;font-size:46px;line-height:1.1;white-space:normal;z-index:45;opacity:0;transition:opacity .25s;padding:12px 24px','');
  var au=new Audio();bszAu=au;au.preload='auto';au.src='a/song-bsz.m4a';au.muted=!!SND.muted;
  var playing=false,ended=false,li=-1;
  var pb=el('button','big',c,'left:40px;top:640px;width:130px;height:130px;z-index:60;font-size:70px','⏸️');
  var xb=el('button','big',c,'right:40px;top:640px;width:130px;height:130px;z-index:60;font-size:70px;background:radial-gradient(circle at 50% 35%,#fff,#ffd0ea 55%,#ff8fc8)','✖️');
  function start(){var p=au.play();playing=true;pb.textContent='⏸️';if(p&&p.catch)p.catch(function(){playing=false;pb.textContent='▶️'})}
  tapOn(pb,function(){sfx('x_ui_tap');if(ended){au.currentTime=0;ended=false;start();return}if(au.paused){start()}else{au.pause();playing=false;pb.textContent='▶️'}});
  tapOn(xb,function(){sfx('x_ui_tap');back()});
  au.addEventListener('ended',function(){ended=true;playing=false;pb.textContent='🔁';ly.style.opacity=0;sfx('conf');confetti(60);sfx('tada')});
  every(300,function(){au.muted=!!SND.muted;if(paused||D.hidden){if(!au.paused)au.pause();return}
    if(playing&&au.paused&&!ended)au.play().catch(function(){});
    var t=au.currentTime||0;if(au.duration)mi.style.width=Math.min(100,t/au.duration*100)+'%';
    var k=-1;for(var j=0;j<BSZ_LY.length;j++)if(t>=BSZ_LY[j][0]-.1&&t<=BSZ_LY[j][1]+.6){k=j}
    if(k!==li){li=k;if(k<0)ly.style.opacity=0;else{ly.textContent=BSZ_LY[k][2];ly.style.opacity=1}}});
  every(1800,function(){if(playing&&!au.paused){fx(rnd(100,1180),rnd(160,620),['🎵','🎶','✨','💖','⭐'],1,c,rnd(30,54));anim(lt,[{opacity:.5},{opacity:.75},{opacity:.5}],{duration:900})}});
  every(9000,function(){if(playing&&!au.paused&&Math.random()<.6)ws.forEach(function(b,k){after(k*200,function(){jump(b,90)})})});
  start()}

/* ---------- tiny newborn Peanut ---------- */
function newbornBtn(c,x,y){var h=232,w=Math.round(h*(AR.nb_sleep||.92)),d=wsp('nb_sleep',x,y,h,c);d.style.zIndex=12;d.style.animation='bob 3s ease-in-out infinite';
  var z=el('div','',c,'left:'+(x+w-40)+'px;top:'+(y-30)+'px;font-size:44px;z-index:13;pointer-events:none','💤');anim(z,[{transform:'translateY(0)',opacity:.3},{transform:'translateY(-26px)',opacity:1},{transform:'translateY(-50px)',opacity:0}],{duration:2600,iterations:Infinity});
  var t=el('div','tag',c,'left:'+(x+w/2-70)+'px;top:'+(y+h-12)+'px;min-width:140px;z-index:13;font-size:30px','Peanut');
  function open(){sfx('coo');sfx('x_ui_tap');newborn()}tapOn(d,open);tapOn(t,open);return d}
function newborn(){var c=scene('newborn','bg_nursery','bed');backHook=goHome;
  el('div','',c,'position:absolute;inset:0;background:rgba(215,200,255,.32)');
  var m=el('div','meter',c,'z-index:40');var mi=el('i','',m);el('b','',m,'','💤');
  var n=0,GOAL=7,fin=false,busy=false;
  var H=430,bn=wsp('nb_awake',0,0,H,c);bn.style.left=(640-bn.w/2)+'px';bn.style.top=(700-H)+'px';bn.style.zIndex=10;bn.style.transformOrigin='50% 90%';
  var swapT=null;function face(nm,ms){bn.img.src=I(nm);if(swapT)clearTimeout(swapT);if(ms)swapT=setTimeout(function(){if(!fin)bn.img.src=I('nb_awake')},ms)}
  /* hanging mobile */
  var MB=[['k_star',420,1],['k_moon',640,2],['k_cloud',860,3]];
  var bar=el('div','',c,'position:absolute;left:340px;top:110px;width:600px;height:14px;border-radius:7px;background:#ffd3ea;box-shadow:0 0 0 4px #fff;z-index:11');
  MB.forEach(function(it,k){var x=it[1],str=el('div','',c,'position:absolute;left:'+(x-3)+'px;top:120px;width:6px;height:'+(110+k%2*30)+'px;background:#fff;border-radius:3px;z-index:11;transform-origin:50% 0');
    var s=wsp(it[0],x-60,120+110+k%2*30,120,c);s.style.zIndex=12;var g=el('div','',c,'position:absolute;left:0;top:0;width:0;height:0;z-index:12');
    anim(s,[{transform:'rotate(-8deg)'},{transform:'rotate(8deg)'}],{duration:1800+k*250,iterations:Infinity,direction:'alternate',easing:'ease-in-out'});
    tapOn(s,function(){sfx('x_sparkle');fx(x,300,['✨','⭐','🌙'],6,c,36);anim(s,[{transform:'rotate(0) scale(1)'},{transform:'rotate(20deg) scale(1.3)'},{transform:'rotate(0) scale(1)'}],{duration:500});face('nb_giggle',1400);sfx(pick(['giggle1','coo','babble']),{vol:.8});sayT('newb_stars',5000);prog()})});
  function prog(){if(fin)return;n++;mi.style.width=Math.min(100,n/GOAL*100)+'%';if(n>=GOAL)after(600,sleep)}
  tapOn(bn,function(){if(fin||busy)return;busy=true;sfx('x_whoosh',{vol:.3});sfx('coo');anim(bn,[{transform:'rotate(0)'},{transform:'rotate(-7deg)'},{transform:'rotate(7deg)'},{transform:'rotate(-4deg)'},{transform:'rotate(0)'}],{duration:1300,easing:'ease-in-out'});
    fx(640,330,['💗','✨','🎵'],6,c,38);if(Math.random()<.5)face('nb_giggle',1500);after(1300,function(){busy=false});sayT(pick(['newb_rock','newb_coo','newb_hello']),3500);prog()});
  function sleep(){if(fin)return;fin=true;face('nb_yawn');sfx('yawn');
    after(1800,function(){face('nb_sleep');anim(bn,[{transform:'scale(1)'},{transform:'scale(1.03)'},{transform:'scale(1)'}],{duration:2600,iterations:Infinity,easing:'ease-in-out'});
      every(900,function(){fx(rnd(520,780),rnd(220,360),['💤','🌙','⭐'],1,c,rnd(34,56))});sfx('purr',{vol:.5});say('newb_sleep',function(){after(800,function(){sfx('x_win');say('newb_done',function(){award(goHome)})})})})}
  after(500,function(){say('newb_intro')});after(8000,function(){if(!n){hand(640,500,640,400)}})}

/* ---------- boot ---------- */
title();
W.__zbsDebug={newborn:newborn,song:songParty,S:S,walk:walk,spa:spa,roundup:roundup,dance:dance,dpeek:dpeek,diaper:diaper,go:go,goHome:goHome,feed:feed,walk:walk,peek:peek,bubbles:bubbles,blocks:blocks,match:match,uni:uni,uniStart:uniStart,bath:bath,bed:bed,dress:dress,stickers:stickers,playMenu:playMenu,S:S,need:need};
})();
