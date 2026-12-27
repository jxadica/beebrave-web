/**
 * Initial content, taken from the live WordPress site (Nov 2026).
 * Used to fill the database (`npm run db:seed`) and as a fallback when no
 * DATABASE_URL is set (local design work).
 */
import type {
  Expert, Review, Program, EventItem, Story, TeamMember, Partner, GalleryImage, Faq, SiteSettings,
} from "@/lib/types";

const U = "/wp-content/uploads";

export const settingsSeed: SiteSettings = {
  email: "info@beebrave.org",
  phone: "+994 77 355 89 09",
  phoneHref: "+9947773558909",
  address: { az: "Bakı, Azərbaycan", en: "Baku, Azerbaijan" },
  socials: {
    linkedin: "https://www.linkedin.com/company/be-brave-nep/",
    instagram: "https://www.instagram.com/bebrave.nep/",
    whatsapp: "https://whatsapp.com/channel/0029VbB1sRnDzgTB0vons20M",
    facebook: "https://www.facebook.com/968814189644788",
  },
  dashboardUrl: "https://dashboard.beebrave.org/",
  // Numbers as shown on each page of the old site (no verified totals yet).
  stats: {
    home: [
      { key: "participants", value: "200+", label: { az: "Dəstəklənən gənc iştirakçı", en: "Young participants supported" } },
      { key: "programs", value: "60+", label: { az: "Keçirilmiş təlim və mentorluq proqramı", en: "Training & mentorship programs held" } },
      { key: "projects", value: "15+", label: { az: "Yerli və beynəlxalq layihə təşəbbüsü", en: "Local & international project initiatives" } },
    ],
    about: [
      { key: "participants", value: "200+", label: { az: "İştirakçı", en: "Participants" } },
      { key: "projects", value: "20+", label: { az: "Uğurlu layihə", en: "Successful projects" } },
      { key: "mentors", value: "13+", label: { az: "Mentor", en: "Mentors" } },
    ],
    "by-youth": [
      { key: "participants", value: "200+", label: { az: "Aktiv iştirakçı", en: "Active participants" } },
      { key: "projects", value: "50+", label: { az: "Tamamlanmış layihə", en: "Completed projects" } },
      { key: "success", value: "92%", label: { az: "Uğur göstəricisi", en: "Success rate" } },
      { key: "international", value: "20+", label: { az: "Beynəlxalq layihə təşəbbüsü", en: "International project initiatives" } },
    ],
  },
};

// ---------------------------------------------------------------------------
// Experts — all 27 pages that have printed QR certificates. Slugs must never change.
// ---------------------------------------------------------------------------
const expertNames: [slug: string, name: string][] = [
  ["azerin-mehdiyeva", "Azərin Mehdiyeva"],
  ["nigar-mustafayeva", "Nigar Mustafayeva"],
  ["nargiz-habibullayeva", "Nərgiz Həbibullayeva"],
  ["seid-aliyev", "Səid Əliyev"],
  ["aide-kerimova", "Aidə Kərimova"],
  ["sahibe-ibrahimova", "Sahibə İbrahimova"],
  ["nihad-hesenzade", "Nihad Həsənzadə"],
  ["ceyhun-ismayilov", "Ceyhun İsmayilov"],
  ["lale-qarasova", "Lalə Qaraşova"],
  ["suleyman-meherremov", "Süleyman Məhərrəmov"],
  ["solmaz-ismayilova", "Solmaz İsmayilova"],
  ["gulnaz-eliyeva", "Gülnaz Əliyeva"],
  ["aysel-mansurova", "Aysel Mansurova"],
  ["esmer-agayeva", "Əsmər Ağayeva"],
  ["ilkin-eliyev", "İlkin Əliyev"],
  ["durna-dadasova", "Durna Dadaşova"],
  ["nihad-sefi", "Nihad Şəfi"],
  ["fatime-babayeva", "Fatimə Babayeva"],
  ["mahire-alesgerova", "Mahirə Ələsgərova"],
  ["cahan-zeynalova", "Cahan Zeynalova"],
  ["fidan-balakisiyeva", "Fidan Balakişiyeva"],
  ["fidan-huseynova", "Fidan Hüseynova"],
  ["fidan-ahmadova", "Fidan Əhmədova"],
  ["nihat-hasanzade", "Nihat Həsənzadə"],
  ["maryam-tarverdiyeva", "Məryəm Tarverdiyeva"],
  ["cahandar-bedelov", "Cahandar Bədəlov"],
  ["gulay-qasimova", "Gulay Qasimova"],
];

