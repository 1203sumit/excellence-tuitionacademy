document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.getElementById('menuToggle'),nav=document.getElementById('navLinks');
 if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.textContent=open?'×':'☰';toggle.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.textContent='☰';toggle.setAttribute('aria-expanded','false')}));}
 document.querySelectorAll('#year').forEach(el=>el.textContent=new Date().getFullYear());
 const revealEls=document.querySelectorAll('.reveal');
 if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});revealEls.forEach(el=>io.observe(el));}else revealEls.forEach(el=>el.classList.add('visible'));
 const top=document.querySelector('.back-top');if(top){window.addEventListener('scroll',()=>top.classList.toggle('show',window.scrollY>500));}
 const form=document.getElementById('enquiryForm');if(form){form.addEventListener('submit',e=>{e.preventDefault();const name=document.getElementById('studentName').value.trim(),cls=document.getElementById('studentClass').value,phone=document.getElementById('parentPhone').value.trim(),msg=document.getElementById('message').value.trim();const body=['Hello Excellence Tuition Academy!','','I would like to enquire about admission.','Name: '+name,'Class: '+cls,'Contact Number: '+phone,msg?'Message: '+msg:''].filter(Boolean).join('\n');window.open('https://wa.me/918219257264?text='+encodeURIComponent(body),'_blank','noopener,noreferrer');});}
});
