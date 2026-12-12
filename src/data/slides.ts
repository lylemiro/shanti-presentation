import imgChildrenCampus from '../assets/images/aphc_children_campus_1797040265250.jpg';
import imgHerbsMortar from '../assets/images/aphc_herbs_mortar_1797040264215.jpg';
import imgYogaSunrise from '../assets/images/aphc_yoga_sunrise_1797040266055.jpg';
import imgNutritionHarvest from '../assets/images/aphc_nutrition_harvest_1797040266114.jpg';
import imgParentsTeachers from '../assets/images/aphc_parents_teachers_1797040267200.jpg';
import imgVillageCommunity from '../assets/images/aphc_village_community_1797040266515.jpg';

export const COVER_MAIN_PHOTO_SRC = `${import.meta.env.BASE_URL}assets/aistudio/Messenger_creation_1214076361382365_ab03a6b9.jpeg`;
export const REFERENCE_POSTER_SRC = `${import.meta.env.BASE_URL}assets/aistudio/image_46102675.png`;
export const OUTLINE_IMAGE_SRC = `${import.meta.env.BASE_URL}assets/aistudio/image_6ba18a07.png`;

export type SlideLayoutKind =
  | 'vision'
  | 'why-begin'
  | 'five-foundations'
  | 'school-habits'
  | 'nutrition'
  | 'parents-teachers'
  | 'wellbeing-remedies'
  | 'school-to-village'
  | 'healthier-nation';

export interface FoundationItem {
  id: string;
  sanskrit: string;
  title: string;
  summary: string;
  dailyCue: string;
}

export interface RemedyItem {
  id: string;
  ailment: string;
  remedy: string;
  note: string;
}

export interface RoutineStep {
  id: string;
  time: string;
  title: string;
  detail: string;
}

export interface ActionStage {
  id: string;
  number: string;
  title: string;
  detail: string;
}

export interface SlideDefinition {
  id: number;
  numberLabel: string;
  shortTitle: string;
  kicker: string;
  title: string;
  subtitle: string;
  motto: string;
  layout: SlideLayoutKind;
  bgImage: string;
  bgImageAlt: string;
  bgPosition?: string;
  featureImage: string;
  featureImageAlt: string;
  featureCaption: string;
  bullets: string[];
  speakerNotes: string;
  grassrootsAction: string;
}

export const FIVE_FOUNDATIONS: FoundationItem[] = [
  {
    id: 'ahara',
    sanskrit: 'Ahara',
    title: 'Nutritious Food',
    summary: 'Fresh, warm, seasonal, home-cooked meals that nourish growing bodies and minds.',
    dailyCue: 'Include local fruits, leafy greens, whole grains, and pulses every day.',
  },
  {
    id: 'nidra',
    sanskrit: 'Nidra',
    title: 'Good Sleep',
    summary: 'Deep, regular, restorative sleep that rebuilds immunity, memory, and emotional balance.',
    dailyCue: 'Keep calm, screen-free evenings and consistent bedtimes for children.',
  },
  {
    id: 'brahmacharya',
    sanskrit: 'Brahmacharya',
    title: 'Balanced Living',
    summary: 'Moderation, mindful energy, respectful habits, and harmonious study-play rhythm.',
    dailyCue: 'Balance study, outdoor play, rest, and kindness in daily choices.',
  },
  {
    id: 'dinacharya',
    sanskrit: 'Dinacharya',
    title: 'Daily Routine',
    summary: 'Waking early, hygiene, movement, mindful meals, and peaceful evening wind-down.',
    dailyCue: 'Consistent morning routines anchor lifelong discipline and vitality.',
  },
  {
    id: 'self-care',
    sanskrit: 'Swastha',
    title: 'Self-Care & Home Remedies',
    summary: 'Simple, time-tested Ayurvedic kitchen wisdom for everyday minor ailments.',
    dailyCue: 'Use safe natural support early while knowing when to seek medical care.',
  },
];

