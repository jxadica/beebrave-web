/**
 * Copy that rarely changes (heroes, mission, values, roadmap steps).
 * Frequently changing content (experts, reviews, programs, events, FAQs, team,
 * partners, gallery, stats) lives in the database and is edited in /admin.
 */
import type { L } from "@/lib/i18n";

type Item = { title: L; text: L; tag?: L };

export const home = {
  meta: {
    title: { az: "BeeBrave | Gənclərin İnkişafı və Liderlik Platforması", en: "BeeBrave | Youth Development & Leadership Platform" },
    description: {
      az: "Be Brave gənclərin şəxsi və peşəkar inkişaf platformasıdır: qeyri-formal təhsil, mentorluq, real layihələr və güclü icma.",
      en: "Be Brave is a personal and professional development platform for young people: non-formal education, mentorship, real projects and a strong community.",
    },
  },
  hero: {
    eyebrow: { az: "Hərəkətə Keç!", en: "Take Action!" },
    title: { az: "Potensialını Üzə Çıxar,", en: "Unlock Your Potential," },
    accent: { az: "Gələcəyini Özün Yarat!", en: "Build Your Own Future!" },
    text: {
      az: "Be Brave gənclərin şəxsi və peşəkar inkişaf platformasıdır. Burada qeyri-formal təhsil, real təcrübə və güclü icma bir araya gəlir. Biz gənclərlə, gənclər üçün və gənclər tərəfindən öyrənirik.",
      en: "Be Brave is a personal and professional development platform for young people, where non-formal education, real experience and a strong community come together. We learn with youth, for youth and by youth.",
    },
    image: "/wp-content/uploads/2026/03/1.4-2.png",
  },
  story: {
    eyebrow: { az: "Bizim Hekayəmiz", en: "Our Story" },
    title: { az: "Burada sadəcə öyrənmirsən. Sınayır, yaradır, əlaqələr qurur və inkişaf edirsən.", en: "You don't just learn here. You try, create, connect and grow." },
    paragraphs: [
      { az: "BeeBrave gənclərin öz potensialını kəşf etməsi, yeni bacarıqlar qazanması və real təcrübə əldə etməsi üçün yaradılmış inkişaf platformasıdır.", en: "BeeBrave is a development platform created so young people can discover their potential, gain new skills and get real experience." },
      { az: "Mentorluqdan layihələrə, təlimlərdən beynəlxalq imkanlara qədər müxtəlif yollarla gənclərə öz istiqamətlərini tapmaq və ideyalarını hərəkətə keçirmək üçün dəstək oluruq.", en: "From mentorship to projects, from trainings to international opportunities, we help young people find their direction and put their ideas into action." },
      { az: "Çünki bizcə inkişaf hazır cavablar tapmaq deyil, öz yolunu qurmaqdır.", en: "Because to us, growth isn't about finding ready-made answers — it's about building your own path." },
    ] as L[],
    link: { az: "BeeBrave-in hekayəsi və missiyası haqqında daha ətraflı öyrən", en: "Learn more about BeeBrave's story and mission" },
    image: "/wp-content/uploads/2026/05/image-6.webp",
  },
  projects: {
    title: { az: "Reallaşdırdığımız", en: "Our" },
    accent: { az: "Layihələr", en: "Projects" },
    lead: { az: "Cəmiyyətdə dəyişiklik yaradan və gənclərə yeni qapılar açan təşəbbüslərimizlə tanış ol. Hər layihə yeni bir imkandır!", en: "Meet the initiatives that create change in society and open new doors for young people. Every project is a new opportunity!" },
    allTitle: { az: "Bütün Layihələr", en: "All Projects" },
    allText: { az: "Layihələrimizin məqsədləri, fəaliyyət istiqamətləri, əldə olunan nəticələr və gənclər üçün yaratdığı imkanlar haqqında daha ətraflı məlumat əldə edin.", en: "Find out more about our projects' goals, focus areas, results and the opportunities they create for young people." },
  },
  roadmap: {
    title: { az: "Liderlik Yol Xəritən", en: "Your Leadership Roadmap" },
    lead: { az: "Sən müraciət edirsən, biz birlikdə növbəti addımı müəyyənləşdiririk.", en: "You apply, and together we figure out the next step." },
    steps: [
      { title: { az: "Bizimlə Əlaqə Saxla", en: "Get in Touch" }, text: { az: "Maraqlandığın istiqaməti seç və bizimlə əlaqə saxla. Sənin məqsədlərini və gözləntilərini dinləyirik.", en: "Choose the direction you're interested in and contact us. We listen to your goals and expectations." } },
      { title: { az: "Səni Daha Yaxından Tanıyaq", en: "Let's Get to Know You" }, text: { az: "Qısa görüş və ya söhbət zamanı maraqlarını, bacarıqlarını və inkişaf etmək istədiyin istiqamətləri öyrənirik.", en: "In a short meeting or chat we learn about your interests, skills and where you want to grow." } },
      { title: { az: "Sənə Uyğun İmkanı Tapırıq", en: "We Find the Right Fit" }, text: { az: "Məqsədlərinə uyğun proqram, layihə, mentorluq və ya digər inkişaf imkanını birlikdə müəyyənləşdiririk.", en: "Together we pick the program, project, mentorship or other opportunity that matches your goals." } },
      { title: { az: "İlk Addımı Birlikdə Atırıq", en: "We Take the First Step Together" }, text: { az: "Proqrama qoşulduqdan sonra proses boyunca sənə dəstək göstəririk, öyrənir, sınayır, real təcrübə qazanır və inkişaf edirsən.", en: "Once you join, we support you throughout — you learn, experiment, gain real experience and grow." } },
    ] as Item[],
  },
  reviews: { title: { az: "BeeBrave-dən sonra nə dəyişdi?", en: "What changed after BeeBrave?" } },
  mentorship: {
    title: { az: "Mentorluq", en: "Our Mentorship" },
    accent: { az: "Proqramlarımız", en: "Programs" },
    lead: { az: "Təcrübəli mentorların dəstəyi ilə məqsədlərinə daha sürətli çat. Müxtəlif istiqamətlər üzrə hazırlanmış mentorluq proqramlarımız gənclərin inkişafını praktik təcrübə ilə dəstəkləyir.", en: "Reach your goals faster with experienced mentors. Our mentorship programs across different areas support young people's growth through practical experience." },
    items: [
      { title: { az: "Layihə Əsaslı Mentorluq", en: "Project-Based Mentorship" }, text: { az: "Nəzəriyyəni unut. Real layihələrdə işləyərək prosesləri təcrübə ilə öyrən və idarə et.", en: "Forget theory. Learn and manage processes hands-on by working on real projects." } },
      { title: { az: "Təlim Əsaslı Mentorluq", en: "Training-Based Mentorship" }, text: { az: "Təlimçilik bacarıqlarını inkişaf etdir, biliklərini auditoriyaya düzgün çatdırmağın yollarını mənimsə.", en: "Develop your training skills and learn how to deliver your knowledge to an audience." } },
      { title: { az: "Karyera Mentorluğu", en: "Career Mentorship" }, text: { az: "Peşəkar gələcəyini planlaşdır. CV hazırlanması, müsahibələr və əmək bazarı üçün fərdi strategiya qur.", en: "Plan your professional future. Build a personal strategy for your CV, interviews and the job market." } },
      { title: { az: "Fərdi Mentorluq", en: "Personal Mentorship" }, text: { az: "Sırf sənə özəl yanaşma. Şəxsi hədəflərini müəyyən et və onlara çatmaq üçün fərdi planla irəlilə.", en: "An approach just for you. Set your personal goals and move towards them with an individual plan." } },
      { title: { az: "Peer-to-Peer Mentorluq", en: "Peer-to-Peer Mentorship" }, text: { az: "Gəncdən gəncə dəstək! Öz həmyaşıdınla eyni dildə danış, təcrübə bölüş və birlikdə inkişaf et.", en: "Youth-to-youth support! Speak the same language as your peers, share experience and grow together." } },
      { title: { az: "Beynəlxalq Layihələrə Müraciət üçün Mentorluq", en: "Mentorship for International Applications" }, text: { az: "Dünyaya açıl. Xaricdə təhsil, mübadilə proqramları və beynəlxalq layihələrə uğurlu müraciət qaydalarını öyrən.", en: "Open up to the world. Learn how to apply successfully for study abroad, exchanges and international projects." } },
    ] as Item[],
  },
  experts: {
    title: { az: "Ekspertlərimizlə Tanış Ol", en: "Meet Our Experts" },
    lead: { az: "Öz icmalarında müsbət dəyişikliklərə rəhbərlik edən qeyri-adi istedadlar.", en: "Exceptional talents leading positive change in their communities." },
  },
  impact: { title: { az: "Təsirimiz Rəqəmlərlə", en: "Our Impact in Numbers" } },
  contact: {
    title: { az: "Bizimlə Əlaqə Saxlayın", en: "Contact Us" },
    lead: { az: "Sualın var, yoxsa komandamıza qoşulmaq istəyirsən? Mesajını yaz, ən qısa zamanda sənə geri dönək!", en: "Have a question or want to join our team? Send us a message and we'll get back to you soon!" },
    image: "/wp-content/uploads/2026/03/contact-bebrave.webp",
  },
  // ---- Home v2 extras
  /** Text running around the spinning hero badge */
  badge: { az: "Cəsarətli ol • Hərəkətə keç • ", en: "Be brave • Take action • " },
  /** Scrolling ticker under the hero */
  marquee: [
    { az: "Qeyri-formal təhsil", en: "Non-formal education" },
    { az: "Mentorluq", en: "Mentorship" },
    { az: "Real layihələr", en: "Real projects" },
    { az: "Liderlik", en: "Leadership" },
    { az: "Beynəlxalq imkanlar", en: "International opportunities" },
    { az: "Güclü icma", en: "Strong community" },
    { az: "Könüllülük", en: "Volunteering" },
  ] as L[],
  /** "With youth, for youth, by youth" */
  philosophy: [
    { az: "Gənclərlə", en: "With youth" },
    { az: "Gənclər üçün", en: "For youth" },
    { az: "Gənclər tərəfindən", en: "By youth" },
  ] as L[],
  carousel: {
    prev: { az: "Əvvəlki rəy", en: "Previous review" },
    next: { az: "Növbəti rəy", en: "Next review" },
  },
  scroll: { az: "Aşağı sürüşdür", en: "Scroll down" },
};

