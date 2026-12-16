(function(){
  'use strict';
  var section=document.querySelector('#portfolio');
  if(!section||section.dataset.aePhotoBound)return;
  section.dataset.aePhotoBound='true';
  var qualityCache=new Map(), states=new WeakMap(), initializedCards=new WeakSet(), dialog, image, counter, caption, status, close, previous, next;
  var frames=[], selected=0, restoreFocus=null, request=0, gesture=null;
  // The card and full-screen view only use assets from the current collection.
  function fallbackMedia(item){return item.source?Promise.resolve(item.source):Promise.reject(Error('Missing image'))}
  function qualityUrl(item){
    const path=item.full||'';
    return /^\/larsson-remont\/(?:hq-|portfolio-full\/)[a-z0-9-]+\.webp$/.test(path)?path:'';
  }
  // Keep the 960px card previews at every DPR. Only the lightbox requests full resolution.
  function previewUrl(item,small){
    const full=qualityUrl(item);
    if(!full)return '';
    if(!full.includes('/hq-'))return item.source || full;
    return full.replace('/hq-',small?'/hq-thumb-':'/hq-preview-');
  }
  function assignPhoto(img,src,onError){
    img.onerror=null;
    img.hidden=!src;
    if(!src){img.removeAttribute('srcset');img.removeAttribute('sizes');img.removeAttribute('src');return;}
    if(img.getAttribute('src')!==src){
      const variant=/^\/larsson-remont\/hq-(thumb|preview)-(fresh-real-[\w-]+\.webp)$/.exec(src);
      if(variant){
        const thumb=variant[1]==='thumb',width=thumb?168:640;
        img.sizes=thumb?'auto, (max-width:767px) 22vw, 144px':'auto, (max-width:767px) 94vw, (max-width:1450px) 44vw, 648px';
        img.srcset='/larsson-remont/'+width+'-'+variant[2]+' '+width+'w, '+src+' '+(thumb?360:960)+'w';
      }else{img.removeAttribute('srcset');img.removeAttribute('sizes')}
    }
    img.loading='lazy';img.decoding='async';
    if(onError)img.onerror=function(){
      // Ignore late events once this slot has been navigated elsewhere.
      if(img.getAttribute('src')!==src)return;
      img.onerror=null;onError();
    };
    if(img.getAttribute('src')!==src)img.src=src;
  }
  function qualityMedia(item, priority){
    var src=qualityUrl(item);
    if(!src)return Promise.reject(Error('HQ photo unavailable'));
    if(qualityCache.has(src)){
      var saved=qualityCache.get(src);qualityCache.delete(src);qualityCache.set(src,saved);return saved;
    }
    var promise=new Promise(function(resolve,reject){
      var preview=new Image();
      preview.decoding='async';preview.fetchPriority=priority||'high';
      preview.onload=function(){resolve(src)};
      preview.onerror=function(){reject(Error('HQ photo failed'))};
      preview.src=src;
    }).catch(function(err){if(qualityCache.get(src)===promise)qualityCache.delete(src);throw err});
    qualityCache.set(src,promise);
    if(qualityCache.size>24)qualityCache.delete(qualityCache.keys().next().value);
    return promise;
  }
  function media(item){
    return qualityUrl(item)?qualityMedia(item).catch(function(){return fallbackMedia(item)}):fallbackMedia(item);
  }
  function links(card){return Array.from(card.querySelectorAll('.ae-gallery-frames a[data-visual-frame]')).map(function(a){return {detail:Number(a.dataset.detailWidth)||0,full:a.getAttribute('href'),key:a.getAttribute('data-ae-key'),source:a.getAttribute('data-ae-fallback')||'',caption:a.getAttribute('data-caption')||''}})}
  function state(card){
    if(!states.has(card))states.set(card,{items:links(card),index:0,start:0,revision:0,swipe:null,suppressUntil:0});
    return states.get(card);
  }
  function showThumbs(card,s){
    var carousel=card.querySelector('.ae-photo-carousel');
    var slots=carousel.querySelectorAll('.ae-photo-thumb');
    slots.forEach(function(button,n){
      var index=s.start+n,item=s.items[index],thumb=button.querySelector('img');
      button.hidden=!item;
      if(!item)return;
      button.dataset.aeIndex=String(index);button.setAttribute('aria-label',item.caption);button.setAttribute('aria-current',String(index===s.index));
      
      var preview=previewUrl(item,true);
      assignPhoto(thumb,preview,()=>assignPhoto(thumb,item.source));
    });
  }
  function selectCard(card,index){
    var s=state(card); if(!s.items.length)return;
    s.index=(index+s.items.length)%s.items.length;
    if(s.index<s.start||s.index>=s.start+4)s.start=Math.min(Math.floor(s.index/4)*4,Math.max(0,s.items.length-4));
    var revision=++s.revision, item=s.items[s.index], carousel=card.querySelector('.ae-photo-carousel'), opener=carousel.querySelector('.ae-photo-open'), photo=opener.querySelector('img'), small=opener.querySelector('.ae-photo-status');
    opener.dataset.aeIndex=String(s.index);opener.setAttribute('aria-label','Увеличить: '+item.caption);opener.href=qualityUrl(item)||item.source;
    photo.alt=item.caption;
    small.hidden=!!item.source;small.textContent='Загрузка изображения…';
    carousel.querySelector('.ae-photo-count').textContent=(s.index+1)+' / '+s.items.length;
    showThumbs(card,s);
    var preview=previewUrl(item,false);
    assignPhoto(photo,preview,()=>{
      if(!card.isConnected||s.revision!==revision)return;
      assignPhoto(photo,previewUrl(item,true));
    });
  }
  // Offscreen cards keep native lazy loading.
  function initializeCard(card){
    if(initializedCards.has(card)||!card.querySelector('.ae-photo-carousel'))return;
    initializedCards.add(card);
    var s=state(card),item=s.items[0];
    if(!item)return;
    var carousel=card.querySelector('.ae-photo-carousel'),opener=carousel.querySelector('.ae-photo-open'),
      photo=opener.querySelector('img'),preview=previewUrl(item,false);
    if(preview){
      opener.href=qualityUrl(item);
      assignPhoto(photo,preview,function(){if(!s.index)assignPhoto(photo,previewUrl(item,true));});
    }
    if(s.items.slice(0,4).some(function(frame){return !!previewUrl(frame,true)}))showThumbs(card,s);
  }
  function initializeCards(){
    section.querySelectorAll('.portfolio-item').forEach(initializeCard);
  }
  initializeCards();
  // The home service tabs replace all project card nodes; delegated events
  // continue to work and these new preview nodes are initialized once each.
  if(typeof MutationObserver==='function'){
    new MutationObserver(function(records){
      if(records.some(function(record){return Array.from(record.addedNodes).some(function(node){return node.nodeType===1&&(node.matches('.portfolio-item')||node.querySelector('.portfolio-item'))})}))initializeCards();
    }).observe(section,{childList:true,subtree:true});
  }
  function galleryClose(){if(dialog&&dialog.open)dialog.close()}
  // Match the opening size to real detail, without modifying the original WebP.
  let expanded=false,playing=false,cycleTimer,zoomCtl,playCtl,thumbCtl,rail,panX=0,panY=0,dragging=null,blockClick=false,scale=1;
  const glyphs={zoom:'<circle cx="10" cy="10" r="6.75"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',out:'<circle cx="10" cy="10" r="6.75"/><path d="m15 15 6 6M7 10h6"/>',play:'<path fill="currentColor" stroke="none" d="M6 3.2v17.6L21 12z"/>',pause:'<path stroke-width="4.6" d="M7 4v16M17 4v16"/>',tiles:'<path stroke-width="5" stroke-linecap="butt" d="M3 5h5m2 0h5m2 0h5M3 12h5m2 0h5m2 0h5M3 19h5m2 0h5m2 0h5"/>',exit:'<path d="M4 4l16 16M20 4 4 20"/>'};
  function toolIcon(el,name,title,active){
    if(el.dataset.icon!==name){el.dataset.icon=name;el.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.3" fill="none" stroke-linecap="round">'+glyphs[name]+'</svg>'}
    el.title=title;el.setAttribute('aria-label',title);
    if(active!==undefined)el.setAttribute('aria-pressed',String(active));
  }
  function scheduleSlide(){
    clearTimeout(cycleTimer);
    if(playing&&dialog.open&&!document.hidden&&!image.hidden&&image.complete&&image.naturalWidth)cycleTimer=setTimeout(()=>{if(playing&&dialog.open)show(selected+1,true)},4000);
  }
  function autoPlay(on){
    playing=!!on;if(playing&&expanded)zoomPhoto(false);
    toolIcon(playCtl,playing?'pause':'play',playing?'Приостановить слайд-шоу':'Запустить слайд-шоу',playing);
    counter.setAttribute('aria-live',playing?'off':'polite');scheduleSlide();
  }
  function movePhoto(){
    const stage=image.parentElement,x=Math.max(0,(image.offsetWidth*scale-stage.clientWidth)/2),y=Math.max(0,(image.offsetHeight*scale-stage.clientHeight)/2);
    panX=Math.max(-x,Math.min(x,panX));panY=Math.max(-y,Math.min(y,panY));
    image.style.transform=expanded?'translate3d('+panX+'px,'+panY+'px,0) scale('+scale+')':'';
  }
  function zoomPhoto(on){
    if(on&&(image.hidden||!image.naturalWidth))return;
    if(on)autoPlay(false);
    expanded=!!on;panX=panY=0;dragging=null;gesture=null;
    toolIcon(zoomCtl,on?'out':'zoom',on?'Уменьшить фото':'Увеличить фото',!!on);
    image.setAttribute('aria-pressed',String(!!on));image.title=zoomCtl.title;image.setAttribute('aria-label',image.title+' — '+image.alt);
    dialog.classList.toggle('is-zoomed',expanded);fitPhoto();movePhoto();
  }
  function fitPhoto(){
    if(!dialog.open||image.hidden||!image.naturalWidth||!frames[selected])return;
    const stage=image.parentElement,style=getComputedStyle(stage),ratio=image.naturalWidth/image.naturalHeight;
    const available=stage.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight);
    const width=Math.floor(Math.min(available,stage.clientHeight*ratio,image.naturalWidth,frames[selected].detail||Infinity));
    if(width<1)return;
    image.style.width=width+'px';image.style.height=Math.round(width/ratio)+'px';
    image.classList.toggle('ae-edge-detail',!!frames[selected].detail && width>720 && !expanded);
    scale=expanded?Math.max(1.5,Math.min(3,image.naturalWidth/width)):1;
    zoomCtl.disabled=false;movePhoto();
    // The image is centred. Panning is clamped on each axis to keep the stage covered.
  }
  function highlightSlide(){
    if(rail.hidden)return;
    for(const child of rail.children)child.removeAttribute('aria-current');
    const chosen=rail.children[selected];
    if(chosen){chosen.setAttribute('aria-current','true');chosen.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})}
  }
  function thumbs(on){
    rail.hidden=!on;dialog.classList.toggle('with-tiles',on);
    thumbCtl.setAttribute('aria-expanded',String(on));
    toolIcon(thumbCtl,'tiles',on?'Скрыть миниатюры':'Показать миниатюры',on);
    if(on&&!rail.childElementCount)frames.forEach((item,i)=>{
      const button=document.createElement('button'),pic=document.createElement('img');
      button.type='button';button.title=(i+1)+' / '+frames.length+' · '+item.caption;
      button.setAttribute('aria-label','Фото '+(i+1)+'. '+item.caption);
      pic.alt='';pic.decoding='async';pic.loading='lazy';pic.fetchPriority='low';
      const url=previewUrl(item,true)||item.source||qualityUrl(item);
      pic.onerror=()=>{pic.onerror=null;if(item.source)pic.src=item.source};
      pic.src=url;button.append(pic);rail.append(button);button.addEventListener('click',()=>show(i));
    });
    requestAnimationFrame(()=>{if(dialog.open){fitPhoto();highlightSlide()}});
  }
  function setupPhoto(){
    const tools=document.createElement('div');tools.className='ae-tools';tools.setAttribute('role','group');tools.setAttribute('aria-label','Управление просмотром');
    close.before(tools);
    function makeTool(name,fn){const b=document.createElement('button');b.type='button';b.className='ae-tool-'+name;b.addEventListener('click',fn);tools.append(b);return b}
    zoomCtl=makeTool('zoom',()=>zoomPhoto(!expanded));playCtl=makeTool('play',()=>autoPlay(!playing));thumbCtl=makeTool('thumbs',()=>thumbs(rail.hidden));
    tools.append(close);toolIcon(close,'exit','Закрыть галерею');
    rail=document.createElement('div');rail.id='ae-thumbs';rail.setAttribute('role','group');rail.setAttribute('aria-label','Все фотографии проекта');thumbCtl.setAttribute('aria-controls',rail.id);dialog.append(rail);
    thumbs(false);autoPlay(false);zoomPhoto(false);
    image.tabIndex=0;image.draggable=false;image.setAttribute('role','button');
    image.addEventListener('load',()=>{fitPhoto();scheduleSlide()});
    image.addEventListener('pointerdown',e=>{
      blockClick=false;
      if(!expanded||!e.isPrimary||e.button!==0)return;
      dragging={id:e.pointerId,x:e.clientX,y:e.clientY,a:panX,b:panY};image.setPointerCapture(e.pointerId);
    });
    image.addEventListener('pointermove',e=>{
      if(!dragging||e.pointerId!==dragging.id)return;
      let x=e.clientX-dragging.x,y=e.clientY-dragging.y;
      if(!blockClick && Math.hypot(x,y)<5)return;
      blockClick=true;panX=dragging.a+x;panY=dragging.b+y;movePhoto();
    });
    image.addEventListener('lostpointercapture',()=>{dragging=null});
    image.addEventListener('click',()=>{if(!blockClick)zoomPhoto(!expanded);blockClick=false});
    image.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();zoomPhoto(!expanded)}});
    document.addEventListener('visibilitychange',scheduleSlide);
    dialog.addEventListener('close',()=>{autoPlay(false);thumbs(false);rail.replaceChildren();zoomPhoto(false);blockClick=false});
    if(typeof ResizeObserver==='function')new ResizeObserver(fitPhoto).observe(image.parentElement);
    else window.addEventListener('resize',fitPhoto);
  }
  function createGallery(){
    if(dialog)return true;
    if(typeof HTMLDialogElement==='undefined'||typeof HTMLDialogElement.prototype.showModal!=='function')return false;
    dialog=document.createElement('dialog');dialog.id='ae-gallery';dialog.setAttribute('aria-label','Просмотр фотографий проекта');
    dialog.innerHTML='<div class="ae-gallery-top"><span class="ae-gallery-count" aria-live="polite"></span><button type="button" class="ae-gallery-close" aria-label="Закрыть галерею">×</button></div><div class="ae-gallery-stage"><img class="ae-gallery-image" alt=""/><p class="ae-gallery-error" role="status" aria-live="polite" hidden>Загрузка изображения…</p><button type="button" class="ae-gallery-prev" aria-label="Предыдущее фото">‹</button><button type="button" class="ae-gallery-next" aria-label="Следующее фото">›</button></div><p class="ae-gallery-caption"></p>';
    dialog.insertAdjacentHTML('beforeend','<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" aria-hidden="true" style="position:absolute;pointer-events:none"><defs><filter id="ae-detail-filter" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="1.15" edgeMode="duplicate" result="low"/><feComposite in="SourceGraphic" in2="low" operator="arithmetic" k2="1.52" k3="-0.52"/></filter></defs></svg>');
    document.body.appendChild(dialog);image=dialog.querySelector('.ae-gallery-image');counter=dialog.querySelector('.ae-gallery-count');caption=dialog.querySelector('.ae-gallery-caption');status=dialog.querySelector('.ae-gallery-error');close=dialog.querySelector('.ae-gallery-close');previous=dialog.querySelector('.ae-gallery-prev');next=dialog.querySelector('.ae-gallery-next');
    setupPhoto();
    previous.addEventListener('click',function(){show(selected-1)});next.addEventListener('click',function(){show(selected+1)});close.addEventListener('click',galleryClose);
    dialog.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'){e.preventDefault();show(selected-1)}else if(e.key==='ArrowRight'){e.preventDefault();show(selected+1)}else if(e.key==='Escape'){e.preventDefault();galleryClose()}});
    dialog.addEventListener('close',function(){request++;frames=[];gesture=null;image.removeAttribute('src');document.documentElement.classList.remove('ae-gallery-open');document.body.classList.remove('ae-gallery-open');if(restoreFocus&&restoreFocus.isConnected)restoreFocus.focus({preventScroll:true});restoreFocus=null});
    var target=dialog.querySelector('.ae-gallery-stage');
    target.addEventListener('pointerdown',function(e){if(!expanded&&e.pointerType==='touch'&&!e.target.closest('button'))gesture={x:e.clientX,y:e.clientY}});
    target.addEventListener('pointerup',function(e){if(gesture){var dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;gesture=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)show(selected+(dx<0?1:-1))}});
    target.addEventListener('pointercancel',function(){gesture=null});
    return true;
  }
  function show(index,automatic){
    clearTimeout(cycleTimer);if(!automatic)autoPlay(false);
    if(!frames.length)return;selected=(index+frames.length)%frames.length;
    var item=frames[selected],serial=++request;
    image.alt=item.caption;caption.textContent=image.alt;counter.textContent=(selected+1)+' / '+frames.length;previous.hidden=next.hidden=frames.length<2;
    image.hidden=true;zoomPhoto(false);zoomCtl.disabled=true;highlightSlide();
    image.removeAttribute('src');
    image.classList.remove('ae-edge-detail');
    status.textContent='Загрузка изображения…';status.hidden=false;
    media(item).then(function(src){
      if(serial!==request||frames[selected]!==item)return;
      image.src=src;
      image.hidden=false;status.hidden=true;
      if(image.complete){fitPhoto();scheduleSlide()}
    }).catch(function(){
      if(serial!==request||frames[selected]!==item)return;
      autoPlay(false);image.hidden=true;status.textContent='Не удалось загрузить фото. Перейдите к следующему кадру и вернитесь.';status.hidden=false;
    });
  }
  const openGallery=function(el){
    var card=el.closest('.portfolio-item');if(!card||!card.querySelector('.ae-photo-carousel'))return true;
    var s=state(card),index=Number(el.dataset.aeIndex);if(!Number.isInteger(index)||index<0||index>=s.items.length)index=s.index;
    if(!createGallery())return true;
    if(dialog.open)return false;
    restoreFocus=el;frames=s.items;show(index,false);dialog.showModal();document.documentElement.classList.add('ae-gallery-open');document.body.classList.add('ae-gallery-open');close.focus({preventScroll:true});return false;
  };
  section.addEventListener('click',function(e){
    var card=e.target.closest('.portfolio-item');if(!card||!card.querySelector('.ae-photo-carousel'))return;
    var s=state(card), control=e.target.closest('[data-ae-action]');
    if(control){e.preventDefault();var action=control.dataset.aeAction;
      if(action==='prev'||action==='next')selectCard(card,s.index+(action==='next'?1:-1));
      else if(action==='thumb')selectCard(card,Number(control.dataset.aeIndex));

      else if(action==='open'){if(Date.now()<s.suppressUntil)return;if(openGallery(control)===true&&control.href)location.href=control.href}
    }
  });
  section.addEventListener('keydown',function(e){
    if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;var target=e.target.closest('.ae-photo-carousel');if(!target)return;
    var card=target.closest('.portfolio-item'),s=state(card);e.preventDefault();selectCard(card,s.index+(e.key==='ArrowRight'?1:-1));
  });
  section.addEventListener('pointerdown',function(e){var target=e.target.closest('.ae-photo-open');if(!target||e.pointerType!=='touch')return;var card=target.closest('.portfolio-item');state(card).swipe={x:e.clientX,y:e.clientY}});
  section.addEventListener('pointerup',function(e){var card=e.target.closest('.portfolio-item');if(!card||!card.querySelector('.ae-photo-carousel'))return;var s=state(card);if(!s.swipe)return;var dx=e.clientX-s.swipe.x,dy=e.clientY-s.swipe.y;s.swipe=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4){s.suppressUntil=Date.now()+500;selectCard(card,s.index+(dx<0?1:-1))}});
  section.addEventListener('pointercancel',function(e){var card=e.target.closest('.portfolio-item');if(card&&card.querySelector('.ae-photo-carousel'))state(card).swipe=null});
})();
