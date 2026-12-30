'use strict';
const phrases={
  "أوتو لينك | بيع وشراء وتقسيط السيارات في كل مصر": "Auto Link | Buy, sell and finance cars across Egypt",
  "طريقك لعربيتك": "Your next car",
  "بيبدأ من هنا": "starts here",
  "اختار عربيتك وقسّطها مع أوتو لينك": "Find and finance your car with Auto Link",
  "زيرو ولا مستعملة؟": "New or used?",
  "قسط يناسب ميزانيتك": "Payments that fit your budget",
  "من أول اختيار": "From your shortlist",
  "لحد استلام المفتاح": "to your keys",
  "اختار عربيتك واكتشف حلول التقسيط المناسبة ليك": "Choose a car and explore your financing options.",
  "اسحب لاستكشاف الرحلة": "Scroll to explore",
  "كمّل للموقع": "Keep scrolling to the homepage",
  "الرئيسية": "Home",
  "اختار عربيتك": "Find a car",
  "بيع عربيتك": "Sell a car",
  "التقسيط": "Financing",
  "التطبيق": "App",
  "قريبًا": "Soon",
  "عنّا": "About",
  "تواصل معنا": "Contact",
  "واتساب": "WhatsApp",
  "عربيتك الجاية": "Your next car,",
  "على طريقتك": "your way",
  "عايز أشتري": "Buy a car",
  "عايز أبيع": "Sell a car",
  "بتدوّر على عربية إيه؟": "What kind of car are you looking for?",
  "محتار؟ ساعدني أختار": "Help me choose",
  "سيدان": "Sedan",
  "هاتشباك": "Hatchback",
  "عائلية": "Family",
  "الصور لتوضيح شكل كل فئة. اسألنا عن الموديلات المتاحة وأسعارها.": "These images illustrate body types. Ask us for available models and current prices.",
  "تطبيق أوتو لينك": "The Auto Link app",
  "بيع وشراء العربيات من موبايلك. طموحنا نبني أكبر سوق للسيارات في مصر، وإنت ممكن تكون من أوّل الناس اللي تجرّبه.": "Buy and sell cars from your phone. We’re working to build Egypt’s largest car marketplace. Be among the first to try it.",
  "بلّغني وقت الإطلاق": "Notify me at launch",
  "حدّد الأوراق المتاحة": "Select your documents",
  "الموافقة النهائية بتكون من البنك أو شركة التمويل.": "The bank or finance company makes the final approval decision.",
  "حاسبة التقسيط": "Payment calculator",
  "قارن عرضين": "Compare two offers",
  "لو معاك عرض، احسب إجمالي اللي هتدفعه أو قارنه بعرض تاني.": "Enter an offer to see the total cost or compare it with another one.",
  "الحسبة بتجمع المقدم وكل الأقساط الثابتة وأي مصاريف إضافية بتدخلها، بالجنيه المصري.": "Total cost includes the down payment, all fixed monthly payments and any extra fees you enter, in Egyptian pounds.",
  "شركاء أوتو لينك": "Auto Link partners",
  "البنوك": "Banks",
  "بنك قناة السويس": "Suez Canal Bank",
  "البنك الزراعي المصري": "Agricultural Bank of Egypt",
  "شركات التمويل": "Finance companies",
  "كونتكت للتمويل": "Contact Finance",
  "إحنا أوتو لينك": "About Auto Link",
  "أسئلة بنسمعها كتير": "Frequently asked questions",
  "أبدأ منين لو لسه محددتش موديل؟": "Where do I start if I haven’t chosen a model?",
  "قولنا بتستخدم العربية في إيه، محتاج كام كرسي وميزانيتك في حدود كام. هنساعدك تقارن بين الاختيارات المناسبة ليك.": "Tell us how you’ll use the car, how many seats you need and what you plan to spend. We’ll help you compare suitable options.",
  "ساعدني أختار": "Help me choose",
  "ينفع أشتري مستعمل بالتقسيط؟": "Can I finance a used car?",
  "أيوه، بنراجع معاك الاختيارات المتاحة للعربية اللي حددتها حسب شروط البنك أو شركة التمويل. ابعتلنا الموديل وسنة الصنع والمقدم اللي يناسبك.": "Yes. We’ll check the available options for your car against the lender’s requirements. Send us the model, year and your preferred down payment.",
  "راجع اختيارات التقسيط": "Explore financing",
  "مين بيجهّز ورق التقسيط؟": "Who prepares the financing paperwork?",
  "قولنا إيه المتاح معاك من أوراق. فريقنا بيشوف أنهي جهات تمويل تناسب حالتك، ويوضّح لك المطلوب ويكمّل معاك الإجراءات لحد الاستلام.": "Tell us which documents you have. Our team will identify suitable lenders, explain what else you need and help with the paperwork through delivery.",
  "إيه اللي هتحتاجوه لو هبيع عربيتي؟": "What do I need to sell my car?",
  "ابدأ بالماركة والموديل وسنة الصنع وقراءة العدّاد والسعر المطلوب. تقدر تبعت صور العربية في محادثة واتساب بعد فتحها.": "Start with the make, model, year, mileage and asking price. You can add photos after opening the WhatsApp conversation.",
  "اعرض عربيتك": "Sell your car",
  "بيع وشراء وتقسيط السيارات": "Car sales, purchases and financing",
  "المقر الرئيسي": "Head office",
  "طنطا – الاستاد، بجوار البنك الأهلي": "El Estad, Tanta, next to the National Bank of Egypt",
  "ابحث عن العنوان على الخريطة": "Find the address on the map",
  "كلّمنا": "Contact us",
  "فيسبوك": "Facebook",
  "إنستجرام": "Instagram",
  "سياسة الخصوصية": "Privacy policy",
  "المقدم": "Down payment",
  "القسط الشهري": "Monthly payment",
  "عدد الشهور": "Months",
  "مصاريف إضافية": "Additional fees",
  "اكتب تفاصيل العرض عشان تعرف الإجمالي.": "Enter your offer to see the total.",
  "أوتو لينك، الرئيسية": "Auto Link home",
  "التصفح الرئيسي": "Main navigation",
  "الوضع الداكن": "Dark mode",
  "القائمة": "Menu",
  "الشاشة الرئيسية لتطبيق أوتو لينك، فيها البحث والشراء والبيع وطلب عربية والتمويل": "Auto Link home screen with search, buying, selling, car requests and financing",
  "تصوّر لمعرض سيارات زيرو ومستعملة": "Illustration of a showroom with new and used cars",
  "إغلاق": "Close",
  "جنيه": "EGP",
  "شهر": "Months",
  " جنيه": " EGP",
  "العرض الأول": "Offer 1",
  "العرض التاني": "Offer 2",
  "اكتب المقدم والقسط وعدد الشهور. لو مفيش مقدم، اكتب 0.": "Enter the down payment, monthly payment and number of months. Enter 0 for no down payment.",
  "اكتب أرقام صحيحة، والقسط والمدة لازم يكونوا أكبر من صفر.": "Use whole numbers. The monthly payment and number of months must be greater than zero.",
  "إجمالي المدفوعات  ": "Total cost · ",
  "إجمالي العرضين متساوي.": "Both offers cost the same.",
  "إجمالي العرض ": "Offer ",
  "الأول": "1",
  "التاني": "2",
  " أقل بـ ": " costs less by ",
  "عايز أشتري عربية": "Buy a car",
  "اعرض عربيتك للبيع": "Sell your car",
  "اكتب بيانات عربيتك. تقدر تضيف صورها بعد ما تفتح واتساب.": "Enter your car’s details. You can add photos in WhatsApp.",
  "عايز أعرض عربيتي للبيع.": "I’d like to sell my car.",
  "خلّينا نساعدك تختار": "Find the right car",
  "قولنا بتتحرك فين ومع مين، وهنرشّح لك فئات قريبة من احتياجاتك.": "Tell us how you’ll use the car and who rides with you. We’ll suggest suitable options.",
  "محتاج مساعدة في اختيار عربية.": "I’d like help choosing a car.",
  "اسأل عن التقسيط": "Explore financing",
  "عايز أعرف أفضل عرض تقسيط متاح يناسب ورقي وميزانيتي.": "Please help me find the best available financing offer for my documents and budget.",
  "خليك من أوّل الناس": "Get notified at launch",
  "اطلب من فريق أوتو لينك يبلّغك على واتساب لما التطبيق ينزل.": "Ask the Auto Link team to message you on WhatsApp when the app launches.",
  "مهتم بتطبيق أوتو لينك. ياريت تبلغوني هنا على واتساب وقت الإطلاق.": "Please notify me on WhatsApp when the Auto Link app launches.",
  "<p>حاسبة التقسيط بتشتغل في متصفحك. الموقع بيحفظ اختيار اللغة والمظهر على جهازك بس، ومش بيخزّن أرقام العروض أو بيانات النماذج على خادم.</p><p>لما تضغط على فتح واتساب، نص الرسالة بينتقل لواتساب. إنت اللي بتختار تبعته لفريق أوتو لينك أو تقفل المحادثة. طلب التنبيه بيتابعُه الفريق من خلال الرسائل.</p><p>ما تبعتش أرقام بطاقات أو صور مستندات شخصية في نموذج الاستفسار. لو عايز تلغي طلب التنبيه، كلّمنا على <bdi>01155561554</bdi>.</p>": "<p>The calculator runs in your browser. Your device remembers the language and theme you choose. The site does not store your quotes or inquiry details on a server.</p><p>Opening WhatsApp passes your draft to WhatsApp. You decide whether to send it to Auto Link. Our team handles launch notifications through these messages.</p><p>Leave out personal document images and ID or card numbers. To cancel a notification request, call <bdi>01155561554</bdi>.</p>",
  "<img alt=\"الشاشة الرئيسية لتطبيق أوتو لينك\" src=\"app-home.webp\" width=\"789\" height=\"1536\" class=\"appShot\">": "<img alt=\"Auto Link app home screen\" src=\"app-home.webp\" width=\"789\" height=\"1536\" class=\"appShot\">",
  "</p><div class=\"grid\"></div><button class=\"btn\" type=\"submit\">راجع الرسالة</button>": "</p><div class=\"grid\"></div><button class=\"btn\" type=\"submit\">Review message</button>",
  "بطاقة رقم قومي": "National ID card",
  "مفردات مرتب": "Salary statement",
  "كشف حساب بنكي": "Bank statement",
  "سجل تجاري": "Commercial registration",
  "بطاقة ضريبية": "Tax card",
  "إيصال مرافق": "Utility bill",
  "لسه مش عارف أبدأ بإيه": "I’m not sure which documents I need",
  "الماركة والموديل": "Make and model",
  "مثلاً تويوتا كورولا": "e.g. Toyota Corolla",
  "سنة الصنع": "Model year",
  "مثلاً 2022": "e.g. 2022",
  "العدّاد بالكيلومتر": "Mileage in km",
  "اختياري": "Optional",
  "السعر المطلوب بالجنيه": "Asking price in EGP",
  "حالة العربية": "Condition",
  "مثلاً فابريكا، صيانة منتظمة": "e.g. Original paint, regular servicing",
  "زيرو": "New",
  "مستعملة": "Used",
  "مفتوح للاتنين": "Either",
  "الاستخدام": "Main use",
  "مشاوير يومية": "Daily trips",
  "سفر كتير": "Long journeys",
  "مشاوير العيلة": "Family trips",
  "شغل": "Work",
  "عدد الركاب": "Passengers",
  "من 1 لـ 4": "1 to 4",
  "5 ركاب": "5 passengers",
  "6 ركاب أو أكتر": "6 or more",
  "الفئة": "Body type",
  "لسه محددتش": "Undecided",
  "فئة تانية": "Other",
  "طريقة الشراء": "Payment",
  "كاش": "Cash",
  "تقسيط": "Installments",
  "عايز أقارن الاتنين": "Compare both",
  "الميزانية بالجنيه": "Budget in EGP",
  "المقدم بالجنيه": "Down payment in EGP",
  "جنيه، اختياري": "EGP, optional",
  "الأوراق المتاحة": "Available documents",
  "أوراق تانية": "Other documents",
  "نوع الورق فقط، من غير بيانات شخصية": "Document types only",
  "<label>رسالتك لأوتو لينك<textarea maxlength=\"750\" dir=\"rtl\"></textarea></label><p class=\"caption\">المحادثة هتفتح على رقم <bdi>01155561554</bdi>. اضغط إرسال في واتساب عشان طلبك يوصل للفريق.</p><a class=\"btn\" target=\"_blank\" rel=\"noopener noreferrer\"><svg><use href=\"#wa\"/></svg>افتح واتساب</a><button class=\"alt plain\">عدّل الاختيارات</button>": "<label>Your message to Auto Link<textarea maxlength=\"750\" dir=\"ltr\"></textarea></label><p class=\"caption\">This will open a chat with <bdi>01155561554</bdi>. Tap Send in WhatsApp to share your request.</p><a class=\"btn\" target=\"_blank\" rel=\"noopener noreferrer\"><svg><use href=\"#wa\"/></svg>Open WhatsApp</a><button class=\"alt plain\">Edit details</button>",
  "أهلاً أوتو لينك، ": "Hi Auto Link, ",
  "، ": ", ",
  "محتاج مساعدة في تحديد الورق المطلوب.": "I need help identifying the required documents.",
  "راجع سنة الصنع.": "Check the model year.",
  "اكتب الماركة والموديل.": "Enter the make and model.",
  "اكتب رقم صحيح من غير كسور.": "Enter a whole number.",
  "اكتب قيمة أكبر من صفر.": "Enter an amount greater than zero.",
  "أوتو لينك وسيط بينك وبين المعارض والبنوك وشركات التمويل في مصر. بندوّر لك على العربية اللي مش لاقيها، ولو لقيتها بنفسك بنساعدك تقسّطها.": "Auto Link connects you with dealers and lenders across Egypt. We help you track down a specific car or arrange financing for one you’ve already found.",
  "بندوّر لك عليها مع تجار ومعارض في كل مصر": "We search our dealer network across Egypt for you",
  "حتى لو لقيت العربية بنفسك، بنوصّلك بجهة التمويل المناسبة": "Already found your car? We’ll help you find a lender.",
  "أوتو لينك وسيط بينك وبين معارض السيارات والبنوك وشركات التمويل في كل مصر.": "Auto Link connects you with car dealers, banks and finance companies across Egypt.",
  "عربية في بالك ومش لاقيها؟": "Can’t find the car you want?",
  "قولنا الموديل والمواصفات اللي بتدوّر عليها. بنسأل شركاءنا من التجار والمعارض في كل المحافظات، ولما نلاقي طلبك بنوصّلك بالمعرض.": "Tell us the model and features you want. We’ll search our network across Egypt and connect you with a dealer who has a match.",
  "اطلب عربية بمواصفاتك": "Request a specific car",
  "لقيت العربية وعايز تقسّطها؟": "Found a car and need financing?",
  "حتى لو لقيتها في معرض خارج شبكتنا، قولنا مكانها وسعرها. بنتوسّط بينك وبين البنك أو شركة التمويل اللي شروطها تناسب ورقك وميزانيتك.": "Even if the dealer is outside our network, tell us where you found the car and its price. We’ll work with banks and finance companies to find terms that fit your documents and budget.",
  "اسأل عن تقسيط العربية دي": "Explore financing for this car",
  "دورنا الوساطة في بيع وشراء وتقسيط العربيات. بنوصّلك بالمعرض اللي عنده طلبك، ولو بتبيع بنوصّلك بمشتري. ولو اخترت عربية بنفسك، نقدر نتابع معاك إجراءات التقسيط مع البنك أو شركة التمويل.": "Auto Link is a car buying, selling and financing intermediary. We connect buyers with dealers and sellers with buyers. If you’ve already chosen a car, we can help you arrange financing with a bank or finance company.",
  "قولنا معاك إيه من ورق": "What documents do you have?",
  "سواء لقيت العربية بنفسك أو عن طريقنا، بنراجع الورق المتاح معاك حسب شروط كل بنك وشركة تمويل. بنقارن المقدم والقسط والتكلفة الإجمالية ونرشّح لك أفضل عرض متاح يناسبك.": "Whether you found the car yourself or through us, we check which lenders accept the documents you have. We compare down payments, monthly payments and total costs to recommend the best available offer for your budget.",
  "اكتب المواصفات اللي تهمّك، وهنسأل التجار والمعارض اللي بنتعامل معاهم في كل مصر عن طلبك.": "Tell us what matters to you. We’ll check availability with our partner dealers across Egypt.",
  "ياريت تدوّروا لي على العربية دي عند التجار والمعارض اللي بتتعاملوا معاهم.": "Please check your dealer network for a car that matches my request.",
  "هنراجع طلبك مع شروط البنوك وشركات التمويل ونرشّح لك العرض الأنسب. اختار نوع الورق بس، من غير أرقام شخصية أو صور مستندات.": "We’ll check your request against lenders’ requirements and recommend a suitable offer. Select document types only. Don’t include personal numbers or document images.",
  "المواصفات المطلوبة": "Preferred specifications",
  "مثلاً موديل 2024، أعلى فئة، لون أبيض": "e.g. 2024, top trim, white",
  "لقيت العربية؟": "Have you found a car?",
  "لسه بدوّر": "Still looking",
  "أيوه، لقيتها بنفسي": "Yes, I found one myself",
  "اسم المعرض أو مكان العربية": "Dealer or car location",
  "مثلاً اسم المعرض والمدينة": "e.g. dealer name and city",
  "سعر العربية بالجنيه": "Car price in EGP",
  "مش محدد": "Unspecified",
  "لقيت عربية وعايزكم تتوسطوا بيني وبين بنك أو شركة تمويل لتقسيطها حسب الورق اللي معايا.": "I’ve found a car. Please help me arrange financing through a bank or finance company based on my available documents."
};
function tr(key){
 return document.documentElement.lang==='en' ? (phrases[key]??key) : key;
}
function setupPreferences(){
 const root=document.documentElement, lang=document.getElementById('language'), theme=document.getElementById('theme');
 const bindings=[];
 const walker=document.createTreeWalker(document,NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){
   const n=walker.currentNode, raw=n.data, key=raw.trim();
   if(Object.hasOwn(phrases,key)&&!n.parentElement.closest('style,script,output')){
     bindings.push(()=>n.data=raw.replace(key,()=>tr(key)));
   }
 }
 for(const name of ['aria-label','placeholder','alt','content','data-body']){
   for(const el of document.querySelectorAll('['+name+']')){
     const key=el.getAttribute(name);
     if(Object.hasOwn(phrases,key))bindings.push(()=>el.setAttribute(name,tr(key)));
   }
 }
 function renderLanguage(){
   const en=root.lang==='en';
   root.dir=en?'ltr':'rtl';
   for(const update of bindings)update();
   lang.textContent=en?'عربي':'EN';
   lang.setAttribute('aria-label',en?'العربية':'English');
   lang.lang=en?'ar':'en';
   theme.title=theme.getAttribute('aria-label');
   compare();navState();
 }
 function renderTheme(){
   const dark=root.dataset.theme==='dark';
   theme.setAttribute('aria-pressed',String(dark));
   document.querySelector('.top img.logo').src=dark?'drive/logo.svg':'black.svg';
   document.querySelector('meta[name=theme-color]').content=dark?'#090e17':'#ffffff';
 }
 lang.onclick=()=>{
   const at=[...document.querySelectorAll('main section,#partners,footer')].filter(e=>e.getBoundingClientRect().top<innerHeight*.36).pop();
   const y=at?.getBoundingClientRect().top;
   root.lang=root.lang==='en'?'ar-EG':'en';
   renderLanguage();
   if(at)window.scrollBy({top:at.getBoundingClientRect().top-y,behavior:'instant'});
   try{localStorage.setItem('autolink:language',root.lang)}catch{}
 };
 theme.onclick=()=>{
   root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
   renderTheme();
   try{localStorage.setItem('autolink:mode',root.dataset.theme)}catch{}
 };
 renderLanguage();renderTheme();
}
