import { useState } from "react";
import { MaskLines, Reveal, SectionHead } from "../components/site/Reveal";
import { SendButtons, SentPanel } from "../components/site/SendOptions";
import { buildLinks, openLink } from "../lib/send";
import { PARTNER_WHO, PARTNER_WAYS, ORG_TYPES, PROGRAMME_INTEREST, START_WHEN } from "../data/content";

const wrap = "mx-auto max-w-[1400px] px-5 sm:px-8";
const INIT = { name: "", email: "", organisation: "", org_type: "", programme_interest: "", learners: "", location: "", start_when: "", message: "", consent: false };

const Field = ({ label, required, children, full }) => (
  <label className={`block ${full ? "sm:col-span-2" : ""}`}>
    <span className="mb-2 block text-sm font-semibold text-[#12251B]">{label}{required && <span className="text-[#C25E37]"> *</span>}</span>
    {children}
  </label>
);

const Choice = ({ value, onChange, options, testId }) => (
  <select required value={value} onChange={onChange} className="field-input" data-testid={testId}>
    <option value="" disabled>Choose one</option>
    {options.map((o) => <option key={o}>{o}</option>)}
  </select>
);

const EnquiryForm = () => {
  const [f, setF] = useState(INIT);
  const [via, setVia] = useState(null);
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));
  const links = buildLinks(`Partner enquiry from ${f.organisation}`, [
    ["Name", f.name], ["Email", f.email], ["Organisation", f.organisation], ["Type of organisation", f.org_type],
    ["Programme interest", f.programme_interest], ["Number of learners", f.learners], ["Location", f.location],
    ["When to start", f.start_when], ["Message", f.message],
  ]);
  const submit = (e) => {
    e.preventDefault();
    const choice = e.nativeEvent.submitter?.value || "whatsapp";
    openLink(choice, links);
    setVia(choice);
  };
  if (via) return <SentPanel via={via} links={links} onEdit={() => setVia(null)} testId="enquiry-next-step" />;
  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2 rounded-3xl border border-[#D8D2C2] bg-white p-6 sm:p-10" data-testid="enquiry-form">
      <Field label="Your name" required><input required value={f.name} onChange={set("name")} className="field-input" data-testid="enquiry-name-input" /></Field>
      <Field label="Email" required><input required type="email" value={f.email} onChange={set("email")} className="field-input" data-testid="enquiry-email-input" /></Field>
      <Field label="Organisation" required><input required value={f.organisation} onChange={set("organisation")} className="field-input" data-testid="enquiry-organisation-input" /></Field>
      <Field label="Type of organisation" required><Choice value={f.org_type} onChange={set("org_type")} options={ORG_TYPES} testId="enquiry-orgtype-select" /></Field>
      <Field label="Programme interest" required><Choice value={f.programme_interest} onChange={set("programme_interest")} options={PROGRAMME_INTEREST} testId="enquiry-interest-select" /></Field>
      <Field label="Number of learners (approx.)"><input value={f.learners} onChange={set("learners")} inputMode="numeric" className="field-input" data-testid="enquiry-learners-input" /></Field>
      <Field label="Location (district and state)"><input value={f.location} onChange={set("location")} className="field-input" data-testid="enquiry-location-input" /></Field>
      <Field label="When do you want to start?" required><Choice value={f.start_when} onChange={set("start_when")} options={START_WHEN} testId="enquiry-start-select" /></Field>
      <Field label="Anything else we should know?" full><textarea rows={4} value={f.message} onChange={set("message")} className="field-input" data-testid="enquiry-message-input" /></Field>
      <label className="sm:col-span-2 flex items-start gap-3 text-sm text-[#12251B]">
        <input required type="checkbox" checked={f.consent} onChange={set("consent")} className="mt-0.5 h-5 w-5 accent-[#1E4731]" data-testid="enquiry-consent-checkbox" />
        <span>I agree that AgroStart may use these details to reply to my enquiry. <span className="text-[#C25E37]">*</span></span>
      </label>
      <div className="sm:col-span-2">
        <SendButtons testId="enquiry" />
      </div>
    </form>
  );
};

export default function Partner() {
  return (
    <main data-testid="partner-page">
      <section className={`${wrap} pt-14 pb-20 lg:pt-20`}>
        <p className="eyebrow mb-8">Partner with us</p>
        <MaskLines testId="partner-headline" className="font-display font-semibold tracking-[-0.02em] leading-[0.98] text-[#12251B] text-5xl sm:text-6xl lg:text-[5.5rem] max-w-6xl"
          lines={["Partner with AgroStart", <span key="2" className="italic text-[#C25E37]">to train farmers</span>, <span key="3" className="italic text-[#C25E37]">and rural youth</span>]} />
        <Reveal><p className="mt-8 max-w-2xl text-base md:text-lg text-[#526055]">We design customised programmes with institutions, CSR and government teams, FPOs and agri companies.</p></Reveal>
      </section>

      <section className="relative grain bg-[#12251B] py-24 sm:py-32" data-testid="partner-who">
        <div className={`relative ${wrap}`}>
          <SectionHead light eyebrow="Who we work with" title="Who we work with" />
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-[#2a4a38] sm:grid-cols-2">
            {PARTNER_WHO.map((p, i) => (
              <div key={p.t} className="bg-[#12251B] p-8 sm:p-10" data-testid={`partner-who-${i + 1}`}>
                <Reveal delay={(i % 2) * 0.06}>
                  <span className="font-mono text-xs text-[#84CC16]">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-6 font-display text-3xl font-semibold text-[#F7F5EE]">{p.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#c9d3c4]">{p.d}</p>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${wrap} py-24 sm:py-32`} data-testid="partner-ways">
        <SectionHead eyebrow="Get involved" title="Ways to take part" />
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {PARTNER_WAYS.map((w, i) => (
            <Reveal key={w.t} delay={i * 0.08}>
              <div className="h-full rounded-3xl border border-[#D8D2C2] bg-white p-8" data-testid={`partner-way-${i + 1}`}>
                <span className="font-display text-6xl italic text-[#D8D2C2]">{i + 1}</span>
                <h3 className="mt-6 font-display text-3xl font-semibold text-[#12251B]">{w.t}</h3>
                <p className="mt-3 text-sm text-[#526055]">{w.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-[#EFECE1] py-24 sm:py-32" id="enquiry">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><SectionHead eyebrow="Enquiry" title="Tell us what you need" testId="enquiry-heading" /></div>
          <div className="lg:col-span-8"><EnquiryForm /></div>
        </div>
      </section>
    </main>
  );
}