export const about = {
  meta: {
    title: { az: "BeeBrave Haqqında | Gənclərin İnkişafı və Liderlik Platforması", en: "About BeeBrave | Youth Development & Leadership Platform" },
    description: { az: "Be Brave – qeyri-formal təhsil vasitəsilə gənclərin potensialını üzə çıxaran, öyrənmə, təcrübə və icmanı birləşdirən dinamik mühit.", en: "Be Brave is a dynamic environment that unlocks young people's potential through non-formal education, combining learning, experience and community." },
  },
  hero: {
    eyebrow: { az: "Biz Kimik?", en: "Who We Are" },
    title: { az: "Gənclərin Gücü ilə Yaradılan İnkişaf Platforması", en: "A Development Platform Built by the Power of Youth" },
    text: { az: "Be Brave – qeyri-formal təhsil vasitəsilə gənclərin potensialını üzə çıxaran, öyrənmə, təcrübə və icmanı birləşdirən dinamik bir mühitdir.", en: "Be Brave is a dynamic environment that unlocks young people's potential through non-formal education, bringing together learning, experience and community." },
    image: "/wp-content/uploads/2026/05/image-5.webp",
  },
  story: {
    title: { az: "Bizim Hekayəmiz", en: "Our Story" },
    paragraphs: [
      { az: "Biz inanırıq ki, gənclər böyük bir gücə malikdir və bir-birlərini ən yaxşı başa düşən elə gənclərin özüdür.", en: "We believe young people hold great power — and that young people understand each other best." },
      { az: "Çox vaxt gənclər yaşca böyüklərdən öyrənməkdə çətinlik çəkir və ya ortaq dil tapa bilmirlər.", en: "Young people often find it hard to learn from older generations or to find common ground with them." },
      { az: "Məhz bu boşluğu doldurmaq üçün Be Brave olaraq yola çıxdıq. Fəlsəfəmiz sadədir: “Gənclərlə, gənclər üçün və gənclər tərəfindən”.", en: "We set out as Be Brave to fill exactly that gap. Our philosophy is simple: “With youth, for youth, by youth”." },
      { az: "Biz stereotipləri qırır, gənclərin bir-birinə mentorluq etdiyi və birlikdə böyüdüyü müasir bir öyrənmə məkanı təklif edirik.", en: "We break stereotypes and offer a modern learning space where young people mentor each other and grow together." },
    ] as L[],
    image: "/wp-content/uploads/2026/05/image-6.webp",
  },
  services: [
    { title: { az: "Təlimlər", en: "Trainings" }, text: { az: "Şəxsi inkişaf, beynəlxalq layihələr və qeyri-formal təhsil metodologiyaları üzrə interaktiv və təcrübi təlimlər təşkil edirik.", en: "We run interactive, hands-on trainings on personal development, international projects and non-formal education methods." } },
    { title: { az: "Mentorluq", en: "Mentorship" }, text: { az: "Layihə, təlim və karyera əsaslı fərdi və “peer-to-peer” dəstək proqramları ilə gəncləri düzgün hədəfə yönləndiririk.", en: "We guide young people towards the right goals with project-, training- and career-based personal and peer-to-peer support programs." } },
    { title: { az: "İcma", en: "Community" }, text: { az: "Gənclərin özlərini təhlükəsiz, qəbul olunmuş və dəyərli hiss etdikləri fəal, bərabərhüquqlu və kreativ şəbəkə qururuq.", en: "We build an active, equal and creative network where young people feel safe, accepted and valued." } },
  ] as Item[],
  team: { title: { az: "Komandamız", en: "Our Team" } },
  values: {
    title: { az: "\"BRAVE\" Nədir?", en: "What Is \"BRAVE\"?" },
    lead: { az: "Bizim adımız sadəcə bir söz deyil, gənclərə ötürmək istədiyimiz fundamental dəyərlərin məcmusudur:", en: "Our name isn't just a word — it's the set of core values we want to pass on to young people:" },
    items: [
      { title: { az: "Belonging", en: "Belonging" }, text: { az: "Gənclərin özlərini qəbul olunmuş, təhlükəsiz və dəyərli hiss etdikləri inklüziv mühitin yaradılması.", en: "Creating an inclusive environment where young people feel accepted, safe and valued." } },
      { title: { az: "Resilience", en: "Resilience" }, text: { az: "Gənclərin çətinliklərə qarşı dözümlülüyünü, özünə inamını və çevik adaptasiya bacarıqlarını gücləndirmək.", en: "Strengthening young people's resilience, self-confidence and ability to adapt." } },
      { title: { az: "Active Citizenship", en: "Active Citizenship" }, text: { az: "Gənclərin cəmiyyətdə fəal iştirakı, qərarvermədə söz sahibi olması və sosial məsuliyyət daşıması.", en: "Young people taking an active part in society, having a say in decisions and taking social responsibility." } },
      { title: { az: "Value Based Learning", en: "Value Based Learning" }, text: { az: "Empati, bərabərlik, insan hüquqları və əməkdaşlıq üzərindən təcrübə ilə öyrənmək.", en: "Learning through experience based on empathy, equality, human rights and cooperation." } },
      { title: { az: "Empowerment", en: "Empowerment" }, text: { az: "Gənclərin daxili potensialını üzə çıxarmaq, təşəbbüs göstərməyə və öz həyatlarının lideri olmağa təşviq etmək.", en: "Unlocking young people's inner potential and encouraging them to take initiative and lead their own lives." } },
    ] as Item[],
  },
  cta: {
    title: { az: "Öz Hekayəni Be Brave ilə Yaz!", en: "Write Your Story with Be Brave!" },
    text: { az: "Hərəkətə keçmək, yeni bacarıqlar qazanmaq və fərq yaratmaq üçün heç vaxt gec deyil. Komandamızın bir parçası ol və potensialını dünyaya göstər!", en: "It's never too late to take action, gain new skills and make a difference. Become part of our team and show the world your potential!" },
    secondary: { az: "Layihələrimizə Bax", en: "See Our Projects" },
  },
};

