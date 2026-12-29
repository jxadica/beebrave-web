import { getSettings } from "@/lib/content";
import { requireDb, schema as s } from "@/lib/db";
import { eq } from "drizzle-orm";
import { PageHead, Flash, Label, btn, card, input } from "@/lib/admin/ui";
import { settingsSeed } from "@/content/seed";
import { saveSettings } from "../../actions";

export const instant = false;

const PAGES: { key: "home" | "about" | "by-youth"; title: string }[] = [
  { key: "home", title: "Home page numbers" }, { key: "about", title: "About page numbers" }, { key: "by-youth", title: "By Youth page numbers" },
];

export default async function Settings({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const { saved } = await searchParams;
  // read straight from the database (the cached public reader would show stale values right after saving)
  const [row] = await requireDb().select().from(s.settings).where(eq(s.settings.key, "site"));
  const site = { ...settingsSeed, ...((row?.value as object) ?? {}) } as Awaited<ReturnType<typeof getSettings>>;
  const stats = { ...settingsSeed.stats, ...site.stats };
  const T = (name: string, label: string, v: string | undefined | null, extra?: { ph?: string; type?: string; lang?: "az" | "en"; help?: string }) => (
    <div><Label htmlFor={name} lang={extra?.lang} help={extra?.help}>{label}</Label><input id={name} name={name} type={extra?.type ?? "text"} defaultValue={v ?? ""} placeholder={extra?.ph} className={input} /></div>
  );
  return (
    <>
      <PageHead title="Contacts & numbers" sub="Contact details in the footer and contact blocks, social links and the impact numbers shown on Home, About and By Youth." />
      <Flash saved={saved} />
      <form action={saveSettings} className="space-y-6">
        <section className={`${card} grid gap-5 sm:grid-cols-2`}>
          <h2 className="text-lg font-extrabold sm:col-span-2">Contact</h2>
          {T("email", "Email", site.email, { type: "email" })}
          {T("phone", "Phone", site.phone, { ph: "+994 77 000 00 00", help: "The tap-to-call link is made from this automatically." })}
          {T("addressAz", "Address", site.address?.az, { lang: "az" })}
          {T("addressEn", "Address", site.address?.en, { lang: "en" })}
          {T("dashboardUrl", "Dashboard link", site.dashboardUrl, { type: "url", help: "The \"Dashboard\" button in the site header." })}
        </section>
        <section className={`${card} grid gap-5 sm:grid-cols-2`}>
          <h2 className="text-lg font-extrabold sm:col-span-2">Social links</h2>
          {T("linkedin", "LinkedIn", site.socials?.linkedin, { type: "url" })}
          {T("instagram", "Instagram", site.socials?.instagram, { type: "url" })}
          {T("facebook", "Facebook", site.socials?.facebook, { type: "url" })}
          {T("whatsapp", "WhatsApp channel", site.socials?.whatsapp, { type: "url" })}
        </section>
        {PAGES.map((p) => {
          const rows = [...(stats[p.key] ?? [])];
          if (rows.length < 6) rows.push({ key: "", value: "", label: { az: "", en: "" } });
          return (
            <section key={p.key} className={card}>
              <h2 className="text-lg font-extrabold">{p.title}</h2>
              <p className="mb-4 text-sm text-slate-600">Number with its label, e.g. <b>200+</b> – Participants. Empty rows are ignored; clear a row to remove it.</p>
              <div className="space-y-3">
                {rows.map((r, i) => (
                  <div key={i} className="grid gap-3 sm:grid-cols-[8rem_1fr_1fr]">
                    <input type="hidden" name={`stat.${p.key}.${i}.key`} defaultValue={r.key} />
                    <input name={`stat.${p.key}.${i}.value`} defaultValue={r.value} placeholder="200+" aria-label="Number" className={`${input} font-extrabold`} />
                    <input name={`stat.${p.key}.${i}.az`} defaultValue={r.label.az ?? ""} placeholder="Label (AZ)" aria-label="Label in Azerbaijani" className={input} />
                    <input name={`stat.${p.key}.${i}.en`} defaultValue={r.label.en ?? ""} placeholder="Label (EN)" aria-label="Label in English" className={input} />
                  </div>
                ))}
              </div>
            </section>
          );
        })}
        <button className={btn}>Save changes</button>
      </form>
    </>
  );
}
