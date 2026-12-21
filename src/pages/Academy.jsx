import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { MaskLines, Reveal, SectionHead } from "../components/site/Reveal";
import { CourseCard, SampleNotice } from "../components/site/CourseCard";
import { PartnerCTA } from "../components/site/PartnerCTA";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { inPageLanguage } from "../lib/translate";
import { ALSO_WELCOME, AUDIENCE, COURSES, DURATIONS, FAQ, LEARN_STEPS, PHYGITAL } from "../data/content";

const wrap = "mx-auto max-w-[1400px] px-5 sm:px-8";

const uniq = (arr) => [...new Set(arr)];
const ALL = "All";
const EMPTY = { topic: ALL, language: ALL, duration: ALL, level: ALL, mode: ALL, price: ALL };

const FILTERS = [
  { key: "topic", label: "Topic", options: uniq(COURSES.map((c) => c.topic)) },
  { key: "language", label: "Language", options: ["Odia", "Hindi", "English"] },
  { key: "duration", label: "Duration", options: DURATIONS.map((d) => d.label) },
  { key: "level", label: "Level", options: ["Beginner", "Intermediate", "Advanced"] },
  { key: "mode", label: "Mode", options: uniq(COURSES.map((c) => c.mode)) },
  { key: "price", label: "Free or paid", options: ["Free", "Paid"] },
];

const matches = (c, f, q) => {
  const dur = DURATIONS.find((d) => d.label === f.duration);
  // Searches the English words and the ones on screen, so Hindi and Odia searches work too.
  const text = [c.title, c.topic, c.desc].flatMap((t) => [t, inPageLanguage(t)]).join(" ").toLowerCase();
  return (
    (!q || text.includes(q.toLowerCase())) &&
    (f.topic === ALL || c.topic === f.topic) &&
    (f.language === ALL || c.languages.includes(f.language)) &&
    (!dur || dur.test(c.hours)) &&
    (f.level === ALL || c.level === f.level) &&
    (f.mode === ALL || c.mode === f.mode) &&
    (f.price === ALL || (f.price === "Free") === c.free)
  );
};

const Phygital = () => (
  <section className={`${wrap} py-24 sm:py-32`} data-testid="academy-learning">
    <SectionHead eyebrow="Phygital: physical plus digital" title="How our learning works" />
    <div className="mt-14 grid gap-4 md:grid-cols-3">
      {PHYGITAL.map((p, i) => (
        <Reveal key={p.t} delay={i * 0.08}>
          <div className="group h-full rounded-3xl border border-[#D8D2C2] bg-white p-8 transition-colors duration-300 hover:border-[#C25E37] hover:bg-[#C25E37]" data-testid={`learning-card-${i + 1}`}>
            <span className="font-mono text-xs text-[#C25E37] transition-colors duration-300 group-hover:text-white">{i === 0 ? "Digital" : i === 1 ? "+ Physical" : "= Skills"}</span>
            <h3 className="mt-10 font-display text-3xl font-semibold text-[#12251B] transition-colors duration-300 group-hover:text-white">{p.t}</h3>
            <p className="mt-3 text-sm text-[#526055] transition-colors duration-300 group-hover:text-white">{p.d}</p>
          </div>
        </Reveal>
      ))}
    </div>
    <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {LEARN_STEPS.map((s, i) => (
        <li key={s.t} className="border-t border-[#D8D2C2] pt-5">
          <h3 className="font-display text-2xl font-semibold text-[#12251B]"><span className="mr-2 italic text-[#C25E37]">{i + 1}</span>{s.t}</h3>
          <p className="mt-1 text-sm text-[#526055]">{s.d}</p>
        </li>
      ))}
    </ol>
  </section>
);

const Audience = () => (
  <section className="bg-[#EFECE1] py-24 sm:py-32" data-testid="academy-audience">
    <div className={`${wrap} grid gap-14 lg:grid-cols-12`}>
      <div className="lg:col-span-5"><SectionHead eyebrow="Learners" title="Who our courses are for" /></div>
      <div className="lg:col-span-7">
        <ul className="divide-y divide-[#D8D2C2] border-y border-[#D8D2C2]">
          {AUDIENCE.map((a) => <li key={a} className="py-6 font-display text-3xl sm:text-4xl text-[#12251B]">{a}</li>)}
        </ul>
        <p className="mt-6 text-[#526055]"><span className="font-semibold text-[#12251B]">Also welcome:</span> {ALSO_WELCOME}</p>
      </div>
    </div>
  </section>
);

