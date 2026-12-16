
document.addEventListener('DOMContentLoaded',function(){
 var b=document.querySelector('.burger'),n=document.querySelector('nav.main');
 if(b&&n)b.addEventListener('click',function(){n.classList.toggle('open')});
 document.querySelectorAll('.faq-q').forEach(function(q){q.addEventListener('click',function(){q.parentElement.classList.toggle('open')})});
 var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
 document.querySelectorAll('form[data-mailto]').forEach(function(f){
  f.addEventListener('submit',function(e){e.preventDefault();
   var d=new FormData(f),lines=[];
   d.forEach(function(v,k){if(String(v).trim())lines.push(k+': '+v)});
   var subj=encodeURIComponent(f.getAttribute('data-subject')||'Permintaan penawaran RenovRumah');
   window.location.href='mailto:panggil@renovrumah.web.id?subject='+subj+'&body='+encodeURIComponent(lines.join('\n'));
  });
 });
});
