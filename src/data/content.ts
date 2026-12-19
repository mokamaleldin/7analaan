// ╔═══════════════════════════════════════════════════════════════════════════╗
// ║                                                                           ║
// ║   📝 ملف المحتوى الرئيسي - عدّل هنا فقط!                                   ║ 
// ║                                                                            ║
// ║   🎯 طريقة جديدة وسهلة: أضف المحتوى في بيانات الضيوف فقط!                  ║
// ║   ✨ سيتم توليد القوائم الرئيسية تلقائياً من بيانات الضيوف                  ║
// ║                                                                           ║
// ╚═══════════════════════════════════════════════════════════════════════════╝

import type { GuestInput, SocialLink } from './types/types';

// ═══════════════════════════════════════════════════════════════════════════
// 🎧 حلقات ساوند كلاود (الحلقات الصوتية)
// ═══════════════════════════════════════════════════════════════════════════
// أضف رابط الحلقة الصوتية الجديدة في أول القائمة
// ✨ الحلقات الثلاث الأولى تظهر في الصفحة الرئيسية
// ═══════════════════════════════════════════════════════════════════════════

export const soundcloudTracks = [
  'https://soundcloud.com/7analaan/elhamalawy?utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing',
  'https://soundcloud.com/7analaan/bassamsalah?utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing',
  'https://soundcloud.com/7analaan/khaledelhaddad3?utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing',
  'https://soundcloud.com/7analaan/hossamabdelkariem?utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing',
  'https://soundcloud.com/7analaan/saadkhalifa?utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing',
  'https://soundcloud.com/7analaan/moamenashraf?utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing',
  'https://soundcloud.com/7analaan/1a1?utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing',
  'https://soundcloud.com/7analaan/khaledhamdy?utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing',
  'https://soundcloud.com/7analaan/b4e0c51e-5f89-475e-8470-b1b1ec440be4',
  'https://soundcloud.com/7analaan/1f6728dc-28b0-4a7e-b913-04fe95f666b6',
  'https://soundcloud.com/7analaan/d0137357-e467-4789-9acc-a0c6b571e7bc',
  'https://soundcloud.com/7analaan/b9043ec4-92b9-4385-9f35-6999e4f96b6a',
  'https://soundcloud.com/7analaan/44260578-4da2-4956-a697-fe777bbf1c3d',
  'https://soundcloud.com/7analaan/8db0c564-b216-4f56-a901-81f523f53839',
  'https://soundcloud.com/7analaan/ammarfayed',
  'https://soundcloud.com/7analaan/khaledelhaddad',
];
// ═══════════════════════════════════════════════════════════════════════════
// 👤 بيانات الضيوف - المصدر الوحيد للمحتوى!
// ═══════════════════════════════════════════════════════════════════════════
// 🎯 لإضافة محتوى جديد:
//  أضف الحلقة في بيانات الضيف، والشورت في youtubeShortsInput مع معرّف الضيف
// ✨ ترتيب الضيوف هنا يحدد ترتيب صفحات الضيوف؛ ترتيب الشورتس تحدده youtubeShortsInput
// ⭐ أحدث الحلقات تظهر أولاً حسب ترتيب latestEpisodeContent أدناه
// 🔒 لكل ضيف id ثابت: لا تغيّره عند إعادة الترتيب، واختر رقماً جديداً للضيف الجديد.
//
// 📁 ضع صورة الضيف في مجلد public/guests/
// 🔗 المنصات المتاحة: youtube, instagram, twitter, facebook, tiktok, soundcloud
// ═══════════════════════════════════════════════════════════════════════════

// بيانات أحدث الحلقات، مرتبة من الأحدث إلى الأقدم.
// تُستخدم الروابط نفسها في ملفات الضيوف، والعناوين والأوصاف في بطاقات الحلقات.
export const latestEpisodeContent = {
  youtube_tBziPEctdN4: {
    youtubeUrl: 'https://youtu.be/tBziPEctdN4',
    title: 'من يملك قرار التغيير في مصر ؟ الشعب أم الجيش؟',
    description: 'اللقاء الثاني مع د. محمد عفان عن مستقبل الحكم في مصر، ودور المؤسسة العسكرية في الحياة السياسية، وفرص الانتقال إلى الحكم المدني.',
  },
  manarMahmoud: {
    youtubeUrl: 'https://youtu.be/HcvjB7kFjg8', // نُشرت في 2026-11-23
    title: 'أسئلة تخجل البنات من طرحها.. عن الأهل والحب والحجاب',
    description: 'حوار مع الأستاذة منار محمود عن حدود طاعة الوالدين واستقلال الفتيات، والتمييز بين الدين والعادات، وأسئلة الحب والحجاب والخصوصية والثقة بالنفس.',
  },
  mohamedHeshamRagheb: {
    youtubeUrl: 'https://youtu.be/USVfI3H-rFQ', // نُشرت في 2026-11-04
    title: 'الموالد في مصر.. تدين شعبي أم مشروع ترعاه الدولة؟ | د. محمد هشام راغب',
    description: 'حوار عن الموالد والأضرحة في مصر، والعلاقة بين الدولة والتصوف، ودور المؤسسات الدينية والعلماء في تشكيل الوعي الديني.',
  },
  ahmedMahmoud: {
    youtubeUrl: 'https://youtu.be/Wx4JM5ABMMk',
    title: 'أسماء الله الحسنى وأثرها في تربية الأبناء | د. أحمد محمود',
    description: 'حوار عن أسماء الله الحسنى وأثر فهم معانيها في تربية الأبناء وبناء شخصياتهم.',
  },
  hatemAbdelAzim: {
    youtubeUrl: 'https://youtu.be/bzEBexA8guk',
    title: 'القرآن بوصلة لفهم الواقع | د. حاتم عبد العظيم',
    description: 'حوار مع أستاذ الشريعة الإسلامية عن القرآن باعتباره بوصلة لفهم الواقع وبناء الوعي.',
  },
  ahmedZekrAllah: {
    youtubeUrl: 'https://youtu.be/0uHJ596VF30',
    title: '70 مليون مصري تحت خط الفقر! | د. أحمد ذكر الله',
    description: 'حوار مع الأكاديمي والمتخصص في السياسات الاقتصادية عن الاقتصاد المصري وأثر السياسات الاقتصادية على حياة المواطنين.',
  },
};

