export default function LegalPage({ title, updated, sections }: { title: string; updated: string; sections: { h: string; p: string[] }[] }) {
  return (
    <section className="px-5 pb-32 pt-36 md:px-10">
      <article className="glass-strong mx-auto max-w-3xl rounded-[1.75rem] p-7 md:p-12">
        <p className="eyebrow">[ Legal ]</p>
        <h1 className="mt-4 font-display text-4xl md:text-5xl">{title}</h1>
        <p className="mt-3 text-sm text-silver">Last updated {updated}</p>
        <p className="mt-6 rounded-xl border border-dashed border-champagne/40 p-4 text-sm text-champagne">
          Draft structure. This page has not been reviewed by a lawyer. Have it reviewed for your jurisdictions (Pakistan, US, UK, UAE) before launch.
        </p>
        {sections.map((s) => (
          <section key={s.h} className="mt-10">
            <h2 className="font-display text-2xl">{s.h}</h2>
            {s.p.map((p, i) => <p key={i} className="mt-3 leading-relaxed text-silver">{p}</p>)}
          </section>
        ))}
      </article>
    </section>
  );
}