const featuredExperts: Record<string, Partial<Expert>> = {
  "azerin-mehdiyeva": {
    code: "EXP-024",
    title: { az: "Qeyri-formal təhsil mütəxəssisi", en: "Non-formal education specialist" },
    bio: {
      az: "Gənclər proqramlarının dizaynı və interaktiv təlim metodologiyaları üzrə ekspert. Yerli səviyyədə fərdi inkişaf layihələrinin idarə olunmasında QHT-lərə məsləhətçi dəstəyi verir.",
      en: "Expert in youth program design and interactive training methodologies. Advises NGOs on running local personal development projects.",
    },
  },
  "nigar-mustafayeva": {
    code: "EXP-025",
    title: { az: "Layihə meneceri (PM)", en: "Project Manager (PM)" },
    bio: {
      az: "İdeyaları real uğurlara çevirən aparıcı qüvvə. Be Brave-in yerli və beynəlxalq proqramlarının yüksək keyfiyyətlə və vaxtında icra olunmasını təmin edir.",
      en: "The driving force that turns ideas into real results. Makes sure Be Brave's local and international programs are delivered on time and to a high standard.",
    },
    photo: `${U}/2026/05/nigar_mustafayeva.webp`,
  },
  "nargiz-habibullayeva": {
    code: "EXP-026",
    title: { az: "Maliyyə planlaşdırılması və analitika meneceri", en: "Financial Planning & Analytics Manager" },
    bio: {
      az: "Platformanın maliyyə dayanıqlığını təmin edən strateq. Layihələrin fandreynqinq proqramlarını, büdcə planlaşdırılmasını və maliyyə modellərini idarə edir.",
      en: "The strategist behind the platform's financial sustainability. Manages fundraising programs, budget planning and financial models for projects.",
    },
    photo: `${U}/2026/05/N%C9%99rgiz-H%C9%99bibillayeva.webp`,
  },
};

export const expertsSeed: Expert[] = expertNames.map(([slug, name], i) => ({
  slug,
  name,
  type: "facilitator",
  featured: slug in featuredExperts,
  listed: true,
  sortOrder: i,
  qrIssuedAt: "2026-06-24T00:00:00.000Z",
  ...featuredExperts[slug],
}));