// 📱 شورتس القناة مرتبة من الأحدث إلى الأقدم (تمت المراجعة في 2026-12-15).
// guestIds تستخدم معرّفات الضيوف الثابتة أدناه. يمكن للمقطع المشترك أن يرتبط بأكثر من ضيف.
// القائمة الفارغة تعني إعلاناً عاماً للقناة يظهر في الرئيسية فقط.
export const youtubeShortsInput: { videoId: string; guestIds: number[] }[] = [
  { videoId: 'fLv0EvBTr1s', guestIds: [15] }, // هل يقبل الجيش برئيس مدني لمصر؟
  { videoId: '5qA1PCEWNDA', guestIds: [15] }, // هل يرحل السيسي بالفعل في 2030؟
  { videoId: '1G9j7LubErc', guestIds: [15] }, // انتظرونا مع الدكتور #محمد_عفان في #بودكاست_حان_الآن
  { videoId: 'jZSnr0RmPtU', guestIds: [24] }, // ليه بنخاف على البنت أكتر من الولد؟
  { videoId: 'sPHn3xHWvxk', guestIds: [24] }, // هل يجب أن تغيري جسمك لتواكبي الموضة؟
  { videoId: '3JokXKgwu9E', guestIds: [24] }, // لماذا تخاف ابنتك من الاعتراف بأخطائها أمامك؟
  { videoId: 'nIGGM3UMiKs', guestIds: [24] }, // هل تحتاج المرأة المسلمة إلى النسوية؟
  { videoId: '-kcErLZDDK4', guestIds: [24] }, // بنتك بقت تقفل باب أوضتها؟ اسمعي الكلام ده!
  { videoId: 'S34buv4U5Gk', guestIds: [24] }, // عندما تقع البنت في الحب.. كيف تتصرف؟
  { videoId: 'CHoZS93etuQ', guestIds: [24] }, // انتظرونا مع الأستاذة #منار_محمود المستشارة التربوية في #بودكاست_حان_الآن
  { videoId: 'kmZVXwQBvDQ', guestIds: [23] }, // مطرب مشهور يسأل: هل الخمر حلال بعد الإفطار؟!
  { videoId: 'Ayk6-Ip9J-w', guestIds: [23] }, // هل الدعوة السلفية تمثل كل السلفيين في مصر؟
  { videoId: 'vvgEDOrUZRc', guestIds: [23] }, // هل خرجت بعض الموالد عن إطارها الديني؟
  { videoId: '_fxmJTxozHA', guestIds: [23] }, // هل تنشر الفضائح دون أن تدري؟ الخوارزميات تستفيد!
  { videoId: 'jx0OLhalplU', guestIds: [23] }, // د. محمد هشام راغب: مناهج الأزهر الشريف أكثر من رائعة وأفضل من سابقتها
  { videoId: '9nZO0fXOw2o', guestIds: [23] }, // انتظرونا مع د. محمد هشام راغب المفكر والداعية الإسلامي في بودكاست حان الآن
  { videoId: 'qnhtLp43aEQ', guestIds: [21] }, // الكلمات الخالدة لسعد بن معاذ التي أشرق بها وجه النبي
  { videoId: 'hAsYXO1Fs7s', guestIds: [6] }, // أول نصيحة من سيدنا لقمان لابنه وهو يعلمه؟
  { videoId: 'rzMn3nNlc6Q', guestIds: [6] }, // ابنك ليس صديقك!
  { videoId: '5bGzVOTymWE', guestIds: [6] }, // ما معنى "من أحصاها دخل الجنة"؟
  { videoId: 'g-3uAAwvW3c', guestIds: [6] }, // مراقبة الأبناء طوال اليوم.. هل تمنع الخطأ؟
  { videoId: 'apTJjg_REmQ', guestIds: [6] }, // هل دمرت التربية الحديثة شخصية الأبناء؟
  { videoId: 'dp8XCiaKJ1E', guestIds: [6] }, // هل مديرك يملك مستقبلك ورزقك؟
  { videoId: 'b6XPbEqrutk', guestIds: [6] }, // الله خالق لا مخلوق.. كيف نشرح الفرق للأطفال؟
  { videoId: 'RrtnAyBkEaE', guestIds: [6] }, // رحيم وشديد العقاب!
  { videoId: '2tpAMdkyVic', guestIds: [6] }, // انتظرونا مع د. أحمد محمود في بودكاست #حان_الآن
  { videoId: '7q1IlYKsNSA', guestIds: [21] }, // أعظم متع الدنيا!
  { videoId: '57J8lkfvwls', guestIds: [21] }, // لماذا لم تتغير حروف هذا الكتاب رغم مرور تلك القرون؟
  { videoId: '7cjf6nvUlJc', guestIds: [21] }, // قصة الصحابي الذي أبكى سيدنا عمر بن الخطاب كلما رأى ظهره
  { videoId: 'n5QK-s7pDwk', guestIds: [21] }, // لماذا لا نمل من قراءة سورة الفاتحة يوميا؟
  { videoId: 'RuvYj4t0RKM', guestIds: [21] }, // لماذا لا يحسم الله الصراع مع الظالمين في لحظة؟
  { videoId: 'X1tCiFrJ1jo', guestIds: [22] }, // لماذا نجحت المغرب في صناعة السيارات وفشلت مصر؟
  { videoId: 'lRaaKi1RUOQ', guestIds: [22] }, // فضيحة الـ 100 مليار جنيه.. مين نهب مبادرة دعم الشباب؟
  { videoId: 'DIGCoBDm92E', guestIds: [22] }, // حوالي 12 ألف مصنع مغلق من عهد مبارك.. إيه اللي حصل لهم؟!
  { videoId: 'jUUCRpzllvc', guestIds: [22] }, // لماذا تتأثر مصر بالأزمات أكثر من أصحاب الأزمة أنفسهم؟
  { videoId: 'aVK6jqblf5Q', guestIds: [22] }, // لماذا لا تحل القروض مشاكل مصر الاقتصادية؟
  { videoId: 'yIS6T3oNrNw', guestIds: [5] }, // كواليس دورات الأمن القومي للموظفين والأئمة في الكليات العسكرية
  { videoId: '_3Xa91Qbf6k', guestIds: [22] }, // انتظرونا مع د. أحمد ذكر الله الأكاديمي المتخصص في السياسات الإقتصادية في بودكاست #حان_الآن
  { videoId: 'hir-9zKdPcU', guestIds: [1] }, // الخدعة التسويقية خلف اسم نظام الطيبات!
  { videoId: '279zXTwaqcg', guestIds: [1] }, // ليه الصيام المتقطع بينجح؟
  { videoId: 'fS0fvfQj0wM', guestIds: [1] }, // هل الرجيم ممكن يسبب اكتئاب؟
  { videoId: '4DxvtAXPQMo', guestIds: [1] }, // كتاب من عام 1986 تنبأ بفيروس كورونا!
  { videoId: '9SsBYW3iK88', guestIds: [1] }, // هل قص المعدة يعالج السكري فوراً؟!
  { videoId: 'frwzLipVxBI', guestIds: [1] }, // هل العالم يواجه مؤامرة حقيقية الآن؟
  { videoId: 'yO9Wxqxy8yg', guestIds: [1] }, // هل البيض هو أنقى أنواع البروتين؟
  { videoId: 'J_6mIE4_QBk', guestIds: [1] }, // Why does the Tayyibat diet forbid white chicken?
  { videoId: 'hoWEZYIr_gA', guestIds: [2] }, // Souleymane Saleh: Security Agencies Are the Ones Ruling Universities
  { videoId: 'xK9M-_R8ND4', guestIds: [2] }, // الخطر الحقيقي على مستقبل مصر مش اللي في بالك
  { videoId: 'GNStyEnntWE', guestIds: [2] }, // الموهبة لوحدها مش كفاية في مصر.. محتاج فيتامين واو
  { videoId: 'XWxTAg5u7JM', guestIds: [2] }, // أستاذ جامعي لم يطلب الحرية.. طلب كفنا
  { videoId: 'yrfNkDW8ZgM', guestIds: [2] }, // الذكاء الاصطناعي الذي يبهرك اليوم.. هل سيصبح من مخلفات الماضي!
  { videoId: 'cETAtD4kpug', guestIds: [2] }, // سر المعجزة اليابانية والألمانية للنهضة بعد الدمار!
  { videoId: 'jIke_3RMu20', guestIds: [2] }, // انتظرونا مع د. سليمان صالح "أستاذ الصحافة والإعلام الدولي" في بودكاست #حان_الآن
  { videoId: 'bFAe2QfitG0', guestIds: [3] }, // ليه الناس في الغرب بطلت تتجوز؟
  { videoId: '3kGl3LtbiDE', guestIds: [3] }, // مفيش حياة زوجية من غير تعب... بس إيه اللي يصبرنا؟!
  { videoId: 'H12eVQrQ-u4', guestIds: [3] }, // يهودي يعلم المسلمين دينهم!#حان_الآن #خالد_حمدي
  { videoId: 'Dv3FDPXvmEw', guestIds: [3] }, // مش هتصدقوا بس.. اختلافكم ممكن ينقذ الجواز
  { videoId: '_Ebu4BKyY0E', guestIds: [3] }, // كيف تختار زوجا لابنتك؟
  { videoId: 'Si_bpZ6ShsY', guestIds: [3] }, // القاعدة الذهبية لنجاح أي بيت مسلم!
  { videoId: 'zE3jqBuvy8g', guestIds: [3] }, // كيف يسرق الشيطان سعادتنا بالتركيز على المفقود؟
  { videoId: 'LeQyz2t_r0I', guestIds: [3] }, // كيف تؤسس ميثاق الرضا من فترة الخطوبة؟
  { videoId: 'MkYp06xe6Zg', guestIds: [4] }, // كيف استمرت الفيفا رغم الحروب العالمية والباردة؟
  { videoId: 'ciNa5YT3uGk', guestIds: [4] }, // سر استحداث جائزة سلام خاصة لدونالد ترامب!
  { videoId: 'CIp1djco8KA', guestIds: [4] }, // مونديال الأرجنتين.. أبشع صور استغلال الكرة لتغطية جرائم الديكتاتورية
  { videoId: 'AyuUg1SQK_U', guestIds: [4] }, // كيف تتحول المدرجات من تشجيع الكرة إلى ثورة على النظام؟!
  { videoId: 'Rdz1RdORqu4', guestIds: [4] }, // هل الكورة أفيون الشعوب؟
  { videoId: 'RYAG_TRPcVI', guestIds: [4] }, // هل تعلم أن كرة القدم بدأت من الصراعات
  { videoId: '7qm9-otht6Q', guestIds: [4] }, // كيف استغل مبارك الكرة سياسيا؟
  { videoId: 'GhYj2hDTX3E', guestIds: [4] }, // سر حصانة أمير القلوب.. من يقترب من أبوتريكة يخسر!
  { videoId: 'BuBlhne0Woc', guestIds: [4] }, // مقارنة صادمة بين راتب المدرب الوطني حسام حسن والأجنبي روي فيتوريا
  { videoId: 'HSawsXTFjr8', guestIds: [4] }, // ليه أبوتريكة هو أهم لاعب في التاريخ؟
  { videoId: '_VoKxrSvbW8', guestIds: [4] }, // السر الذي عجز عنه مدربو أوروبا ونجح فيه حسام حسن
  { videoId: 'Qi_wPuBtTu4', guestIds: [4] }, // كيف عالج حسام حسن شروخات المنتخب والجماهير؟
  { videoId: '1wW07qxWg7E', guestIds: [4] }, // انتظرونا مع حذيفة حمزة الصحفي الرياضي
  { videoId: 'tYtNieKjb_Y', guestIds: [5] }, // كيف تتغير توجهات الأجهزة الأمنية بتغير الحاكم؟
  { videoId: 'PhTt_QiKWcY', guestIds: [5] }, // من الزراعة للتعليم.. كيف تدار الملفات المدنية بعقلية عسكرية؟
  { videoId: '1hS0sF4c6-E', guestIds: [5] }, // هل هناك فعلاً "دولة مصرية" منفصلة عن "النظام"؟
  { videoId: '49CyXMKMJKo', guestIds: [5] }, // هل الدولة المصرية الحالية امتداد مباشر للحضارة القديمة؟ أم كيان حديث عمره 200 سنة؟
  { videoId: 'ZSK-AA06Pwo', guestIds: [5] }, // كواليس دورات الأمن القومي للموظفين والأئمة في الكليات العسكرية
  { videoId: 'Dxxw9rWLF5M', guestIds: [5] }, // هل كانت حركة 23 يوليو 1952 ثورة أم انقلابًا؟
  { videoId: 'TtFZCUqAaCc', guestIds: [5] }, // هل مصر هي النظام أم المواطن؟
  { videoId: 'QiJ8-CPTYlM', guestIds: [5] }, // هل كان مؤسس الدولة المصرية الحديثة يحتقر الشعب؟
  { videoId: 'nV-cfoeDR2g', guestIds: [6] }, // أكبر وهم في التربية!
  { videoId: 'elgTgo-MNvE', guestIds: [6] }, // كيف تربي ابنا يتحمل المسؤولية؟ تعرف على السر من والدة الزبير بن العوام
  { videoId: 'p8LYlRz_HLI', guestIds: [6] }, // سر ارتباط المسلم الجديد بالإسلام
  { videoId: 'cQ1SiPja0kw', guestIds: [6] }, // الفرق بين عبادة الملائكة وعبادة الإنسان
  { videoId: 'PGCgqNHWx1I', guestIds: [6] }, // تعرف على خطورة الخطأ في العقيدة عند الأطفال
  { videoId: 'd7HaUhzZhOw', guestIds: [6] }, // كيف تتعامل مع الأسئلة الوجودية الصادمة لأطفالك؟
  { videoId: 'pIT9wUbqjFs', guestIds: [7] }, // كيف تحولت Airbnb من فكرة بسيطة إلى إمبراطورية؟
  { videoId: 'mvX1j4tYWNU', guestIds: [6] }, // انتظرونا مع د. أحمد محمود الأستاذ بكلية اللغة العربية والتفسير بـ "سيدني - أستراليا"
  { videoId: 'S2MTloj9Z2E', guestIds: [7] }, // لغز ارتفاع الأسعار وتكلفة الاستبدال
  { videoId: 'EpmtxJ4UWwg', guestIds: [7] }, // كيف تحفز ابنك على المذاكرة الأونلاين؟
  { videoId: 'OnbbybJ1uY4', guestIds: [7] }, // لماذا تفشل الشركات الناشئة؟
  { videoId: 'qPIYNA4E9JA', guestIds: [7] }, // هل الوظيفة استعباد للموظف حقاً؟
  { videoId: 'jwKdWwtgjsg', guestIds: [8] }, // الطيران المصري بين تعدد المصادر وتحديات الدمج
  { videoId: 'C7sCksIw1Oc', guestIds: [7] }, // انتظرونا مع رائد الأعمال الأستاذ سامي حسن في بودكاست حان الآن
  { videoId: 'ugOfxBU4Wq4', guestIds: [8] }, // كيف تساهم تكنولوجيا الألعاب في تطوير الحروب الحديثة؟
  { videoId: '0rN91pYDxGM', guestIds: [8] }, // لماذا تختلف أرقام ميزانية الدفاع بين القاهرة والرياض؟
  { videoId: 'x7GQEc90Ndw', guestIds: [8] }, // موهبة مصرية ضائعة.. قصة الشاب المصري ودرون تنظيف المباني
  { videoId: 'j39Zc2Conh4', guestIds: [8] }, // حقيقة امتلاك مصر لسلاح سري!
  { videoId: 'hq41Mp4s_qc', guestIds: [8] }, // ليه بنسيب مجال بيجيب فلوس ويبني بلد؟
  { videoId: 'lZ2xlJaNTh8', guestIds: [8] }, // انتظرونا مع المهندس مؤمن أشرف في بودكاست حان الآن
  { videoId: 'Kswjjdpf95I', guestIds: [10] }, // أعظم قاعدة في التربية محدش بيقولها!!
  { videoId: 'Rg0sn6n3r50', guestIds: [10] }, // هل تريد توفيقاً عجيباً في أولادك دون مجهود خرافي؟
  { videoId: '4m9-JzaqVmw', guestIds: [9] }, // د. سعد خليفة: الإنسان بلا قرآن… جسد بلا روح
  { videoId: 'DBbXwZ-LLGs', guestIds: [9] }, // كيف يصبح القرآن نورا لحياتك؟
  { videoId: 'fHD6Y5IGoAM', guestIds: [9] }, // هل يمكن فهم القرآن بدون تفسير؟
  { videoId: 'Zui9LijoSwU', guestIds: [9] }, // لماذا لا نشعر ببركة القرآن؟
  { videoId: 'wmrIcA4MQa8', guestIds: [9] }, // وقال الرسول يا رب إن قومي اتخذوا هذا القرآن مهجورا
  { videoId: 'YKg9qBNYKLs', guestIds: [9] }, // مفاتيح تدبر القرآن الكريم
  { videoId: 'YG8e--lB3vU', guestIds: [12] }, // هل يقع ترامب في فخ تهديداته؟
  { videoId: 'NV869rIcKH8', guestIds: [9] }, // لماذا كان الصحابة يتعلمون 10 آيات فقط؟
  { videoId: 'taO7dx6qIko', guestIds: [9] }, // صُحبة القرآن طريقك للتغيير والنجاح
  { videoId: 'FLVImR8kvwo', guestIds: [12] }, // سر الصواريخ التي لا تتنازل عنها إيران.. لماذا هي "الرئة"؟
  { videoId: 'NGZO-cKOHfQ', guestIds: [12] }, // كيف تهزم مسيرة رخيصة بآلاف الدولارات تكنولوجيا المليارات؟
  { videoId: 'tHfVQf1gW_I', guestIds: [12] }, // المفتاح بيد العرب: كيف يمكن لدول الخليج إيقاف هذه الحرب فوراً
  { videoId: 'Y2zu8OBLnnM', guestIds: [12] }, // الحقيقة التي يخفيها الإعلام: لماذا لا تخاف أمريكا من إيران؟
  { videoId: 'IlL7wvCpS20', guestIds: [20] }, // أهم قرار في حياتك.. هل فكرت فيه؟
  { videoId: 'TPtco1yKrio', guestIds: [20] }, // كارثة بدأت بجملة "قلبي ارتاح له"
  { videoId: 'cgjIBSCThSc', guestIds: [20] }, // القصة التي لم يتمالك الدكتور خالد نفسه وهو يحكيها
  { videoId: 'JKeYojEw930', guestIds: [20] }, // كيف تكون النسخة الأفضل من نفسك؟
  { videoId: 'P_hgaoPoLQ4', guestIds: [10] }, // احترس من فخ المثالية في التربية!
  { videoId: 'hOBM4382L9w', guestIds: [20, 10, 9] }, // بودكاست #حان_الآن في سلسلة حلقات خاصة جدا
  { videoId: 'ht_4zE2irto', guestIds: [12] }, // أخطر حاجة بتواجه مصر دلوقتي!
  { videoId: 'fKwJ-u63QG8', guestIds: [5] }, // كان في مصر.. قصة أول إضراب في التاريخ
  { videoId: '1WMGeaneluY', guestIds: [5] }, // إيه الفرق بين مصر وإيجيبت؟!
  { videoId: 'BJkX5279P9o', guestIds: [5] }, // انتظرونا مع الصحفي والباحث حسام الحملاوي في بودكاست حان الآن
  { videoId: '7uS3AfOKTAY', guestIds: [11] }, // حكاية السلطان والباذنجان.. هكذا يبرر مصطفى بكري
  { videoId: '8Jc3ftF-QIc', guestIds: [11] }, // د. أيمن نور: مبارك لم يكن رجل دولة ولكن ...
  { videoId: 'SV6F8x-GYxs', guestIds: [11] }, // صندوق بلا معنى.. لماذا غاب الشعب عن الانتخابات؟
  { videoId: 'K_Es8odQtRg', guestIds: [11] }, // انتظرونا مع الدكتور أيمن نور
  { videoId: 'YsTnha03RAk', guestIds: [3] }, // كيف أصبح الهاتف ينافس الخشوع وحلاوة الأنس بالله حتى داخل الصلاة؟
  { videoId: 'dHPi1WbImOE', guestIds: [3] }, // هل السوشيال ميديا سبب بعدنا عن ربنا؟
  { videoId: '1UX6L26GM_A', guestIds: [3] }, // هل سرق الدوبامين خشوعنا؟ كيف نجد الله في ضجيج العالم الرقمي؟
  { videoId: 'y7o3PCX4N50', guestIds: [12] }, // ليه مصر عندها دبابات 3 أضعاف اللي عند إسرائيل؟
  { videoId: 'MX-mLbIIuOY', guestIds: [12] }, // لماذا رفض مبارك تعمير سيناء؟
  { videoId: 'jlavR7u4P5U', guestIds: [12] }, // اللاعب الرئيسي في علاقة مصر بالفصائل… واللي ماسك المشهد كله
  { videoId: '-G-ng6k-lXo', guestIds: [20] }, // السر في قوله تعالى "ولكن الله ألف بينهم".. شاهد مع الدكتور خالد الحداد
  { videoId: 'sitzd_y6CmM', guestIds: [20] }, // السكوت.. كيف يدمر الحب والعلاقات؟!
  { videoId: 's5JqY5YhWQ0', guestIds: [13] }, // القابلية للاستهواء.. احترس من تأثير السوشيال ميديا على الأطفال والمراهقين
  { videoId: '17vrgc-x8pY', guestIds: [13] }, // ليه لازم الولد يعيط زي البنت؟
  { videoId: 'lU42PoP9pXQ', guestIds: [13] }, // هل فعلا المرأة “ناقصة عقل” والرجل “ناقص عاطفة”؟
  { videoId: 'Pw4_T6jMLL0', guestIds: [13] }, // ليه الأم تخجل من كلمة "ربة بيت"؟
  { videoId: 'ndfAQKm5c4k', guestIds: [13] }, // لماذا أصبح البيت بلا عاطفة؟ وكيف وصل اكتئاب الأطفال إلى 72%؟ وما الذي تريده النسوية
  { videoId: 'Hdjv2L1kdxo', guestIds: [13] }, // كيف استبدل النظام الرأسمالي القيم بالعوائد؟ قريبا مع الأستاذ محمد غباشي
  { videoId: 'vw_3SmRG3YY', guestIds: [14] }, // تعرف على تفاصيل مشروع الشرق الأوسط الجديد لخدمة إسرائيل
  { videoId: 'BfFO-PwxjcU', guestIds: [14] }, // يهود ضد الصهيونية! ✡️ الحقيقة اللي الإعلام مش عايزك تعرفها
  { videoId: 't0_W8HSsBnc', guestIds: [14] }, // الخطة الإسرائيلية لحماية دول الخليج!
  { videoId: 'ixi-F1Ydt94', guestIds: [14] }, // مين اللي بيحرك التاني! واشنطن ولا تل أبيب؟
  { videoId: 'AuUi1OmeHv0', guestIds: [14] }, // السينما من أول يوم كانت جزء من خطتهم فما علاقة هوليوود بالمشروع الصهيوني؟
  { videoId: 'y_S3XtPlB48', guestIds: [14] }, // ليه الإسرائيلي دلوقتي يشعر بالخزي والعار؟
  { videoId: '27iACJwT3ng', guestIds: [16] }, // لو نفسك تبقى قائد حقيقي.. ابعد عن الخطأ دا !
  { videoId: 'WF41b21dmlk', guestIds: [14] }, // هل بدأت نهاية إسرائيل؟انتظرونا مع الدكتور أحمد الجندي
  { videoId: '7qtgeOa_PnM', guestIds: [15] }, // ليه مصر هي الدولة العربية الأقوى دائما؟
  { videoId: 'fWqTFh2a-70', guestIds: [15] }, // سايكس بيكو تتهاوى.. من يرسم حدودنا اليوم؟
  { videoId: 'ybMfwiElDZU', guestIds: [15] }, // إذا كان الشعب المصري محصن ضد التطبيع.. من الذي اخترقته كامب ديفيد؟
  { videoId: '4ZE0Ar5r_Mk', guestIds: [15] }, // 7 أكتوبر.. النسخة الإسرائيلية من 11 سبتمبر؟ #حان_الآن #محمد_عفان
  { videoId: 'BVz_x_7NiCM', guestIds: [15] }, // من الطوفان إلى ضرب قطر.. إسرائيل تعيد رسم قواعد المنطقة!
  { videoId: 'mZur4KsP1X4', guestIds: [15] }, // كل اغتيال كان بداية جديدة.. إسرائيل تفشل والمقاومة لا تنتهي
  { videoId: 'mI0fMMa9PYk', guestIds: [15] }, // لماذا فلسطين هي سر قوة مصر؟
  { videoId: 'kO0rxiKzYWw', guestIds: [16] }, // من ماجستير حقوق لبياع سبح.. إزاي دا حصل؟
  { videoId: '4nqC1ouzyew', guestIds: [16] }, // سر القائد الناجح.. كيف علمنا الصحابة معنى القيادة من خلال الإتباع؟
  { videoId: 'MkEdeKfxXxU', guestIds: [16] }, // 3%انت تستخدم 3% فقط من قدراتك.. كيف تستغل الـ 97% الباقية؟
  { videoId: '5kSEGlWI9nU', guestIds: [16] }, // القائد الحقيقي يرى ما لا يراه غيره.. كيف تحولت بائعة ورد إلى قيادية؟
  { videoId: 'tzT9b8yNYVQ', guestIds: [16] }, // كلمة.. غيرت مسار الإمام أبوحنيفه من تاجر إلى أحد آئمة الفقه
  { videoId: 'pDebFSDyGtE', guestIds: [16] }, // من هنا يبدأ الانهيار.. كيف تسقط الأمم بخطوة واحدة؟!
  { videoId: 'texVRMlWNws', guestIds: [16] }, // انتظرونا مع الدكتور أحمد إبراهيم في بودكاست حان الآن
  { videoId: '2Z5qP_vJDno', guestIds: [16] }, // ليه الأب هو أول قائد في حياتنا؟!انتظرونا مع الدكتور أحمد إبراهيم في بودكاست حان الآن
  { videoId: 'Y72Zu3ieph0', guestIds: [20] }, // أصعب مهارة إنسانية في العلاقات.. هل جربتها من قبل؟
  { videoId: 'JOrCoGLAiuk', guestIds: [20] }, // من الضغط إلى الراحة.. مفاتيح حل العلاقات الضاغطة
  { videoId: 'F7obt044_P8', guestIds: [20] }, // إزاي زوجين يبقوا صحاب.. النصيحة الذهبية من الدكتور خالد الحداد
  { videoId: 'kvHoGD9CSjQ', guestIds: [20] }, // سر العلاقات السليمة.. تعرف على فن الانتقاد الإيجابي مع الدكتور
  { videoId: 'raaufIHamaM', guestIds: [20] }, // ليه نص شباب العالم جعانين.. ومش الأكل السبب؟
  { videoId: 'AV4dl9Qt1k0', guestIds: [20] }, // ليه علاقاتنا بتضغطنا؟ 😮 تعرف على أسرار العلاقات الناجحة مع د. خالد الحداد 🎙️
  { videoId: 'yKOAuNhbPMA', guestIds: [17] }, // إزاي الفقير يقدر يواجه الأزمة الاقتصادية؟ أفكار بسيطة مع الدكتور مصطفى شاهين
  { videoId: 'RYyqr3MYz5g', guestIds: [20] }, // عندنا مشكلة في الحوار.. نعمل إيه؟!
  { videoId: 'ofpzi7THDNM', guestIds: [17] }, // قبل أن تبدأ مشروعك.. شاهد أهم نصيحة من الخبير الاقتصادي د. مصطفى شاهين
  { videoId: 'WGaaj305p9I', guestIds: [17] }, // مش كل واحد معاه فلوس يروح يشتري شقة وخلاص! د. مصطفى شاهين بيشرحلك إمتى تشتري ذهب؟ وإمتى تشتري عقار؟
  { videoId: 'fNd31iBg-r4', guestIds: [17] }, // السؤال اللي بيحير أي حد: تشتري شقة ولا تسكن في إيجار؟
  { videoId: 'Le5PC00qXGE', guestIds: [17] }, // خطة إنقاذ مرتبك وأبسط شرح للاقتصاد المصري مع عامر المالكي و الدكتور مصطفى شاهين
  { videoId: 'tQgP4SVc4kw', guestIds: [17] }, // خطة إنقاذ مرتبك.. وإزاي تدير فلوسك صح؟
  { videoId: '15twQ0Ga4-A', guestIds: [18] }, // احترس.. الكل بقى بيشاركك في أبنائك وأنت السبب! #حان_الآن
  { videoId: 'm3Qa2XgArqI', guestIds: [17] }, // قريبا مع الخبير الاقتصادي د. مصطفى شاهين.. انتظرونا
  { videoId: 'NOuLQ87iv_w', guestIds: [18] }, // ماذا تعني علمنة الإسلام؟ وهل تفيد المجتمع المسلم؟
  { videoId: '86s-Yv0aNkI', guestIds: [18] }, // ارفع رأسك.. أنت تملك ما لا يملكه الغرب!
  { videoId: '-H8ZpbN65gI', guestIds: [18] }, // لحظة كسرت قلبي.. ابني رفض الإسلام! أعمل إيه؟! #حان_الآن #بودكاست
  { videoId: 'dwGL2Bq9TOE', guestIds: [18] }, // هل قهرت المرأة باسم الدين؟ #بودكاست_حان_الآن #طه_عامر
  { videoId: '3_RW-GOMSh4', guestIds: [18] }, // المسلم ممكن يتعب نفسيا في الدنيا؟! وإيه العلاج؟!
  { videoId: 'f67w1z4FGBA', guestIds: [18] }, // ماذا نفعل لو أردنا كعرب العودة مجددا لسيادة العالم؟!
  { videoId: '_lGa2Fz7K1s', guestIds: [18] }, // حصنك في زمن الذوبان.. الهوية الإسلامية تحت المجهر
  { videoId: 'yS9MAqmRGCU', guestIds: [19] }, // ليه مصطفى كامل كان شايف إن الطلاب هم الحل؟! #حان_الآن #بودكاست_حان_الآن #عمار_فايد #عامر_المالكي
  { videoId: 'AMl7IGkG-kM', guestIds: [19] }, // من 18 لـ21 .. كيف يتشكل الوعي ينهار؟! #بودكاست_حان_الآن #حان_الآن #عمار_فايد
  { videoId: 'q57Q4Byps7I', guestIds: [19] }, // كيف أصبح نشطاء الحركة الطلابية قادة ورموز للعمل السياسي؟! #حان_الآن #عمار_فايد
  { videoId: 'jE0Aqszz_Sw', guestIds: [19] }, // كيف نجح الطلاب في إجبار الاحتلال البريطاني على إعادة العمل بالدستور
  { videoId: 's_npj7DFPEs', guestIds: [19] }, // ليه مجتمع الطلبة هو الأكثر خطورة؟! #حان_الآن #بودكاست_حان_الآن #عمار_فايد #عامر_المالكي
  { videoId: 'qZU8SwS-ZlM', guestIds: [19] }, // ميزة في الجامعات المصرية مش موجودة في مكان تاني #حان_الآن #بودكاست_حان_الآن #عمار_فايد #عامر_المالكي
  { videoId: 'NXAB20vwUlI', guestIds: [19] }, // ليه مجتمع الطلبة أكثر نشاطا من غيره؟! #حان_الآن #بودكاست_حان_الآن #عمار_فايد #عامر_المالكي
  { videoId: 'jA2qFX-lCY4', guestIds: [19] }, // اللقاء الأول بين الطالب والسلطة.. إيه اللي يحصل في أول يوم جامعة؟
  { videoId: '7yfY2w98U84', guestIds: [19] }, // قصة الصراع الدائم بين الطلاب والسلطة..انتظرونا في #بودكاست #حان_الآن مع الدكتور #عمار_فايد
  { videoId: 'eve7QrTImYc', guestIds: [20] }, // عمرك سألت نفسك ليه ما لجأتش لطبيب نفسي قبل كده؟
  { videoId: '202m7wLaH70', guestIds: [20] }, // الحب من أول نظرة.. ممكن يغرقنا؟! #بودكاست #حان_الآن #خالد_الحدا
  { videoId: '40R0WGHEcq8', guestIds: [20] }, // هل القرب من ربنا ممكن يساعد في الخروج من الاكتئاب؟ #بودكاست #حان_الآن #خالد_الحداد
  { videoId: 'FG74i0NtcGw', guestIds: [20] }, // عنده 3 موظفين ومسمي نفسه "سي إي أو" #بودكاست #حان_الآن #خالد_الحداد
  { videoId: 'XnHW6RYhFmU', guestIds: [20] }, // إزاي نلاحظ علامات الاكتئاب عند اللي حوالينا؟ #بودكاست #حان_الآن #خالد_الحداد
  { videoId: 'g9TnoUSlT2I', guestIds: [20] }, // حتى لو قطة.. إياك تضرب أي أنثى!! #بودكاست #حان_الآن #خالد_الحداد
  { videoId: '1Z-fPoOSLAU', guestIds: [20] }, // احترس.. انت الفريسة! مع كل سكرول.. إزاي السوشيال ميديا بتبتلعك حتة حتة بسبب نفسيتك!
  { videoId: 'CrDcjsyXJ5Y', guestIds: [20] }, // هل ممكن البنت تتجوز عشان تهرب من البيت؟! #بودكاست #حان_الآن #خالد_الحداد
  { videoId: 'V1lMfj76nrU', guestIds: [20] }, // إزاي ممكن تعجب بأكونت؟! هتتجوز أكونت؟! #بودكاست #حان_الآن #خالد_الحداد
  { videoId: 'uGH-E-9Rf9I', guestIds: [20] }, // الألم ممكن يعلم وممكن يمـ ـوت.. لكن القرار بإيد مين؟ #خالد_الحداد #حان_الآن #بودكاست
  { videoId: 'zJbPNM1u9R4', guestIds: [20] }, // ليه الراجل ممنوع يعيط؟ #حان_الآن #خالد_الحداد #بودكاست #podcast #علم_النفس
  { videoId: 'nB2Ra0QSRvw', guestIds: [20] }, // الخوف من الفضيحة!! #حان_الآن #خالد_الحداد
  { videoId: 'F4EiFFU72Jw', guestIds: [20] }, // الزواج الهانيء قرار عقلي يرضى عنه القلب.. ولو معملتش كدا هيحصل إيه؟! #حان_الآن #خالد_الحداد
  { videoId: 'PUmDQHy3ICs', guestIds: [20] }, // الفهم سهل الإحساس صعب.. ليه الطب النفسي محتاج حد كان عنده آلام قبل كده؟ #حان_الآن #خالد_الحداد
  { videoId: 'ikKdwbRMD9Y', guestIds: [20] }, // قبل أن تبتلعك.. تعلم كيف تواجه الضغوط مع الدكتور #خالد_الحداد في #بودكاست #حان_الآن انتظرونا
  { videoId: 'x3qJ1Gep2qo', guestIds: [] }, // #حان_الآن #انتظروناااا
];