export const forYouth = {
  meta: {
    title: { az: "Gənclər üçün Proqramlar və İmkanlar | BeeBrave", en: "Programs & Opportunities for Youth | BeeBrave" },
    description: { az: "Liderlik, mentorluq, təlim və praktiki inkişaf imkanları: Training New Trainers, Gənclərlə İş, Araşdırma Metodları, Brave Youth Forum.", en: "Leadership, mentorship, training and practical development: Training New Trainers, Youth Workers, Research Methods, Brave Youth Forum." },
  },
  hero: {
    eyebrow: { az: "Sənin Zamanındır!", en: "It's Your Time!" },
    title: { az: "Gənclər üçün İnkişaf və Liderlik Proqramları", en: "Development & Leadership Programs for Youth" },
    text: { az: "BeeBrave gənclər üçün liderlik, mentorluq, təlim və praktiki inkişaf imkanları təqdim edir. Real layihələrdə iştirak et, yeni bacarıqlar qazan və öz ideyalarını hərəkətə keçir.", en: "BeeBrave offers young people leadership, mentorship, training and hands-on development. Take part in real projects, gain new skills and put your ideas into action." },
    image: "/wp-content/uploads/2026/05/image-10.webp",
  },
  offers: {
    title: { az: "Gənclər üçün Hansı İmkanları Təklif Edirik?", en: "What Do We Offer Young People?" },
    lead: { az: "Nəzəriyyədən uzaq, tamamilə təcrübəyə əsaslanan proqramlarımızla öz gələcəyini bu gündən inşa et. Bizimlə qazanacağın fərqli təcrübələr:", en: "Build your future today with fully hands-on programs. Experiences you'll gain with us:" },
    items: [
      { title: { az: "Gənc Ekspertlər Şəbəkəsi", en: "Young Expert Network" }, text: { az: "Sahən üzrə təcrübə qazan, biliklərini paylaş və real təlim proseslərində iştirak et. “Young Expert Pool” vasitəsilə ekspertlik bacarıqlarını inkişaf etdir.", en: "Gain experience in your field, share knowledge and take part in real trainings. Grow your expertise through the Young Expert Pool." } },
      { title: { az: "Praktiki Mentorluq Dəstəyi", en: "Practical Mentorship" }, text: { az: "Təcrübəli gənclərin 1:1 mentorluğu ilə öz yerli və ya qlobal layihələrinizi real işlər görərək həyata keçirin.", en: "Carry out your local or global projects with 1:1 mentorship from experienced young people." } },
      { title: { az: "Sertifikasiya və Tanınma", en: "Certification & Recognition" }, text: { az: "Bitirdiyiniz hər bir qeyri-formal təhsil proqramının sonunda beynəlxalq standartlara uyğun rəsmi sertifikat əldə edin.", en: "Receive an official certificate meeting international standards after each non-formal education program you complete." } },
      { title: { az: "Beynəlxalq Düşərgələr və Mübadilə", en: "International Camps & Exchanges" }, text: { az: "Yeni ölkələr və mədəniyyətlərlə tanış ol, beynəlxalq əlaqələr qur və mübadilə proqramları ilə qlobal təcrübə qazan.", en: "Discover new countries and cultures, build international connections and gain global experience through exchanges." } },
      { title: { az: "Strateji İnkişaf və Vəkillik", en: "Strategic Development & Advocacy" }, text: { az: "İdeyalarını daha böyük auditoriyalara çatdırmağı, qərarvericilərlə effektiv ünsiyyət qurmağı və maraqlarını peşəkar şəkildə müdafiə etməyi öyrən.", en: "Learn to bring your ideas to larger audiences, communicate effectively with decision-makers and advocate professionally." } },
    ] as Item[],
  },
  roadmap: {
    title: { az: "Liderlik Yol Xəritən", en: "Your Leadership Roadmap" },
    lead: { az: "Hərəkata qoşulmaq üçün sadə addımlar.", en: "Simple steps to join the movement." },
    steps: [
      { title: { az: "Onlayn Müraciət Et", en: "Apply Online" }, text: { az: "Bizə öz hekayəndən və yaratmaq istədiyin dəyişiklik vizyonundan bəhs et.", en: "Tell us your story and the change you want to create." } },
      { title: { az: "Seçim Mərhələsini Keç", en: "Pass the Selection" }, text: { az: "Seçim komitəmiz müraciətləri sənin daxili motivasiyana və xəyallarına olan bağlılığına görə dəyərləndirir.", en: "Our selection committee assesses applications on your motivation and commitment to your dreams." } },
      { title: { az: "Təlimlərə Qoşul", en: "Join the Trainings" }, text: { az: "Ekspertlərlə birlikdə keçirilən intensiv, interaktiv və praktik bacarıqların artırılması sessiyalarında iştirak et.", en: "Take part in intensive, interactive, practical skill-building sessions with experts." } },
      { title: { az: "Mentorlarla Çalış", en: "Work with Mentors" }, text: { az: "Öz yerli layihəni reallaşdırmaq və uğurla idarə etmək üçün fərdi (1:1) mentor dəstəyi al.", en: "Get 1:1 mentor support to launch and run your own local project." } },
    ] as Item[],
  },
  active: { title: { az: "Aktiv Proqramlarımız", en: "Our Active Programs" } },
  community: {
    title: { az: "İcmanın Bir Parçası Ol", en: "Be Part of the Community" },
    text: { az: "Biz sadəcə bir QHT deyilik; biz yenilikçilərdən, xəyalpərəstlərdən və hərəkətə keçənlərdən ibarət böyük bir ailəyik. Səninlə eyni məqsədi və enerjini paylaşan həmyaşıdlarınla burada bağlantı qur!", en: "We're not just an NGO — we're a big family of innovators, dreamers and doers. Connect here with peers who share your goals and energy!" },
  },
  cta: {
    title: { az: "Cəsarətli Ol və İlk Addımını At!", en: "Be Brave and Take Your First Step!" },
    text: { az: "Öz gələcəyini dəyişdirmək və cəmiyyətə töhfə vermək üçün idealdan daha yaxşı zaman yoxdur. Be Brave komandası sənə dəstək olmağa tam hazırdır. Sən hazırsan?", en: "There's no better time to change your future and contribute to society. The Be Brave team is ready to support you. Are you ready?" },
    button: { az: "Müraciət Formu", en: "Application Form" },
  },
};