// ---------------------------------------------------------------------------
export const reviewsSeed: Review[] = [
  {
    id: 1, name: "Nərgiz Həbibullayeva", role: { az: "Mentorluq məzunu", en: "Mentorship graduate" }, category: "mentorship", pages: ["home"], sortOrder: 1,
    quote: {
      az: "Bu proqram mənə həm yeni biliklər qazandırdı, həm də fərqli baxış bucaqları təqdim etdi. Burada əldə etdiyim təcrübə mənim üçün çox dəyərlidir.",
      en: "This program gave me new knowledge and fresh perspectives. The experience I gained here is very valuable to me.",
    },
  },
  {
    id: 2, name: "Aysel Yadigarova", role: { az: "Mentorluq məzunu", en: "Mentorship graduate" }, category: "mentorship", pages: ["home"], sortOrder: 2,
    quote: {
      az: "BeBrave sayəsində özümə daha çox güvənməyə başladım. Mentor dəstəyi ilə hədəflərimi müəyyənləşdirdim və gələcək planlarım daha aydın oldu.",
      en: "Thanks to BeBrave I started trusting myself more. With my mentor's support I set my goals and my plans for the future became clearer.",
    },
  },
  {
    id: 3, name: "Leyla M.", role: { az: "Mentorluq məzunu", en: "Mentorship graduate" }, category: "mentorship", pages: ["home"], sortOrder: 3,
    quote: {
      az: "BeBrave-də özümü rahat hiss etdim və çox şey öyrəndim. Mentorla söhbətlər mənə qərarlarımı daha inamla verməyə kömək etdi.",
      en: "I felt at ease at BeBrave and learned a lot. Talking with my mentor helped me make decisions with more confidence.",
    },
  },
  {
    id: 4, name: "Aydan Əliyeva", role: { az: "Layihə İştirakçısı & Üzv", en: "Project Participant & Member" }, category: "training", pages: ["by-youth", "join-us"], sortOrder: 4,
    quote: {
      az: "Be Brave-in beynəlxalq layihələrinə qoşulmaq dünyagörüşümü tamamilə dəyişdi. Fərqli mədəniyyətlərdən olan gənclərlə qurduğum güclü şəbəkə (netvörkinq) mənə həm yeni dostlar qazandırdı, həm də gələcək hədəflərimi netləşdirməyə kömək etdi.",
      en: "Joining Be Brave's international projects completely changed how I see the world. The network I built with young people from different cultures brought me new friends and helped me sharpen my goals.",
    },
  },
  {
    id: 5, name: "Kənan Qasımov", role: { az: "TNT (Training New Trainers) Məzunu", en: "TNT (Training New Trainers) Graduate" }, category: "training", pages: ["by-youth", "join-us"], sortOrder: 5,
    quote: {
      az: "Təlimlərə qoşulmazdan əvvəl auditoriya qarşısında danışmağa çəkinirdim. Be Brave sayəsində bu qorxumu geridə qoydum. İndi həmyaşıdlarıma fərdi inkişaf mövzularında sərbəst şəkildə vorkşoplar keçə bilirəm!",
      en: "Before the trainings I was afraid of speaking in front of an audience. Be Brave helped me leave that fear behind — now I run personal development workshops for my peers with ease!",
    },
  },
  {
    id: 6, name: "Fidan Hüseynova", role: { az: "Brave Youth Forum İştirakçısı", en: "Brave Youth Forum Participant" }, category: "training", pages: ["by-youth", "join-us"], sortOrder: 6,
    quote: {
      az: "Universiteti yeni bitirmişdim və hansı sahədən başlayacağımı bilmirdim. Buradakı aktiv mühit, keçirilən maraqlı seminarlar və gənclərin enerjisi mənə öz potensialımı kəşf etmək üçün düzgün istiqamət verdi.",
      en: "I had just graduated and didn't know where to start. The active environment, the seminars and the energy of the young people here pointed me in the right direction to discover my potential.",
    },
  },
  {
    id: 7, name: "Leyla Məmmədova", role: { az: "Be Brave Baş Mentoru (Məzun)", en: "Be Brave Head Mentor (Alumna)" }, category: "mentorship", pages: ["by-youth", "join-us"], sortOrder: 7,
    quote: {
      az: "Bu platformaya sıravi üzv olaraq gəlmişdim, lakin mentorluq hazırlıq proqramını bitirdikdən sonra böyük məsuliyyət qazandım. İndi yeni gələn gənclərin fərdi inkişaf yoluna bələdçilik etmək sözlə ifadə olunmayacaq qədər qürurvericidir.",
      en: "I came to this platform as a regular member, but after the mentor training program I took on real responsibility. Guiding newcomers on their personal growth journey makes me prouder than words can say.",
    },
  },
  {
    id: 8, name: "Orxan Hüseynov", role: { az: "Karyera Mentoru (Məzun)", en: "Career Mentor (Alumnus)" }, category: "mentorship", pages: ["by-youth", "join-us"], sortOrder: 8,
    quote: {
      az: "Be Brave mənə gəncdən gəncə (peer-to-peer) dəstək olmağın metodologiyasını öyrətdi. Hazırda mentor kimi gənclərin CV hazırlamaqdan tutmuş, ilk peşəkar iş təkliflərini alana qədər keçdikləri uğurlu yolda onların yanında olmaq mənə böyük motivasiya verir.",
      en: "Be Brave taught me the methodology of peer-to-peer support. As a mentor, being there for young people from their first CV to their first job offer motivates me enormously.",
    },
  },
  {
    id: 9, name: "Nərmin Sultanova", role: { az: "Layihə Əsaslı Mentor (Məzun)", en: "Project-Based Mentor (Alumna)" }, category: "mentorship", pages: ["by-youth", "join-us"], sortOrder: 9,
    quote: {
      az: "Özüm layihə idarəetməsini burada öyrəndim, mentorluq təlimlərindən sonra isə digər gənclərin sosial təşəbbüslərini reallığa çevirmələrinə dəstək verməyə başladım. Be Brave daxilindəki lideri kəşf edib onu böyütmək üçün mükəmməl məkandır.",
      en: "I learned project management here myself, and after the mentor trainings I began helping other young people turn their social initiatives into reality. Be Brave is the perfect place to discover and grow the leader within.",
    },
  },
  // PLACEHOLDER reviews (home only): sample text so the carousel can be designed/tested.
  // Replace with real participant quotes (or publish real ones in the DB) before launch.
  {
    id: 10, name: "Səbinə R.", role: { az: "Proqram iştirakçısı", en: "Program participant" }, category: "general", pages: ["home"], sortOrder: 10,
    quote: {
      az: "Burada ilk dəfə fikirlərimi açıq bölüşməyin nə qədər vacib olduğunu hiss etdim. Komanda ruhu və dəstək mühiti məni çox motivasiya etdi.",
      en: "Here I first felt how important it is to share my ideas openly. The team spirit and supportive atmosphere motivated me a lot.",
    },
  },
  {
    id: 11, name: "Elvin T.", role: { az: "Təlim iştirakçısı", en: "Training participant" }, category: "general", pages: ["home"], sortOrder: 11,
    quote: {
      az: "Təlimlər həm nəzəri, həm də praktiki idi. Öyrəndiklərimi dərhal tətbiq edə bildim və komanda ilə işləmək bacarığım xeyli artdı.",
      en: "The trainings were both theoretical and practical. I could apply what I learned right away and my teamwork skills improved a lot.",
    },
  },
  {
    id: 12, name: "Günel A.", role: { az: "Könüllü", en: "Volunteer" }, category: "general", pages: ["home"], sortOrder: 12,
    quote: {
      az: "Könüllü olaraq qoşulduğum gündən yeni dostlar, yeni bacarıqlar və böyük bir icma qazandım. Be Brave mənim üçün ikinci ailəyə çevrildi.",
      en: "Since joining as a volunteer I've gained new friends, new skills and a great community. Be Brave became a second family to me.",
    },
  },
  {
    id: 13, name: "Rəşad M.", role: { az: "Forum iştirakçısı", en: "Forum participant" }, category: "general", pages: ["home"], sortOrder: 13,
    quote: {
      az: "Forumda tanış olduğum insanlar mənə karyera yolumda yeni imkanlar açdı. Bu cür platformların gənclər üçün nə qədər önəmli olduğunu anladım.",
      en: "The people I met at the forum opened new opportunities on my career path. I realised how important platforms like this are for young people.",
    },
  },
  {
    id: 14, name: "Türkan Q.", role: { az: "Mentorluq iştirakçısı", en: "Mentorship participant" }, category: "mentorship", pages: ["home"], sortOrder: 14,
    quote: {
      az: "Mentorum mənə yalnız məsləhət vermədi, həm də özümə inanmağı öyrətdi. Artıq hədəflərimə doğru əminliklə addımlayıram.",
      en: "My mentor didn't just give advice, they taught me to believe in myself. Now I move toward my goals with confidence.",
    },
  },
];