const getShortUrl = (videoId: string) => `https://youtube.com/shorts/${videoId}`;

const getGuestShorts = (guestId: number): string[] => youtubeShortsInput
  .filter(short => short.guestIds.includes(guestId))
  .map(short => getShortUrl(short.videoId));

export const guestsInput: GuestInput[] = [
  {
    id: 24,
    name: 'أ. منار محمود',
    title: 'مستشارة تربوية',
    specialty: 'التربية والعلاقة بين الفتيات وأسرهن',
    imageUrl: '/guests/manar-mahmoud.webp',
    bio: 'منار محمود مستشارة تربوية، يقدّمها بودكاست حان الآن ضيفةً في حوار عن العلاقة بين الفتيات وأسرهن، وحدود طاعة الوالدين وبناء الشخصية، وأسئلة الفتيات عن الدين والحب والحجاب، والتمييز بين الدين والعادات والتقاليد.',
    socialLinks: [],
    episodes: [latestEpisodeContent.manarMahmoud.youtubeUrl],
    shorts: getGuestShorts(24),
  },
  {
    id: 23,
    name: 'د. محمد هشام راغب',
    title: 'مفكر وداعية إسلامي',
    specialty: 'الفكر الإسلامي وقضايا الدعوة والمجتمع',
    imageUrl: '/guests/mohamed-hesham-ragheb.webp',
    bio: 'محمد هشام راغب مفكر وداعية إسلامي، يستضيفه بودكاست حان الآن في حوار عن الموالد والأضرحة في مصر، والعلاقة بين الدولة والتصوف، ودور المؤسسات الدينية والعلماء في تشكيل الوعي الديني.',
    socialLinks: [],
    episodes: [latestEpisodeContent.mohamedHeshamRagheb.youtubeUrl],
    shorts: getGuestShorts(23),
  },
  {
    id: 6,
    name: 'د. أحمد محمود',
    title: 'ضيف بودكاست حان الآن في حوار عن التربية والإيمان',
    specialty: 'التربية الإيمانية وبناء شخصية الأبناء',
    imageUrl: '/guests/ahmed-mahmoud.webp',
    bio: 'يستضيف بودكاست حان الآن الدكتور أحمد محمود في حوار عن أسماء الله الحسنى، وأثر فهم معانيها في تربية الأبناء وبناء شخصياتهم. تتناول الحلقة كيف تتحول هذه المعاني إلى ممارسة تربوية في حياة الأسرة.',
    socialLinks: [],
    episodes: [
      latestEpisodeContent.ahmedMahmoud.youtubeUrl,
      'https://youtu.be/nhmLDq-xTyM?si=gVlA3vxrscUJ7z-Z',
    ],
    shorts: getGuestShorts(6),
  },
  {
    id: 21,
    name: 'د. حاتم عبد العظيم',
    title: 'أستاذ الشريعة الإسلامية',
    specialty: 'الشريعة الإسلامية وتدبر القرآن',
    imageUrl: '/guests/hatem-abdel-azim.webp',
    bio: 'أستاذ الشريعة الإسلامية، وضيف بودكاست حان الآن في حوار عن القرآن باعتباره بوصلة لفهم الواقع. يناقش اللقاء صلتنا بالقرآن وكيف نستعين بمعانيه في قراءة ما نعيشه وبناء الوعي.',
    socialLinks: [],
    episodes: [latestEpisodeContent.hatemAbdelAzim.youtubeUrl],
    shorts: getGuestShorts(21),
  },
  {
    id: 22,
    name: 'د. أحمد ذكر الله',
    title: 'أكاديمي ومتخصص في السياسات الاقتصادية',
    specialty: 'الاقتصاد والسياسات الاقتصادية',
    imageUrl: '/guests/ahmed-zekr-allah.webp',
    bio: 'أكاديمي ومتخصص في السياسات الاقتصادية، يستضيفه بودكاست حان الآن في حوار عن الاقتصاد المصري والسياسات الاقتصادية وأثرها على حياة المواطنين، مع مناقشة الفقر وتحديات الأزمات الاقتصادية.',
    socialLinks: [],
    episodes: [latestEpisodeContent.ahmedZekrAllah.youtubeUrl],
    shorts: getGuestShorts(22),
  },
  {
    id: 1,
    name: '  د. أحمد زيادة',
    title: " طبيب مختصص في الغذية و الصحة العامة",
    specialty: 'التغذية و الصحة العامة',
    imageUrl: '/guests/احمد زيادة.png',
    bio: '',
    socialLinks: [],
    episodes: [
      ' https://youtu.be/9kFBQXtG07A?si=tJIRKLuxBrY9jLS0'
    ],
    shorts: getGuestShorts(1),
  },
  {
    id: 2,
    name: ' البروفيسور سليمان صالح',
    title: "بروفيسور و استاذ جامي",
    specialty: 'التعليم و البحث العلمي',
    imageUrl: '/guests/ البروفيسور سليمان صالح.png',
    bio: '',
    socialLinks: [],
    episodes: [
      ' https://youtu.be/CYSwQCwGez4?si=PMlxNBO4LexTtRId'
    ],
    shorts: getGuestShorts(2),
  },
  {
    id: 3,
    name: 'د. خالد حمدي',
    title: 'داعية وخبير تربوي ومستشار أسري',
    specialty: 'الشؤون الأسرية والتربية',
    imageUrl: '/guests/خالد حمدي.jpg',
    bio: 'داعية وخبير تربوي ومستشار أسري، يركز على الجوانب التربوية والإيمانية وبناء العلاقات الأسرية الناجحة بأسلوب يجمع بين الأصالة الشرعية واللغة العصرية. تخرج من جامعة الأزهر، قسم الدراسات الإسلامية بكلية التربية، وحصل على درجة الدكتوراة في علم الاجتماع. هذا المزيج بين الشريعة والتربية وعلم الاجتماع منحه عمقاً فريداً في فهم قضايا الأسرة والشباب. يُعرف بتقديمه للعديد من الدورات والمحاضرات في مجال بناء العلاقات الزوجية الناجحة، ويعتبر مستشاراً أسرياً معتمداً. له اهتمام كبير بقضايا الشباب في العصر الحديث، وتحديات الهوية للمسلمين في بلاد المهجر. يتميز منهجه بالتركيز على صناعة الأثر وبناء الإنسان من الداخل، ومعالجة القضايا الاجتماعية المعاصرة من منظور إيماني عملي. (مقيم في قطر).',
    socialLinks: [],
    episodes: [
      'https://youtu.be/fGeDpVGjQkc?si=Jdkx3SVi1HJmTHiq',
      'https://www.youtube.com/watch?v=_zejgocD4i8',
    ],
    shorts: getGuestShorts(3),
  },
  {
    id: 4,
    name: 'أ. حذيفة حمزة',
    title: 'صحفي رياضي',
    specialty: 'الصحافة الرياضية',
    imageUrl: '/guests/حذيفة حمزة.png',
    bio: 'صحفي رياضي يتحدث في هذه الحلقة عن تجاربه وتحليلاته في الرياضة ووسائل الإعلام الرياضية.',
    socialLinks: [],
    episodes: [
      'https://youtu.be/tkrxLBnD2NU?si=rXM9mxsBRuS8HasG',
    ],
    shorts: getGuestShorts(4),
  },
  {
    id: 5,
    name: 'د. حسام الحملاوي',
    title: 'صحفي وباحث أكاديمي وناشط اشتراكي',
    specialty: 'الصحافة والبحث الأكاديمي والنضال الاجتماعي',
    imageUrl: '/guests/حسام الحملاوي.jpg',
    bio: 'صحفي مصري، ومدون، ومصور، وناشط اشتراكي، وباحث أكاديمي. تخرج من الجامعة الأمريكية بالقاهرة وحصل على دكتوراه في العلوم السياسية من جامعة برلين بألمانيا عن دور الأجهزة الأمنية في الثورة المضادة المصرية. يتميز بمسيرة مهنية ونضالية تركز على قضايا العدالة الاجتماعية، وحقوق العمال، وتحليل دور المؤسسات الأمنية والعسكرية في مصر والمنطقة. عمل كصحفي ومصور، واشتهر بتوثيقه للإضرابات العمالية والاحتجاجات في مصر منذ عام 2006. عضو في تنظيم الاشتراكيون الثوريون ومركز الدراسات الاشتراكية، وكان له دور بارز في الحراك السياسي المصري، بما في ذلك كونه من منظمي ثورة 25 يناير 2011. (مقيم في ألمانيا)',
    socialLinks: [
      { platform: 'facebook', url: 'https://www.facebook.com/share/1Mwh2tS44p/' },
    ],
    episodes: [
      'https://youtu.be/kPAOS-er2nI?si=rQsbsz_n4nLkK7OR',
      'https://youtu.be/XKR4eMzp0B4',
    ],
    shorts: getGuestShorts(5),
  },
  {
    id: 7,
    name: 'أ. سامي حسن',
    title: 'رائد أعمال ومستشار في إدارة الأعمال',
    specialty: 'الاقتصاد وإدارة الأعمال والتعامل مع الأزمات',
    imageUrl: '/guests/سامي حسن.JPG',
    bio: 'رائد أعمال ومستشار في إدارة الأعمال، يناقش ما يحدث اقتصاديًا الآن، وكيف يتعامل الأفراد والشركات مع الأزمات، وأين تكمن الفرص الحقيقية وسط الغموض.',
    socialLinks: [],
    episodes: [
      'https://youtu.be/YdogxDkeMYM?si=zaYqcT9ckVvMwkZJ',
    ],
    shorts: getGuestShorts(7),
  },
  {
    id: 8,
    name: 'م. مؤمن أشرف',
    title: 'متخصص في سياسات وتعاقدات الدفاع',
    specialty: 'سياسات وتعاقدات الدفاع والصناعات العسكرية',
    imageUrl: '/guests/مؤمن أشرف.png',
    bio: 'مؤمن أشرف متخصص في سياسات وتعاقدات الدفاع، يناقش واقع الصناعات العسكرية وأسباب ابتعاد كثير من الشباب عنها في العالم العربي رغم أهميتها.',
    socialLinks: [],
    episodes: [
      'https://youtu.be/Bn1nAKLuffY?si=EJSe-er84V80Xsyz',
    ],
    shorts: getGuestShorts(8),
  },
  {
    id: 9,
    name: 'د. سعد خليفة',
    title: 'ضيف بودكاست حان الآن',
    specialty: 'الحوار والتجارب الإنسانية',
    imageUrl: '/guests/سعيد خليفة.png',
    bio: 'ضيف في بودكاست حان الآن.',
    socialLinks: [],
    episodes: [
      'https://youtu.be/SwgQlLbjz_U?si=OMRkCGAiVpsyR4fG',
    ],
    shorts: getGuestShorts(9),
  },
  {
    id: 10,
    name: 'أ. بسام صلاح ',
    title: 'خبير في التربية',
    specialty: 'تربية الأطفال والتطوير التربوي',
    imageUrl: '/guests/بسام صلاح.jpg',
    bio: 'أ. بسام صلاح خبير في تربية الأطفال والتطوير التربوي. متخصص في أساليب التربية الحديثة وتطوير مهارات الأطفال. يقدم محتوى متخصص في مجال تربية الأطفال والتربية الأسرية من منظور تربوي متطور.',
    socialLinks: [
      { platform: 'youtube', url: 'https://www.youtube.com/@bassamsalahl5843' },
    ],
    episodes: [
      'https://youtu.be/GLt3KxGDOIQ?si=ODb1ma3uoSc-7Ixb', // 🎬 أضف حلقات جديدة هنا
    ],
    shorts: getGuestShorts(10),
  },
  {
    id: 11,
    name: 'أيمن نور',
    title: 'سياسي وإعلامي',
    specialty: 'السياسة والشؤون العامة',
    imageUrl: '/guests/ayman_nour.jpg',
    bio: 'أيمن نور سياسي وإعلامي مصري بارز، له تاريخ طويل في العمل السياسي والإعلامي. شغل مناصب مهمة في الحياة السياسية المصرية وله مواقف واضحة من القضايا السياسية والاجتماعية. يتمتع بخبرة واسعة في تحليل الأوضاع السياسية الإقليمية والدولية، ويسعى من خلال ظهوره الإعلامي إلى تقديم رؤية نقدية للأحداث الجارية.',
    socialLinks: [],
    episodes: [
      'https://youtu.be/OnR06Uc8dgE',
    ],
    shorts: getGuestShorts(11),
  },
    {
    id: 12,
    name: 'م. حسام عبد الكريم',
    title: 'باحث ومحلل سياسي واستراتيجي',
    specialty: 'تحليل البيانات والتحليل السياسي',
    imageUrl: '/guests/حسام عبدالكريم.jpg',
    bio: 'باحث مصري يجمع ببراعة بين الخلفية الهندسية والخبرة العميقة في تحليل البيانات، وتطبيقها على مجالات التحليل السياسي والاستراتيجي. يتميز بقدرته على تفكيك القضايا المعقدة، خاصة تلك المتعلقة بالأمن القومي والتحولات الإقليمية، مستخدماً منهجية تحليلية قائمة على البيانات. نشر تحليلات وتقارير بحثية في منصات إعلامية مرموقة مثل الجزيرة نت وعربي 21، تغطي قضايا مثل إخفاقات التحقيقات الإسرائيلية والقرار المصري تجاه إسرائيل.',
    socialLinks: [
      { platform: 'facebook', url: 'https://www.facebook.com/share/16yNjv8Q4t/' },
    ],
    episodes: [
      'https://youtu.be/ijujp1XQVBY?si=jmcrFNDTcgRFHTPv',
      'https://youtu.be/NhhzZfWA9fA',
    ],
    shorts: getGuestShorts(12),
  },
  {
    id: 13,
    name: 'أ. محمد الغباشي',
    title: 'خبير علم النفس الإرشادي ومدير تنفيذي',
    specialty: 'علم النفس والعلاقات الأسرية',
    imageUrl: '/guests/محمد غباشي.jpg',
    bio: 'يجمع بين خلفية أكاديمية عميقة في مجال علم النفس الإرشادي ونشاط إعلامي مؤثر يهدف إلى رفع الوعي وتعميق الأفكار حول القضايا الاجتماعية والفكرية الراهنة. يتوزع نشاطه بين العمل كمعالج نفسي وخبير في العلاقات الأسرية، وبين دوره كمدير تنفيذي لمنصة رواحل الفكرية. شغل سابقاً منصب رئيس قسم الإصدارات والبحوث في مؤسسة الشيخ ثاني بن عبد الله للخدمات الإنسانية راف. يتميز بقدرته على تبسيط المفاهيم النفسية والاجتماعية المعقدة وتقديمها بأسلوب عملي وقابل للتطبيق.',
    socialLinks: [],
    episodes: [
      'https://youtu.be/4q4X-xGjioI',
    ],
    shorts: getGuestShorts(13),
  },
   {
    id: 14,
    name: 'د. أحمد الجندي',
    title: 'أستاذ الدراسات اليهودية وباحث',
    specialty: 'الدراسات الإسرائيلية والشأن اليهودي',
    imageUrl: '/guests/ahmed_elgendy.jpg',
    bio: 'أستاذ الدراسات اليهودية بجامعة القاهرة، باحث ومفكر مصري متخصص في الدراسات الإسرائيلية والشأن اليهودي، مقيم حالياً في إسطنبول. يُعرف بتحليلاته العميقة التي تربط بين الأبعاد السياسية والدينية والتاريخية للصراع في الشرق الأوسط. حصل على درجة الدكتوراه في العلوم السياسية، وتتركز أبحاثه على بنية المجتمع الإسرائيلي وتياراته الفكرية وعلاقة الدين بالسياسة. يعمل كباحث أول في عدة مراكز بحثية مرموقة مثل منتدى الشرق ومنتدى الدراسات المستقبلية، وكاتب منتظم في منصات إعلامية رائدة مثل العربي الجديد.',
    socialLinks: [],
    episodes: [
      'https://youtu.be/ADEkLdkAMro',
    ],
    shorts: getGuestShorts(14),
  },
    {
    id: 15,
    name: 'د. محمد عفان',
    title: 'دكتور وباحث وأكاديمي',
    specialty: 'العلوم السياسية والعلاقات الدولية',
    imageUrl: '/guests/محمد عفان.jpg',
    bio: 'دكتور وباحث وأكاديمي مصري يعمل في إسطنبول. يشغل منصب مدير أكاديمية الشرق في منتدى الشرق، ويُدرّس في قسم العلوم السياسية والعلاقات الدولية بجامعة ابن خلدون. حصل على دكتوراه في دراسات الشرق الأوسط من جامعة إكستر (بريطانيا، 2020)، ودرجة الماجستير في السياسة المقارنة من الجامعة الأميركية في القاهرة (2015). له كتاب بعنوان "صدام العلمانية والإسلاموية..." ضمن سلسلة دراسات دمقرطة الشرق الأوسط. يتميز بتحليلاته العميقة للقضايا السياسية والاجتماعية في المنطقة.',
    socialLinks: [],
    episodes: [
      latestEpisodeContent.youtube_tBziPEctdN4.youtubeUrl,
      'https://youtu.be/FLZk4la6xtU',
    ],
    shorts: getGuestShorts(15),
  },
      {
    id: 16,
    name: 'د. أحمد إبراهيم',
    title: 'طبيب وخبير إدارة أعمال',
    specialty: 'الطب والإدارة والاستشارات',
    imageUrl: '/guests/أحمد إبراهيم.jpg',
    bio: 'طبيب تخرج من كلية الطب جامعة عين شمس عام 1995. حصل على دبلوم في الإدارة من إنجلترا، وماجستير في الإدارة من أمريكا، وماجستير إدارة الأعمال للمديرين التنفيذيين (EMBA) من كندا. يعمل منذ أكثر من 25 عاماً في الإدارة وشركات الإدارة. عمل كمستشار تدريب في أمريكا في الإدارة والتسويق والإدارة العامة، وشغل منصب مدير لعدد من الشركات في كندا والخليج. يجمع بين الخبرة الطبية والإدارية في مسيرة مهنية متميزة تمتد لعقود.',
    socialLinks: [],
    episodes: [
      'https://youtu.be/GahNBf0JLTI',
    ],
    shorts: getGuestShorts(16),
  },
  {
    id: 17,
    name: 'د. مصطفى شاهين',
    title: 'خبير اقتصادي ومحاضر أكاديمي',
    specialty: 'الاقتصاد والتحليل المالي',
    imageUrl: '/guests/مصطفى شاهين.jpg',
    bio: 'خبير اقتصادي مصري بارز ومحاضر أكاديمي مقيم في الولايات المتحدة الأمريكية، أستاذ الاقتصاد في كلية أوكلاند المجتمعية في ميشيغان. اشتهر بتحليلاته الاقتصادية المعمقة التي تركز بشكل خاص على الشأن الاقتصادي المصري والعالمي. يجمع الدكتور شاهين بين الخبرة الأكاديمية في تدريس الاقتصاد في الجامعات الأمريكية والنشاط الإعلامي الواسع عبر منصاته الرقمية، مما جعله مرجعاً للعديد من المتابعين والمهتمين بالشؤون المالية والاقتصادية. (مقيم في أمريكا)',
    socialLinks: [],
    episodes: [
      'https://youtu.be/y0vnEBlSKBE',
    ],
    shorts: getGuestShorts(17),
  },
  {
    id: 18,
    name: 'الشيخ طه عامر',
    title: 'داعية ومفكر إسلامي',
    specialty: 'الدعوة والفكر الإسلامي',
    imageUrl: '/guests/طه عامر.jpg',
    bio: 'داعية ومفكر إسلامي مصري الأصل، يحمل الجنسية الألمانية ويقيم في مدينة فرانكفورت منذ عام 2004. تخرج من جامعة الأزهر الشريف بالقاهرة وحصل على درجة الماجستير في الفقه وأصوله. من الشخصيات القيادية البارزة في العمل الإسلامي بألمانيا وأوروبا، حيث يجمع بين الخلفية الأزهرية العريقة والنشاط الدعوي الموجه لخدمة الجاليات المسلمة في السياق الأوروبي. يشغل عدة مناصب مهمة: رئيس هيئة العلماء والدعاة في ألمانيا، المدير العلمي للكلية الأوروبية للعلوم الإنسانية بفرانكفورت، رئيس لجنة التعريف بالإسلام في أوروبا، وعضو الاتحاد العالمي لعلماء المسلمين.',
    socialLinks: [],
    episodes: [
      'https://youtu.be/3AEtcsZeMwY',
    ],
    shorts: getGuestShorts(18),
  },
    {
    id: 19,
    name: 'د. عمار فايد',
    title: 'باحث في العلوم السياسية والعلاقات الدولية',
    specialty: 'الشؤون الاستراتيجية وتحليل الشرق الأوسط',
    imageUrl: '/guests/عمار فايد.jpg',
    bio: 'باحث مصري بارز متخصص في العلوم السياسية والعلاقات الدولية. يُعرف بكونه أحد الأصوات البحثية الشابة والمؤثرة في تحليل قضايا الشرق الأوسط. يمتلك سجلاً مهنياً حافلاً في مراكز الأبحاث والمنصات الإعلامية الاستراتيجية، حيث يشغل حالياً منصب مدير البحوث في منصة "أسباب" (Asbab) للشؤون الاستراتيجية. يعمل أيضاً باحثاً في مركز الجزيرة للدراسات، متخصصاً في الشؤون المصرية وحركات الإسلام السياسي. عمل مديراً للبحوث في منتدى الشرق (Sharq Forum)، وهو كاتب ومحلل سياسي منتظم في منصات كبرى مثل الجزيرة نت وعربي 21 وعربي بوست.',
    socialLinks: [],
    episodes: [
      'https://youtu.be/AdeaOEhj-dY',
    ],
    shorts: getGuestShorts(19),
  },
    {
    id: 20,
    name: 'د. خالد الحداد',
    title: 'طبيب نفسي ومدرب ومستشار تطوير مؤسسي ',
    specialty: 'الطب النفسي والتدريب والاستشارات',
    imageUrl: '/guests/خالد الحداد 2.jpg',
        bio: 'طبيب يتمتع بخبرة عملية واسعة كطبيب نفسي، ومدرب متخصص في مهارات الأعمال والمهارات الشخصية، ومحاضر، ومستشار تطوير مؤسسي . يجمع بين الخلفية الطبية السريرية (الطب النفسي) والخبرة الإدارية والتدريبية الممتدة لأكثر من 30 عاماً في كبرى الشركات متعددة الجنسيات والجهات الحكومية. بدأ مسيرته المهنية في القطاع الطبي والصيدلي، ثم انتقل إلى مجال الموارد البشرية والتدريب، حيث أسس شركته الخاصة(TREE Human Resources) "تري للموارد البشرية"  عام 2013. يمتلك خبرة تتجاوز 65,000 ساعة في ممارسة الكوتشنج (التوجيه الحياتي والمهني والزواجي).',
    socialLinks: [
      { platform: 'facebook', url: 'https://www.facebook.com/share/1JdedJX2mm/' },
    ],
    episodes: [
      'https://www.youtube.com/watch?v=JlYl1q-cDSQ',
      'https://youtu.be/DM_8VWC13ME',
      'https://youtu.be/X-H4PLqdGiE',
    ],
    shorts: getGuestShorts(20),
  },
];