export const byYouth = {
  meta: {
    title: { az: "Gənclərin Uğur Hekayələri və Nailiyyətləri | BeeBrave", en: "Youth Success Stories & Achievements | BeeBrave" },
    description: { az: "BeeBrave-də qazandıqları təcrübəni real layihələrə, yeni bacarıqlara və uğurlara çevirən gənclərin hekayələri.", en: "Stories of young people who turned their BeeBrave experience into real projects, new skills and success." },
  },
  hero: {
    eyebrow: { az: "Gənclərin Səsi", en: "Youth Voices" },
    title: { az: "Gənclərin Uğur Hekayələri və Nailiyyətləri", en: "Youth Success Stories & Achievements" },
    text: { az: "Hər inkişaf yolunun arxasında bir hekayə var. BeeBrave-də qazandıqları təcrübəni real layihələrə, yeni bacarıqlara və uğurlara çevirən gənclərlə tanış ol.", en: "Behind every growth path there's a story. Meet young people who turned their BeeBrave experience into real projects, new skills and success." },
    image: "/wp-content/uploads/2026/05/image-98-1536x1023.webp",
  },
  journey: {
    eyebrow: { az: "İnkişaf Səyahəti", en: "Growth Journey" },
    quote: { az: "Mən özüməinamı və kommunikasiya bacarıqlarımı artırmaq üçün Be Brave-ə qoşuldum. Bura mənim üçün öz səsimi tapdığım və həyatımı tamamilə dəyişən bir təcrübəyə çevrildi.", en: "I joined Be Brave to build my self-confidence and communication skills. It became the place where I found my voice — an experience that completely changed my life." },
    steps: [
      { title: { az: "Əvvəl", en: "Before" }, text: { az: "İctimaiyyət qarşısında çıxış etməkdə çətinlik çəkir və peşəkar mühitlərdə özünəinam azlığı yaşayırdı.", en: "Struggled with public speaking and lacked confidence in professional settings." } },
      { title: { az: "BeeBrave-də", en: "At BeeBrave" }, text: { az: "6 aylıq İntensiv Mentorluq Proqramı və Liderlik Laboratoriyası.", en: "6-month Intensive Mentorship Program and Leadership Lab." } },
      { title: { az: "Sonra", en: "After" }, text: { az: "İcma səviyyəsində panel müzakirəsinə rəhbərlik etdi və ölkənin aparıcı QHT-lərindən birində kiçik layihə meneceri vəzifəsini qazandı.", en: "Led a community panel discussion and became a junior project manager at one of the country's leading NGOs." } },
    ] as Item[],
  },
  reviews: { title: { az: "Gənclər BeeBrave haqqında nə deyir?", en: "What young people say about BeeBrave" } },
  impact: {
    title: { az: "BeeBrave-in Gənclərin İnkişafına Təsiri", en: "BeeBrave's Impact on Young People" },
    lead: { az: "Biz hər bir gəncin daxilindəki liderə inanırıq. Həyata keçirdiyimiz qeyri-formal təhsil metodları ilə gənclərin həyatında yaratdığımız 4 əsas müsbət dəyişiklik:", en: "We believe in the leader inside every young person. Four key changes our non-formal education creates in young people's lives:" },
    items: [
      { title: { az: "Özünəinam və Özünüifadə", en: "Confidence & Self-Expression" }, text: { az: "Gənclər öz fikirlərini sərbəst ifadə etməyi, stereotipləri qırmağı və cəmiyyətdə öz səslərini duyurmağı öyrənirlər.", en: "Young people learn to speak freely, break stereotypes and make their voices heard." } },
      { title: { az: "Praktiki Layihə İdarəetməsi", en: "Hands-on Project Management" }, text: { az: "Üzvlərimiz sadəcə dinləyici olmurlar; onlar büdcə planlamasından tutmuş komanda rəhbərliyinə qədər real layihələri idarə edirlər.", en: "Our members don't just listen — they run real projects, from budgeting to leading teams." } },
      { title: { az: "Qlobal Baxış və Vəkillik", en: "Global Perspective & Advocacy" }, text: { az: "Beynəlxalq proqramlar və vəkillik təlimləri vasitəsilə gənclərimiz qlobal səviyyədə maraqları müdafiə etmək bacarığı qazanırlar.", en: "Through international programs and advocacy training, our youth learn to advocate on a global level." } },
      { title: { az: "Peşəkar Şəbəkə", en: "Professional Network" }, text: { az: "Gənclər həmyaşıdları, ekspertlər və QHT rəhbərləri ilə sıx əlaqələr quraraq gələcək karyeraları üçün möhkəm təməl atırlar.", en: "Young people build close ties with peers, experts and NGO leaders — a solid foundation for their careers." } },
    ] as Item[],
  },
  gallery: { title: { az: "Be Brave Ailəsindən Unudulmaz Anlar", en: "Unforgettable Moments from the Be Brave Family" } },
  cta: {
    title: { az: "Növbəti Uğur Hekayəsi Səninki Olsun!", en: "Make the Next Success Story Yours!" },
    text: { az: "Özünə inanmağın, yeni bacarıqlar qazanmağın və gələcəyini dəyişdirməyin tam zamanıdır. Be Brave icmasına qoşul və öz inkişaf səyahətini bu gün başlat!", en: "It's time to believe in yourself, gain new skills and change your future. Join the Be Brave community and start your journey today!" },
    button: { az: "İcmaya Qoşul", en: "Join the Community" },
  },
};