// ---------------------------------------------------------------------------
export const programsSeed: Program[] = [
  {
    slug: "young-expert-pool", sortOrder: 1, status: "ongoing", showOnHome: true, showAsActive: false,
    title: { az: "Young Expert Pool", en: "Young Expert Pool" },
    summary: { az: "Yeni nəsil gənc ekspertlərin yetişdirilməsi, sertifikasiyası və onların peşəkar mühitdə tanıdılması.", en: "Training and certifying a new generation of young experts and introducing them to the professional world." },
    image: `${U}/2026/05/image-1.webp`,
  },
  {
    slug: "training-new-trainers", sortOrder: 2, status: "open", showOnHome: true, showAsActive: true,
    title: { az: "Training New Trainers", en: "Training New Trainers" },
    summary: { az: "Qeyri-formal təhsil sahəsində güclü və kreativ təlimçilər ordusu yaratmaq üçün xüsusi proqram.", en: "A dedicated program to build a strong, creative community of trainers in non-formal education." },
    description: { az: "Təsirli və yaddaqalan təlimləri necə dizayn edib auditoriyaya çatdırmağı peşəkarlarından öyrən.", en: "Learn from professionals how to design and deliver impactful, memorable trainings." },
    gains: { az: "Fasilitasiya bacarıqları, vorkşop dizaynı metodologiyası və həmyaşıd kouçinqi (peer coaching) alətləri.", en: "Facilitation skills, workshop design methodology and peer coaching tools." },
    duration: { az: "10 günlük intensiv proqram.", en: "10-day intensive program." },
    audience: { az: "Təhsil sahəsinə marağı olan və icma liderliyinə can atan 18-30 yaş arası gənclər.", en: "Young people aged 18–30 interested in education and community leadership." },
    image: `${U}/2026/05/image-2.webp`,
  },
  {
    slug: "youth-workers", sortOrder: 3, status: "open", showOnHome: true, showAsActive: true,
    title: { az: "Gənclərlə İş", en: "Youth Workers" },
    summary: { az: "Gənclərlə işləyən şəxslərin peşəkarlığının artırılması və effektiv metodologiyaların mənimsənilməsi.", en: "Raising the professionalism of people who work with youth and adopting effective methodologies." },
    description: { az: "Gənclər icmaları ilə effektiv çalışmaq və onlara düzgün dəstək göstərmək üçün lazımi peşəkar bacarıqları mənimsə.", en: "Master the professional skills needed to work effectively with youth communities and support them well." },
    gains: { az: "QHT idarəetməsi, maliyyələşmə strategiyaları (fandreynqinq) və gənclər siyasəti üzrə vəkillik alətləri.", en: "NGO management, fundraising strategies and youth policy advocacy tools." },
    duration: { az: "3 aylıq sertifikasiya proqramı.", en: "3-month certification program." },
    audience: { az: "Peşəkar baxımdan böyümək istəyən aktiv könüllülər və QHT sahəsinə yeni başlayan gənc əməkdaşlar.", en: "Active volunteers who want to grow professionally and young staff new to the NGO sector." },
    image: `${U}/2026/05/image-3.webp`,
  },
  {
    slug: "research-methods", sortOrder: 4, status: "open", showOnHome: true, showAsActive: true,
    title: { az: "Araşdırma Metodları", en: "Research Methods" },
    summary: { az: "Gənclər sahəsində dataya əsaslanan araşdırmaların aparılması və analiz bacarıqlarının inkişafı.", en: "Data-driven research in the youth field and building analytical skills." },
    description: { az: "Akademik və sosial layihələrin həyata keçirilməsi üçün praktiki tədqiqat bacarıqlarına yiyələn.", en: "Gain practical research skills for academic and social projects." },
    gains: { az: "Data toplama üsulları, tədqiqat etikası və analitik hesabatların hazırlanması qaydaları.", en: "Data collection methods, research ethics and how to write analytical reports." },
    duration: { az: "6 həftəlik onlayn modul.", en: "6-week online module." },
    audience: { az: "Portfoliosunu gücləndirmək və tədqiqat sahəsində irəliləmək istəyən tələbələr və gənc araşdırmaçılar.", en: "Students and young researchers who want to strengthen their portfolio and advance in research." },
    image: `${U}/2026/05/image-4.webp`,
  },
  {
    slug: "brave-youth-forum", sortOrder: 5, status: "open", showOnHome: true, showAsActive: true,
    title: { az: "Brave Youth Forum", en: "Brave Youth Forum" },
    summary: { az: "Gənclərin fəal iştirakçılığını, şəbəkələşməsini və aktual mövzuların müzakirəsini təmin edən böyük platforma.", en: "A large platform for youth participation, networking and discussion of current issues." },
    description: { az: "Digər gənc liderlərlə bir araya gələrək aktual mövzuları müzakirə et, şəbəkələş və yeni ideyalarını bölüş.", en: "Meet other young leaders to discuss current topics, network and share new ideas." },
    gains: { az: "Geniş əlaqələr qurmaq (netvörkinq) imkanı, liderlik təcrübəsi və ortaq layihələr üçün maliyyə dəstəyi.", en: "Networking opportunities, leadership experience and funding for joint projects." },
    duration: { az: "Hər il keçirilən 3 günlük sammit.", en: "Annual 3-day summit." },
    audience: { az: "Dünyada müsbət dəyişiklik yaratmaq istəyən fəal gənclər və vizyoner liderlər.", en: "Active young people and visionary leaders who want to create positive change." },
    image: `${U}/2026/05/image-2-1.webp`,
  },
];

