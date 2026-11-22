(function(){
var M=[['Grilled chicken',95],['Burger',75],['Pap and wors',70],['Chips',35],['Salad',45],['Coffee',28],['Cola 330ml',20],['Water',15]],cart={},type='Dine-in',n=0,k=[[],[],[],[]],H=['Waiting','Preparing','Ready','Delivered'];
var $=function(s){return document.querySelector(s)},R=AS.R;
$('#tm').innerHTML=M.map(function(m,i){return '<button type="button" data-i="'+i+'"><b>'+m[0]+'</b><span>'+R(m[1])+'</span></button>'}).join('');
$('#tm').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var i=b.dataset.i;cart[i]=(cart[i]||0)+1;draw()});
document.querySelectorAll('#ts button').forEach(function(b){b.addEventListener('click',function(){type=b.textContent;document.querySelectorAll('#ts button').forEach(function(x){x.classList.toggle('on',x===b)});draw()})});
function tot(){return Object.keys(cart).reduce(function(s,i){return s+M[i][1]*cart[i]},0)}
function draw(){var ks=Object.keys(cart).filter(function(i){return cart[i]}),h=ks.length?ks.map(function(i){return '<div><span>'+cart[i]+' × '+M[i][0]+'</span><span>'+R(M[i][1]*cart[i])+' <button type="button" data-r="'+i+'" aria-label="Remove one">−</button></span></div>'}).join(''):'<p class="em">Tap an item to start an order.</p>';$('#to').innerHTML=h;$('#tt').textContent=R(tot());$('#tp').disabled=!ks.length}
$('#to').addEventListener('click',function(e){var b=e.target.closest('button[data-r]');if(!b)return;var i=b.dataset.r;cart[i]=Math.max(0,cart[i]-1);draw()});
$('#tp').addEventListener('click',function(){n++;var id='ORD-'+String(n).padStart(4,'0'),items=Object.keys(cart).filter(function(i){return cart[i]}).map(function(i){return cart[i]+'× '+M[i][0]}),t=tot(),rows=Object.keys(cart).filter(function(i){return cart[i]}).map(function(i){return cart[i]+' x '+M[i][0]+'  '+R(M[i][1]*cart[i])}).join('<br>');
k[0].push({id:id,t:type,i:items});cart={};draw();kd();var r=$('#tr');r.classList.add('o');r.innerHTML='<b>AnyTill demo cafe</b><br>'+id+' · '+type+'<hr>'+rows+'<hr><b>TOTAL '+R(t)+'</b><br>Thank you!'});
function kd(){$('#kd').innerHTML=H.map(function(h,c){return '<div class="kc"><h4>'+h+' ('+k[c].length+')</h4>'+k[c].map(function(o,j){return '<button type="button" class="tk" data-c="'+c+'" data-j="'+j+'"><b>'+o.id+'</b> · '+o.t+'<br>'+o.i.join(', ')+'</button>'}).join('')+'</div>'}).join('')}
$('#kd').addEventListener('click',function(e){var b=e.target.closest('.tk');if(!b)return;var c=+b.dataset.c,j=+b.dataset.j;if(c<3){k[c+1].push(k[c].splice(j,1)[0]);kd()}});
draw();kd();
})();