export const withYouth = {
  meta: {
    title: { az: "Gənc Ekspertlər və Təlimçilər Şəbəkəsi | BeeBrave", en: "Young Experts & Trainers Network | BeeBrave" },
    description: { az: "Young Expert Pool: gənclərin təlimçi, fasilitator, mentor və icma lideri kimi inkişafı, sertifikasiya və real layihələr.", en: "Young Expert Pool: growing as a trainer, facilitator, mentor and community leader, with certification and real projects." },
  },
  hero: {
    eyebrow: { az: "Gələcəyin Ekspertləri", en: "Experts of the Future" },
    title: { az: "Gənc Ekspertlər və İcma Liderləri Şəbəkəsi", en: "Young Experts & Community Leaders Network" },
    text: { az: "BeeBrave gənclərin yalnız iştirakçı deyil, həm də təlimçi, fasilitator, mentor və icma lideri kimi inkişaf etməsinə imkan yaradır. Təcrübə qazan, sertifikasiya əldə et və real layihələrə rəhbərlik et.", en: "BeeBrave lets young people grow not only as participants but as trainers, facilitators, mentors and community leaders. Gain experience, get certified and lead real projects." },
    primary: { az: "Ekspert Ol", en: "Become an Expert" },
    secondary: { az: "Fəaliyyətimizlə Tanış Ol", en: "See Our Work" },
    image: "/wp-content/uploads/2026/05/image-876543-1536x1083.webp",
  },
  pool: {
    title: { az: "Young Expert Pool", en: "Young Expert Pool" },
    lead: { az: "Peşəkarlığı və icma yönümlü fəaliyyəti ilə seçilən gənc təlimçi, fasilitator və mütəxəssislərin sürətlə böyüyən komandası.", en: "A fast-growing team of young trainers, facilitators and specialists known for their professionalism and community focus." },
    items: [
      { title: { az: "Yeni Nəsil Ekspertlərin Yetişdirilməsi", en: "Growing the Next Generation of Experts" }, text: { az: "Gələcəyin fasilitatorları üçün qeyri-formal təhsil metodologiyalarına əsaslanan davamlı inkişaf proqramları.", en: "Continuous development programs for future facilitators, based on non-formal education methods." } },
      { title: { az: "Rəsmi Tanınma və Sertifikasiya", en: "Official Recognition & Certification" }, text: { az: "Beynəlxalq standartlara uyğun, qazanılan təcrübə və peşəkarlığı rəsmən təsdiq edən xüsusi sertifikatlar.", en: "Certificates meeting international standards that officially confirm the experience and professionalism gained." } },
      { title: { az: "Tədris və Fasilitasiyada Yüksək Keyfiyyət", en: "High-Quality Teaching & Facilitation" }, text: { az: "Müasir pedaqoji yanaşmalara və yüksək keyfiyyətli təlim metodikalarına tam sadiqlik.", en: "Full commitment to modern teaching approaches and high-quality training methods." } },
    ] as Item[],
    note: { az: "Gənclər üçün təqdim etdiyimiz mentorluq proqramları ekspertlik yolunda ilk addımı atmağa kömək edir.", en: "Our mentorship programs for young people help you take the first step on the path to expertise." },
    image: "/wp-content/uploads/2026/05/image-8-1024x661.webp",
  },
  journey: {
    title: { az: "Ekspertlik Səyahəti", en: "The Expert Journey" },
    steps: [
      { title: { az: "Müraciət / Namizədlik", en: "Application / Nomination" }, text: { az: "Portfolionu bizə göndər və ya icma daxilindən namizəd göstəril.", en: "Send us your portfolio or get nominated from within the community." } },
      { title: { az: "Potensialın Artırılması", en: "Capacity Building" }, text: { az: "Qabaqcıl fasilitasiya və təlimçilik bacarıqları üzrə intensiv kurslarda iştirak et.", en: "Take intensive courses in advanced facilitation and training skills." } },
      { title: { az: "Sertifikasiya", en: "Certification" }, text: { az: "Be Brave-in rəsmi qeydiyyatlı gənc eksperti statusunu qazan.", en: "Earn the status of an officially registered Be Brave young expert." } },
      { title: { az: "İcra və Rəhbərlik", en: "Delivery & Leadership" }, text: { az: "Beynəlxalq tədbirlərə rəhbərlik et, təlimlər keç və qlobal miqyasda töhfə ver.", en: "Lead international events, run trainings and contribute globally." } },
    ] as Item[],
  },
  experts: {
    title: { az: "BeeBrave Ekspertləri ilə Tanış Ol", en: "Meet BeeBrave's Experts" },
    lead: { az: "Öz icmalarında müsbət dəyişikliklərə rəhbərlik edən qeyri-adi istedadlar.", en: "Exceptional talents leading positive change in their communities." },
  },
  join: {
    title: { az: "Gənc Ekspertlər Şəbəkəsinə Qoşulmaq İstəyirsən?", en: "Want to Join the Young Experts Network?" },
    button: { az: "Ekspert Kimi Müraciət Et", en: "Apply as an Expert" },
  },
  groups: {
    title: { az: "İşçi Qrupları", en: "Working Groups" },
    lead: { az: "İşçi qrupları gənclərin ortaq maraqlar ətrafında birləşərək yeni ideyalar inkişaf etdirdiyi və birgə layihələr həyata keçirdiyi əməkdaşlıq platformasıdır.", en: "Working groups are where young people come together around shared interests to develop ideas and run joint projects." },
    items: [
      { tag: { az: "Self-Mastery", en: "Self-Mastery" }, title: { az: "Fərdi İnkişaf", en: "Personal Growth" }, text: { az: "Emosional intellekt, liderlik dözümlülüyü və şüurlu məhsuldarlığın artırılması.", en: "Emotional intelligence, leadership resilience and mindful productivity." } },
      { tag: { az: "İnnovasiya", en: "Innovation" }, title: { az: "IT & Rəqəmsal Bacarıqlar", en: "IT & Digital Skills" }, text: { az: "Sosial rifah üçün veb-inkişaf, data savadlılığı və süni intellekt etikası.", en: "Web development for social good, data literacy and AI ethics." } },
      { tag: { az: "Peşəkar İnkişaf", en: "Professional Growth" }, title: { az: "Karyera Yüksəlişi", en: "Career Growth" }, text: { az: "Karyerasının başlanğıcında olan liderlər üçün mentorluq proqramları və peşəkar şəbəkə.", en: "Mentorship programs and a professional network for early-career leaders." } },
      { tag: { az: "Dərin Araşdırmalar", en: "Deep Research" }, title: { az: "Tədqiqat və İnnovasiya", en: "Research & Innovation" }, text: { az: "Gənclərin məşğulluğu və gələcək siyasət trendlərinə dair data əsaslı yanaşmalar.", en: "Data-driven approaches to youth employment and future policy trends." } },
      { tag: { az: "Sosial İnnovasiya", en: "Social Innovation" }, title: { az: "Sosial Təsir", en: "Social Impact" }, text: { az: "Yerli sosial kampaniyalar və beynəlxalq aktivizm hərəkatlarının təşkili.", en: "Organizing local social campaigns and international activism." } },
    ] as Item[],
  },
  gallery: {
    title: { az: "Canlı İcmamızdan Kadrlar", en: "Moments from Our Community" },
    lead: { az: "Keçirdiyimiz vorkşoplar və aktiv fəaliyyətlərimiz zamanı yaranan yüksək gənclik enerjisinin vizual əksi.", en: "The youthful energy of our workshops and activities, captured." },
  },
};

