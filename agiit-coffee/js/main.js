document.querySelectorAll('[data-menu]').forEach(function(b){b.addEventListener('click',function(){var n=document.getElementById(b.getAttribute('data-menu'));var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)})});
document.querySelectorAll('form[data-demo]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var s=f.querySelector('[role=status]');s.textContent='This is a demo form, so nothing was sent. On the live site, requests go straight to '+f.getAttribute('data-demo')+'.';})});

var d=document.querySelectorAll('.hr div');if(d.length){var n=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',weekday:'short'}).format(new Date()));d[n].className+=' now'}