export const DAILY_ROUTINE_STEPS: RoutineStep[] = [
  {
    id: 'wake',
    time: 'Morning',
    title: 'Wake Up Early & Exercise',
    detail: 'Start with clean water, hand & oral hygiene, fresh air, and gentle movement.',
  },
  {
    id: 'yoga',
    time: 'Assembly',
    title: 'Practice Yoga & Breathing',
    detail: 'Ten minutes of stretches and pranayama sharpen focus and calm young minds.',
  },
  {
    id: 'meals',
    time: 'Daytime',
    title: 'Eat Nutritious Home Meals',
    detail: 'Choose warm home-cooked food and fresh fruit over packaged junk snacks and excess sugar.',
  },
  {
    id: 'sleep',
    time: 'Evening',
    title: 'Rest & Get Good Sleep',
    detail: 'Unwind early with family conversation and sleep on time to recharge immunity.',
  },
];

export const PARENT_ROLES = [
  'Provide wholesome, fresh, seasonal home-cooked foods every day',
  'Teach healthy hygiene, sleep, and mealtime habits at home',
  'Support children’s emotional resilience and mental health with warmth',
  'Use simple, safe Ayurvedic remedies for common minor ailments',
];

export const TEACHER_ROLES = [
  'Promote a healthy, active lifestyle across school life',
  'Encourage daily yoga, mindful breathing, and relaxation breaks',
  'Create a positive, compassionate, stress-free learning environment',
  'Serve as an inspiring daily role model for healthy living',
];

export const AYURVEDIC_REMEDIES: RemedyItem[] = [
  {
    id: 'cold',
    ailment: 'Cold & Cough',
    remedy: 'Warm turmeric milk & honey',
    note: 'Soothes the throat naturally and supports respiratory comfort (honey for children over 1 year).',
  },
  {
    id: 'digestion',
    ailment: 'Digestive Issues',
    remedy: 'Jeera water & gentle herbal teas',
    note: 'Warm cumin infusion eases mild bloating and supports healthy digestive fire (Agni).',
  },
  {
    id: 'stress',
    ailment: 'Stress & Anxiety',
    remedy: 'Breathing exercises & meditation',
    note: 'Slow belly breathing and quiet reflection steady attention before exams or busy days.',
  },
  {
    id: 'skin',
    ailment: 'Skin Care',
    remedy: 'Fresh neem & turmeric',
    note: 'Time-honoured botanical cleansing for everyday gentle skin hygiene and care.',
  },
];

export const VILLAGE_ACTION_STAGES: ActionStage[] = [
  {
    id: 'awareness',
    number: '01',
    title: 'School & Village Awareness',
    detail: 'Regular interactive health education programmes reaching children, families, and neighbours.',
  },
  {
    id: 'gardens',
    number: '02',
    title: 'Nutrition & Kitchen Gardens',
    detail: 'School and household herb and vegetable gardens supplying fresh greens and medicinal plants.',
  },
  {
    id: 'sanitation',
    number: '03',
    title: 'Clean Water & Sanitation',
    detail: 'Practical handwashing stations, safe drinking water habits, and clean shared surroundings.',
  },
  {
    id: 'camps',
    number: '04',
    title: 'Health Camps & MHO Training',
    detail: 'Regular community health camps and training MHO volunteers and teachers in APHC practices.',
  },
];

export const NATION_CHAIN = [
  {
    step: '01',
    heading: 'Healthy Children & Families',
    text: 'Daily habits formed early build strong immunity and joyful homes.',
  },
  {
    step: '02',
    heading: 'Reduced Disease Burden',
    text: 'Preventing illness early reduces suffering and costly medical expenses.',
  },
  {
    step: '03',
    heading: 'Stronger Productive Villages',
    text: 'Schools and neighbouring villages thrive together through shared care.',
  },
  {
    step: '04',
    heading: 'A Healthier, Happier Nation',
    text: 'Compassion and grassroots prevention build resilient societies for generations.',
  },
];

