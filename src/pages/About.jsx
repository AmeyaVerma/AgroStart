import { Phone, Mail, MapPin, MessageCircle, Users } from "lucide-react";
import { MaskLines, Reveal, SectionHead } from "../components/site/Reveal";
import { MISSION, GOALS, VALUES, PHONE, PHONE_RAW, EMAIL, ADDRESS, LEGAL_NAME } from "../data/content";

const wrap = "mx-auto max-w-[1400px] px-5 sm:px-8";

const Founder = () => (
  <section className={`${wrap} pt-12 pb-20 lg:pt-20 lg:pb-28 grid items-center gap-10 lg:grid-cols-12 lg:gap-14`} data-testid="about-founder">
    <Reveal className="lg:col-span-5">
      <img src="/img/founder-prakash.jpg" alt="Prakash Chandra Panda, Founder Director of AgroStart" width="389" height="390"
        className="aspect-square w-full max-w-[17rem] sm:max-w-[24rem] rounded-[32px] rounded-tl-[120px] sm:rounded-tl-[160px] object-cover" />
    </Reveal>
    <div className="lg:col-span-7">
      <p className="eyebrow mb-6">Meet our founder</p>
      <MaskLines testId="founder-name" className="font-display font-semibold tracking-[-0.02em] leading-[0.98] text-[#12251B] text-5xl sm:text-6xl lg:text-[5.2rem]"
        lines={["Prakash", <span key="2" className="italic text-[#C25E37]">Chandra Panda</span>]} />
      <Reveal>
        <p className="mt-5 text-lg font-semibold text-[#1E4731]">Founder Director, AgroStart</p>
        <p className="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-[#526055]">{`Prakash leads ${LEGAL_NAME}, based in Bhubaneswar, Odisha. The company offers agriculture solutions for farmers, FPOs and institutions: farm planning, training, processing set-up and digital advice.`}</p>
      </Reveal>
    </div>
  </section>
);

const WhoWeAre = () => (
  <section className={`${wrap} border-t border-[#D8D2C2] py-20 lg:py-28 grid gap-14 lg:grid-cols-12 items-end`} data-testid="about-who">
    <div className="lg:col-span-7">
      <p className="eyebrow mb-8">Who we are</p>
      <MaskLines as="h2" testId="about-headline" className="font-display font-semibold tracking-[-0.02em] leading-[0.98] text-[#12251B] text-5xl sm:text-6xl lg:text-[5.2rem]"
        lines={["Agriculture solutions", "for every farm,", <span key="3" className="italic text-[#C25E37]">in your own language</span>]} />
      <Reveal>
        <p className="mt-10 max-w-2xl text-base md:text-lg leading-relaxed text-[#526055]">{`${LEGAL_NAME} is based in Bhubaneswar, Odisha, India. We work with farmers, rural youth, FPO teams and partner organisations on farm planning, training, processing and digital advice, in plain language.`}</p>
      </Reveal>
    </div>
    <Reveal className="lg:col-span-5">
      <figure>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] rounded-tl-[180px]">
          <img src="/img/ai-about.jpg" alt="" width="864" height="1080" className="h-full w-full object-cover" />
        </div>
        <figcaption className="mt-3 text-xs font-medium text-[#526055]">Illustration made with AI</figcaption>
      </figure>
    </Reveal>
  </section>
);

