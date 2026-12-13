/* ===== CONFIGURE AQUI ===== */
var CFG={SB_URL:'',SB_KEY:'',PIN:'1234',CENTRAL:'5575999194327',TAR:{base:3,km:1.8,min:6},
DRV:['Wesley','Italo','Cauã','Matheus','Miller','Givaldo','Miller (2)','Gláucio','Cilas','Pedro Lucas','Pedro Soares','Vinicius','Renata','Miguel','Caio','Balde','Alexandre','Vinicius Simplício','Kaique','Ariel','Davi','Luan','Danilo','Camila','Eric']};
/* ===== NÃO PRECISA MEXER DAQUI PRA BAIXO ===== */
var A=(function(){
var MEM={},AC,WID=0,MP={};
function $(i){return document.getElementById(i)}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){if(v===undefined)return MEM[k]||null;if(v===null)delete MEM[k];else MEM[k]=v}}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function R(v){return'R$ '+Number(v||0).toFixed(2).replace('.',',')}
function Q(k){return new URLSearchParams(location.search).get(k)}
function unl(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(e){}}
document.addEventListener('click',unl);document.addEventListener('touchstart',unl);
function snd(){try{unl();[0,.28,.56].forEach(function(t,i){var o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime+t;o.frequency.value=i%2?880:1175;o.connect(g);g.connect(AC.destination);g.gain.setValueAtTime(.35,s);g.gain.exponentialRampToValueAtTime(.001,s+.25);o.start(s);o.stop(s+.26)});navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}}
function H(){var h={apikey:CFG.SB_KEY,'Content-Type':'application/json',Prefer:'return=representation'};if(CFG.SB_KEY.indexOf('eyJ')==0)h.Authorization='Bearer '+CFG.SB_KEY;return h}
function LA(){try{return JSON.parse(ls('cm')||'[]')}catch(e){return[]}}
function ld(){if(!CFG.SB_URL)return Promise.resolve(LA());return fetch(CFG.SB_URL+'/rest/v1/corridas?order=id.desc&limit=80',{headers:H()}).then(function(r){return r.json()}).catch(function(){return[]})}
function get(id){if(!CFG.SB_URL)return Promise.resolve(LA().filter(function(x){return x.id==id})[0]||null);return fetch(CFG.SB_URL+'/rest/v1/corridas?id=eq.'+id,{headers:H()}).then(function(r){return r.json()}).then(function(a){return a[0]||null}).catch(function(){return null})}
function ins(o){if(!CFG.SB_URL){var a=LA();o.id=Date.now();a.unshift(o);ls('cm',JSON.stringify(a));return Promise.resolve(o)}return fetch(CFG.SB_URL+'/rest/v1/corridas',{method:'POST',headers:H(),body:JSON.stringify(o)}).then(function(r){return r.json()}).then(function(a){return a[0]})}
function up(id,o){if(!CFG.SB_URL){var a=LA();a.forEach(function(x){if(x.id==id)Object.assign(x,o)});ls('cm',JSON.stringify(a));return Promise.resolve()}return fetch(CFG.SB_URL+'/rest/v1/corridas?id=eq.'+id,{method:'PATCH',headers:H(),body:JSON.stringify(o)})}
function acc(id,nome,fone){var o={status:'aceita',moto:nome,mfone:fone};if(!CFG.SB_URL){var a=LA(),c=a.filter(function(x){return x.id==id})[0];if(!c||c.status!='novo')return Promise.resolve(0);Object.assign(c,o);ls('cm',JSON.stringify(a));return Promise.resolve(1)}return fetch(CFG.SB_URL+'/rest/v1/corridas?id=eq.'+id+'&status=eq.novo',{method:'PATCH',headers:H(),body:JSON.stringify(o)}).then(function(r){return r.json()}).then(function(a){return a.length})}
function wa(f,t){f=String(f).replace(/\D/g,'');if(f.length<12)f='55'+f;return'https://wa.me/'+f+'?text='+encodeURIComponent(t)}
function nav(c){var a=c.status=='aceita',q=a?(c.olat?c.olat+','+c.olng:c.orig):(c.dlat?c.dlat+','+c.dlng:c.dest);return['https://waze.com/ul?'+((a?c.olat:c.dlat)?'ll='+q:'q='+encodeURIComponent(q+', Paulo Afonso'))+'&navigate=yes','https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent((a?c.olat:c.dlat)?q:q+', Paulo Afonso')]}
function geo(q){return fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=br&viewbox=-38.6,-9.1,-37.9,-9.7&q='+encodeURIComponent(q+', Paulo Afonso, BA')).then(function(r){return r.json()}).then(function(a){return a[0]?[+a[0].lat,+a[0].lon]:null}).catch(function(){return null})}
function rota(a,b){return fetch('https://router.project-osrm.org/route/v1/driving/'+a[1]+','+a[0]+';'+b[1]+','+b[0]+'?overview=full&geometries=geojson').then(function(r){return r.json()}).then(function(j){var r=j.routes[0];return{km:r.distance/1000,min:Math.round(r.duration/60),g:r.geometry.coordinates.map(function(p){return[p[1],p[0]]})}}).catch(function(){return null})}
function hv(a,b){var E=6371,x=(b[0]-a[0])*Math.PI/180,y=(b[1]-a[1])*Math.PI/180,k=Math.sin(x/2)*Math.sin(x/2)+Math.cos(a[0]*Math.PI/180)*Math.cos(b[0]*Math.PI/180)*Math.sin(y/2)*Math.sin(y/2);return E*2*Math.atan2(Math.sqrt(k),Math.sqrt(1-k))*1.3}
function poll(f,ms){f();return setInterval(f,ms||3000)}
function top(step){var S=['Chamar','Vá buscar','Corrida','Fim'];$('hd').innerHTML='<header class="top"><a href="index.html" class="hd" aria-label="Início"></a></header>'+(step?'<div class="stp">'+S.map(function(t,i){return'<span class="'+(i+1==step?'on':i+1<step?'ok':'')+'">'+(i+1<step?'✓ ':(i+1)+' ')+t+'</span>'}).join('')+'</div>':'');
if($('ft'))$('ft').innerHTML='<p class="mu" style="text-align:center">Toque na tela uma vez para ativar o som.<br>Central: <a target="_blank" href="https://wa.me/'+CFG.CENTRAL+'">💬 75 99919.4327</a> · <a target="_blank" href="https://instagram.com/Deliverypa2023">@Deliverypa2023</a></p>'}
function mapa(id,cs){if(!window.L||!$(id))return;var m=MP[id];if(!m){m=MP[id]={m:L.map(id).setView([-9.4,-38.22],13),g:L.layerGroup()};L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap'}).addTo(m.m);m.g.addTo(m.m)}
m.m.invalidateSize();m.g.clearLayers();var p=[],I=function(h){return L.divIcon({html:h,className:'mi',iconSize:[28,28]})};
cs.forEach(function(c){if(c.olat){L.circleMarker([c.olat,c.olng],{color:'#f7941d',radius:9}).addTo(m.g);p.push([c.olat,c.olng])}if(c.dlat){L.marker([c.dlat,c.dlng],{icon:I('🏁')}).addTo(m.g);p.push([c.dlat,c.dlng])}if(c.mlat){L.marker([c.mlat,c.mlng],{icon:I('🏍️')}).addTo(m.g);p.push([c.mlat,c.mlng])}});
if(m.line)L.polyline(m.line,{color:'#f7941d',weight:5}).addTo(m.g);if(p.length&&!m.f){m.m.fitBounds(p,{maxZoom:15,padding:[30,30]});m.f=1}}
function setLine(id,g){if(MP[id]){MP[id].line=g;if(g)MP[id].m.fitBounds(g,{padding:[30,30]})}}
function gps(id){if(WID||!navigator.geolocation)return;var t=0;WID=navigator.geolocation.watchPosition(function(p){var n=Date.now();if(n-t<8000)return;t=n;up(id,{mlat:p.coords.latitude,mlng:p.coords.longitude})},null,{enableHighAccuracy:true})}
return{$:$,ls:ls,esc:esc,R:R,Q:Q,snd:snd,ld:ld,get:get,ins:ins,up:up,acc:acc,wa:wa,nav:nav,geo:geo,rota:rota,hv:hv,poll:poll,top:top,mapa:mapa,setLine:setLine,gps:gps}})();
