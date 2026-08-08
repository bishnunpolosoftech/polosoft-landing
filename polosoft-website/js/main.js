(() => {
  const qs=(s,c=document)=>c.querySelector(s), qsa=(s,c=document)=>[...c.querySelectorAll(s)];
  const header=qs('.site-header'), back=qs('.back-top');
  const onScroll=()=>{const y=scrollY>28;header?.classList.toggle('scrolled',y);back?.classList.toggle('show',scrollY>600)};
  addEventListener('scroll',onScroll,{passive:true});onScroll();back?.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
  const capabilityFocus=qs('.capabilities-focus-section');
  if(capabilityFocus){
    let capabilityFocusFrame=0;
    const updateCapabilityFocus=()=>{
      capabilityFocusFrame=0;
      const action=qs('.cap-intro-actions',capabilityFocus),nextSection=qs('#products'),vh=innerHeight;
      const actionTop=(action||capabilityFocus).getBoundingClientRect().top+scrollY;
      const nextTop=(nextSection||capabilityFocus).getBoundingClientRect().top+scrollY;
      const start=actionTop-vh*.5;
      const end=Math.max(start+1,nextTop-vh*.88);
      const progress=Math.max(0,Math.min(1,(scrollY-start)/(end-start)));
      capabilityFocus.style.setProperty('--cap-focus',progress.toFixed(3));
      const mix=(from,to)=>Math.round(from+(to-from)*progress);
      capabilityFocus.style.setProperty('background',`rgb(${mix(247,134)} ${mix(251,178)} ${mix(255,220)})`,'important');
    };
    const requestCapabilityFocus=()=>{if(!capabilityFocusFrame)capabilityFocusFrame=requestAnimationFrame(updateCapabilityFocus)};
    addEventListener('scroll',requestCapabilityFocus,{passive:true});
    addEventListener('resize',requestCapabilityFocus,{passive:true});
    updateCapabilityFocus();
  }
  const mobile=qs('.mobile-nav'); const toggleMobile=(open)=>{mobile?.classList.toggle('open',open);document.body.classList.toggle('nav-open',open);qs('.menu-toggle')?.setAttribute('aria-expanded',String(open))};
  qs('.menu-toggle')?.addEventListener('click',()=>toggleMobile(true));qs('.mobile-close')?.addEventListener('click',()=>toggleMobile(false));
  qsa('.nav-trigger').forEach(btn=>btn.addEventListener('click',e=>{e.stopPropagation();const menu=btn.nextElementSibling;qsa('.mega.open').forEach(m=>m!==menu&&m.classList.remove('open'));menu?.classList.toggle('open');btn.setAttribute('aria-expanded',String(menu?.classList.contains('open')))}));
  document.addEventListener('click',()=>qsa('.mega.open').forEach(m=>m.classList.remove('open')));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){qsa('.mega.open').forEach(m=>m.classList.remove('open'));toggleMobile(false)}});
  const data={
    telecom:['Telecom Network Engineering','Walk-outs and Field Data Collection','Fibre Engineering','Pole Loading Analysis','Make-Ready Engineering','FTTH and FTTX Network Design','Permitting','High-Level and Low-Level Design','Construction Packages','Fibre Splicing and Testing'],
    engineering:['Engineering Design','Rail Engineering Solutions','Industrial Engineering','LiDAR Data Processing','Point Cloud Classification','Powerline Classification','GIS Engineering and Mapping','CAD Engineering','Land Survey CAD Drafting','Healthcare Engineering'],
    technology:['AI and Automation','Cybersecurity','Penetration Testing','Cloud Management','MVP Development','ERP and CRM Solutions','Python Development','UI/UX Design','Mobile Solutions','Web Application Development','API Integration']};
  const capIcons={telecom:['radio-tower','map-pin','cable','utility-pole','wrench','network','file-check','panels-top-left','hard-hat','scan-line'],engineering:['drafting-compass','train-front','factory','scan-line','boxes','zap','map','ruler','landmark','heart-pulse'],technology:['bot','shield-check','scan-eye','cloud-cog','rocket','database','code-xml','palette','smartphone','panels-top-left','plug']};
  qsa('.cap-tab').forEach(btn=>btn.addEventListener('click',()=>{qsa('.cap-tab').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-selected',String(b===btn))});const key=btn.dataset.cap, list=qs('.service-list');qsa('[data-cap-visual]').forEach(visual=>visual.classList.toggle('active',visual.dataset.capVisual===key));if(list){list.innerHTML=data[key].map((x,n)=>`<li><i data-lucide="${capIcons[key][n]||'circle-dot'}"></i><span>${x}</span></li>`).join('');qs('.cap-content h3').textContent=btn.textContent.trim()+' capabilities';if(window.lucide)lucide.createIcons();}}));
  const eco={telecom:['FTTH / FTTX design','Pole loading analysis','Construction packages'],gis:['Utility mapping','Spatial data engineering','Mobile GIS'],lidar:['Point-cloud classification','Powerline modelling','Terrain intelligence'],design:['CAD production','Industrial engineering','Rail design'],software:['AI workflow automation','Cloud platforms','API integration'],managed:['Dedicated teams','Quality-controlled delivery','Operational support']};
  qsa('.eco-node').forEach(n=>n.addEventListener('click',()=>{qsa('.eco-node').forEach(x=>x.classList.toggle('active',x===n));qs('.eco-info h3').textContent=n.textContent;qs('.eco-info ul').innerHTML=eco[n.dataset.eco].map(x=>`<li>${x}</li>`).join('')}));
  const productStage=qs('.product-grid');
  if(productStage){
    productStage.dataset.active='telesec';
    let productRotationLocked=false;
    qsa('[data-product]',productStage).forEach(card=>{
      const activate=()=>{
        if(productRotationLocked||productStage.dataset.active===card.dataset.product)return;
        productRotationLocked=true;
        productStage.dataset.active=card.dataset.product;
        productStage.classList.add('is-rotating');
        setTimeout(()=>{productRotationLocked=false;productStage.classList.remove('is-rotating')},760);
      };
      card.addEventListener('pointerenter',activate);
      card.addEventListener('focusin',activate);
    });
  }
  const testimonialSlides=qsa('.testimonial-slide');
  if(testimonialSlides.length){
    const dots=qs('.testimonial-dots');let testimonialIndex=0;
    testimonialSlides.forEach((_,index)=>{const dot=document.createElement('button');dot.type='button';dot.setAttribute('aria-label',`Show testimonial ${index+1}`);dot.addEventListener('click',()=>showTestimonial(index));dots?.append(dot)});
    const showTestimonial=index=>{testimonialIndex=(index+testimonialSlides.length)%testimonialSlides.length;testimonialSlides.forEach((slide,i)=>slide.classList.toggle('active',i===testimonialIndex));qsa('button',dots).forEach((dot,i)=>dot.classList.toggle('active',i===testimonialIndex))};
    qs('.testimonial-prev')?.addEventListener('click',()=>showTestimonial(testimonialIndex-1));
    qs('.testimonial-next')?.addEventListener('click',()=>showTestimonial(testimonialIndex+1));
    showTestimonial(0);
  }
  if(window.lucide) lucide.createIcons();
})();
