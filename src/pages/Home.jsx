import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Reveal, SectionHead } from "../components/site/Reveal";
import { ServiceTree } from "../components/tree/ServiceTree";
import { Link } from "react-router-dom";
import { ORG_SERVICES, FIELD_PICTURES, SERVICE_GROUPS, VISION, MISSION_SHORT } from "../data/content";

const wrap = "mx-auto max-w-[1400px] px-5 sm:px-8";

const HowItWorks = () => (
  <section className="relative grain bg-[#12251B] py-24 sm:py-32" data-testid="how-it-works">
    <div className={`relative ${wrap}`}>
      <SectionHead light eyebrow="Four steps" title="See how AgroStart works" text="From your first message to work in the field." testId="how-title" />
      <Reveal className="mt-14">
        <figure className="mx-auto max-w-[min(64rem,calc((100svh-10rem)*16/9))]">
          <video className="aspect-video w-full rounded-3xl bg-black object-cover" controls playsInline preload="none"
            poster="/video/how-it-works-poster.jpg" data-testid="how-video">
            <source src="/video/how-it-works.mp4" type="video/mp4" />
          </video>
          <figcaption className="mt-3 text-xs font-medium text-[#c9d3c4]">Footage made with AI.</figcaption>
        </figure>
      </Reveal>
    </div>
  </section>
);

const spans = ["md:col-span-3", "md:col-span-3", "md:col-span-2", "md:col-span-2", "md:col-span-2"];

