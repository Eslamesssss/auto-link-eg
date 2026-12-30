'use strict';
const $=q=>document.querySelector(q),all=q=>Array.from(document.querySelectorAll(q));
const menu=$('#nav'),burger=$('#burger'),modal=$('dialog'),area=$('#formArea');
function expand(on){
 menu.classList.toggle('open',on);burger.setAttribute('aria-expanded',on);$('#burger use').setAttribute('href',on?'#cross':'#menu');
}
burger.onclick=()=>expand(!menu.classList.contains('open'));
document.addEventListener('click',e=>{
 if(!burger.contains(e.target))expand(false);
 const btn=e.target.closest('[data-open]');
 if(btn)openRequest(btn.dataset.open,btn.dataset.body);
});
addEventListener('keydown',e=>{if(e.key==='Escape')expand(false)});
const navLinks=all('#nav a');
function navState(){
 const section=navLinks.slice().sort((a,b)=>$(a.hash).offsetTop-$(b.hash).offsetTop).filter(l=>$(l.hash).getBoundingClientRect().top<=innerHeight*.36).pop();
 const current=scrollY+innerHeight>=document.documentElement.scrollHeight-4?navLinks.at(-1):section;
 for(const l of navLinks)l.classList.toggle('current',l===current);
}
addEventListener('scroll',navState,{passive:true});navState();
const tel='https://wa.me/201155561554?text=';
const arToEn=s=>s.replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)&15)).trim();
const count=s=>{let v=arToEn(s);return /^(\d+|\d{1,3}([,٬ ]\d{3})+)$/.test(v)?Number(v.replace(/[,٬ ]/g,'')):NaN};
const cash=n=>n.toLocaleString('en-US')+tr(' جنيه');
const offers=$('#offers'),check=$('#compare');
for(const n of ['العرض الأول','العرض التاني']){
 let f=$('#offer').content.cloneNode(true);f.querySelector('legend').textContent=n;
 offers.append(f);
}
function compare(){
 const totals=all('#offers fieldset').map((f,i)=>{
   f.hidden=i===1&&!check.checked;f.querySelector('legend').hidden=!check.checked;
   if(f.hidden)return;
   let raw=Array.from(f.querySelectorAll('input'),el=>el.value.trim());
   let nums=raw.map((x,k)=>count(x||(k===3?'0':'')));
   let [deposit,monthly,months,fees]=nums, error='';
   if(raw.slice(0,3).some(x=>!x))error=tr('اكتب المقدم والقسط وعدد الشهور. لو مفيش مقدم، اكتب 0.');
   else if(nums.some(Number.isNaN)||!monthly||!months)error=tr('اكتب أرقام صحيحة، والقسط والمدة لازم يكونوا أكبر من صفر.');
   let total=deposit+monthly*months+fees;
   f.querySelector('output').textContent=error||tr('إجمالي المدفوعات  ')+cash(total);
   return error?null:total;
 });
 const [a,b]=totals;
 $('#result').textContent=a&&b?(a===b?tr('إجمالي العرضين متساوي.'):tr('إجمالي العرض ')+(a<b?tr('الأول'):tr('التاني'))+tr(' أقل بـ ')+cash(Math.abs(b-a))):'';
}
check.onchange=compare;offers.oninput=compare;
function openRequest(type,body){
 const alreadyFound=type==='found';
 if(alreadyFound)type='finance';
 const messages={
 buy:[tr('عايز أشتري عربية'),tr('اكتب المواصفات اللي تهمّك، وهنسأل التجار والمعارض اللي بنتعامل معاهم في كل مصر عن طلبك.'),tr('ياريت تدوّروا لي على العربية دي عند التجار والمعارض اللي بتتعاملوا معاهم.')],
 sell:[tr('اعرض عربيتك للبيع'),tr('اكتب بيانات عربيتك. تقدر تضيف صورها بعد ما تفتح واتساب.'),tr('عايز أعرض عربيتي للبيع.')],
 help:[tr('خلّينا نساعدك تختار'),tr('قولنا بتتحرك فين ومع مين، وهنرشّح لك فئات قريبة من احتياجاتك.'),tr('محتاج مساعدة في اختيار عربية.')],
 finance:[tr('اسأل عن التقسيط'),tr('هنراجع طلبك مع شروط البنوك وشركات التمويل ونرشّح لك العرض الأنسب. اختار نوع الورق بس، من غير أرقام شخصية أو صور مستندات.'),tr('عايز أعرف أفضل عرض تقسيط متاح يناسب ورقي وميزانيتي.')],
 app:[tr('خليك من أوّل الناس'),tr('اطلب من فريق أوتو لينك يبلّغك على واتساب لما التطبيق ينزل.'),tr('مهتم بتطبيق أوتو لينك. ياريت تبلغوني هنا على واتساب وقت الإطلاق.')]
};
 area.replaceChildren();
 const title=$('#modalTitle');modal.scrollTop=0;
 if(type==='privacy'){
   title.textContent=tr('سياسة الخصوصية');
   area.innerHTML=tr('<p>حاسبة التقسيط بتشتغل في متصفحك. الموقع بيحفظ اختيار اللغة والمظهر على جهازك بس، ومش بيخزّن أرقام العروض أو بيانات النماذج على خادم.</p><p>لما تضغط على فتح واتساب، نص الرسالة بينتقل لواتساب. إنت اللي بتختار تبعته لفريق أوتو لينك أو تقفل المحادثة. طلب التنبيه بيتابعُه الفريق من خلال الرسائل.</p><p>ما تبعتش أرقام بطاقات أو صور مستندات شخصية في نموذج الاستفسار. لو عايز تلغي طلب التنبيه، كلّمنا على <bdi>01155561554</bdi>.</p>');
   modal.showModal();return;
 }
 let [label,lead,opening]=messages[type];title.textContent=label;
 if(type==='app')area.innerHTML=tr('<img alt="الشاشة الرئيسية لتطبيق أوتو لينك" src="app-home.webp" width="789" height="1536" class="appShot">');
 let form=document.createElement('form');
 form.innerHTML='<p>'+lead+tr('</p><div class="grid"></div><button class="btn" type="submit">راجع الرسالة</button>');
 const box=form.querySelector('.grid');
 function field(name,label,opts,placeholder='',required=false,full=false){
  let l=document.createElement('label');if(full)l.className='full';l.textContent=label;
  let e=document.createElement(Array.isArray(opts)?'select':'input');
  e.name=name;e.dataset.key=label;e.required=required;
  if(Array.isArray(opts))opts.forEach(x=>e.add(new Option(x,x)));
  else{e.placeholder=placeholder;e.maxLength=opts==='money'?12:75;if(opts==='money')e.inputMode='numeric'}
  e.oninput=()=>e.setCustomValidity('');l.append(e);box.append(l);return e;
 }
 let papers,extra,source;
 const docs=[tr('بطاقة رقم قومي'),tr('مفردات مرتب'),tr('كشف حساب بنكي'),tr('سجل تجاري'),tr('بطاقة ضريبية'),tr('إيصال مرافق'),tr('لسه مش عارف أبدأ بإيه')];
 if(type==='sell'){
  field('model',tr('الماركة والموديل'),'text',tr('مثلاً تويوتا كورولا'),true,true);
  field('year',tr('سنة الصنع'),'money',tr('مثلاً 2022'),true);
  field('km',tr('العدّاد بالكيلومتر'),'money',tr('اختياري'));
  field('price',tr('السعر المطلوب بالجنيه'),'money',tr('اختياري'),false,true);
  field('details',tr('حالة العربية'),'text',tr('مثلاً فابريكا، صيانة منتظمة'),false,true);
 }else if(type!=='app'){
  const state=field('state',tr('حالة العربية'),[tr('زيرو'),tr('مستعملة'),tr('مفتوح للاتنين')]);
  if(type!=='help')state.selectedIndex=2;
  if(type==='help'){
    field('use',tr('الاستخدام'),[tr('مشاوير يومية'),tr('سفر كتير'),tr('مشاوير العيلة'),tr('شغل')]);
    field('seats',tr('عدد الركاب'),[tr('من 1 لـ 4'),tr('5 ركاب'),tr('6 ركاب أو أكتر')]);
  }else{
    let category=field('category',tr('الفئة'),[tr('لسه محددتش'),tr('سيدان'),'SUV',tr('هاتشباك'),tr('عائلية'),tr('فئة تانية')]);
    if(body)category.value=body;
    field('model',tr('الماركة والموديل'),'text',tr('اختياري'),false,true);
    if(type==='buy'){
      field('specs',tr('المواصفات المطلوبة'),'text',tr('مثلاً موديل 2024، أعلى فئة، لون أبيض'),false,true);
    }
  }
  let pay=type==='finance'?null:field('pay',tr('طريقة الشراء'),[tr('لسه محددتش'),tr('كاش'),tr('تقسيط'),tr('عايز أقارن الاتنين')]);
  field('budget',tr('الميزانية بالجنيه'),'money',tr('اختياري'),false,type!=='buy');
  const dep=field('dep',tr('المقدم بالجنيه'),'money',tr('اختياري')),monthly=field('monthly',tr('القسط الشهري'),'money',tr('جنيه، اختياري'));
  if(type!=='help'){
    papers=document.createElement('fieldset');papers.className='docs full';
    let legend=document.createElement('legend');legend.textContent=tr('الأوراق المتاحة');papers.append(legend);
    for(const name of docs){
      const line=document.createElement('label'),tick=document.createElement('input');
      tick.type='checkbox';tick.value=name;
      tick.onchange=()=>{if(tick.checked)for(const other of papers.querySelectorAll('input'))if(other!==tick&&(name===docs.at(-1)||other.value===docs.at(-1)))other.checked=false};
      line.append(tick,document.createTextNode(name));papers.append(line);
    }
    box.append(papers);
    extra=field('extra',tr('أوراق تانية'),'text',tr('نوع الورق فقط، من غير بيانات شخصية'),false,true);
    if(type==='finance'){
      source=field('source',tr('لقيت العربية؟'),[tr('لسه بدوّر'),tr('أيوه، لقيتها بنفسي')],'',false,true);
      const place=field('place',tr('اسم المعرض أو مكان العربية'),'text',tr('مثلاً اسم المعرض والمدينة'),false,true);
      const price=field('carPrice',tr('سعر العربية بالجنيه'),'money',tr('اختياري'));
      const year=field('year',tr('سنة الصنع'),'money',tr('مثلاً 2022'));
      const budget=box.querySelector('input[name="budget"]');
      box.prepend(source.parentElement,place.parentElement,price.parentElement,year.parentElement,papers,extra.parentElement);
      const either=state.options[2];
      const toggle=()=>{
        const found=source.selectedIndex===1;
        for(const input of [place,price,year])input.disabled=input.parentElement.hidden=!found;
        budget.disabled=budget.parentElement.hidden=found;
        either.textContent=either.value=found?tr('مش محدد'):tr('مفتوح للاتنين');
      };
      source.selectedIndex=Number(alreadyFound);
      source.onchange=toggle;toggle();
    }
  }
  if(pay){
   pay.onchange=()=>{const hide=pay.selectedIndex<2;for(const el of [dep,monthly,extra].filter(Boolean))el.disabled=el.parentElement.hidden=hide;if(papers)papers.disabled=papers.hidden=hide};
   pay.onchange();
  }
 }
 let preview=document.createElement('div');
 preview.innerHTML=tr('<label>رسالتك لأوتو لينك<textarea maxlength="750" dir="rtl"></textarea></label><p class="caption">المحادثة هتفتح على رقم <bdi>01155561554</bdi>. اضغط إرسال في واتساب عشان طلبك يوصل للفريق.</p><a class="btn" target="_blank" rel="noopener noreferrer"><svg><use href="#wa"/></svg>افتح واتساب</a><button class="alt plain">عدّل الاختيارات</button>');
 const text=preview.querySelector('textarea'),link=preview.querySelector('a'),back=preview.querySelector('button');
 function sync(){if(text.value.trim())link.href=tel+encodeURIComponent(text.value.trim());else link.removeAttribute('href');link.setAttribute('aria-disabled',!text.value.trim())}
 text.oninput=sync;
 back.onclick=()=>{form.hidden=false;preview.hidden=true;form.querySelector('input,select')?.focus()};
 function review(){
   const intro=source?.selectedIndex===1?tr('لقيت عربية وعايزكم تتوسطوا بيني وبين بنك أو شركة تمويل لتقسيطها حسب الورق اللي معايا.'):opening;
   let lines=[tr('أهلاً أوتو لينك، ')+intro];
   if(papers&&!papers.hidden){
     const chosen=Array.from(papers.querySelectorAll('input:checked'),el=>el.value);
     if(chosen.length)lines.push(tr('الأوراق المتاحة')+' — '+chosen.join(tr('، ')));
     else if(!extra.value.trim())lines.push(tr('محتاج مساعدة في تحديد الورق المطلوب.'));
   }
   for(const e of box.querySelectorAll('select,input:not([type="checkbox"])')){
    if(e.disabled || (e===source && e.selectedIndex===1))continue;
    if(['category','pay'].includes(e.name) && e.selectedIndex===0)continue;
    if(source?.selectedIndex===1 && e.name==='state' && e.selectedIndex===2)continue;
    const v=e.value.trim();
    if(!v&&!e.required)continue;
    const n=count(v);
    let err='';
    if(!v)err=e.name==='year'?tr('راجع سنة الصنع.'):tr('اكتب الماركة والموديل.');
    else if(e.inputMode==='numeric'){
     if(!Number.isFinite(n))err=tr('اكتب رقم صحيح من غير كسور.');
     else if(e.name==='year'&&(n<1886||n>new Date().getFullYear()+1))err=tr('راجع سنة الصنع.');
     else if(!n&&!['km','dep'].includes(e.name))err=tr('اكتب قيمة أكبر من صفر.');
    }
    if(err){e.setCustomValidity(err);e.reportValidity();return}
    lines.push(e.dataset.key+' — '+v);
   }
   text.value=lines.join('\n');sync();form.hidden=true;preview.hidden=false;modal.scrollTop=0;
 }
 preview.hidden=true;area.append(form,preview);
 form.onsubmit=e=>{e.preventDefault();review()};
 if(type==='app'){
   area.querySelector('img').insertAdjacentElement('afterend',form.querySelector('p'));
   back.remove();review();
 }
 modal.showModal();
}
$('.close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target!==modal)return;let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()};

setupPreferences();