//****************************** */ don't touch below this line ********************************

// ═══════════════════════════════════════════════════════════════════════════
// 🤖 التوليد التلقائي للقوائم من بيانات الضيوف
// ═══════════════════════════════════════════════════════════════════════════
// ⚠️ لا تعدل في هذا القسم - يتم التوليد تلقائياً!
// ═══════════════════════════════════════════════════════════════════════════

// 🎬 توليد قائمة حلقات اليوتيوب تلقائياً (الأحدث أولاً)
export const youtubeEpisodes = [...new Set([
  ...Object.values(latestEpisodeContent).map(episode => episode.youtubeUrl),
  ...guestsInput.flatMap(guest => guest.episodes || []),
].map(url => url.trim()).filter(Boolean))];

// 📱 قائمة الشورتس حسب ترتيب القناة؛ يظهر المقطع المشترك مرة واحدة في الرئيسية.
export const shortsUrls = [...new Set([
  ...youtubeShortsInput.map(short => getShortUrl(short.videoId)),
  ...guestsInput.flatMap(guest => guest.shorts || []),
].map(url => url.trim()).filter(Boolean))];


// ═══════════════════════════════════════════════════════════════════════════
// 🌐 روابط السوشيال ميديا للبودكاست
// ═══════════════════════════════════════════════════════════════════════════
// عدّل الروابط (url) وأسماء الحسابات (handle) حسب الحاجة
// ═══════════════════════════════════════════════════════════════════════════