// ---------------------------------------------------------------------------
// Events: new section — empty until added in the admin.
export const eventsSeed: EventItem[] = [];

export const storiesSeed: Story[] = [];

// ---------------------------------------------------------------------------
export const teamSeed: TeamMember[] = [
  { id: 1, name: "Cəsur Mədətzadə", role: { az: "CEO", en: "CEO" }, photo: `${U}/2026/04/jasur.webp`, sortOrder: 1 },
  { id: 2, name: "Aydan Agayeva", role: { az: "Co-Founder, CPO", en: "Co-Founder, CPO" }, photo: `${U}/2026/05/aydan_aghayeva-863x1024.webp`, sortOrder: 2 },
  { id: 3, name: "Nərgiz Həbibillayeva", role: { az: "FP&A Manager", en: "FP&A Manager" }, photo: `${U}/2026/05/N%C9%99rgiz-H%C9%99bibillayeva.webp`, sortOrder: 3 },
  { id: 5, name: "Turkan Muradzade", role: { az: "CMO", en: "CMO" }, photo: `${U}/2026/06/turkan-muradzade.webp`, sortOrder: 5 },
  { id: 6, name: "Fidan Balakişiyeva", role: { az: "People and Community Manager", en: "People and Community Manager" }, photo: `${U}/2026/06/fidan-balakisiyeva.webp`, sortOrder: 6 },
  { id: 7, name: "Xədicə Canaliyeva", role: { az: "IT Director", en: "IT Director" }, photo: `${U}/2026/07/khadija-it_compressed-771x1024.webp`, sortOrder: 7 },
  { id: 8, name: "Rəvan Əliyev", role: { az: "Full Stack Developer", en: "Full Stack Developer" }, photo: `${U}/2026/12/ravan-aliyev.webp`, sortOrder: 8 },
];

export const partnersSeed: Partner[] = [
  {
    id: 1, name: "Forest Education", logo: `${U}/2026/05/forest-education-logo.webp`, sortOrder: 1,
    description: { az: "Gənclərin liderlik bacarıqlarının artırılması üçün xüsusi tədris proqramlarının dizaynı və qlobal sertifikasiya sistemləri üzrə sıx əməkdaşlıq.", en: "Close cooperation on designing leadership training programs for young people and on global certification systems." },
  },
  {
    id: 2, name: "Taghiyev Study Abroad", logo: `${U}/2026/05/tagiyev_logo.webp`, sortOrder: 2,
    description: { az: "Gələcəyin proqramçıları üçün yüksək səviyyəli texniki təlimlərin təşkili və birbaşa peşəkar təcrübə proqramlarına (staj) keçid imkanı.", en: "High-level technical training for future programmers and a direct path into professional internships." },
  },
  {
    id: 3, name: "AEGEE-Bakı", logo: `${U}/2026/05/aegee_baki_logo.webp`, sortOrder: 3,
    description: { az: "Üzvlərimizin yerli sosial layihələrə, dövlət proqramlarına və icma rəhbərliyi təşəbbüslərinə birbaşa inteqrasiya olunması.", en: "Direct integration of our members into local social projects, state programs and community leadership initiatives." },
  },
];