const VisionMission = () => (
  <section className="relative grain bg-[#12251B] py-24 sm:py-32" data-testid="about-vision">
    <div className={`relative ${wrap} grid gap-16 lg:grid-cols-12`}>
      <div className="lg:col-span-5">
        <p className="eyebrow !text-[#e08a63] mb-6">Our vision</p>
        <Reveal><p className="font-display text-3xl sm:text-4xl leading-snug text-[#F7F5EE] italic">To make quality agricultural skills accessible to every farmer and agri-entrepreneur in India, in their own language, so that farming becomes a profitable and dignified livelihood.</p></Reveal>
      </div>
      <div className="lg:col-span-7">
        <p className="eyebrow !text-[#e08a63] mb-6">Our mission</p>
        <ol className="space-y-px overflow-hidden rounded-3xl bg-[#2a4a38]">
          {MISSION.map((m, i) => (
            <li key={i} className="flex gap-6 bg-[#12251B] p-6"><span className="font-display text-3xl italic text-[#84CC16]">{i + 1}</span><p className="text-[#e6ece3] leading-relaxed">{m}</p></li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);

const Goals = () => (
  <section className={`${wrap} py-24 sm:py-32`} data-testid="about-goals">
    <SectionHead eyebrow="Plans and targets" title="Our goals" text="These are plans and targets, not results." />
    <div className="mt-14 grid gap-4 md:grid-cols-3">
      {GOALS.map((g, i) => (
        <Reveal key={g.when} delay={i * 0.08}>
          <div className="relative h-full rounded-3xl border border-[#D8D2C2] bg-white p-8" data-testid={`goal-${i + 1}`}>
            <span className="rounded-full border border-[#1E4731]/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-[#1E4731]">Target</span>
            <h3 className="mt-8 font-display text-4xl font-semibold text-[#12251B]">{g.when}</h3>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#526055]">
              {g.items.map((it) => <li key={it} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C25E37]" />{it}</li>)}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);

const Values = () => (
  <section className="border-y border-[#D8D2C2] py-16" data-testid="about-values">
    <div className={wrap}>
      <p className="eyebrow mb-8">What we value</p>
      <Reveal>
        <p className="font-display text-4xl sm:text-6xl leading-[1.1] text-[#12251B]">
          {VALUES.map((v, i) => <span key={v}>{i % 2 ? <em className="text-[#C25E37]">{v}.</em> : `${v}.`} </span>)}
        </p>
      </Reveal>
    </div>
  </section>
);

const Team = () => (
  <section className={`${wrap} py-24 sm:py-32 grid gap-6 md:grid-cols-2`} data-testid="about-team">
    <div className="md:col-span-2"><SectionHead eyebrow="People" title="Team, trainers and partners" /></div>
    <Reveal>
      <div className="placeholder-stripes-light flex h-full flex-col justify-between rounded-3xl border border-dashed border-[#D8D2C2] p-8 min-h-[220px]" data-testid="team-placeholder">
        <Users className="h-6 w-6 text-[#526055]" />
        <div><h3 className="font-display text-3xl font-semibold">Team and trainers</h3><p className="mt-2 text-sm text-[#526055]">Profiles will be added here once confirmed.</p></div>
      </div>
    </Reveal>
    <Reveal delay={0.08}>
      <div className="flex h-full flex-col justify-between rounded-3xl bg-[#1E4731] p-8 min-h-[220px] text-[#F7F5EE]" data-testid="tech-partner">
        <span className="eyebrow !text-[#c9e8a0]">Technology partner</span>
        <div><h3 className="font-display text-4xl font-semibold">SkillDesk.ai</h3><p className="mt-2 text-sm text-[#e6ece3]">Provides learning delivery, assessments and analytics.</p></div>
      </div>
    </Reveal>
  </section>
);

const Contact = () => (
  <section className="bg-[#EFECE1] py-24 sm:py-32" id="contact" data-testid="about-contact">
    <div className={`${wrap} grid gap-14 lg:grid-cols-12`}>
      <div className="lg:col-span-5"><SectionHead eyebrow="Contact" title="We would love to hear from you" /></div>
      <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
        {[
          { icon: Phone, k: "Phone", v: PHONE, href: `tel:+${PHONE_RAW}`, id: "phone" },
          { icon: MessageCircle, k: "WhatsApp", v: PHONE, href: `https://wa.me/${PHONE_RAW}`, id: "whatsapp" },
          { icon: Mail, k: "Email", v: EMAIL, href: `mailto:${EMAIL}`, id: "email" },
          { icon: MapPin, k: "Address", v: ADDRESS, id: "address" },
        ].map(({ icon: I, k, v, href, id }) => {
          const Tag = href ? "a" : "div";
          return (
            <Tag key={id} href={href} target={id === "whatsapp" ? "_blank" : undefined} rel="noreferrer" data-testid={`contact-${id}`}
              className="group rounded-3xl bg-white border border-[#D8D2C2] p-7 transition-[border-color,transform] duration-300 hover:border-[#1E4731] hover:-translate-y-1">
              <I className="h-5 w-5 text-[#C25E37]" />
              <p className="mt-8 eyebrow !text-[#526055]">{k}</p>
              <p className="mt-2 font-display text-2xl font-semibold text-[#12251B] break-words" translate={id === "address" ? undefined : "no"}>{v}</p>
            </Tag>
          );
        })}
      </div>
    </div>
  </section>
);

export default function About() {
  return (
    <main data-testid="about-page">
      <Founder /><WhoWeAre /><VisionMission /><Goals /><Values /><Team /><Contact />
    </main>
  );
}
