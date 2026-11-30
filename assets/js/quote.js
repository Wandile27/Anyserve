(function(){
var A=AS,$=function(s){return document.querySelector(s)};
var G=[
['IT support and repairs',[['remote','Remote support','per hour'],['callout','On-site call-out','per visit'],['onsite_h','On-site time','per hour'],['diag','Laptop or PC diagnosis','each'],['virus','Virus removal and speed-up','each'],['printer','Printer setup','each'],['m365','Microsoft 365 and email setup','first user'],['m365_user','Extra Microsoft 365 users','per user'],['pcsetup','New PC setup and data transfer','each'],['plan_basic','IT Support Plan: Basic (2 hours)','per month',1],['plan_biz','IT Support Plan: Business (5 hours)','per month',1]]],
['Networking',[['survey','Site survey','each'],['router','Router and Wi-Fi setup','each'],['ap','Access point install (labour)','per point'],['cable','Network cable point','per point'],['switch','Switch install and setup','each']]],
['CCTV',[['cctv4','4-camera system, installed','each'],['cctv8','8-camera system, installed','each'],['cam','Extra camera, installed','each'],['cctv_check','Monthly CCTV health check','per month',1]]],
['Cloud and backup',[['cloud_s','Private cloud: Starter','each'],['cloud_m','Private cloud: Standard','each'],['cloud_c','Private cloud: Clinic','each'],['care_s','Cloud care plan: Starter','per month',1],['care_m','Cloud care plan: Standard','per month',1],['care_c','Cloud care plan: Clinic','per month',1],['nas','NAS storage and backup setup','each']]],
['AnyTill point of sale',[['at_refurb','AnyTill single till: refurbished','each'],['at_new','AnyTill single till: brand new','each'],['at_soft','AnyTill software only (your PC)','each'],['at_kds','Kitchen display module','each'],['at_tv','TV menu board module','each'],['at_kiosk','Self-order kiosk module','each'],['at_online','AnyTill Online ordering website','per month',1],['at_events','Events & functions','per month',1],['at_bundle','AnyTill Online bundle (ordering + events)','per month',1]]],
['Pick-up and delivery',[['pick10','Collection or return, within 10 km','per trip'],['pick25','Collection or return, within 25 km','per trip']]],
['Websites',[['web_basic','Starter website (one page)','each'],['web_pro','Business website','each'],['web_guest','Booking website (B&B, guesthouse)','each'],['school','School website & parent portal','per month',1],['web_page','Extra page','per page'],['web_host','Care & hosting: Starter','per month',1],['web_maint','Care & hosting: Business','per month',1]]]
];
var q={},meta={};G.forEach(function(g){g[1].forEach(function(i){meta[i[0]]={n:i[1],u:i[2],m:!!i[3]}})});
var host=$('#qb');
G.forEach(function(g,gi){var d=document.createElement('details');d.className='ac';d.open=gi===0;var h='<summary><h3 style="display:inline">'+g[0]+'</h3></summary>';g[1].forEach(function(i){h+='<div class="qrow"><div><b>'+i[1]+'</b><small>'+(A.showPrices?A.R(A.prices[i[0]])+' ':'')+i[2]+'</small></div><div class="stp"><button type="button" data-id="'+i[0]+'" data-d="-1" aria-label="Less">−</button><output id="o-'+i[0]+'">0</output><button type="button" data-id="'+i[0]+'" data-d="1" aria-label="More">+</button></div></div>'});d.innerHTML=h;host.appendChild(d)});
host.addEventListener('click',function(e){var b=e.target.closest('button[data-id]');if(!b)return;set(b.dataset.id,(q[b.dataset.id]||0)+ +b.dataset.d)});
function set(id,n){if(!meta[id])return;q[id]=Math.max(0,Math.min(99,n));var o=$('#o-'+id);o.textContent=q[id];var det=o.closest('details');if(q[id]&&det)det.open=true;render()}
function lines(){var one=[],mo=[],t1=0,t2=0;Object.keys(q).forEach(function(id){if(!q[id])return;var m=meta[id],v=A.prices[id]*q[id];(m.m?mo:one).push({n:m.n,q:q[id],v:v});if(m.m)t2+=v;else t1+=v});return{one:one,mo:mo,t1:t1,t2:t2}}
function render(){var s=lines(),h='';if(!s.one.length&&!s.mo.length)h='<p class="note" style="color:#9db4d2">Add items on the left and your estimate appears here.</p>';
s.one.concat(s.mo).forEach(function(l){h+='<div class="li"><span>'+l.q+' × '+l.n+'</span>'+(A.showPrices?'<b>'+A.R(l.v)+'</b>':'')+'</div>'});
$('#sl').innerHTML=h;var any=s.one.length||s.mo.length;$('#st').style.display=any&&A.showPrices?'flex':'none';$('#st b').textContent=A.R(s.t1);
$('#sm').textContent=s.t2&&A.showPrices?'Plus '+A.R(s.t2)+' per month for plans':'';$('#sd').textContent=s.t1&&A.showPrices?'50% deposit to start: '+A.R(s.t1/2):'';
$('#sa').disabled=$('#sw').disabled=$('#sc').disabled=!any}
function msg(){var s=lines(),t='Hi AnyServe, I would like a quote for:\n';s.one.concat(s.mo).forEach(function(l){t+='- '+l.q+' x '+l.n+(A.showPrices?' ('+A.R(l.v)+')':'')+'\n'});if(A.showPrices){t+='\nIndicative total: '+A.R(s.t1)+(s.t2?' plus '+A.R(s.t2)+' per month':'')+'\n'}var n=$('#qn').value.trim(),p=$('#qp').value.trim(),a=$('#qa').value.trim(),x=$('#qx').value.trim();if(x)t+='\nDetails: '+x+'\n';t+='\nName: '+(n||'-')+'\nPhone: '+(p||'-')+'\nArea: '+(a||'-')+'\n\n(Sent from the website quote builder. Estimates are indicative.)';return t}
$('#sa').addEventListener('click',function(){location.href='mailto:'+A.email+'?subject='+encodeURIComponent('Quote request from the website')+'&body='+encodeURIComponent(msg())});
$('#sw').addEventListener('click',function(){location.href=A.wa(msg())});if(!A.whatsapp)$('#sw').style.display='none';
$('#sc').addEventListener('click',function(){var t=msg(),b=$('#sc');(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){b.textContent='Copied'},function(){window.prompt('Copy your request:',t)});setTimeout(function(){b.textContent='Copy request'},1800)});
var m=location.search.match(/add=([a-z0-9_,]+)/i);if(m)m[1].split(',').forEach(function(id){set(id,(q[id]||0)+1)});
render();
})();