// Phones and tablets have no hover, so every card shows its photo there.
const useShowAllPhotos = () => {
  const query = "(hover: none), (max-width: 767px)";
  const [showAll, setShowAll] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setShowAll(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return showAll;
};

const ServiceCard = ({ s, i, on, onEnter }) => (
  <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 24 }} onMouseEnter={onEnter}
    className={`relative h-full min-h-[340px] overflow-hidden rounded-3xl border p-8 flex flex-col transition-colors duration-500 ${on ? "border-transparent bg-[#12251B]" : "border-[#D8D2C2] bg-white"}`}
    data-testid={`org-service-${i + 1}`} data-photo={on ? "on" : "off"}>
    <img src={s.img} alt="" loading="lazy" style={{ objectPosition: s.pos }}
      className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${on ? "opacity-100 scale-100" : "opacity-0 scale-110"}`} />
    <div className={`absolute inset-0 bg-[linear-gradient(to_top,rgba(18,37,27,0.96)_0%,rgba(18,37,27,0.82)_32%,rgba(18,37,27,0.4)_56%,rgba(18,37,27,0)_82%)] transition-opacity duration-500 ${on ? "opacity-100" : "opacity-0"}`} />
    <span className={`relative self-start rounded-full font-mono text-xs tracking-[0.2em] transition-colors duration-500 ${on ? "bg-[#12251B]/80 px-3 py-1.5 text-[#c9e8a0]" : "py-1.5 text-[#C25E37]"}`}>{String(i + 1).padStart(2, "0")} / 05</span>
    <div className="relative mt-auto pt-12">
      <h3 className={`font-display text-3xl sm:text-4xl font-semibold leading-tight transition-colors duration-500 ${on ? "text-[#F7F5EE]" : "text-[#12251B]"}`}>{s.t}</h3>
      <p className={`mt-3 max-w-md text-sm leading-relaxed transition-colors duration-500 ${on ? "text-[#e6ece3]" : "text-[#526055]"}`}>{s.d}</p>
    </div>
  </motion.div>
);

const OrgServices = () => {
  const showAll = useShowAllPhotos();
  const [active, setActive] = useState(0);
  return (
    <section className="py-24 sm:py-32" data-testid="org-services">
      <div className={wrap}>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead eyebrow="For organisations" title="What we can do for your organisation" text="For farmers, FPOs, agri-enterprises, NGOs, CSR organisations and government institutions." testId="org-services-title" />
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-6" onMouseLeave={() => setActive(0)}>
          {ORG_SERVICES.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.06} className={spans[i]}>
              <ServiceCard s={s} i={i} on={showAll || active === i} onEnter={() => setActive(i)} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

const FieldPhoto = ({ photo, className, i }) => (
  <div data-testid={`ganjam-photo-${i + 1}`}>
    <img src={photo.src} alt="" width={photo.w} height={photo.h} loading="lazy" className={`w-full object-cover ${className}`} />
  </div>
);

const Ganjam = () => (
  <section className="bg-[#EFECE1] py-24 sm:py-32" data-testid="ganjam-section">
    <div className={`${wrap} grid gap-16 lg:grid-cols-12`}>
      <div className="lg:col-span-5">
        <SectionHead eyebrow="Field notes · Ganjam, Odisha" title="Two days with farmers in Ganjam" testId="ganjam-title" />
        <Reveal>
          <p className="mt-6 text-base md:text-lg leading-relaxed text-[#526055]">
            On 30 and 31 October 2026 we visited a plant nursery and a farm site, then sat down with farmers in Chikiti block. They are preparing to grow moringa and G9 banana, with support from KIIT-TBI.
          </p>
          <blockquote className="mt-10 border-l-2 border-[#C25E37] pl-6 font-display text-3xl italic leading-snug text-[#12251B]" data-testid="ganjam-highlight">
            They told us they need good growing practices quickly, in a form they can use.
          </blockquote>
        </Reveal>
        <Reveal className="mt-10">
          <div className="rounded-3xl bg-[#12251B] p-8 text-[#F7F5EE]" data-testid="ganjam-goal">
            <span className="inline-block rounded-full border border-[#84CC16] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#c9e8a0]">Goal · planned work, not yet achieved</span>
            <div className="mt-6 flex flex-wrap items-baseline gap-x-8 gap-y-2 font-display">
              <span className="text-5xl font-semibold">1,200 <span className="text-2xl italic text-[#c9d3c4]">farmers</span></span>
              <span className="text-5xl font-semibold">25 <span className="text-2xl italic text-[#c9d3c4]">villages</span></span>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-[#c9d3c4]">Our goal is 1,200 farmers in 25 villages. This is planned work. We will publish results with dates once they are checked.</p>
          </div>
        </Reveal>
      </div>
      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 content-start">
        <Reveal className="sm:col-span-2"><FieldPhoto i={0} photo={FIELD_PICTURES[0]} className="aspect-[16/9] rounded-t-[200px] rounded-b-3xl" /></Reveal>
        <Reveal delay={0.08}><FieldPhoto i={1} photo={FIELD_PICTURES[1]} className="aspect-[4/5] rounded-3xl" /></Reveal>
        <Reveal delay={0.16}><FieldPhoto i={2} photo={FIELD_PICTURES[2]} className="aspect-[4/5] rounded-3xl rounded-br-[120px]" /></Reveal>
        <p className="text-xs font-medium text-[#526055] sm:col-span-2" data-testid="ganjam-picture-note">These pictures are illustrations made with AI. They were not taken on this visit.</p>
      </div>
    </div>
  </section>
);

const Founder = () => (
  <section className="py-24 sm:py-32" data-testid="founder-section">
    <div className={`${wrap} grid gap-12 lg:grid-cols-12 lg:gap-16`}>
      <Reveal className="lg:col-span-4">
        <img src="/img/founder-prakash.jpg" alt="Prakash Chandra Panda, Founder Director of AgroStart" width="389" height="390" loading="lazy"
          className="aspect-square w-full max-w-[15rem] sm:max-w-[20rem] rounded-[32px] rounded-tl-[120px] object-cover" />
        <p className="eyebrow mt-8">Meet the founder</p>
        <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold leading-tight text-[#12251B]" data-testid="founder-name">Prakash Chandra Panda</h2>
        <p className="mt-2 text-base font-semibold text-[#1E4731]">Founder Director, AgroStart</p>
        <p className="mt-4 max-w-sm text-base leading-relaxed text-[#526055]">Leads AgroStart from Bhubaneswar, Odisha, working with farmers, FPOs and institutions.</p>
        <Link to="/about" className="mt-6 inline-block text-sm font-semibold text-[#C25E37] underline underline-offset-4 hover:text-[#12251B]" data-testid="founder-more">More about Prakash</Link>
      </Reveal>
      <div className="lg:col-span-8">
        <Reveal>
          <p className="eyebrow">Our vision</p>
          <p className="mt-4 font-display text-2xl sm:text-3xl lg:text-[2.4rem] italic leading-snug text-[#12251B]" data-testid="founder-vision">{VISION}</p>
        </Reveal>
        <div className="mt-12 border-t border-[#D8D2C2] pt-10">
          <Reveal>
            <p className="eyebrow">Our mission</p>
            <ul className="mt-5 grid gap-x-10 gap-y-4 md:grid-cols-2" data-testid="founder-mission">
              {MISSION_SHORT.map((m) => (
                <li key={m} className="flex gap-3 text-[15px] leading-relaxed text-[#526055]"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#84CC16]" />{m}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </div>
  </section>
);

export default function Home() {
  return (
    <main data-testid="home-page">
      <ServiceTree groups={SERVICE_GROUPS} />
      <HowItWorks />
      <OrgServices />
      <Ganjam />
      <Founder />
    </main>
  );
}