export const podcastSocialLinks: SocialLink[] = [
  {
    platform: 'youtube',
    name: 'YouTube',
    url: 'https://youtube.com/@7analaan',
    handle: '@7analaan',
    description: 'شاهد جميع الحلقات',
    stats: 'الحلقات الكاملة'
  },
  {
    platform: 'tiktok',
    name: 'TikTok',
    url: 'https://www.tiktok.com/@7analaan',
    handle: '@7analaan',
    description: 'مقاطع قصيرة وممتعة',
    stats: 'فيديوهات يومية'
  },
  {
    platform: 'soundcloud',
    name: 'SoundCloud',
    url: 'https://soundcloud.com/7analaan',
    handle: '7analaan',
    description: 'استمع للحلقات الصوتية',
    stats: 'بودكاست صوتي'
  },
  {
    platform: 'instagram',
    name: 'Instagram',
    url: 'https://instagram.com/7analaan',
    handle: '@7analaan',
    description: 'تابعنا للمقتطفات',
    stats: 'مقاطع قصيرة'
  },
  {
    platform: 'twitter',
    name: 'X',
    url: 'https://twitter.com/7analaan',
    handle: '@7analaan',
    description: 'آخر الأخبار والتحديثات',
    stats: 'منشورات يومية'
  },
  {
    platform: 'facebook',
    name: 'Facebook',
    url: 'https://facebook.com/7analaan',
    handle: '7analaan',
    description: 'انضم لمجتمعنا',
    stats: 'منشورات حصرية'
  }
];

// ═══════════════════════════════════════════════════════════════════════════
// 📧 الإيميل للتواصل
// ═══════════════════════════════════════════════════════════════════════════

export const contactEmail = 'contact@7analaan.com';

// ═══════════════════════════════════════════════════════════════════════════
// 🔔 رابط الاشتراك في اليوتيوب
// ═══════════════════════════════════════════════════════════════════════════

export const youtubeSubscribeUrl = 'https://youtube.com/@7analaan?sub_confirmation=1';