export const gallerySeed: GalleryImage[] = [
  { id: 1, page: "for-youth", src: `${U}/2026/05/image-1.webp`, sortOrder: 1 },
  { id: 2, page: "for-youth", src: `${U}/2026/05/image-2-1.webp`, sortOrder: 2 },
  { id: 3, page: "for-youth", src: `${U}/2026/05/image-3.webp`, sortOrder: 3 },
  { id: 4, page: "for-youth", src: `${U}/2026/05/image-4.webp`, sortOrder: 4 },
  { id: 5, page: "for-youth", src: `${U}/2026/12/ev-16.webp`, sortOrder: 5 },
  { id: 6, page: "for-youth", src: `${U}/2026/12/ev-18.webp`, sortOrder: 6 },
  { id: 7, page: "for-youth", src: `${U}/2026/12/ev-21.webp`, sortOrder: 7 },
  { id: 8, page: "for-youth", src: `${U}/2026/12/ev-38.webp`, sortOrder: 8 },
  { id: 9, page: "for-youth", src: `${U}/2026/12/ev-43.webp`, sortOrder: 9 },
  { id: 10, page: "for-youth", src: `${U}/2026/12/ev-46.webp`, sortOrder: 10 },
  { id: 11, page: "by-youth", src: `${U}/2026/05/image-32.webp`, sortOrder: 1 },
  { id: 12, page: "by-youth", src: `${U}/2026/05/image-98.webp`, sortOrder: 2 },
  { id: 13, page: "by-youth", src: `${U}/2026/05/image-5.webp`, sortOrder: 3 },
  { id: 14, page: "by-youth", src: `${U}/2026/05/image-8.webp`, sortOrder: 4 },
  { id: 15, page: "by-youth", src: `${U}/2026/12/ev-65.webp`, sortOrder: 5 },
  { id: 16, page: "by-youth", src: `${U}/2026/12/ev-68.webp`, sortOrder: 6 },
  { id: 17, page: "by-youth", src: `${U}/2026/12/ev-22.webp`, sortOrder: 7 },
  { id: 18, page: "by-youth", src: `${U}/2026/12/ev-25.webp`, sortOrder: 8 },
  { id: 19, page: "by-youth", src: `${U}/2026/12/ev-60.webp`, sortOrder: 9 },
  { id: 20, page: "by-youth", src: `${U}/2026/12/ev-53.webp`, sortOrder: 10 },
  { id: 21, page: "with-youth", src: `${U}/2026/05/image-2.webp`, sortOrder: 1 },
  { id: 22, page: "with-youth", src: `${U}/2026/05/image-6.webp`, sortOrder: 2 },
  { id: 23, page: "with-youth", src: `${U}/2026/05/image-7.webp`, sortOrder: 3 },
  { id: 24, page: "with-youth", src: `${U}/2026/05/image-9.webp`, sortOrder: 4 },
  { id: 25, page: "with-youth", src: `${U}/2026/05/image-876543.webp`, sortOrder: 5 },
  { id: 26, page: "with-youth", src: `${U}/2026/05/bebrave-member-45543_compressed.webp`, sortOrder: 6 },
  { id: 27, page: "with-youth", src: `${U}/2026/12/ev-32.webp`, sortOrder: 7 },
  { id: 28, page: "with-youth", src: `${U}/2026/12/ev-39.webp`, sortOrder: 8 },
  { id: 29, page: "with-youth", src: `${U}/2026/12/ev-56.webp`, sortOrder: 9 },
  { id: 30, page: "with-youth", src: `${U}/2026/12/ev-57.webp`, sortOrder: 10 },
];

// ---------------------------------------------------------------------------
let faqId = 0;
const f = (page: Faq["page"], qAz: string, aAz: string, qEn: string, aEn: string): Faq => ({
  id: ++faqId, page, sortOrder: faqId, question: { az: qAz, en: qEn }, answer: { az: aAz, en: aEn },
});

