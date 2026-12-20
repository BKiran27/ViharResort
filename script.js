(() => {
  const header=document.querySelector('.site-header');
  const toggle=document.querySelector('.menu-toggle');
  const nav=document.querySelector('.primary-nav');
  const setHeader=()=>header&&header.classList.toggle('scrolled',window.scrollY>16);
  setHeader();
  window.addEventListener('scroll',setHeader,{passive:true});
  if(toggle&&nav){
    toggle.addEventListener('click',()=>{
      const open=toggle.getAttribute('aria-expanded')!=='true';
      toggle.setAttribute('aria-expanded',String(open));
      toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
      nav.classList.toggle('open',open);
    });
    nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
      toggle.setAttribute('aria-expanded','false');
      toggle.setAttribute('aria-label','Open navigation');
      nav.classList.remove('open');
    }));
  }
  const revealEls=document.querySelectorAll('.reveal');
  if('IntersectionObserver'in window){
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}
      });
    },{threshold:.12});
    revealEls.forEach(el=>observer.observe(el));
  }else revealEls.forEach(el=>el.classList.add('is-visible'));
  const dialog=document.querySelector('.lightbox');
  const dialogImage=dialog?.querySelector('img');
  if(dialog&&dialogImage){
    document.querySelectorAll('.gallery-item').forEach(item=>item.addEventListener('click',()=>{
      const img=item.querySelector('img');
      dialogImage.src=item.dataset.full||img.src;
      dialogImage.alt=img.alt;
      if(typeof dialog.showModal==='function')dialog.showModal();
      else dialog.setAttribute('open','');
    }));
    dialog.querySelector('.lightbox-close')?.addEventListener('click',()=>dialog.close());
    dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
    dialog.addEventListener('close',()=>{dialogImage.src='';});
  }
  const form=document.getElementById('enquiry-form');
  const arrival=document.getElementById('arrival-date');
  const status=document.getElementById('form-status');
  if(arrival){
    const now=new Date();
    arrival.min=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
  }
  if(form)form.addEventListener('submit',event=>{
    event.preventDefault();
    if(!form.reportValidity())return;
    const data=new FormData(form);
    const name=String(data.get('name')||'').trim();
    const date=String(data.get('arrival')||'');
    const guests=String(data.get('guests')||'');
    const note=String(data.get('message')||'').trim();
    const message=[
      'Hello Vihar Agriculture Resort, I would like to enquire about a visit.',
      '',
      'Name: '+name,
      'Preferred arrival: '+date,
      'Guests: '+guests,
      note?'Additional details: '+note:''
    ].filter(Boolean).join('\n');
    const url='https://wa.me/919538424646?text='+encodeURIComponent(message);
    const win=window.open(url,'_blank');
    if(win)win.opener=null;else window.location.href=url;
    if(status)status.textContent='Your enquiry is ready in WhatsApp. Please send the message to contact the resort.';
  });
  const year=document.getElementById('year');
  if(year)year.textContent=new Date().getFullYear();
})();