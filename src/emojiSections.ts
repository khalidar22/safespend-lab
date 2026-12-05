// Shared emoji list for the category/income icon pickers (moved out of
// ExpenseAndLeakageScreens.tsx unchanged so the new «دخل آخر» form can reuse it).
export const EMOJI_SECTIONS: { ar: string; en: string; items: [string, string][] }[] = [
  { ar: 'طعام وشراب', en: 'Food & Drink', items: [
    ['🍔','برجر burger'],['🍕','بيتزا pizza'],['☕','قهوة coffee'],['🍽️','مطعم restaurant'],
    ['🥗','سلطة صحي salad'],['🍗','دجاج chicken'],['🍞','خبز مخبز bread'],['🥤','مشروب drink'],
    ['🧃','عصير juice'],['🍰','حلا كيك cake'],['🍦','ايس كريم icecream'],['🥘','طبخ اكل meal'],
    ['🍚','رز rice'],['🛒','تموين بقالة groceries'],['🥕','خضار vegetables'],['🍎','فواكه fruit'],
    ['🥩','لحم meat'],['🧀','اجبان cheese'],['🍫','شوكولا chocolate'],['🫖','شاي tea'],
  ]},
  { ar: 'تسوق', en: 'Shopping', items: [
    ['🛍️','تسوق shopping'],['👕','ملابس clothes'],['👗','فستان dress'],['👟','حذاء رياضي shoes'],
    ['👞','حذاء shoes'],['👜','شنطة bag'],['💄','مكياج makeup'],['💍','مجوهرات jewelry'],
    ['🕶️','نظارة sunglasses'],['🧦','جوارب socks'],['🧢','قبعة cap'],['⌚','ساعة watch'],
    ['🎽','رياضي sportswear'],['🩳','شورت shorts'],
  ]},
  { ar: 'سكن ومرافق', en: 'Home & Utilities', items: [
    ['🏠','سكن منزل home'],['🏡','بيت فيلا house'],['🔑','ايجار مفتاح rent'],['💡','كهرباء electricity'],
    ['🚿','ماء استحمام water'],['🚰','مياه water'],['🔥','غاز gas'],['❄️','مكيف تبريد ac'],
    ['🛋️','اثاث furniture'],['🛏️','سرير bed'],['🪑','كرسي chair'],['🧹','تنظيف cleaning'],
    ['🧺','غسيل laundry'],['🔌','اجهزة appliances'],['🪣','ادوات tools'],
  ]},
  { ar: 'مواصلات', en: 'Transport', items: [
    ['🚗','سيارة car'],['⛽','بنزين وقود fuel'],['🚕','تاكسي taxi'],['🚌','باص bus'],
    ['🚇','قطار مترو metro'],['✈️','سفر طيران travel'],['🛵','دباب scooter'],['🚲','دراجة bike'],
    ['🅿️','مواقف parking'],['🛞','اطارات صيانة tires'],['🧳','سفر حقائب luggage'],['🚙','سيارة عائلية suv'],
  ]},
  { ar: 'صحة', en: 'Health', items: [
    ['🏥','مستشفى hospital'],['💊','دواء medicine'],['💉','تطعيم injection'],['🩺','طبيب doctor'],
    ['🦷','اسنان dentist'],['👓','نظارة طبية glasses'],['🩹','اسعافات firstaid'],['🧴','عناية care'],
    ['🧘','استرخاء wellness'],['🚑','طوارئ emergency'],
  ]},
  { ar: 'تعليم', en: 'Education', items: [
    ['🎓','تعليم جامعة education'],['📚','كتب books'],['✏️','قرطاسية stationery'],['🎒','مدرسة school'],
    ['🏫','مدرسة school'],['📝','دورات courses'],['🖍️','رسم اطفال drawing'],['📐','ادوات هندسية geometry'],
    ['🔬','مختبر lab'],['💻','حاسب computer'],
  ]},
  { ar: 'أسرة وأطفال', en: 'Family & Kids', items: [
    ['👶','طفل رضيع baby'],['🍼','حليب رضاعة milk'],['🧸','العاب toys'],['🚼','مواليد infant'],
    ['👨👩👧','عائلة family'],['🎠','ترفيه اطفال kids'],['🧷','حفاضات diapers'],['🪁','لعب play'],
    ['👧','بنت girl'],['👦','ولد boy'],
  ]},
  { ar: 'ترفيه', en: 'Entertainment', items: [
    ['🎬','سينما افلام cinema'],['🎮','العاب gaming'],['📺','اشتراكات tv'],['🎵','موسيقى music'],
    ['🎧','سماعات audio'],['🎤','غناء karaoke'],['🎪','فعاليات events'],['🎨','فنون art'],
    ['📱','تطبيقات apps'],['🎟️','تذاكر tickets'],['🎲','العاب games'],['📖','قراءة reading'],
  ]},
  { ar: 'رياضة', en: 'Fitness', items: [
    ['🏋️','نادي جيم gym'],['⚽','كرة قدم football'],['🏀','سلة basketball'],['🏊','سباحة swimming'],
    ['🚴','دراجة cycling'],['🏃','جري running'],['🥊','ملاكمة boxing'],['🎾','تنس tennis'],
    ['⛳','جولف golf'],['🧗','تسلق climbing'],
  ]},
  { ar: 'مناسبات وهدايا', en: 'Gifts & Occasions', items: [
    ['🎁','هدية gift'],['🎉','مناسبة احتفال celebration'],['💐','ورد flowers'],['🎂','عيد ميلاد birthday'],
    ['💒','زواج wedding'],['🕌','عيد مناسبة eid'],['🐑','ذبيحة عقيقة sacrifice'],['🍬','ضيافة sweets'],
    ['🎊','عزيمة party'],['💌','دعوة invitation'],
  ]},
  { ar: 'عمل وخدمات', en: 'Work & Services', items: [
    ['💼','عمل اعمال business'],['🏢','مكتب office'],['🖥️','معدات equipment'],['📊','تقارير reports'],
    ['🖨️','طباعة printing'],['📞','اتصالات calls'],['✂️','حلاقة barber'],['🔧','صيانة maintenance'],
    ['🪛','تصليح repair'],['👔','رسمي formal'],
  ]},
  { ar: 'مالية', en: 'Finance', items: [
    ['💰','ادخار savings'],['💳','بطاقة اقساط card'],['🏦','بنك رسوم bank'],['📈','استثمار investment'],
    ['🧾','فواتير bills'],['💵','نقد cash'],['🪙','عملات coins'],['🔒','طوارئ emergency'],
    ['📉','خسارة loss'],['🤝','قرض دين loan'],
  ]},
  { ar: 'حيوانات ونباتات', en: 'Pets & Plants', items: [
    ['🐱','قطط cat'],['🐶','كلاب dog'],['🐦','طيور birds'],['🐟','سمك fish'],
    ['🌱','نباتات plants'],['🌳','حديقة garden'],['🪴','زرع pot'],['🐫','ابل camel'],
    ['🐎','خيل horse'],['🐰','ارنب rabbit'],
  ]},
  { ar: 'أخرى', en: 'Other', items: [
    ['⚙️','اخرى عام other'],['📌','مهم important'],['⭐','مفضل favorite'],['🔖','علامة tag'],
    ['📎','متنوع misc'],['🗂️','تصنيف category'],['🧩','متفرقات various'],['🔵','عام general'],
    ['✳️','اخرى other'],['❓','غير محدد undefined'],
  ]},
];
