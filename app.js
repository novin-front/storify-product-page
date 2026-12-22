(()=>{'use strict';
const features=[
 ['نمایش و تجربهٔ موبایل',['تصویر، ویدیو و زمینهٔ رنگی؛ اسلایدهای مرتب با زمان اختصاصی و پیش‌فرض','پخش پیوسته بین اسلایدها و استوری‌ها، پیشرفت زمان و توقف با نگه‌داشتن','حرکت لمسی، موس و صفحه‌کلید؛ بستن، پخش/توقف، صدا و اشتراک‌گذاری','حلقه، کارت عمودی و افقی؛ اندازه، نسبت تصویر، فاصله و چینش','حالت دیده‌شده، استوری تازه، اولویت دیده‌نشده‌ها و تازه‌سازی فید']],
 ['ظاهر به سبک برند',['حاشیهٔ تک‌رنگ، گرادینت و اینستاگرامی؛ رنگ جدا برای دیده‌شده‌ها','شکل‌های مختلف گوشه، ضخامت، فاصلهٔ داخلی و سایهٔ برجسته','رنگ، اندازه و نمایش عنوان، برچسب تازه و زمینهٔ فید','تنظیم تصویر و تایپوگرافی هدر؛ افکت‌های محو، لغزش و چرخش سه‌بعدی','بارگذاری چرخشی، نقطه‌ای یا ضربان‌دار؛ احترام به کاهش حرکت دستگاه']],
 ['استودیو و تولید محتوا',['متن قابل جابه‌جایی با رنگ و اندازه؛ چیدمان، فیلتر و پیش‌نمایش زنده','ورودی اختصاصی ویدیوی کوتاه، انتخاب/ضبط و پیش‌نمایش؛ MP4 و WebM تا ۶۰ ثانیه','PWA قابل نصب؛ ذخیرهٔ پیش‌نویس و رسانهٔ محلی در همان دستگاه','ذخیره در سایت، انتشار، ویرایش و انتقال به زباله‌دان با کنترل تعارض نسخه','رسانه از کتابخانه یا لینک مستقیم HTTPS؛ کپشن و دکمهٔ اختصاصی']],
 ['خرید و گزارش مالی',['اتصال محصول ساده و متغیر ووکامرس به هر اسلاید','انتخاب ویژگی، قیمت و موجودی جاری و افزودن مستقیم به سبد','حفظ مسیر استوری تا قلم سفارش، بدون ادعای فروش با یک کلیک','محاسبهٔ سفارش پرداخت‌شده، بازپرداخت جزئی و کامل، با تفکیک ارز','سازگاری مسیر سفارش کلاسیک و بلوکی و ذخیره‌سازی HPOS']],
 ['آمار و تعامل',['نمایش هر استوری و اسلاید، نرخ تکمیل و کلیک لینک','آمار باز کردن محصول، افزودن موفق به سبد و اشتراک‌گذاری','نمودار روزانه، جدول جزئیات، بازهٔ تاریخ و فیلتر استوری','لایک تکرارزدایی‌شده، لایک مهمان اختیاری و نظرات نیازمند تأیید','فرم ارسال استوری اعضا، بررسی مدیر و شمارندهٔ عمومی پخش‌های ثبت‌شده']],
 ['مدیریت و یکپارچگی',['پنل فارسی یکپارچه، دسترسی متناسب با نقش و ورودی استودیو در پیشخوان','زمان انتشار و انقضای سفارشی؛ پاک‌سازی اختیاری و قابل‌بازیابی','ویجت المنتور، بلوک گوتنبرگ، ابزارک وردپرس و شورت‌کد','صفحهٔ مستقل استوری با محتوای خواندنی، متاتگ و دادهٔ ساختاریافته','اعتبارسنجی ورودی، کنترل مالکیت، nonce، محدودیت درخواست و نگهداری قابل تنظیم آمار']]
];
const catalogue=document.getElementById('feature-catalogue');features.forEach(([title,items],i)=>{const section=document.createElement('section');section.className='feature-group';const h=document.createElement('h3'),n=document.createElement('span');n.textContent=String(i+1).padStart(2,'0');h.append(n,document.createTextNode(title));const ul=document.createElement('ul');items.forEach(text=>{const li=document.createElement('li');li.textContent=text;ul.append(li);});section.append(h,ul);catalogue.append(section);});
document.querySelectorAll('[data-layout]').forEach(button=>button.onclick=()=>{document.querySelectorAll('[data-layout]').forEach(n=>n.setAttribute('aria-pressed',String(n===button)));document.getElementById('story-rail').className='story-rail '+button.dataset.layout;});
document.getElementById('brand-color').oninput=e=>document.getElementById('story-rail').style.setProperty('--accent',e.target.value);
const shots={designer:'استودیو',answers:'پاسخ‌های',sales:'گزارش فروش',dashboard:'پیشخوان',templates:'قالب‌های',report:'گزارش بازدید',studio:'استودیوی بصری',analytics:'مسیر خرید',settings:'تنظیمات'};
function shot(key){const img=document.getElementById('workspace-shot');img.src='assets/'+key+'.png';document.querySelector('#sf-zoom').href=img.src;img.alt='تصویر واقعی '+shots[key]+' استوریفای';img.parentElement.scrollTop=0;img.parentElement.scrollLeft=0;document.querySelectorAll('[data-shot]').forEach(n=>n.setAttribute('aria-pressed',String(n.dataset.shot===key)));}
document.querySelectorAll('[data-shot]').forEach(button=>button.onclick=()=>shot(button.dataset.shot));document.querySelector('[data-show-analytics]').onclick=()=>shot('analytics');
document.getElementById('copy-shortcode').onclick=async()=>{const status=document.getElementById('copy-status');try{await navigator.clipboard.writeText('[storify layout="vertical"]');status.textContent='کپی شد';}catch{status.textContent='کد را انتخاب و کپی کنید.';}};
const dialog=document.getElementById('demo'),pause=document.getElementById('demo-pause'),select=document.getElementById('demo-color'),add=document.getElementById('demo-add'),status=document.getElementById('demo-status'),title=document.getElementById('demo-title'),bars=[...dialog.querySelectorAll('progress')];let opener,index=0,elapsed=0,paused=false,last=0,frame,held=false,switching=false;
const captions=['جزئیات کوچک،\nحال‌وهوای تازه.','یک انتخاب ساده.\nبرای هر روز.','داستانت را بساز.\nبه سبک خودت.'];
function setPause(value){paused=value;pause.textContent=value?'▷':'Ⅱ';pause.setAttribute('aria-label',value?'ادامهٔ پخش':'توقف');}
function show(i){if(switching)return;const stage=dialog.querySelector('.demo-stage'),old=dialog.open?window.StorifyMotion?.snapshot(stage):null;index=Math.max(0,Math.min(2,i));elapsed=0;title.textContent=captions[index];title.style.whiteSpace='pre-line';const photo=document.getElementById('demo-image');photo.src=index===0?'assets/editorial-bag.webp':'assets/story-atlas.webp';photo.style.objectPosition=index===1?'0% center':index===2?'100% center':'center';bars.forEach((p,j)=>p.value=j<index?1:0);if(old){switching=true;window.StorifyMotion.run(stage,old,{type:'slide',duration:400,direction:-1}).finally(()=>{switching=false;last=performance.now();});}}

function tick(now){if(!dialog.open)return;const delta=Math.min(now-last,250);last=now;if(!paused&&!held&&!document.hidden&&!switching){elapsed+=delta;bars[index].value=Math.min(1,elapsed/10000);if(elapsed>=10000){if(index===2){dialog.close();return;}show(index+1);}}frame=requestAnimationFrame(tick);}
document.querySelectorAll('[data-demo]').forEach(button=>button.onclick=()=>{opener=button;select.value='';add.disabled=true;add.textContent='افزودن به سبد آزمایشی';status.textContent='';held=false;setPause(false);show(0);dialog.showModal();document.documentElement.classList.add('modal-open');document.getElementById('demo-close').focus();last=performance.now();frame=requestAnimationFrame(tick);});
document.getElementById('demo-close').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{cancelAnimationFrame(frame);document.documentElement.classList.remove('modal-open');opener?.focus();});pause.onclick=()=>setPause(!paused);
document.getElementById('demo-next').onclick=()=>index===2?dialog.close():show(index+1);document.getElementById('demo-prev').onclick=()=>show(index-1);
const zones=dialog.querySelector('.demo-tapzones');zones.addEventListener('pointerdown',()=>held=true);window.addEventListener('pointerup',()=>held=false);zones.addEventListener('pointercancel',()=>held=false);document.addEventListener('visibilitychange',()=>last=performance.now());
select.onchange=()=>{setPause(true);add.disabled=!select.value;status.textContent='';add.textContent='افزودن به سبد آزمایشی';};add.onclick=()=>{setPause(true);status.textContent='✓ به سبد نمایشی اضافه شد؛ هیچ سفارش واقعی ثبت نشده است.';add.disabled=true;add.textContent='به سبد نمایشی اضافه شد';};
dialog.addEventListener('keydown',e=>{if(e.target===select)return;if(e.key==='ArrowLeft'){e.preventDefault();show(index+1);}if(e.key==='ArrowRight'){e.preventDefault();show(index-1);}if(e.key===' '){e.preventDefault();setPause(!paused);}});
})();