export const partnersPage = {
  meta: {
    title: { az: "Tərəfdaşlarımız və Əməkdaşlıq İmkanları | BeeBrave", en: "Our Partners & Collaboration | BeeBrave" },
    description: { az: "Be Brave gənclərin inkişafını təhsil, imkanlar, mentorluq və icma quruculuğu ilə dəstəkləyən təşkilatlarla əməkdaşlıq edir.", en: "Be Brave works with organizations that support young people through education, opportunities, mentorship and community building." },
  },
  hero: {
    eyebrow: { az: "Tərəfdaşlıq Gücü", en: "The Power of Partnership" },
    title: { az: "BeeBrave Tərəfdaşları və Əməkdaşlıq Şəbəkəsi", en: "BeeBrave Partners & Collaboration Network" },
    text: { az: "Be Brave gənclərin inkişafını təhsil, unikal imkanlar, mentorluq və icma quruculuğu vasitəsilə dəstəkləyən təşkilatlarla sıx əməkdaşlıq edir. Hər bir tərəfdaşımız üzvlərimizin yeni bacarıqlar qazanmasında və real iş dünyasına addım atmasında əvəzsiz rol oynayır.", en: "Be Brave works closely with organizations that support youth development through education, unique opportunities, mentorship and community building. Each partner plays a vital role in helping our members gain new skills and step into the real working world." },
  },
  list: { title: { az: "Birlikdə Çalışdığımız Qurumlar", en: "Organizations We Work With" } },
  benefits: {
    title: { az: "Tərəfdaşlıq Şəbəkəmizin Sənə Qazandırdıqları", en: "What Our Partner Network Gives You" },
    items: [
      { title: { az: "Öyrənmə İmkanları", en: "Learning Opportunities" }, text: { az: "Xüsusi olaraq gənclər üçün hazırlanmış interaktiv vorkşoplar, peşəkar təlimlər və təhsil proqramları.", en: "Interactive workshops, professional trainings and education programs designed for young people." } },
      { title: { az: "Tədbirlər və Şəbəkələşmə", en: "Events & Networking" }, text: { az: "Eksklüziv icma tədbirlərində, gənclər forumlarında və şəbəkələşmə görüşlərində ödənişsiz iştirak.", en: "Free access to exclusive community events, youth forums and networking meetups." } },
      { title: { az: "Mentorluq Dəstəyi", en: "Mentorship Support" }, text: { az: "Öz sahəsinin peşəkarı olan mütəxəssislərdən və sənaye liderlərindən fərdi (one-on-one) bələdçilik.", en: "One-on-one guidance from professionals and industry leaders." } },
      { title: { az: "Beynəlxalq Sertifikatlar", en: "International Certificates" }, text: { az: "İnkişaf proqramlarını və xüsusi bacarıq treklərini bitirdikdə qazanılan rəsmi tanınma sənədləri.", en: "Official recognition when you complete development programs and skill tracks." } },
      { title: { az: "Karyera Təcrübəsi", en: "Career Experience" }, text: { az: "Real iş mühitləri ilə tanışlıq, şirkətlərdə təcrübə imkanları və korporativ sahəyə ilkin addımlar.", en: "Exposure to real workplaces, internships and first steps into the corporate world." } },
      { title: { az: "Birgə Layihələr", en: "Joint Projects" }, text: { az: "Yüksək sosial təsirə malik real regional və beynəlxalq təşəbbüslərə birbaşa komanda üzvü kimi qoşulmaq şansı.", en: "The chance to join high-impact regional and international initiatives as a team member." } },
    ] as Item[],
  },
  cta: {
    title: { az: "Birlikdə Real Təsir Yaradırıq", en: "Together We Create Real Impact" },
    text: { az: "Qurduğumuz güclü tərəfdaşlıq əlaqələri vasitəsilə gənclərin öyrənməsi, liderliyi və fərdi inkişafı üçün möhkəm ekosistem inşa edirik. Bu hərəkata sən də qoşul.", en: "Through strong partnerships we build a solid ecosystem for young people's learning, leadership and personal growth. Join the movement." },
    button: { az: "Bizimlə Tərəfdaş Ol", en: "Partner with Us" },
  },
};