const Faq = () => (
  <section className={`${wrap} py-24 sm:py-32 grid gap-14 lg:grid-cols-12`} data-testid="academy-faq">
    <div className="lg:col-span-5"><SectionHead eyebrow="FAQ" title="Questions about the courses" /></div>
    <Accordion type="single" collapsible className="lg:col-span-7">
      {FAQ.map((f, i) => (
        <AccordionItem key={f.q} value={`f${i}`} className="border-[#D8D2C2]">
          <AccordionTrigger className="font-display text-xl sm:text-2xl text-left text-[#12251B] hover:no-underline py-6" data-testid={`faq-trigger-${i + 1}`}>{f.q}</AccordionTrigger>
          <AccordionContent className="text-base text-[#526055] pb-6">{f.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  </section>
);

export default function Academy() {
  const [q, setQ] = useState("");
  const [f, setF] = useState(EMPTY);
  const list = useMemo(() => COURSES.filter((c) => matches(c, f, q.trim())), [f, q]);
  const dirty = q || Object.values(f).some((v) => v !== ALL);

  return (
    <main data-testid="academy-page">
      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 pt-14 pb-12 lg:pt-20">
        <p className="eyebrow mb-8">AgroStart Academy</p>
        <MaskLines testId="courses-headline" className="font-display font-semibold tracking-[-0.02em] leading-[0.98] text-[#12251B] text-5xl sm:text-6xl lg:text-[5.5rem] max-w-5xl"
          lines={["Short, practical courses", <span key="2" className="italic text-[#C25E37]">you can start on your phone</span>]} />
        <Reveal>
          <p className="mt-8 max-w-2xl text-base md:text-lg leading-relaxed text-[#526055]">Lessons of 5 to 10 minutes, in your language, with practice in the classroom and the field.</p>
          <div className="mt-8 max-w-3xl">
            <SampleNotice testId="courses-sample-notice">Sample courses. These are examples to show how the catalogue will look. The final course list, languages and prices will be confirmed by AgroStart.</SampleNotice>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 pb-24 sm:pb-32">
        <div className="rounded-3xl border border-[#D8D2C2] bg-[#EFECE1] p-5 sm:p-7" data-testid="course-filters">
          <label className="relative block">
            <span className="sr-only">Search by course name or topic</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#526055]" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by course name or topic" className="field-input !pl-12 !py-4 !rounded-full" data-testid="course-search-input" />
          </label>
          <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
            {FILTERS.map((fl) => (
              <label key={fl.key} className="block">
                <span className="mb-1.5 block text-xs font-semibold text-[#1E4731]">{fl.label}</span>
                <select value={f[fl.key]} onChange={(e) => setF((p) => ({ ...p, [fl.key]: e.target.value }))} className="field-input !py-2.5 text-sm" data-testid={`filter-${fl.key}`}>
                  <option value={ALL}>All</option>
                  {fl.options.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </label>
            ))}
          </div>
          <div className="mt-5 flex items-center justify-between text-sm">
            <span className="text-[#526055]" data-testid="course-result-count">{`${list.length} of ${COURSES.length} courses`}</span>
            <button onClick={() => { setF(EMPTY); setQ(""); }} disabled={!dirty} className="inline-flex items-center gap-1.5 font-semibold text-[#C25E37] disabled:text-[#9aa59c] transition-colors" data-testid="clear-filters-btn">
              <X className="h-4 w-4" /> Clear filters
            </button>
          </div>
        </div>

        {list.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-dashed border-[#D8D2C2] p-12 text-center" data-testid="no-courses-message">
            <p className="font-display text-3xl text-[#12251B]">No courses match these filters.</p>
            <p className="mt-2 text-[#526055]">Try choosing "All" for one of them.</p>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3" data-testid="course-grid">
            {list.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 3) * 0.06}><CourseCard course={c} index={COURSES.indexOf(c)} /></Reveal>
            ))}
          </div>
        )}
      </section>
      <Phygital />
      <Audience />
      <Faq />
      <PartnerCTA testId="academy-cta" />
    </main>
  );
}