const templateTabs=document.querySelectorAll('[data-page]');
function showTemplates(page){
 templateTabs.forEach(tab=>tab.setAttribute('aria-pressed',String(Number(tab.dataset.page)===page)));
 document.querySelectorAll('.sf-cards figure').forEach((item,i)=>item.hidden=Math.floor(i/6)!==page);
}
templateTabs.forEach(tab=>tab.onclick=()=>showTemplates(Number(tab.dataset.page)));
showTemplates(0);
const insights=[
 ['۱٬۰۰۰ نفر شروع کردند','برای بررسی جذابیت کاور، تعداد پخش را با استوری‌های قبلی در جایگاه و بازهٔ زمانی مشابه مقایسه کن.'],
 ['۳۸٪ تا آخر ندیدند','نمایش هر اسلاید را مقایسه کن. اگر افت بعد از معرفی طولانی است، ویدیوی محصول را به اسلاید اول بیاور.'],
 ['۳۸۰ نفر محصول را باز نکردند','از ۶۲۰ نفری که تا آخر دیدند، ۲۴۰ نفر محصول را باز کردند. جای دکمه را روی موبایل بررسی کن و متن «انتخاب رنگ» را امتحان کن.'],
 ['۱۵۰ نفر به سبد اضافه نکردند','از ۲۴۰ نفری که محصول را باز کردند، ۹۰ نفر آن را به سبد افزودند. موجودی رنگ‌ها و سایزها را بررسی کن و راهنمای اندازه بگذار.']
];
const stages=document.querySelectorAll('.sf-bars button');
stages.forEach((stage,i)=>stage.onclick=()=>{
 stages.forEach(item=>item.setAttribute('aria-pressed',String(stage===item)));
 document.querySelector('.sf-advice strong').textContent=insights[i][0];
 document.querySelector('.sf-advice p').textContent=insights[i][1];
});
document.querySelector('#sf-report').onclick=()=>shot('report');
const workflowFilm = document.getElementById('workflow-film');
document.querySelectorAll('[data-seek]').forEach(button => {
    button.addEventListener('click', () => {
        workflowFilm.currentTime = Number(button.dataset.seek);
        workflowFilm.scrollIntoView({block: 'center'});
        workflowFilm.play().catch(() => workflowFilm.focus());
    });
});