export const joinUs = {
  meta: {
    title: { az: "İcmamıza Qoşul | Be Brave", en: "Join Our Community | Be Brave" },
    description: { az: "Be Brave-ə müraciət et: mentorluq proqramları, beynəlxalq mübadilələr və real layihələr vasitəsilə liderlik səyahətinə başla.", en: "Apply to Be Brave: start your leadership journey through mentorship programs, international exchanges and real projects." },
  },
  hero: {
    eyebrow: { az: "Hərəkata Qoşul", en: "Join the Movement" },
    title: { az: "Be Brave İcmasının Bir Parçası Ol!", en: "Become Part of the Be Brave Community!" },
    text: { az: "İntensiv mentorluq proqramları, qlobal mədəniyyətlərarası mübadilələr və yüksək sosial təsirə malik yerli layihələr vasitəsilə real həyatda sənə lazım olacaq praktiki bacarıqlara yiyələn. Sənin liderlik səyahətin məhz buradan başlayır.", en: "Gain the practical skills you'll need in real life through intensive mentorship, global intercultural exchanges and high-impact local projects. Your leadership journey starts here." },
  },
  form: { title: { az: "Müraciət Formu", en: "Application Form" } },
  audience: {
    title: { az: "Be Brave Kimlər Üçündür?", en: "Who Is Be Brave For?" },
    items: [
      { title: { az: "Tələbələr", en: "Students" }, text: { az: "Praktiki təcrübə qazanaraq liderlik, komanda işi və effektiv kommunikasiya bacarıqlarını universitet illərindən formalaşdır.", en: "Build leadership, teamwork and communication skills through hands-on experience during university." } },
      { title: { az: "Gənc Peşəkarlar", en: "Young Professionals" }, text: { az: "Sahəvi layihələrə, fərdi mentorluq proqramlarına və eksklüziv gənc ekspert icmalarına qoşularaq karyeranda yüksəl.", en: "Advance your career through field projects, personal mentorship and exclusive young expert communities." } },
      { title: { az: "Könüllülər", en: "Volunteers" }, text: { az: "Cəmiyyətdə real müsbət dəyişikliklərə yol açan sosial təşəbbüslərə, yerli və beynəlxalq tədbirlərə birbaşa təşkilatçı kimi dəstək ol.", en: "Support social initiatives and local and international events as an organizer and create real change." } },
      { title: { az: "Mentorlar", en: "Mentors" }, text: { az: "Öz zəngin təcrübəni, peşəkar baxışını və biliklərini bizimlə bölüşərək yeni nəsil gənc liderlərin yetişməsinə bələdçilik et.", en: "Share your experience, professional insight and knowledge to guide the next generation of young leaders." } },
    ] as Item[],
  },
  why: {
    title: { az: "Niyə Be Brave İcmasına Qoşulmalısan?", en: "Why Join the Be Brave Community?" },
    items: [
      { title: { az: "Liderlik Bacarıqlarının İnkişafı", en: "Leadership Development" }, text: { az: "Yüksək məsuliyyət tələb edən real layihə mühitlərində özünəinamını artır, kütlə qarşısında sərbəst çıxış etməyi və komandaları idarə etməyi öyrən.", en: "Build confidence in real, high-responsibility projects, and learn to speak in public and lead teams." } },
      { title: { az: "Mentorluq və Qlobal Şəbəkə", en: "Mentorship & Global Network" }, text: { az: "Dünyanın dörd bir yanından olan peşəkar mentorlar, sahə mütəxəssisləri və səninlə eyni hədəfi paylaşan aktiv gənclərlə güclü əlaqələr qur.", en: "Connect with professional mentors, specialists and active young people from around the world who share your goals." } },
      { title: { az: "Real və Praktiki İmkanlar", en: "Real, Practical Opportunities" }, text: { az: "Sadəcə nəzəriyyə ilə kifayətlənmə; cəmiyyətə birbaşa fayda verən və real nəticələri olan layihələrdə, beynəlxalq düşərgə və forumlarda aktiv iştirak et.", en: "Go beyond theory: take part in projects with real results, international camps and forums." } },
      { tag: { az: "İnkişaf Yolu", en: "Growth Path" }, title: { az: "Tanınma və Fərdi Yüksəliş", en: "Recognition & Personal Growth" }, text: { az: "İstənilən CV-də səni digərlərindən fərqləndirəcək rəsmi sertifikatlar, real iş dünyası təcrübəsi və fərdi inkişafın üçün sistemli bir yol xəritəsi qazan.", en: "Earn official certificates that make your CV stand out, real work experience and a clear roadmap for your growth." } },
    ] as Item[],
  },
  reviews: { title: { az: "İnkişafın Səsi", en: "Voices of Growth" } },
};

