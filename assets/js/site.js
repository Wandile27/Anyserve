(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
/* whatsapp links */
$$('[data-wa]').forEach(function(a){if(!AS.whatsapp){a.style.display='none';return}a.href=AS.wa(a.getAttribute('data-wa'))});

})();
