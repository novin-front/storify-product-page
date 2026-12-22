(()=>{'use strict';
const paths={
play:'m9 5 11 7-11 7Z',heart:'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z',bag:'M5 7h14l1 14H4L5 7Zm4 1V6a3 3 0 0 1 6 0v2',arrow:'M19 12H5m6-6-6 6 6 6',close:'m6 6 12 12M18 6 6 18',mobile:'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm3 17h2',wordpress:'M4 6h4m8 0h4M5 6l4 13 3-8 3 8 4-13M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z',palette:'M12 3a9 9 0 1 0 0 18c2 0 3-1 2-3s1-4 3-3c5 1 6-4 3-8a10 10 0 0 0-8-4ZM7 9h.01M11 6h.01M16 8h.01M6 14h.01',sliders:'M4 7h7m4 0h5M4 17h3m4 0h9M11 4v6M7 14v6',reset:'M3 10a9 9 0 1 1 1 7M3 4v6h6',sparkles:'m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z',layers:'m12 3 10 5-10 5L2 8Zm-10 9 10 5 10-5M2 16l10 5 10-5',tap:'M9 12V5a2 2 0 0 1 4 0v7l3-1c3-1 5 1 4 4l-2 6H9l-5-7c-1-2 1-4 3-2l2 2M4 4 2 2M18 4l2-2',swipe:'M7 8V6a2 2 0 0 1 4 0v7l4-2c3-1 5 1 4 4l-2 6H8l-4-6c-1-2 1-4 3-2M14 3h8m-3-3 3 3-3 3',pause:'M8 5v14M16 5v14',keyboard:'M3 5h18v14H3ZM6 9h1m3 0h1m3 0h1m3 0h1M6 12h1m3 0h1m3 0h1m3 0h1M7 16h10',send:'m22 2-7 20-4-9-9-4Zm0 0L11 13',chat:'M21 11a9 9 0 0 1-9 9H3l2-5a9 9 0 1 1 16-4ZM8 10h8M8 14h5',shield:'m12 2 8 4v6c0 5-8 10-8 10S4 17 4 12V6Zm-4 9 3 3 5-6',cursor:'m4 2 16 11-8 1-4 7Zm8 12 5 7',volume:'M4 9v6h4l5 4V5L8 9ZM17 8c3 2 3 6 0 8M20 5c5 4 5 10 0 14',share:'M12 16V3m-5 5 5-5 5 5M5 13v7h14v-7',key:'M14 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10ZM10 12l-8 8v2h4v-3h3v-3l2-2',lock:'M5 10h14v11H5Zm3 0V6a4 4 0 0 1 8 0v4m-4 5v3',code:'m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18',bolt:'m13 2-9 12h7l-1 8 10-13h-8Z',check:'m5 12 4 4L19 6',chart:'M3 3v18h18M7 16l5-5 4 2 5-7'};
function icon(name){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS(svg.namespaceURI,'path');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.classList.add('sf-icon');p.setAttribute('d',paths[name]||paths.sparkles);svg.append(p);return svg;}
document.querySelectorAll('[data-icon]').forEach(n=>n.append(icon(n.dataset.icon)));
const groupIcons=['media','settings','home','box','logs','shield'];document.querySelectorAll('.feature-group').forEach((group,i)=>{const img=document.createElement('img');img.src='assets/icons/'+groupIcons[i]+'.svg';img.alt='';img.loading='lazy';group.querySelector('h3 span').replaceWith(img);group.querySelectorAll('li').forEach(n=>n.prepend(icon(['mobile','palette','layers','bag','chart','shield'][i])));});
const lab=document.getElementById('ring-lab'),fields={shape:document.getElementById('lab-shape'),from:document.getElementById('lab-from'),to:document.getElementById('lab-to'),border:document.getElementById('lab-border'),size:document.getElementById('lab-size'),effect:document.getElementById('lab-effect')};
const presets=[['circle','#ffb457','#b937d1','pulse','soft'],['circle','#50d6c6','#8260e6','none','soft'],['circle','#7847ea','#40d8c2','orbit','soft'],['circle','#fcb1d2','#b582fa','pulse','soft'],['soft','#ff9bcb','#a681fc','none','soft'],['circle','#b583eb','#7654ed','none','3d'],['circle','#3bca8f','#3bca8f','none','none'],['circle','#c8c3d2','#c8c3d2','none','none']];
const number=n=>Number(n).toLocaleString('fa-IR');
function updateLab(){lab.dataset.ringShape=fields.shape.value;lab.dataset.ringEffect=fields.effect.value;for(const key of ['from','to','border','size'])lab.style.setProperty('--storify-'+key,fields[key].value+(['border','size'].includes(key)?'px':''));document.getElementById('lab-border-value').textContent=number(fields.border.value)+' پیکسل';document.getElementById('lab-size-value').textContent=number(fields.size.value)+' پیکسل';}
Object.values(fields).forEach(n=>n.addEventListener('input',updateLab));function preset(i){const [shape,from,to,effect,shadow]=presets[i];for(const [key,value] of Object.entries({shape,from,to,effect,border:'3',size:'80'}))fields[key].value=value;lab.dataset.ringShadow=shadow;lab.querySelectorAll('.storify-ring').forEach((n,j)=>{n.classList.toggle('is-seen',i===7||j===3);n.classList.toggle('is-new',i!==7&&j!==3);});document.querySelectorAll('[data-ring-style]').forEach(n=>n.setAttribute('aria-pressed',String(Number(n.dataset.ringStyle)===i)));updateLab();}
document.querySelectorAll('[data-ring-style]').forEach(n=>n.onclick=()=>preset(Number(n.dataset.ringStyle)));document.getElementById('lab-reset').onclick=()=>preset(0);updateLab();
let kind='cube',current=0,moving=false;const stage=document.getElementById('motion-stage'),next=document.getElementById('motion-next'),speed=document.getElementById('motion-speed');const titles=['صدای لحظه‌های تو.','روتینِ حال خوب.','قصهٔ یک سفر.','یک قدم جلوتر.'];
speed.oninput=()=>document.getElementById('motion-duration').textContent=number(speed.value)+' میلی‌ثانیه';document.querySelectorAll('[data-motion]').forEach(n=>n.onclick=()=>{kind=n.dataset.motion;document.querySelectorAll('[data-motion]').forEach(b=>b.setAttribute('aria-pressed',String(b===n)));transition();});
async function transition(){if(moving)return;moving=true;next.disabled=true;const old=window.StorifyMotion.snapshot(stage);current=(current+1)%4;stage.className='motion-stage atlas atlas-'+current;stage.querySelector('.motion-story-title').textContent=titles[current];try{await window.StorifyMotion.run(stage,old,{type:kind,duration:speed.value,direction:-1});}finally{moving=false;next.disabled=false;}}next.onclick=transition;
let origin;stage.addEventListener('pointerdown',e=>{origin={x:e.clientX,y:e.clientY};stage.setPointerCapture(e.pointerId);});stage.addEventListener('pointerup',e=>{if(origin&&Math.abs(e.clientX-origin.x)>35)transition();origin=null;});stage.addEventListener('pointercancel',()=>origin=null);stage.style.touchAction='pan-y';
const like=document.getElementById('demo-like');like.onclick=()=>{const on=like.getAttribute('aria-pressed')!=='true';like.setAttribute('aria-pressed',String(on));document.getElementById('demo-like-count').textContent=on?'۱':'۰';like.closest('.reaction-preview').classList.toggle('is-liked',on);};document.getElementById('cta-sample').onclick=()=>{document.getElementById('cta-feedback').textContent='کلیک نمونه ثبت شد؛ این دمو درخواست خرید یا رهگیری ارسال نمی‌کند.';};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');if('IntersectionObserver'in window){document.documentElement.classList.add('motion-ready');const observer=new IntersectionObserver(entries=>entries.forEach(e=>{e.target.classList.toggle('in-view',e.isIntersecting);if(e.isIntersecting)e.target.classList.add('revealed');}),{threshold:.08});document.querySelectorAll('.hero-art,.style-tile,.motion-art,.center-heading,.ring-workshop,.interaction-card,.security-grid article,.gesture-grid > *,.commerce-art,.studio-visual,.workspace-window,.metric-row,.feature-catalogue > *,.steps-grid > *,.search-speed-grid > *,.final-cta h2').forEach(n=>{n.classList.add('reveal');observer.observe(n);});}
document.addEventListener('visibilitychange',()=>document.documentElement.dataset.motionPaused=String(document.hidden));reduced.addEventListener('change',()=>{if(reduced.matches)document.querySelectorAll('.reveal').forEach(n=>n.classList.add('revealed'));});
// Gesture demo: long holds pause without also advancing; swipe and close remain distinct.
const demo=document.getElementById('demo'),zones=demo.querySelector('.demo-tapzones');let gesture,suppress=false;
zones.addEventListener('pointerdown',e=>{gesture={x:e.clientX,y:e.clientY,time:performance.now()};});zones.addEventListener('pointerup',e=>{if(!gesture)return;const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y,held=performance.now()-gesture.time>250;gesture=null;if(dy>70&&Math.abs(dy)>Math.abs(dx)){demo.close();suppress=true;}else if(Math.abs(dx)>50){document.getElementById(dx>0?'demo-next':'demo-prev').click();suppress=true;}else if(held)suppress=true;setTimeout(()=>suppress=false,350);});zones.addEventListener('click',e=>{if(suppress){e.preventDefault();e.stopImmediatePropagation();}},true);
})();