export const formCopy = {
  name: { az: "Ad və Soyad", en: "Full name" },
  email: { az: "E-poçt ünvanı", en: "Email address" },
  phone: { az: "Telefon nömrəsi", en: "Phone number" },
  program: { az: "Xidmət sahəsi", en: "Program" },
  category: { az: "Müraciət edən şəxsin kateqoriyası", en: "Applicant category" },
  cv: { az: "CV yükləyin (PDF, maks. 5 MB)", en: "Upload CV (PDF, max 5 MB)" },
  motivation: { az: "Motivasiya məktubu", en: "Motivation letter" },
  message: { az: "Mesajınız", en: "Your message" },
  choose: { az: "Seçin", en: "Choose" },
  submit: { az: "Göndərin", en: "Send" },
  sending: { az: "Göndərilir…", en: "Sending…" },
  success: { az: "Təşəkkürlər! Müraciətiniz qəbul olundu. Tezliklə sizinlə əlaqə saxlayacağıq.", en: "Thank you! Your application was received. We'll be in touch soon." },
  contactSuccess: { az: "Təşəkkürlər! Mesajınız göndərildi.", en: "Thank you! Your message was sent." },
  error: { az: "Xəta baş verdi. Zəhmət olmasa sahələri yoxlayın və yenidən cəhd edin.", en: "Something went wrong. Please check the fields and try again." },
  programs: ["Training New Trainers", "Brave Youth Forum", "Young Expert Pool", { az: "İşçi Qrupları", en: "Working Groups" }, { az: "Mentorluq Proqramlarımız", en: "Mentorship Programs" }, { az: "Digər", en: "Other" }] as (string | L)[],
  categories: [
    { value: "mentor", label: { az: "Mentor", en: "Mentor" } },
    { value: "student", label: { az: "Tələbə", en: "Student" } },
    { value: "young-professional", label: { az: "Gənc Peşəkar", en: "Young Professional" } },
  ],
};

export const eventsPage = {
  meta: {
    title: { az: "Tədbirlər | BeeBrave", en: "Events | BeeBrave" },
    description: { az: "BeeBrave-in qarşıdakı və keçmiş tədbirləri: təlimlər, forumlar, vorkşoplar və icma görüşləri.", en: "Upcoming and past BeeBrave events: trainings, forums, workshops and community meetups." },
  },
  hero: {
    eyebrow: { az: "Tədbirlər", en: "Events" },
    title: { az: "Bizimlə Növbəti Tədbirdə Görüşək", en: "See You at Our Next Event" },
    text: { az: "Təlimlər, forumlar, vorkşoplar və icma görüşləri — BeeBrave-in bütün tədbirləri bir yerdə.", en: "Trainings, forums, workshops and community meetups — all BeeBrave events in one place." },
  },
};

export const expertsPage = {
  meta: {
    title: { az: "Ekspertlərimiz | BeeBrave", en: "Our Experts | BeeBrave" },
    description: { az: "BeeBrave-in sertifikatlı gənc ekspertləri, fasilitatorları və təlimçiləri.", en: "BeeBrave's certified young experts, facilitators and trainers." },
  },
  title: { az: "Ekspertlərimiz", en: "Our Experts" },
  lead: { az: "Be Brave tərəfindən sertifikatlaşdırılmış gənc ekspertlər, fasilitatorlar və təlimçilər.", en: "Young experts, facilitators and trainers certified by Be Brave." },
  types: {
    junior: { az: "Gənc Ekspert", en: "Junior Expert" },
    senior: { az: "Baş Ekspert", en: "Senior Expert" },
    facilitator: { az: "Fasilitator", en: "Facilitator" },
  },
  verifiedText: {
    az: "Bu şəxs Be Brave tərəfindən sertifikatlaşdırılmış ekspertdir. Bu səhifə sertifikatdakı QR kod vasitəsilə təsdiq üçün istifadə olunur.",
    en: "This person is an expert certified by Be Brave. This page is used to verify the QR code on their certificate.",
  },
};