export const SLIDES: SlideDefinition[] = [
  {
    id: 1,
    numberLabel: '01',
    shortTitle: 'Vision & Mission',
    kicker: 'Slide 01 · Shanti Community Initiative',
    title: 'APHC – Vision and Mission',
    subtitle:
      'Ayurvedic Primary Health Care: Healthy Children, Healthy Families, Healthy Communities — for school children, parents, teachers, and adjacent villages.',
    motto: 'Health Care Begins at the Grassroots · Prevention is Better than Cure',
    layout: 'vision',
    bgImage: imgChildrenCampus,
    bgImageAlt: 'Smiling Indian schoolchildren in neat uniforms standing together in a sunlit green campus',
    bgPosition: 'center right',
    featureImage: imgHerbsMortar,
    featureImageAlt: 'Stone mortar and pestle filled with fresh Ayurvedic herbs and turmeric root',
    featureCaption: 'Timeless Ayurvedic wisdom applied to everyday primary health care',
    bullets: [
      'A holistic, natural, and preventive approach to everyday health',
      'Rooted in the timeless wisdom of Ayurveda for physical, mental, emotional, and spiritual well-being',
      'Our Mission: To promote Ayurvedic Primary Health Care for a healthy, happy, and compassionate community',
    ],
    speakerNotes:
      'Welcome students, parents, teachers, and village elders. Introduce Ayurvedic Primary Health Care (APHC) as a simple, joyful, everyday way of protecting health before illness begins.',
    grassrootsAction: 'Open with a shared pledge: Prevention is Better than Cure.',
  },
  {
    id: 2,
    numberLabel: '02',
    shortTitle: 'Why Children & Schools',
    kicker: 'Slide 02 · The Case for Early Prevention',
    title: 'Why Begin with Children, Families and Schools?',
    subtitle:
      'When healthy habits take root in childhood, every school becomes a beacon of wellness that naturally reaches homes and neighbouring villages.',
    motto: 'Healthy Children – A Brighter Future',
    layout: 'why-begin',
    bgImage: imgParentsTeachers,
    bgImageAlt: 'Parents and child preparing fresh seasonal vegetables together in a sunlit home kitchen',
    bgPosition: 'center right',
    featureImage: imgChildrenCampus,
    featureImageAlt: 'Joyful schoolchildren smiling together outdoors in morning light',
    featureCaption: 'Children carry healthy habits from the classroom directly to their family table',
    bullets: [
      'Prevents illness before it starts through simple everyday awareness',
      'Builds strong natural immunity during crucial years of growth',
      'Reduces the emotional and financial burden of expensive medical treatment',
      'Promotes active, resilient, and happy school and village communities',
    ],
    speakerNotes:
      'Explain why starting with children multiplies impact: children learn eagerly, inspire their parents at home, and grow into healthier adults who carry prevention forward.',
    grassrootsAction: 'Ask every family to name one small preventive habit they can begin this week.',
  },
  {
    id: 3,
    numberLabel: '03',
    shortTitle: 'Five Foundations',
    kicker: 'Slide 03 · Key Principles of APHC',
    title: 'Five Foundations of Ayurvedic Health',
    subtitle:
      'Ayurveda teaches that lasting health is built not in clinics alone, but through five practical pillars practiced gently every single day.',
    motto: 'Simple Practices for Lifelong Health',
    layout: 'five-foundations',
    bgImage: imgHerbsMortar,
    bgImageAlt: 'Carved stone mortar and pestle with fresh tulsi, neem, mint, and turmeric root in morning light',
    bgPosition: 'center right',
    featureImage: imgHerbsMortar,
    featureImageAlt: 'Fresh green medicinal herbs and spices arranged on a sunlit wooden table',
    featureCaption: 'Click any of the five pillars below to explore its daily practice',
    bullets: [
      'Ahara – Nutritious, fresh, seasonal food',
      'Nidra – Adequate, restorative sleep',
      'Brahmacharya – Balanced, mindful living',
      'Dinacharya – Consistent healthy daily routine',
      'Self-Care & Simple Home Remedies for minor ailments',
    ],
    speakerNotes:
      'Walk through each of the five pillars interactively. Click each pillar card to highlight the Sanskrit concept and the simple daily habit families can adopt immediately.',
    grassrootsAction: 'Invite students to remember all five pillars on the five fingers of one hand.',
  },
  {
    id: 4,
    numberLabel: '04',
    shortTitle: 'School Children Habits',
    kicker: 'Slide 04 · For School Children & Daily Routine',
    title: 'Healthy Habits for School Children',
    subtitle:
      'Strong bodies and sharp minds grow from joyful daily rhythms — wholesome meals, clean hands, morning yoga, and restful sleep.',
    motto: 'A Balanced Routine Brings Lasting Health',
    layout: 'school-habits',
    bgImage: imgYogaSunrise,
    bgImageAlt: 'Schoolchildren sitting peacefully on woven mats practicing yoga and breathing in golden sunrise light',
    bgPosition: 'center right',
    featureImage: imgYogaSunrise,
    featureImageAlt: 'Students practicing outdoor morning yoga and deep breathing together',
    featureCaption: 'Morning yoga and mindful breathing bring calm concentration to every school day',
    bullets: [
      'Eat nutritious, warm home-cooked meals every day',
      'Practice yoga and deep breathing exercises each morning',
      'Follow good personal hygiene and regular hand washing',
      'Avoid packaged junk food, fizzy drinks, and excess sugar',
      'Stay physically active, curious, and happy',
    ],
    speakerNotes:
      'Engage the students directly! Walk through the four stages of a balanced Daily Healthy Routine from waking early to restful sleep.',
    grassrootsAction: 'Lead a 30-second posture stretch and three calm belly breaths with the audience.',
  },
  {
    id: 5,
    numberLabel: '05',
    shortTitle: 'Nutrition & Home Cooking',
    kicker: 'Slide 05 · Healthy Nutrition – The Ayurvedic Way',
    title: 'Healthy Nutrition and Home Cooking',
    subtitle:
      'A thriving home kitchen is our first pharmacy — rich in fresh seasonal produce, local whole grains, nourishing fats, and mindful cooking.',
    motto: 'Eat Well – Live Well',
    layout: 'nutrition',
    bgImage: imgNutritionHarvest,
    bgImageAlt: 'Abundant woven basket overflowing with fresh seasonal Indian vegetables, fruits, pulses, grains, coconut, and golden ghee',
    bgPosition: 'center right',
    featureImage: imgNutritionHarvest,
    featureImageAlt: 'Fresh seasonal local produce, whole grains, lentils, and natural healthy fats',
    featureCaption: 'Fresh seasonal local foods nourish growing children and support village farmers',
    bullets: [
      'Choose fresh, seasonal, locally grown foods over distant packaged snacks',
      'Fill every plate with vibrant fruits and leafy green vegetables',
      'Include nourishing whole grains, millets, lentils, and pulses',
      'Use traditional healthy fats in moderation: sesame, coconut, and pure ghee',
      'Limit ultra-processed snacks, refined flours, and sugary drinks',
    ],
    speakerNotes:
      'Highlight how traditional Indian home cooking already holds deep Ayurvedic nutritional intelligence — affordable, local, delicious, and deeply protective.',
    grassrootsAction: 'Encourage one colourful local vegetable and one whole grain in every school tiffin.',
  },
  {
    id: 6,
    numberLabel: '06',
    shortTitle: 'Parents & Teachers',
    kicker: 'Slide 06 · Shared Stewardship at Home & School',
    title: 'Roles of Parents and Teachers',
    subtitle:
      'Children flourish when home and school speak the same language of care — parents nurturing healthy kitchens and teachers modeling joyful balance.',
    motto: 'Healthy Family · Healthy Teachers · Healthy Learning',
    layout: 'parents-teachers',
    bgImage: imgParentsTeachers,
    bgImageAlt: 'Smiling mother and father cooking colourful fresh vegetables with their young child at home',
    bgPosition: 'center right',
    featureImage: imgParentsTeachers,
    featureImageAlt: 'Parents and child preparing nutritious home food together in morning sunlight',
    featureCaption: 'Toggle between Parents, Teachers, or Both Roles to focus your discussion',
    bullets: [
      'Parents provide wholesome seasonal meals, healthy home habits, and warm emotional support',
      'Teachers foster stress-free classrooms, encourage yoga breaks, and model healthy living',
      'Together, families and educators build an unbroken circle of preventive care',
    ],
    speakerNotes:
      'Use the interactive role filter to speak specifically to Parents and then to Teachers, celebrating both as daily health champions.',
    grassrootsAction: 'Pair parent nutrition workshops with simple 5-minute teacher-led classroom breathing breaks.',
  },
  {
    id: 7,
    numberLabel: '07',
    shortTitle: 'Yoga & Safe Self-Care',
    kicker: 'Slide 07 · Yoga, Wellness & Natural Home Care',
    title: 'Emotional Wellbeing, Yoga and Safe Self-Care',
    subtitle:
      'Calm breath steadies the mind, gentle yoga strengthens the body, and simple Ayurvedic kitchen remedies offer safe everyday comfort.',
    motto: 'Natural Care, Naturally · Yoga for a Healthy, Happy Life',
    layout: 'wellbeing-remedies',
    bgImage: imgYogaSunrise,
    bgImageAlt: 'Children meditating and practicing calm breathing outdoors in golden morning sunlight',
    bgPosition: 'center right',
    featureImage: imgHerbsMortar,
    featureImageAlt: 'Fresh Ayurvedic herbs, turmeric root, and spices for simple safe home remedies',
    featureCaption: 'Simple Ayurvedic kitchen support complements qualified medical care',
    bullets: [
      'Improves physical health, posture, and classroom concentration',
      'Reduces stress and anxiety through gentle breathing and meditation',
      'Builds strength, flexibility, and emotional calmness for all ages',
    ],
    speakerNotes:
      'Review the four simple Ayurvedic kitchen remedies and clearly remind families that safe self-care is for mild everyday ailments — persistent or serious symptoms always need a qualified doctor.',
    grassrootsAction: 'Share a printable one-page kitchen remedy guide with parents and village volunteers.',
  },
  {
    id: 8,
    numberLabel: '08',
    shortTitle: 'School-to-Village Programme',
    kicker: 'Slide 08 · Adjacent Villages & Community Action Plan',
    title: 'School-to-Village Community Programme',
    subtitle:
      'Extending wellness beyond school walls — uniting teachers, MHO volunteers, parents, and neighbouring villages in practical grassroots action.',
    motto: 'Healthy Villages – A Healthy Nation · Together for Better Health',
    layout: 'school-to-village',
    bgImage: imgVillageCommunity,
    bgImageAlt: 'Indian rural village community gathering warmly under a shady banyan tree near cottages and green kitchen gardens',
    bgPosition: 'center right',
    featureImage: imgVillageCommunity,
    featureImageAlt: 'Teachers, volunteers, and villagers meeting together under a shady banyan tree',
    featureCaption: 'Click each programme pillar to highlight how schools and adjacent villages collaborate',
    bullets: [
      'Community health awareness programmes in schools and adjacent villages',
      'Nutrition and kitchen garden initiatives with medicinal and food plants',
      'Clean drinking water, handwashing, and village sanitation drives',
      'Regular preventive health camps and training MHO volunteers & teachers in APHC',
    ],
    speakerNotes:
      'Walk through the 4-stage Community Action Plan showing how the school becomes a practical hub for neighbouring villages through gardens, hygiene, camps, and volunteer training.',
    grassrootsAction: 'Launch a shared school-and-village herb & vegetable garden corner with MHO volunteers.',
  },
  {
    id: 9,
    numberLabel: '09',
    shortTitle: 'Working Together',
    kicker: 'Slide 09 · Our Shared Commitment',
    title: 'Working Together for a Healthier Nation',
    subtitle:
      'For healthy children, healthy families, healthy villages, and a healthy nation — every small daily step creates lasting change.',
    motto: 'Health Care Begins at the Grassroots · Prevention is Better than Cure',
    layout: 'healthier-nation',
    bgImage: imgVillageCommunity,
    bgImageAlt: 'Lush sunlit Indian village community gathered peacefully surrounded by green fields and gardens',
    bgPosition: 'center center',
    featureImage: REFERENCE_POSTER_SRC,
    featureImageAlt: 'Complete 16-panel Ayurvedic Primary Health Care visual overview poster',
    featureCaption: 'Click the visual overview poster to expand all 16 APHC reference cards',
    bullets: [
      'Healthy children and confident, caring families',
      'Reduced preventable disease burden across communities',
      'Stronger, happier, and more productive villages',
      'A compassionate, healthier nation built from the grassroots',
    ],
    speakerNotes:
      'Close warmly by inviting everyone — children, parents, teachers, and village neighbours — to become active partners in building a healthier society. Click the visual poster card to show the full 16-card community summary.',
    grassrootsAction: 'Invite attendees to join the upcoming school-to-village orientation and kitchen garden drive.',
  },
];
