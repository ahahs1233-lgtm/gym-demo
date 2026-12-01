import {
  GymClass,
  MembershipPlan,
  MemberReview,
  ScheduleSession,
  Trainer,
  Transformation,
  WeekDay,
} from '../types';

// Exact URL format:
// https://images.pexels.com/photos/ID/pexels-photo-ID.jpeg?auto=compress&cs=tinysrgb&w=900
export const getPexelsImage = (id: string): string =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=900`;

export const HERO_FALLBACK_IMAGE_ID = '29526367';

export const FACILITY_IMAGE_IDS = {
  mainFloor: '6550846',
  recoveryZone: '6739958',
};

export const WHOOP_RINGS = [
  { id: 'commitment', label: 'الالتزام', value: 94, subtitle: 'معدل الحضور الأسبوعي' },
  { id: 'energy', label: 'الطاقة', value: 88, subtitle: 'شدة الأداء اليومي' },
  { id: 'recovery', label: 'التعافي', value: 91, subtitle: 'جاهزية العضلات' },
];

export const GYM_STATS = [
  { id: 'members', target: 1200, suffix: '+', label: 'عضو نشط' },
  { id: 'trainers', target: 15, suffix: '', label: 'مدرب معتمد' },
  { id: 'classes', target: 80, suffix: '', label: 'حصة أسبوعيا' },
];

export const GYM_CLASSES: GymClass[] = [
  {
    id: 'strength-hypertrophy',
    title: 'حديد وتضخيم عضلي',
    category: 'قوة بدنية',
    duration: '60 دقيقة',
    intensity: 'عالية',
    calories: 520,
    imageId: '13219899',
    description: 'برنامج أوزان حرة مركّز لبناء الكتلة العضلية الصافية ورفع الأوزان القياسية.',
  },
  {
    id: 'hiit-crossfit',
    title: 'كروس فت وتحمّل',
    category: 'لياقة شاملة',
    duration: '45 دقيقة',
    intensity: 'قصوى',
    calories: 680,
    imageId: '14074942',
    description: 'تمارين عالية الشدة تجمع بين القوة الانفجارية واللياقة القلبية بدون توقف.',
  },
  {
    id: 'boxing-combat',
    title: 'ملاكمة وقتال تكتيكي',
    category: 'فنون قتالية',
    duration: '50 دقيقة',
    intensity: 'عالية',
    calories: 610,
    imageId: '16779470',
    description: 'تطوير سرعة اللكمات، حركة القدمين، والتحمل البدني على الأكياس الاحترافية.',
  },
  {
    id: 'yoga-mobility',
    title: 'يوغا ومرونة مفاصل',
    category: 'استشفاء',
    duration: '50 دقيقة',
    intensity: 'متوسطة',
    calories: 240,
    imageId: '18986396',
    description: 'إطالات عميقة وتحكم بالتنفس لتسريع التعافي ومنع الإصابات الرياضية.',
  },
  {
    id: 'cardio-burn',
    title: 'حرق دهون وكارديو',
    category: 'تنشيف',
    duration: '40 دقيقة',
    intensity: 'عالية',
    calories: 590,
    imageId: '19722951',
    description: 'جلسات متقطعة عالية الوتيرة لرفع معدل الأيض وحرق السعرات بكفاءة.',
  },
  {
    id: 'powerlifting-core',
    title: 'باور ليفتنغ وثبات',
    category: 'قوة قصوى',
    duration: '65 دقيقة',
    intensity: 'عالية',
    calories: 480,
    imageId: '20769890',
    description: 'إتقان السكوات والديدلفت والبنج برس بأعلى معايير الأداء الآمن.',
  },
];

export const TRAINERS: Trainer[] = [
  {
    id: 'trainer-bodybuilding',
    name: 'كابتن مصطفى العبيدي',
    specialty: 'كمال أجسام',
    experienceYears: 9,
    rating: 4.9,
    sessionsCount: 1420,
    bio: 'بطل وطني في الفيزيك ومتخصص في بناء الكتلة العضلية وتصميم جداول التضخيم والتنشيف.',
    imageId: '29639963',
  },
  {
    id: 'trainer-fitness',
    name: 'كابتن زينب الجبوري',
    specialty: 'لياقة',
    experienceYears: 7,
    rating: 4.9,
    sessionsCount: 1180,
    bio: 'مدربة معتمدة في اللياقة الوظيفية وبرامج نحت الجسم عالية الكثافة للنتائج السريعة.',
    imageId: '34043561',
  },
  {
    id: 'trainer-boxing',
    name: 'كابتن حيدر الشمري',
    specialty: 'ملاكمة',
    experienceYears: 11,
    rating: 5.0,
    sessionsCount: 1650,
    bio: 'مدرب ملاكمة أولمبي يركز على التكتيك، رد الفعل السريع، واللياقة القتالية.',
    imageId: '3490363',
  },
  {
    id: 'trainer-yoga',
    name: 'كابتن نور الهدى',
    specialty: 'يوغا',
    experienceYears: 6,
    rating: 4.8,
    sessionsCount: 890,
    bio: 'مختصة في اليوغا الحركية والتنفس العميق واستشفاء الرياضيين بعد التمارين الشاقة.',
    imageId: '35649987',
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'monthly',
    name: 'الخطة الشهرية',
    durationLabel: 'شهر واحد',
    priceIQD: 35000,
    monthlyEquivalentIQD: 35000,
    tagline: 'بداية مرنة لاختبار قوة التمرين اليومي',
    imageId: '11036674',
    features: [
      'دخول غير محدود لصالة الحديد والكارديو',
      'تقييم بدني أولي وقياس نسبة العضلات',
      'خزانة شخصية ودش ساخن يومياً',
      'الوصول للتطبيق ومتابعة الحضور',
    ],
    backPerks: [
      'إمكانية الترقية للخطة الفصلية في أي وقت',
      'استشارة تغذية تمهيدية مجانية في الأسبوع الأول',
      'دخول مفتوح من 6 صباحاً حتى 12 منتصف الليل',
    ],
  },
  {
    id: 'quarterly',
    name: 'خطة 3 أشهر',
    durationLabel: '3 أشهر',
    priceIQD: 90000,
    monthlyEquivalentIQD: 30000,
    popular: true,
    tagline: 'التوازن المثالي لتحقيق تحوّل جسدي ملموس',
    imageId: '34761566',
    features: [
      'كل مزايا الخطة الشهرية بالكامل',
      '8 حصص جماعية مجانية شهرياً (ملاكمة / كروس فت)',
      'خطة غذائية مخصصة تتحدث كل 4 أسابيع',
      'خصم 15% على جلسات التدريب الشخصي',
    ],
    backPerks: [
      'توفير 15,000 د.ع مقارنة بالاشتراك الشهري',
      'فحص InBody شهري لمتابعة الكتلة والدهون',
      'تجميد الاشتراك مجاناً لمدة تصل إلى 10 أيام',
    ],
  },
  {
    id: 'yearly',
    name: 'الخطة السنوية',
    durationLabel: '12 شهراً',
    priceIQD: 300000,
    monthlyEquivalentIQD: 25000,
    tagline: 'التزام النخبة مع أكبر توفير ومزايا VIP',
    imageId: '10893885',
    features: [
      'دخول VIP غير محدود لجميع الصالات والحصص',
      'جلستا تدريب شخصي كل شهر مع كابتن مختص',
      'وصول مجاني لمنطقة الاستشفاء والساونا',
      'دعوة ضيف مجانية مرتين كل شهر',
    ],
    backPerks: [
      'توفير 120,000 د.ع سنوياً بأفضل سعر شهري',
      'تجميد مرن للاشتراك حتى 30 يوماً بالسنة',
      'أولوية الحجز في الحصص الممتلئة وبطاقة معدنية رقمية',
    ],
  },
];

export const WEEK_DAYS: WeekDay[] = [
  'السبت',
  'الأحد',
  'الإثنين',
  'الثلاثاء',
  'الأربعاء',
  'الخميس',
  'الجمعة',
];

export const WEEKLY_SCHEDULE: ScheduleSession[] = [
  { id: 'sat-1', day: 'السبت', title: 'تضخيم الصدر والأكتاف', time: '09:00 ص', trainerName: 'كابتن مصطفى العبيدي', spotsLeft: 4, totalSpots: 16, isFull: false },
  { id: 'sat-2', day: 'السبت', title: 'ملاكمة للمستوى المتقدم', time: '05:30 م', trainerName: 'كابتن حيدر الشمري', spotsLeft: 0, totalSpots: 14, isFull: true },
  { id: 'sat-3', day: 'السبت', title: 'حرق دهون HIIT', time: '07:30 م', trainerName: 'كابتن زينب الجبوري', spotsLeft: 6, totalSpots: 20, isFull: false },

  { id: 'sun-1', day: 'الأحد', title: 'كروس فت وتحمّل', time: '10:00 ص', trainerName: 'كابتن زينب الجبوري', spotsLeft: 5, totalSpots: 18, isFull: false },
  { id: 'sun-2', day: 'الأحد', title: 'أساسيات الملاكمة', time: '06:00 م', trainerName: 'كابتن حيدر الشمري', spotsLeft: 3, totalSpots: 14, isFull: false },
  { id: 'sun-3', day: 'الأحد', title: 'يوغا الاستشفاء العضلي', time: '08:30 م', trainerName: 'كابتن نور الهدى', spotsLeft: 0, totalSpots: 12, isFull: true },

  { id: 'mon-1', day: 'الإثنين', title: 'باور ليفتنغ — السكوات', time: '04:00 م', trainerName: 'كابتن مصطفى العبيدي', spotsLeft: 2, totalSpots: 12, isFull: false },
  { id: 'mon-2', day: 'الإثنين', title: 'لياقة وحرق سعرات', time: '06:30 م', trainerName: 'كابتن زينب الجبوري', spotsLeft: 0, totalSpots: 18, isFull: true },
  { id: 'mon-3', day: 'الإثنين', title: 'يوغا المرونة والتنفس', time: '08:00 م', trainerName: 'كابتن نور الهدى', spotsLeft: 7, totalSpots: 15, isFull: false },

  { id: 'tue-1', day: 'الثلاثاء', title: 'جولة قتال تكتيكي', time: '05:00 م', trainerName: 'كابتن حيدر الشمري', spotsLeft: 5, totalSpots: 14, isFull: false },
  { id: 'tue-2', day: 'الثلاثاء', title: 'تمارين الظهر والذراعين', time: '07:00 م', trainerName: 'كابتن مصطفى العبيدي', spotsLeft: 3, totalSpots: 16, isFull: false },
  { id: 'tue-3', day: 'الثلاثاء', title: 'كور وتوازن', time: '09:00 م', trainerName: 'كابتن نور الهدى', spotsLeft: 8, totalSpots: 16, isFull: false },

  { id: 'wed-1', day: 'الأربعاء', title: 'كارديو انفجاري', time: '09:30 ص', trainerName: 'كابتن زينب الجبوري', spotsLeft: 4, totalSpots: 20, isFull: false },
  { id: 'wed-2', day: 'الأربعاء', title: 'ملاكمة ولياقة بدنية', time: '06:00 م', trainerName: 'كابتن حيدر الشمري', spotsLeft: 0, totalSpots: 14, isFull: true },
  { id: 'wed-3', day: 'الأربعاء', title: 'تحدي الديدلفت', time: '08:00 م', trainerName: 'كابتن مصطفى العبيدي', spotsLeft: 5, totalSpots: 12, isFull: false },

  { id: 'thu-1', day: 'الخميس', title: 'لياقة شاملة للجسم', time: '05:00 م', trainerName: 'كابتن زينب الجبوري', spotsLeft: 3, totalSpots: 18, isFull: false },
  { id: 'thu-2', day: 'الخميس', title: 'ملاكمة سبارينغ', time: '07:00 م', trainerName: 'كابتن حيدر الشمري', spotsLeft: 2, totalSpots: 12, isFull: false },
  { id: 'thu-3', day: 'الخميس', title: 'يوغا المساء والاسترخاء', time: '09:00 م', trainerName: 'كابتن نور الهدى', spotsLeft: 6, totalSpots: 15, isFull: false },

  { id: 'fri-1', day: 'الجمعة', title: 'جلسة استشفاء وموبيلتي', time: '03:30 م', trainerName: 'كابتن نور الهدى', spotsLeft: 9, totalSpots: 16, isFull: false },
  { id: 'fri-2', day: 'الجمعة', title: 'ملاكمة مفتوحة', time: '05:30 م', trainerName: 'كابتن حيدر الشمري', spotsLeft: 4, totalSpots: 14, isFull: false },
];

export const TRANSFORMATIONS: Transformation[] = [
  {
    id: 'tr-1',
    memberName: 'أحمد كاظم',
    resultSummary: '-18 كغم دهون',
    timeframe: '16 أسبوع',
    beforeImageId: '3837743',
    afterImageId: '3839310',
    program: 'تنشيف ولياقة عالية الكثافة',
  },
  {
    id: 'tr-2',
    memberName: 'سيف الدين طارق',
    resultSummary: '+11 كغم عضل صافي',
    timeframe: '5 أشهر',
    beforeImageId: '4164850',
    afterImageId: '4854264',
    program: 'برنامج كمال الأجسام المتقدم',
  },
  {
    id: 'tr-3',
    memberName: 'مريم علاء',
    resultSummary: '-14 كغم ولياقة شاملة',
    timeframe: '12 أسبوع',
    beforeImageId: '4587427',
    afterImageId: '4959807',
    program: 'كروس فت وتغذية متوازنة',
  },
];

export const MEMBER_REVIEWS: MemberReview[] = [
  {
    id: 'rev-1',
    name: 'ياسر الدليمي',
    role: 'عضو منذ سنتين · خطة سنوية',
    rating: 5,
    quote: 'الأجهزة الحديثة والالتزام الحقيقي من المدربين غيّر روتين حياتي بالكامل. أفضل استثمار لصحتي.',
    imageId: '6339715',
  },
  {
    id: 'rev-2',
    name: 'هبة المنصور',
    role: 'عضوة منذ 9 أشهر · كروس فت',
    rating: 5,
    quote: 'الطاقة داخل الحصص الجماعية خيالية، المتابعة المستمرة خلتني أحقق هدفي بوقت قياسي.',
    imageId: '6388466',
  },
  {
    id: 'rev-3',
    name: 'عمر السامرائي',
    role: 'عضو منذ سنة · ملاكمة وحديد',
    rating: 5,
    quote: 'نظافة المكان، الإضاءة المريحة، وجوّ التركيز العالي يخليك تشتاق لوقت التمرين كل يوم.',
    imageId: '6456300',
  },
];

export const GYM_HOURS = [
  { day: 'السبت — الخميس', hours: '06:00 صباحاً — 12:00 منتصف الليل' },
  { day: 'الجمعة', hours: '02:00 ظهراً — 11:00 مساءً' },
];