// Wait for the new screenshot to load before animating a tab change.
document.getElementById('workspace-shot').addEventListener('load', ({target}) => {
    target.classList.remove('shot-arrival');
    requestAnimationFrame(() => requestAnimationFrame(() => target.classList.add('shot-arrival')));
});

(() => {
    const guide = document.querySelector('#feature-catalog.buyer-guide');
    if (!guide) return;
    const choices = guide.querySelector('.buyer-choices');
    const buttons = [...choices.querySelectorAll('button')];
    function select(active) {
        for (const button of buttons) {
            const selected = button === active;
            button.setAttribute('aria-pressed', String(selected));
            document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
        }
    }
    for (const button of buttons) button.addEventListener('click', () => select(button));
    select(buttons[0]);
    choices.hidden = false;
})();

(() => {
    const studio = document.querySelector('#studio');
    const controls = studio?.querySelector('.scene-controls');
    if (!controls) return;
    controls.hidden = false;
    controls.addEventListener('click', event => {
        const selected = event.target.closest('button[data-show]');
        if (!selected) return;
        for (const scene of studio.querySelectorAll('[data-scene]')) scene.hidden = scene.dataset.scene !== selected.dataset.show;
        for (const button of controls.querySelectorAll('button')) button.setAttribute('aria-pressed', String(button === selected));
    });
})();

;(() => {
  const section = document.querySelector('.sf-release');
  if (!section) return;
  const buttons = section.querySelectorAll('button');
  function select(current) {
    buttons.forEach(button => {
      button.setAttribute('aria-pressed', String(current === button));
      document.getElementById(button.getAttribute('aria-controls')).hidden = current !== button;
    });
  }
  buttons.forEach(button => button.addEventListener('click', () => select(button)));
  select(buttons[0]);
  section.classList.add('ready');
})();
