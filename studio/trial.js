(() => {
  const byId = id => document.getElementById(id);
  const surface = byId('preview'), tools = byId('design-tools');
  const limit = 20 * 1024 * 1024, capacity = 6;
  const slides = [];
  let active, previewURL, loading = false;
  const notice = text => { byId('message').textContent = text; };
  const makeSlide = () => ({
    type:'canvas', duration:8, design:structuredClone(window.storifyTemplates[0])
  });
  const selected = () => slides.indexOf(active);
  function paint(slide) {
    surface.querySelector('video')?.pause();
    if (previewURL) URL.revokeObjectURL(previewURL);
    surface.replaceChildren();
    active = slide;
    if (slide.file) {
      const media = document.createElement(slide.type==='video'?'video':'img');
      previewURL = URL.createObjectURL(slide.file);
      media.src = previewURL;
      if (slide.type==='video') media.controls = media.playsInline = true;
      else media.alt = 'تصویر انتخابی';
      surface.append(media);
    }
    window.storifyDesignEditor(tools,surface,slide,()=>{},()=>({owner:'local-trial'}));
    byId('restore').hidden = !slide.original;
    byId('prev').disabled = selected()===0;
    byId('next').disabled = selected()===slides.length-1;
    byId('blank').disabled = byId('add').disabled = slides.length>=capacity || loading;
    document.querySelector('.strip').replaceChildren(...slides.map((item,i)=>{
      const button = document.createElement('button');
      button.textContent = 'اسلاید '+(i+1).toLocaleString('fa');
      button.setAttribute('aria-pressed',String(item===active));
      button.onclick = ()=>paint(item);
      return button;
    }));
  }
  function move(delta) {
    const i = selected();
    slides.splice(i,1);
    slides.splice(i+delta,0,active);
    paint(active);
  }
  function reset() {
    slides.splice(0,slides.length,makeSlide());
    paint(slides[0]);
    notice('برای شروع، عکس یا ویدیو اضافه کن یا متن روی بوم را تغییر بده.');
  }
  byId('blank').onclick = ()=>{
    const slide = {type:'canvas',duration:8};
    slides.push(slide);
    paint(slide);
  };
  byId('prev').onclick = ()=>move(-1);
  byId('next').onclick = ()=>move(1);
  byId('clear').onclick = ()=>{
    if(confirm('همهٔ اسلایدهای این جلسه پاک شوند؟')) reset();
  };
  byId('remove').onclick = ()=>{
    if (!confirm('این اسلاید حذف شود؟')) return;
    const i = selected();
    slides.splice(i,1);
    if (!slides.length) return reset();
    paint(slides[Math.min(i,slides.length-1)]);
  };
  byId('add').onclick = ()=>byId('files').click();
  async function inspect(file) {
    if (!file.size || file.size>limit || !/^(image\/(jpeg|webp|png)|video\/(mp4|webm))$/.test(file.type)) return false;
    const video = file.type.startsWith('video/');
    const probe = document.createElement(video?'video':'img');
    const url = URL.createObjectURL(file);
    try {
      return await new Promise(resolve=>{
        const timer = setTimeout(()=>finish(false),12000);
        function finish(value){ clearTimeout(timer); resolve(value); }
        probe.onerror = ()=>finish(false);
        probe.onload = ()=>finish(probe.naturalWidth*probe.naturalHeight<=32000000);
        probe.onloadedmetadata = ()=>finish(probe.videoWidth>0 && Number.isFinite(probe.duration) && probe.duration>0);
        probe.preload = 'metadata';
        probe.src = url;
      });
    } finally { probe.removeAttribute('src'); URL.revokeObjectURL(url); }
  }
  byId('files').onchange = async event=>{
    const files = Array.from(event.target.files);
    event.target.value = '';
    if (loading || !files.length) return;
    loading = true;
    const buttons = [...document.querySelectorAll('.trial button')].filter(b=>!b.disabled);
    buttons.forEach(b=>b.disabled=true);
    notice('در حال بررسی فایل روی دستگاه…');
    const added = [];
    try {
      for (const file of files) {
        if (slides.length+added.length>=capacity) break;
        if (await inspect(file)) added.push({file,type:file.type.split('/')[0],duration:8});
      }
      slides.push(...added);
      notice(added.length===files.length?'رسانه اضافه شد. برای تغییر قاب و رنگ، ابزارهای طراحی را باز کن.':'بعضی فایل‌ها اضافه نشدند. فرمت، حجم، سقف ۳۲ مگاپیکسل عکس و تعداد اسلایدها را بررسی کن.');
    } finally {
      loading = false;
      buttons.forEach(b=>b.disabled=false);
      if (added.length) paint(added[0]);
    }
  };
  byId('templates').onclick = ()=>{
    tools.querySelector('[data-presets]').click();
    tools.scrollIntoView();
  };
  byId('save').onclick = ()=>{
    const output = tools.querySelector('.sf-export');
    output.open = true;
    output.scrollIntoView({block:'center'});
  };
  byId('edit-movie').onclick = async()=>{
    const slide = active;
    surface.querySelector('video')?.pause();
    try {
      byId('edit-movie').disabled = true;
      await window.storifyLoadMovie();
      if (slide!==active) return;
      await window.openMovieEditor(slide,{limit,apply:async(file,seconds)=>{
        slide.original ??= {file:slide.file,type:slide.type,duration:slide.duration};
        Object.assign(slide,{file,seconds,type:'video',duration:Math.min(60,Math.ceil(seconds))});
        paint(slide);
        notice('تدوین اعمال شد. برای ذخیره، خروجی اسلاید را بزن.');
      }});
    } catch (e) { notice(e.message); }
    finally { byId('edit-movie').disabled=false; }
  };
  byId('restore').onclick = ()=>{
    if (!confirm('تدوین این اسلاید حذف و رسانهٔ اصلی جایگزین شود؟')) return;
    Object.assign(active,active.original);
    delete active.seconds;
    delete active.original;
    paint(active);
    notice('رسانهٔ اصلی بازیابی شد.');
  };
  reset();
})();