export const faqsSeed: Faq[] = [
  f("home", "Be Brave kimlər üçün nəzərdə tutulub?", "Be Brave şəxsi və peşəkar inkişaf etmək istəyən bütün gənclər üçün açıq platformadır.",
    "Who is Be Brave for?", "Be Brave is open to all young people who want to grow personally and professionally."),
  f("home", "Proqramlara qoşulmaq ödənişlidirmi?", "Proqramdan və layihədən asılı olaraq həm ödənişsiz, həm də xüsusi proqramlar mövcud ola bilər.",
    "Do the programs cost money?", "Depending on the program and project, there are both free and special programs."),
  f("home", "Mentorluq proqramlarına necə müraciət edə bilərəm?", "Aktiv proqramlar və müraciət formaları vebsaytımız və sosial media hesablarımız vasitəsilə paylaşılır.",
    "How can I apply to the mentorship programs?", "Active programs and application forms are shared on our website and social media accounts."),
  f("home", "Sertifikat təqdim olunurmu?", "Bəli, bir çox təlim, mentorluq və layihə proqramlarının sonunda iştirak sertifikatı təqdim edilir.",
    "Do you give certificates?", "Yes, many training, mentorship and project programs end with a certificate of participation."),
  f("home", "Beynəlxalq layihələrə müraciət üçün dəstək alıram?", "Bəli, beynəlxalq proqramlar və mübadilə imkanlarına müraciət prosesində mentor dəstəyi göstərilir.",
    "Do I get support applying to international projects?", "Yes, mentors support you when applying to international programs and exchanges."),

  f("about", "BeBrave nədir?", "BeBrave gənclərin şəxsi və peşəkar inkişafını dəstəkləyən, mentorluq, təlim, layihə və beynəlxalq imkanlar təqdim edən inkişaf platformasıdır. Məqsədimiz gənclərin potensialını üzə çıxarmaq və onların cəmiyyətdə müsbət təsir yaratmasına dəstək olmaqdır.",
    "What is BeBrave?", "BeBrave is a development platform that supports young people's personal and professional growth through mentorship, training, projects and international opportunities. Our goal is to unlock young people's potential and help them make a positive impact on society."),
  f("about", "BeBrave kimlər üçün nəzərdə tutulub?", "BeBrave öyrənmək, inkişaf etmək, yeni bacarıqlar qazanmaq və müxtəlif layihələrdə iştirak etmək istəyən gənclər üçün nəzərdə tutulub. Platformamız fərqli maraq və məqsədlərə sahib gənclərə açıqdır.",
    "Who is BeBrave for?", "BeBrave is for young people who want to learn, grow, gain new skills and take part in different projects. It's open to young people with all kinds of interests and goals."),
  f("about", "BeBrave hansı istiqamətlərdə fəaliyyət göstərir?", "BeBrave liderlik, mentorluq, şəxsi inkişaf, qeyri-formal təhsil, layihələrin idarə olunması, könüllülük və beynəlxalq imkanlar sahələrində fəaliyyət göstərir.",
    "What areas does BeBrave work in?", "Leadership, mentorship, personal development, non-formal education, project management, volunteering and international opportunities."),
  f("about", "BeBrave-in əsas məqsədi nədir?", "Əsas məqsədimiz gənclərin potensialını inkişaf etdirmək, onların yeni imkanlara çıxışını artırmaq və gələcəyin fəal, məsuliyyətli və təşəbbüskar liderlərinin formalaşmasına töhfə verməkdir.",
    "What is BeBrave's main goal?", "To develop young people's potential, widen their access to new opportunities and help shape active, responsible and proactive leaders of the future."),
  f("about", "BeBrave ilə necə əlaqə saxlaya bilərəm?", "Bizimlə əlaqə saxlamaq, sual vermək və ya əməkdaşlıq imkanlarını müzakirə etmək üçün Əlaqə səhifəsindəki formadan və ya sosial media hesablarımızdan istifadə edə bilərsiniz.",
    "How can I contact BeBrave?", "Use the contact form or our social media accounts to get in touch, ask a question or discuss cooperation."),

  f("for-youth", "Proqramlarda iştirak etmək üçün yaş məhdudiyyəti var?", "Layihələrimiz əsasən 18-30 yaş arası gənclərin inkişafı üçün nəzərdə tutulub.",
    "Is there an age limit for the programs?", "Our projects are mainly designed for young people aged 18–30."),
  f("for-youth", "Müraciətlərdə hansı kriteriyalara üstünlük verilir?", "Bizim üçün ən önəmli meyar sənin öyrənməyə olan həvəsin, daxili motivasiyan və komanda ilə işləmək istəyindir.",
    "What do you look for in applications?", "What matters most is your eagerness to learn, your inner motivation and your willingness to work in a team."),
  f("for-youth", "Təlimlər hansı formatda keçirilir?", "Layihədən asılı olaraq təlimlərimiz həm onlayn, həm də interaktiv şəkildə ofisimizdə və ya düşərgə şəraitində (oflayn) təşkil olunur.",
    "What format are the trainings in?", "Depending on the project, trainings are held online or in person — at our office or in camp settings."),
  f("for-youth", "Eyni anda bir neçə proqrama müraciət edə bilərəm?", "Bəli, marağına uyğun fərqli mentorluq və ya təlim proqramlarına müraciət edə bilərsən. Lakin hər birinə vaxt ayıra biləcəyindən əmin olmalısan.",
    "Can I apply to several programs at once?", "Yes, you can apply to different mentorship or training programs — just make sure you have time for each."),
  f("for-youth", "Be Brave layihələrində iştirak mənə gələcək karyeramda necə kömək edəcək?", "Burada qazanacağın praktiki bacarıqlar, layihə idarəetməsi təcrübəsi və sertifikatlar CV-ni gücləndirəcək və əmək bazarında səni önə çıxaracaq.",
    "How will Be Brave help my future career?", "The practical skills, project management experience and certificates you gain will strengthen your CV and make you stand out in the job market."),

  f("by-youth", "Layihələrdə iştirak etdikdən sonra platformada mentor olmaq mümkündür?", "Bəli, proqramlarımızı fərqlənmə ilə bitirən və liderlik potensialı göstərən gənclər xüsusi hazırlıq keçərək icmamızda mentor kimi fəaliyyət göstərirlər.",
    "Can I become a mentor after taking part?", "Yes — young people who complete our programs with distinction and show leadership potential go through special training and become mentors in our community."),
  f("by-youth", "Mən də bu uğur hekayələrinin bir parçası ola bilərəm? Sırf kimlər müraciət edə bilər?", "Əlbəttə! Özünü inkişaf etdirmək, yeni dostlar qazanmaq və icmada fəal olmaq istəyən 18-30 yaş arası bütün gənclər müraciət edə bilər. Heç bir ilkin təcrübə tələb olunmur, tək ehtiyacın olan şey cəsarətdir!",
    "Can I be part of these success stories? Who can apply?", "Of course! Anyone aged 18–30 who wants to grow, make new friends and be active in the community can apply. No prior experience needed — all you need is courage!"),
  f("by-youth", "Platformaya üzv olmaq mənə tam olaraq nə qazandıracaq?", "Burada müntəzəm təlimlərə qoşulacaq, yerli və beynəlxalq layihələrdə iştirak edəcək, güclü bir həmyaşıd şəbəkəsi (netvörkinq) quracaq və öz gələcək karyera yolunu daha aydın görəcəksən.",
    "What exactly will membership give me?", "Regular trainings, local and international projects, a strong peer network and a clearer view of your future career path."),
  f("by-youth", "Sıravi üzv kimi başlayıb necə mentor səviyyəsinə yüksələ bilərəm?", "Proses çox sadədir: İlk olaraq layihələrimizdə və təlimlərimizdə aktiv iştirak edirsən. Liderlik potensialı göstərən və digər gənclərə dəstək olmaq istəyən üzvlərimizi “Mentorluq Hazırlıq Proqramı”na dəvət edirik və onları peşəkar mentor kimi yetişdiririk.",
    "How do I go from member to mentor?", "It's simple: take an active part in our projects and trainings. We invite members who show leadership potential and want to support others to our Mentor Training Program and train them as professional mentors."),

  f("with-youth", "Young Expert Pool-a kimlər qoşula bilər?", "BeBrave dəyərlərini paylaşan, təlimçilik, liderlik və icma inkişafı sahəsində inkişaf etmək istəyən gənclər müraciət edə bilərlər.",
    "Who can join the Young Expert Pool?", "Young people who share BeBrave's values and want to grow in training, leadership and community development."),
  f("with-youth", "Ekspert olmaq üçün əvvəlki təcrübə vacibdirmi?", "Xeyr. Əsas meyar öyrənmək motivasiyası və inkişaf potensialıdır. Təcrübə üstünlük hesab oluna bilər.",
    "Do I need previous experience to become an expert?", "No. The main criteria are motivation to learn and potential to grow. Experience is a plus."),
  f("with-youth", "Ekspertlər hansı fəaliyyətlərdə iştirak edir?", "Ekspertlər təlimlər keçir, mentorluq edir, layihələrdə iştirak edir və müxtəlif icma təşəbbüslərinə rəhbərlik edirlər.",
    "What do experts do?", "Experts run trainings, mentor, take part in projects and lead community initiatives."),
  f("with-youth", "Sertifikasiya necə əldə olunur?", "Təlim və inkişaf mərhələlərini uğurla tamamlayan iştirakçılar BeBrave tərəfindən təqdim olunan sertifikat əldə edirlər.",
    "How do I get certified?", "Participants who successfully complete the training and development stages receive a BeBrave certificate."),
  f("with-youth", "Young Expert Pool beynəlxalq imkanlar təqdim edirmi?", "Bəli. Aktiv ekspertlər müxtəlif beynəlxalq layihələr, forumlar və əməkdaşlıq imkanları haqqında məlumatlandırılır və uyğun proqramlara yönləndirilirlər.",
    "Does the Young Expert Pool offer international opportunities?", "Yes. Active experts are informed about international projects, forums and partnerships and referred to suitable programs."),

  f("partners", "Tərəfdaş təşkilatların imkanlarından kimlər yararlana bilər?", "Be Brave platformasının qeydiyyatdan keçmiş bütün aktiv üzvləri və gənc ekspertləri tərəfdaşlarımızın təqdim etdiyi bütün eksklüziv proqramlara müraciət edə bilərlər.",
    "Who can use our partners' opportunities?", "All registered active members and young experts of Be Brave can apply to the exclusive programs our partners offer."),
  f("partners", "Bir təşkilat və ya şirkət olaraq Be Brave-ə necə tərəfdaş ola bilərik?", "Çox sadə! Səhifənin aşağısında yerləşən əlaqə vasitələri və ya birbaşa “Bizimlə Əlaqə” düyməsi vasitəsilə komandamızla əlaqə saxlaya bilərsiniz. Detalları və ortaq layihə imkanlarını müzakirə etməkdən məmnun olarıq.",
    "How can our organization partner with Be Brave?", "Simply contact our team using the contact details below or the “Contact Us” button. We'd be happy to discuss the details and joint project opportunities."),
  f("partners", "Be Brave hansı meyarlara əsasən tərəfdaş seçir?", "Biz gənclərin inkişafına real töhfə verən, sosial məsuliyyət daşıyan, şəffaf və qeyri-formal təhsil prinsiplərinə hörmətlə yanaşan yerli və beynəlxalq qurumlarla tərəfdaşlığa üstünlük veririk.",
    "How does Be Brave choose partners?", "We prefer local and international organizations that genuinely contribute to youth development, act responsibly and transparently, and respect the principles of non-formal education."),
];

export { legalPages as legalSeed } from "./legal";
