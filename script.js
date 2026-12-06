var g=document.getElementById('gate');
document.querySelectorAll('.prof').forEach(function(b){b.addEventListener('click',function(){
  g.classList.add('hide');
  var t=document.querySelector(b.dataset.to);
  setTimeout(function(){g.style.display='none';if(t)t.scrollIntoView({behavior:'smooth'});},500);
});});
