document.querySelectorAll('[data-menu]').forEach(function(b){b.addEventListener('click',function(){var n=document.getElementById(b.getAttribute('data-menu'));var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)})});
document.querySelectorAll('form[data-demo]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var s=f.querySelector('[role=status]');s.textContent='This is a demo form, so nothing was sent. On the live site, requests go straight to '+f.getAttribute('data-demo')+'.';})});

var lb=document.getElementById('lg');if(lb)lb.onclick=function(){var e=document.body.classList.toggle('es');lb.textContent=e?'English':'Español';document.documentElement.lang=e?'es':'en'};
