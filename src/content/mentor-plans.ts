import type { L } from "@/lib/i18n";

/** Mentor subscription plans (source: "BeBrave: mentorlar üçün tarif planları"). Features not built yet are intentionally left out. */
export const mentorPlans = {
  eyebrow: { az: "Mentorlar üçün dashboard planları", en: "Dashboard plans for mentors" } as L,
  title: { az: "BeBrave Dashboard planını seç", en: "Choose your BeBrave Dashboard plan" } as L,
  lead: {
    az: "Bu planlar BeBrave Dashboard-dakı mentor hesabı üçündür: menteelərin sayı, tapşırıqlar, yol xəritələri və quizlər plandan asılıdır. Mentor kimi müraciət et, komandamızla görüş və hesabını al. Pulsuz başla, qrupun böyüdükcə növbəti plana keç. Hər yeni mentora 14 gün Brave Pro pulsuz verilir, kart tələb olunmur.",
    en: "These plans are for your mentor account on the BeBrave Dashboard: your number of mentees, tasks, roadmaps and quizzes depends on the plan. Apply as a mentor, meet our team and get your account. Start free and move up as your group grows. Every new mentor gets 14 days of Brave Pro free, no card needed.",
  },
  billing: { monthly: { az: "Aylıq", en: "Monthly" } as L, yearly: { az: "İllik", en: "Yearly" } as L, label: { az: "Ödəniş dövrü", en: "Billing period" } as L },
  perMonth: { az: "/ay", en: "/mo" } as L,
  perYear: { az: "/il", en: "/yr" } as L,
  popular: { az: "Ən sərfəli", en: "Best value" } as L,
  billedYearly: { az: "illik ödənişlə", en: "billed yearly" } as L,
  perMentee: { az: "Bir mentee üçün ayda", en: "Per mentee, per month" } as L,
  trial: { az: "Mentor kimi müraciət et", en: "Apply as a mentor" } as L,
  startFree: { az: "Mentor kimi müraciət et", en: "Apply as a mentor" } as L,
  trialNote: { az: "Müraciətdən sonra komandamız səninlə əlaqə saxlayır və hesab məlumatlarını təqdim edir. Kart tələb olunmur; sınaq bitəndə hesab avtomatik Pulsuz plana keçir.", en: "After you apply our team gets in touch and sends you your account details. No card required; when the trial ends your account moves to Free automatically." } as L,
  compareTitle: { az: "Dashboard planlarının müqayisəsi", en: "Compare Dashboard plans" } as L,
  feature: { az: "İmkan", en: "Feature" } as L,
  everyTitle: { az: "Hər planda pulsuz", en: "Free on every plan" } as L,
  every: [
    { az: "Mesajlaşma və bildirişlər", en: "Messaging and notifications" },
    { az: "Təqvim və şəxsi planlar", en: "Calendar and personal plans" },
    { az: "Tapşırıqları yoxlamaq, qiymətləndirmək və vaxtını uzatmaq", en: "Review, grade and extend tasks" },
    { az: "Profil, SWOT, Google Drive bağlantısı", en: "Profile, SWOT, Google Drive link" },
    { az: "Öz sertifikatlarını əlavə etmək, rəyləri oxumaq, digər mentorları görmək", en: "Add your own certificates, read reviews, see other mentors" },
  ] as L[],
  note: {
    az: "Menteelər ödəniş etmir: onların imkanları mentorun planından asılıdır.",
    en: "Mentees never pay: what they can do depends on their mentor's plan.",
  },
  plans: [
    {
      id: "free", name: { az: "Pulsuz", en: "Free" } as L, who: { az: "Sınamaq istəyən mentor", en: "For mentors who want to try it" } as L,
      monthly: 0, yearly: 0, yearlyPerMonth: null as number | null, gift: null as L | null, perMentee: null as number | null,
      highlights: [
        { az: "1 mentee", en: "1 mentee" }, { az: "Ayda 10 tapşırıq", en: "10 tasks a month" },
        { az: "1 aktiv yol xəritəsi", en: "1 active roadmap" }, { az: "1 saxlanılan quiz", en: "1 saved quiz" },
      ] as L[],
    },
    {
      id: "plus", name: { az: "Brave Plus", en: "Brave Plus" } as L, who: { az: "Fərdi mentorluq edən", en: "For one-to-one mentors" } as L,
      monthly: 9.9, yearly: 99, yearlyPerMonth: 8.25, gift: { az: "2 ay hədiyyə", en: "2 months free" } as L, perMentee: 1.65,
      highlights: [
        { az: "5 mentee", en: "5 mentees" }, { az: "Ayda 100 tapşırıq", en: "100 tasks a month" },
        { az: "5 aktiv yol xəritəsi", en: "5 active roadmaps" }, { az: "15 saxlanılan quiz, 2 canlı quiz", en: "15 saved quizzes, 2 live quizzes" },
        { az: "Hazır nişanlar və ayda 5 sertifikat", en: "Ready-made badges, 5 certificates a month" },
      ] as L[],
    },
    {
      id: "pro", name: { az: "Brave Pro", en: "Brave Pro" } as L, who: { az: "Qrupla işləyən mentor", en: "For mentors working with groups" } as L,
      monthly: 14.9, yearly: 129, yearlyPerMonth: 10.75, gift: { az: "3 aydan çox hədiyyə", en: "3+ months free" } as L, perMentee: 0.72, featured: true,
      highlights: [
        { az: "15 mentee", en: "15 mentees" }, { az: "Limitsiz tapşırıq, yol xəritəsi və quiz", en: "Unlimited tasks, roadmaps and quizzes" },
        { az: "5 canlı quiz eyni anda", en: "5 live quizzes at once" }, { az: "Öz nişanlarını yarat, ayda 20 sertifikat", en: "Create your own badges, 20 certificates a month" },
        { az: "Mentee və qiymətləri Excel-ə ixrac", en: "Export mentees and grades to Excel" },
      ] as L[],
    },
  ],
  // Comparison rows: free / plus / pro. "∞" = unlimited, "—" = not included.
  groups: [
    {
      title: { az: "Tədris", en: "Teaching" } as L,
      rows: [
        [{ az: "Mentee sayı", en: "Mentees" }, "1", "5", "15"],
        [{ az: "Tapşırıq (ayda)", en: "Tasks (per month)" }, "10", "100", "∞"],
        [{ az: "Aktiv yol xəritəsi", en: "Active roadmaps" }, "1", "5", "∞"],
        [{ az: "Bir yol xəritəsində mərhələ", en: "Stages per roadmap" }, "5", "10", "20"],
        [{ az: "Saxlanılan quiz", en: "Saved quizzes" }, "1", "15", "∞"],
        [{ az: "Bir quizdə sual", en: "Questions per quiz" }, "10", "30", "50"],
        [{ az: "Canlı quiz (eyni anda)", en: "Live quizzes (at once)" }, "1", "2", "5"],
      ],
    },
    {
      title: { az: "Motivasiya və inkişaf", en: "Motivation and growth" } as L,
      rows: [
        [{ az: "Menteeyə sertifikat", en: "Mentee certificates" }, { az: "Cəmi 1", en: "1 in total" }, { az: "Ayda 5", en: "5 a month" }, { az: "Ayda 20", en: "20 a month" }],
        [{ az: "Nişanlar", en: "Badges" }, "—", { az: "Hazır nişanlar", en: "Ready-made" }, { az: "Hazır və öz nişanların", en: "Ready-made and your own" }],
        [{ az: "Vərdiş izləyici (bir menteeyə)", en: "Habit tracker (per mentee)" }, { az: "3 vərdiş", en: "3 habits" }, { az: "8 vərdiş", en: "8 habits" }, { az: "10 vərdiş", en: "10 habits" }],
        [{ az: "Private Room", en: "Private Room" }, "—", "∞", "∞"],
        [{ az: "Kitabxanaya resurs əlavə etmək", en: "Add resources to the library" }, { az: "Yalnız oxumaq", en: "Read only" }, "∞", "∞"],
      ],
    },
    {
      title: { az: "İdarəetmə", en: "Management" } as L,
      rows: [
        [{ az: "Mentee və qiymətləri Excel-ə ixrac", en: "Export mentees and grades to Excel" }, "—", "—", "✓"],
        [{ az: "Silinənlərin saxlanması", en: "Deleted items kept for" }, { az: "15 gün", en: "15 days" }, { az: "30 gün", en: "30 days" }, { az: "30 gün", en: "30 days" }],
      ],
    },
  ] as { title: L; rows: [L, ...string[] | L[]][] }[],
};
