import type { L } from "@/lib/i18n";

/** Dashboard introduction: one side for mentees, one for mentors. Limits per plan live in mentor-plans.ts. */
export const dashboard = {
  eyebrow: { az: "BeBrave Dashboard", en: "BeBrave Dashboard" } as L,
  title: { az: "Mentorluğun davam etdiyi yer", en: "Where mentoring happens" } as L,
  lead: {
    az: "Dashboard BeBrave-in onlayn platformasıdır. Mentor və mentee görüşlər arasında da burada birlikdə işləyir: tapşırıqlar, hədəflər, təqvim və mesajlar bir yerdədir.",
    en: "The Dashboard is BeBrave's online platform. Mentors and mentees keep working together here between meetings, with tasks, goals, calendar and messages in one place.",
  } as L,
  switchLabel: { az: "Dashboard tərəfi", en: "Dashboard side" } as L,
  open: { az: "Dashboard-a daxil ol", en: "Open the Dashboard" } as L,
  mentee: {
    tab: { az: "Mentee tərəfi", en: "Mentee side" } as L,
    shotAlt: { az: "Mentee ana səhifəsi: fəaliyyət göstəriciləri, hədəf irəliləyişi və fokus taymeri (nümunə məlumatlar)", en: "Mentee home screen with activity figures, goal progress and a focus timer (sample data)" } as L,
    text: { az: "Nə edəcəyini və nə qədər irəlilədiyini bir baxışda gör.", en: "See what to do next and how far you have come." } as L,
    items: [
      { az: "Mentorun verdiyi tapşırıqlar və şəxsi planlar", en: "Tasks from your mentor and your own plans" },
      { az: "Hədəflər, mərhələlər və ümumi irəliləyiş", en: "Goals, milestones and overall progress" },
      { az: "Fokus taymeri, qeydlər və SWOT", en: "Focus timer, notes and SWOT" },
      { az: "Təqvim, təlim otaqları və mesajlar", en: "Calendar, training rooms and messages" },
    ] as L[],
  },
  mentor: {
    tab: { az: "Mentor tərəfi", en: "Mentor side" } as L,
    badge: { az: "Pulsuz plandan başla", en: "Start on the free plan" } as L,
    shotAlt: { az: "Mentor paneli: mentee və sessiya sayı, gözləyən işlər və fəallıq xəritəsi (nümunə məlumatlar)", en: "Mentor panel with mentee and session figures, pending work and an activity map (sample data)" } as L,
    text: { az: "Menteelərini bir paneldən idarə et. İmkanların həcmi seçdiyin dashboard planından asılıdır.", en: "Run your mentees from one panel. How much you can do depends on your Dashboard plan." } as L,
    items: [
      { az: "Tapşırıq ver, yoxla və qiymətləndir", en: "Set, review and grade tasks" },
      { az: "Yol xəritələri və quizlər hazırla", en: "Build roadmaps and quizzes" },
      { az: "Vərdişləri izlə, nişan və sertifikat ver", en: "Track habits, award badges and certificates" },
      { az: "Menteelərlə mesajlaş və görüşləri planla", en: "Message mentees and schedule meetings" },
    ] as L[],
    plans: { az: "Dashboard planlarına bax", en: "See Dashboard plans" } as L,
  },
};
