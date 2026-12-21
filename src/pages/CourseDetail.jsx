import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, MessageCircle } from "lucide-react";
import { MaskLines, Reveal } from "../components/site/Reveal";
import { CourseCard, SampleNotice } from "../components/site/CourseCard";
import { SendButtons, SentPanel } from "../components/site/SendOptions";
import { buildLinks, openLink } from "../lib/send";
import { COURSES } from "../data/content";

const InterestForm = ({ title }) => {
  const [form, setForm] = useState({ name: "", contact: "", language: "Odia" });
  const [via, setVia] = useState(null);
  const set = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));
  const links = buildLinks(`Course interest: ${title}`, [["Name", form.name], ["Phone or email", form.contact], ["Preferred language", form.language]]);
  const submit = (e) => {
    e.preventDefault();
    const choice = e.nativeEvent.submitter?.value || "whatsapp";
    openLink(choice, links);
    setVia(choice);
  };
  if (via) return <SentPanel via={via} links={links} onEdit={() => setVia(null)} testId="interest-next-step" />;
  return (
    <form onSubmit={submit} className="space-y-3" data-testid="interest-form">
      <input required value={form.name} onChange={set("name")} placeholder="Your name" aria-label="Your name" autoComplete="name" className="field-input" data-testid="interest-name-input" />
      <input required value={form.contact} onChange={set("contact")} placeholder="Phone or email" aria-label="Phone or email" className="field-input" data-testid="interest-contact-input" />
      <select value={form.language} onChange={set("language")} className="field-input" data-testid="interest-language-select" aria-label="Preferred language">
        {["Odia", "Hindi", "English"].map((l) => <option key={l}>{l}</option>)}
      </select>
      <SendButtons testId="interest" stacked />
    </form>
  );
};

const Fact = ({ k, v }) => (
  <div className="flex justify-between gap-6 border-b border-[#EFECE1] py-3 text-sm">
    <dt className="text-[#526055]">{k}</dt>
    <dd className="text-right font-medium text-[#12251B]">{v}</dd>
  </div>
);

export default function CourseDetail() {
  const { slug } = useParams();
  const course = COURSES.find((c) => c.slug === slug);
  if (!course)
    return (
      <main className="mx-auto max-w-[1400px] px-5 sm:px-8 py-32" data-testid="course-not-found">
        <p className="font-display text-4xl">Course not found.</p>
        <Link to="/academy" className="mt-6 inline-block text-[#C25E37] font-semibold">Back to courses</Link>
      </main>
    );
  const related = [...COURSES.filter((c) => c.slug !== slug && c.topic === course.topic), ...COURSES.filter((c) => c.slug !== slug && c.topic !== course.topic)].slice(0, 3);
  const share = `https://wa.me/?text=${encodeURIComponent(`${course.title} – AgroStart: ${window.location.href}`)}`;

  return (
    <main data-testid="course-detail-page">
      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 pt-12 lg:pt-16">
        <Link to="/academy" className="inline-flex items-center gap-2 text-sm font-semibold text-[#526055] hover:text-[#C25E37]" data-testid="back-to-courses"><ArrowLeft className="h-4 w-4" /> All courses</Link>
        <p className="eyebrow mt-10 mb-6">{course.topic}</p>
        <MaskLines key={slug} testId="course-title" className="font-display font-semibold tracking-[-0.02em] leading-[0.98] text-[#12251B] text-5xl sm:text-6xl lg:text-[5.5rem] max-w-5xl" lines={[course.title]} />
        <Reveal><p className="mt-6 max-w-2xl text-base md:text-lg text-[#526055]" data-testid="course-description">{course.desc}</p></Reveal>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 py-16 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-14">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold">You will learn</h2>
            <ul className="mt-6 space-y-4" data-testid="course-learn-list">
              {course.learn.map((l) => (
                <li key={l} className="flex gap-4 text-base text-[#12251B]"><span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#84CC16]/25 text-[#1E4731]"><Check className="h-3.5 w-3.5" /></span>{l}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal>
            <h2 className="font-display text-3xl font-semibold">Modules</h2>
            <ol className="mt-6 divide-y divide-[#D8D2C2] border-y border-[#D8D2C2]" data-testid="course-modules">
              {course.modules.map((m, i) => (
                <li key={m} className="flex items-baseline gap-6 py-5">
                  <span className="font-mono text-xs text-[#C25E37]">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-2xl text-[#12251B]">{m}</span>
                </li>
              ))}
            </ol>
          </Reveal>
          <SampleNotice testId="course-detail-sample-notice">Sample course. The final course list, languages and prices will be confirmed by AgroStart.</SampleNotice>
        </div>

        <aside className="lg:col-span-5">
          <div className="lg:sticky lg:top-28 rounded-3xl border border-[#D8D2C2] bg-white p-7">
            <dl data-testid="course-facts">
              <Fact k="Duration" v={`${course.hours} hours`} />
              <Fact k="Level" v={course.level} />
              <Fact k="Languages" v={course.languages.join(", ")} />
              <Fact k="How you learn" v={course.mode} />
              <Fact k="Price" v={course.price} />
              <Fact k="Trainer" v="To be announced" />
              <Fact k="Certificate" v="AgroStart certificate of completion, planned" />
            </dl>
            <h2 className="mt-7 mb-4 font-display text-2xl font-semibold">Register your interest</h2>
            <InterestForm key={course.slug} title={course.title} />
            <a href={share} target="_blank" rel="noreferrer" className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-[#1E4731]/30 py-3.5 text-sm font-semibold text-[#1E4731] transition-colors hover:bg-[#EFECE1]" data-testid="share-whatsapp-btn">
              <MessageCircle className="h-4 w-4" /> Share on WhatsApp
            </a>
          </div>
        </aside>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 pb-24 sm:pb-32" data-testid="related-courses">
        <h2 className="font-display text-4xl font-semibold">Related courses</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {related.map((c) => <CourseCard key={c.slug} course={c} index={COURSES.indexOf(c)} />)}
        </div>
      </section>
    </main>
  );
}
