(() => {
  const root = document.querySelector('#try-storify');
  if (!root) return;
  const one = selector => root.querySelector(selector);
  const tabs = root.querySelectorAll('.lab-nav button');
  const steps = root.querySelectorAll('[data-step]');
  const [title, template, color, alpha, top, mode, bundle] = root.querySelectorAll('input,select');
  const votes = one('[data-votes]');
  const buy = one('[data-buy]');
  const order = one('[data-order]');
  const caption = one('.try-caption');
  const status = one('[role=status]');
  const fa = n => n.toLocaleString('fa-IR');
  let cart, sold, vote, amount;
  function show(index) {
    tabs.forEach((tab,i) => {
      tab.setAttribute('aria-pressed',String(i===index));
      steps[i].hidden = i!==index;
    });
  }
  function update() {
    caption.querySelector('strong').textContent = title.value.trim() || 'کیف بهار';
    caption.style.top = top.value+'%';
    caption.style.backgroundColor = color.value+Math.round(alpha.value*2.55).toString(16).padStart(2,'0');
    caption.style.backdropFilter = template.selectedIndex===0 ? 'blur(10px)' : 'none';
    caption.querySelector('span').textContent = template.selectedIndex===1 ? 'قیمت ویژه · ۸۹۰٬۰۰۰ تومان' : '۸۹۰٬۰۰۰ تومان';
    votes.hidden = !mode.selectedIndex;
    buy.parentNode.hidden = !votes.hidden;
    buy.disabled = sold;
    buy.textContent = sold ? 'سفارش ثبت شد' : cart ? 'مشاهدهٔ سبد' : 'افزودن به سبد';
    const cream = Math.round((18+Number(vote===0))*100/(30+Number(vote!==null)));
    votes.querySelectorAll('button').forEach((btn,i)=>{
      btn.disabled = vote!==null;
      btn.textContent = ['کرم','سرمه‌ای'][i]+(vote===null?'':' · '+fa(i?100-cream:cream)+'٪');
    });
    one('[data-result]').textContent = vote===null?'۳۰ رأی نمونه': '۳۱ رأی با احتساب رأی تو';
    bundle.disabled = order.disabled = !cart;
    one('[data-cart]').textContent = cart?'کیف بهار · ۸۹۰٬۰۰۰ تومان':sold?'سفارش آزمایشی ثبت شد.':'برای شروع، دکمهٔ خرید را در پیش‌نمایش بزن.';
    amount = 890000+(bundle.checked?110000:0);
    one('[data-total]').textContent = cart?'مجموع '+fa(amount)+' تومان':'';
    const bars = one('[data-bars]');
    bars.replaceChildren();
    const counts = [101,40+Number(cart||sold),16+Number(cart||sold),8+Number(sold)];
    ['بازدید','کلیک','افزودن به سبد','سفارش'].forEach((label,i)=>{
      const row = document.createElement('div');
      row.textContent = label+' · '+fa(counts[i]);
      const meter = document.createElement('progress');
      meter.max = counts[0]; meter.value = counts[i]; meter.setAttribute('aria-label',label);
      row.append(meter); bars.append(row);
    });
    one('[data-income]').textContent = 'فروش حاصل از تست تو · '+fa(sold?amount:0)+' تومان';
  }
  function reset() {
    cart = sold = bundle.checked = false;
    vote = null;
    mode.selectedIndex = template.selectedIndex = 0;
    title.value = title.defaultValue;
    color.value = '#292145'; alpha.value = 78; top.value = 10;
    status.textContent = 'تغییرات فقط در این صفحه می‌ماند.';
    show(0); update();
  }
  tabs.forEach((tab,i)=>tab.onclick=()=>show(i));
  root.oninput = update;
  template.onchange = () => {
    [color.value, alpha.value, top.value] = [['#292145',78,10],['#9b2844',94,41],['#162923',48,12]][template.selectedIndex];
    update();
  };
  one('[data-play]').onclick = ()=>{
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
      caption.animate([{transform:'translateY(22px)',opacity:0},{transform:'translateY(0)',opacity:1}],{duration:570,easing:'ease-out'});
    else status.textContent='حرکت در تنظیمات دستگاه محدود شده است.';
  };
  votes.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>{
    if(vote!==null)return;
    vote=i;status.textContent='رأی آزمایشی ثبت شد.';update();
  });
  buy.onclick=()=>{
    if(sold)return;
    cart=true;show(2);update();status.textContent='یک کیف در سبد داری.';
  };
  order.onclick=()=>{
    if(!cart)return;
    sold=true;cart=false;show(3);update();status.textContent='یک سفارش به گزارش اضافه شد.';
  };
  one('[data-reset]').onclick=reset;
  reset();root.hidden=false;
})();
