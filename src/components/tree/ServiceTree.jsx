import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MaskLines, Reveal } from "../site/Reveal";
import { buildTree } from "./treeModel";
import { clamp, createTreePainter } from "./drawTree";
import { Farmers, placeFarmers } from "./Farmers";

// The journey runs from 0 (seed) to END (whole tree, with farmers beside it). Branch k is open around k + 1.6.
const END = 7.5;
const SCREENS_PER_STEP = 0.95;
// The seed's opening (u 0 to 1, before the first branch) gets more scrolling than each branch, so it grows slowly.
const SEED_SCREENS = 1.6;
const TOTAL_SCREENS = SEED_SCREENS + (END - 1) * SCREENS_PER_STEP;
const toU = (screens) => (screens < SEED_SCREENS ? screens / SEED_SCREENS : 1 + (screens - SEED_SCREENS) / SCREENS_PER_STEP);
const toScreens = (u) => (u < 1 ? u * SEED_SCREENS : SEED_SCREENS + (u - 1) * SCREENS_PER_STEP);
const fade = (u, a, b) => clamp((u - a) / (b - a));

const FirstBadge = () => (
  <span className="inline-flex items-center whitespace-nowrap rounded-full bg-[#C25E37] px-2.5 py-1 text-[11px] font-semibold leading-none text-white">Starting first</span>
);

const Headline = () => (
  <MaskLines testId="home-headline" className="[text-wrap:balance] font-display font-semibold tracking-[-0.02em] leading-[0.98] text-[#12251B] text-[clamp(2.1rem,min(5.2vw,9svh),4.9rem)]"
    lines={["Integrated solutions for agriculture,", <span key="2" className="italic text-[#C25E37]">agribusiness and rural livelihood transformation.</span>]} />
);

const INTRO = "Farm planning, processing set-up, training and digital advice for farmers, FPOs, institutions and CSR funders.";
const NOTICE = "We are starting with farm design, value-addition set-up, training module creation and training of trainers. The other services will follow as partners and demand grow.";

// On phones one service is open at a time, so the whole card fits beside the branch.
const BranchCard = ({ group, index, side, phone, cardRef, onFocus }) => {
  const [open, setOpen] = useState(0);
  return (
    <article ref={cardRef} onFocus={onFocus} data-testid={`service-group-${index + 1}`} style={{ opacity: 0, pointerEvents: "none" }}
      className={`absolute inset-x-4 bottom-4 rounded-[28px] bg-[#FDFCF8] p-5 shadow-[0_30px_80px_-30px_rgba(18,37,27,0.45)] md:inset-x-auto md:bottom-auto md:top-[calc(50%+40px)] md:w-[min(31rem,44vw)] md:p-8 [@media(max-height:720px)]:md:top-[calc(50%+10px)] [@media(max-height:720px)]:md:p-5 ${side > 0 ? "md:right-[5vw]" : "md:left-[5vw]"}`}>
      <h2 className="font-display text-[1.75rem] font-semibold leading-tight text-[#12251B] md:text-4xl [@media(max-height:720px)]:md:text-[1.65rem]">{group.title}</h2>
      <p className="mt-2 text-[13px] leading-relaxed text-[#526055] md:text-sm [@media(max-height:720px)]:md:hidden" data-testid={`service-group-d-${index + 1}`}>{group.d}</p>
      <ul className="mt-3 divide-y divide-[#E6E1D3] md:mt-4 [@media(max-height:720px)]:md:mt-2">
        {group.items.map((s, i) => {
          const shown = !phone || open === i;
          const heading = <><span className="text-[15px] font-semibold leading-snug text-[#12251B]">{s.t}</span>{s.first && <FirstBadge />}</>;
          return (
            <li key={s.t} data-testid={`service-${index + 1}-${i + 1}`} className="md:py-2.5 [@media(max-height:720px)]:md:py-1.5">
              {phone ? (
                <button type="button" aria-expanded={shown} onClick={() => setOpen(i)} className="flex min-h-11 w-full items-center justify-between gap-3 text-left">{heading}</button>
              ) : (
                <h3 className="flex items-center justify-between gap-3">{heading}</h3>
              )}
              {shown && <p className="pb-3 text-[13px] leading-relaxed text-[#526055] md:mt-0.5 md:pb-0">{s.d}</p>}
            </li>
          );
        })}
      </ul>
    </article>
  );
};

const usePhone = () => {
  const query = "(max-width: 767px)";
  const [phone, setPhone] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setPhone(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return phone;
};

const GrowingTree = ({ groups }) => {
  const phone = usePhone();
  const tree = useMemo(() => buildTree(phone ? 0.6 : 1), [phone]);
  const [active, setActive] = useState(-1);
  const wrapRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const introRef = useRef(null);
  const introSoilRef = useRef(null);
  const indexRef = useRef(null);
  const endRef = useRef(null);
  const cards = useRef([]);
  const labels = useRef([]);
  const farmers = useRef([]);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const g = canvas.getContext("2d");
    const painter = createTreePainter(tree);
    let w = 0;
    let h = 0;
    let frame = 0;
    let lastU = -1;
    let lastPaint = 0;
    let lastActive = -2;
    let cost = 0;

    const show = (el, o, lift = 0) => {
      if (!el) return;
      el.style.opacity = o;
      el.style.pointerEvents = o > 0.6 ? "auto" : "none";
      if (lift !== null) el.style.translate = `0 ${lift}px`;
    };

    let stopped = false;
    const render = (now) => {
      const wrap = wrapRef.current;
      // The page may be leaving: React clears the refs a moment before this effect is cleaned up.
      if (stopped || !wrap) return;
      frame = requestAnimationFrame(render);
      const u = toU(clamp(-wrap.getBoundingClientRect().top / (wrap.offsetHeight - h)) * TOTAL_SCREENS);
      // Between scrolls only the breeze moves: half the frames are enough, and slower devices skip it.
      if (u === lastU && (now - lastPaint < 32 || cost > 14)) return;
      const moved = u !== lastU;
      lastU = u;
      lastPaint = now;
      const began = performance.now();
      const cam = painter.draw(g, u, now / 1000);
      cost = cost * 0.8 + (performance.now() - began) * 0.2;
      if (!moved) return;

      const intro = 1 - fade(u, 0.3, 0.62);
      show(introRef.current, intro, -u * 90);
      show(introSoilRef.current, intro, 0);
      cards.current.forEach((el, k) => {
        if (!el) return;
        const enter = fade(u, k + 1.24, k + 1.44);
        const leave = fade(u, k + 1.88, k + 2.04);
        const y = (1 - enter) * 70 - leave * 70;
        show(el, enter * (1 - leave), null);
        el.style.translate = phone ? `0 ${y}px` : `0 calc(-50% + ${y}px)`;
      });
      const end = fade(u, 6.45, 6.75);
      show(indexRef.current, fade(u, 1.05, 1.25) * (1 - fade(u, 6, 6.2)), 0);
      const walk = fade(u, 6.6, 7.1);
      const arrive = walk * walk * (3 - 2 * walk);
      placeFarmers(farmers.current[0], -1, cam, arrive);
      placeFarmers(farmers.current[1], 1, cam, arrive);
      show(endRef.current, end, (1 - end) * 24);
      labels.current.forEach((el, k) => {
        if (!el) return;
        const l = tree.limbs[k];
        // Labels hang just outside the leaves, on the side their branch points to.
        const half = el.offsetWidth / 2;
        const x = cam.fx + (l.tip[0] + l.side * 70 - cam.x) * cam.z + l.side * half;
        const y = cam.fy + (l.tip[1] - cam.y) * cam.z;
        show(el, end, null);
        el.style.translate = `calc(-50% + ${Math.min(w - half - 16, Math.max(half + 16, x))}px) calc(-50% + ${y}px)`;
      });
      const branch = u > 1.05 && u < 6.1 ? Math.min(4, Math.max(0, Math.floor(u - 1.05))) : -1;
      if (branch !== lastActive) {
        lastActive = branch;
        setActive(branch);
      }
    };

    const measure = () => {
      w = stage.clientWidth;
      h = stage.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      painter.resize(w, h, dpr, phone);
      lastU = -1;
    };
    const size = new ResizeObserver(measure);
    size.observe(stage);
    measure();
    const view = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting && !stopped) frame = requestAnimationFrame(render);
    });
    view.observe(wrapRef.current);
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      size.disconnect();
      view.disconnect();
    };
  }, [tree, phone]);

  const goTo = (k) => {
    const el = wrapRef.current;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const y = top + (toScreens(k + 1.62) / TOTAL_SCREENS) * (el.offsetHeight - stageRef.current.clientHeight);
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.6 });
    else window.scrollTo(0, y);
  };
  const skip = () => {
    const next = wrapRef.current.nextElementSibling;
    if (window.__lenis) window.__lenis.scrollTo(next, { offset: -60, immediate: true });
    else next.scrollIntoView();
  };
  const focusCard = (k) => { if (active !== k) goTo(k); };

  return (
    <section ref={wrapRef} className="relative -mt-[5.75rem]" style={{ height: `${(TOTAL_SCREENS + 1) * 100}svh` }} data-testid="service-tree">
      <div ref={stageRef} className="sticky top-0 h-[100svh] overflow-hidden bg-[#F7F5EE]">
        <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />

        <Farmers side={-1} groupRef={(el) => { farmers.current[0] = el; }} />
        <Farmers side={1} groupRef={(el) => { farmers.current[1] = el; }} />

        <div ref={introRef} className="absolute inset-x-0 top-[calc(5.75rem+5svh)] mx-auto max-w-[1400px] px-5 sm:px-8"><Headline /></div>
        <div ref={introSoilRef} className="absolute inset-x-0 top-[71svh] mx-auto md:top-[66svh] max-w-[1400px] px-5 sm:px-8">
          <p className="max-w-md text-sm leading-relaxed text-[#E6ECE3] md:max-w-[34vw] md:text-base lg:max-w-md">{INTRO}</p>
          <p className="mt-3 text-sm font-semibold text-[#C9E8A0]">Scroll to grow the tree</p>
          <button type="button" onClick={skip} className="mt-2 min-h-11 text-sm text-[#E6ECE3] underline decoration-white/40 underline-offset-4 hover:decoration-white">Skip to how AgroStart works</button>
        </div>

        {groups.map((group, k) => (
          <BranchCard key={group.title} group={group} index={k} side={tree.limbs[k].side} phone={phone} cardRef={(el) => { cards.current[k] = el; }} onFocus={() => focusCard(k)} />
        ))}

        <nav ref={indexRef} aria-label="Service groups" style={{ opacity: 0, pointerEvents: "none" }} className="absolute inset-x-0 bottom-5 hidden justify-center lg:flex">
          <div className="flex rounded-full bg-[#FDFCF8] p-1 shadow-[0_12px_40px_-16px_rgba(18,37,27,0.5)]">
            {groups.map((group, k) => (
              <button key={group.title} type="button" onClick={() => goTo(k)} aria-current={active === k ? "step" : undefined}
                className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-colors duration-300 ${active === k ? "bg-[#1E4731] text-white" : "text-[#526055] hover:text-[#12251B]"}`}>
                {group.short}
              </button>
            ))}
          </div>
        </nav>

        {!phone && groups.map((group, k) => (
          <button key={group.title} ref={(el) => { labels.current[k] = el; }} type="button" onClick={() => goTo(k)} style={{ opacity: 0, pointerEvents: "none" }} data-testid={`tree-label-${k + 1}`}
            className="absolute left-0 top-0 whitespace-nowrap rounded-full bg-[#FDFCF8] px-5 py-3 font-display text-xl font-semibold leading-none text-[#12251B] shadow-[0_14px_40px_-14px_rgba(18,37,27,0.55)] transition-colors duration-300 hover:bg-[#C25E37] hover:text-white">
            {group.short}
          </button>
        ))}
        <div ref={endRef} style={{ opacity: 0, pointerEvents: "none" }} className="absolute inset-x-0 bottom-5 mx-auto max-w-[1400px] px-5 sm:px-8 md:bottom-auto md:top-[84svh]">
          {phone && (
            <div className="mb-5 flex flex-col divide-y divide-white/15">
              {groups.map((group, k) => (
                <button key={group.title} type="button" onClick={() => goTo(k)} className="min-h-11 text-left font-display text-xl font-semibold text-[#F7F5EE]">{group.short}</button>
              ))}
            </div>
          )}
          <p className="text-[13px] leading-relaxed text-[#E6ECE3] md:max-w-[34vw] md:text-sm lg:max-w-md" data-testid="starting-first-notice">{NOTICE}</p>
        </div>
      </div>
    </section>
  );
};

const Group = ({ g, gi }) => (
  <div className="grid gap-8 border-t border-[#D8D2C2] py-14 lg:grid-cols-12" data-testid={`service-group-${gi + 1}`}>
    <div className="lg:col-span-4">
      <div className="lg:sticky lg:top-28">
        <h2 className="font-display text-4xl font-semibold leading-tight text-[#12251B]">{g.title}</h2>
        <p className="mt-4 text-base leading-relaxed text-[#526055]">{g.d}</p>
      </div>
    </div>
    <ul className="lg:col-span-8 grid gap-4 sm:grid-cols-2">
      {g.items.map((s, i) => (
        <Reveal key={s.t} delay={(i % 2) * 0.06}>
          <motion.li whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className={`flex h-full flex-col rounded-3xl p-7 ${s.first ? "bg-[#12251B] text-[#F7F5EE]" : "bg-white border border-[#D8D2C2]"}`}
            data-testid={`service-${gi + 1}-${i + 1}`}>
            {s.first && <div className="mb-5"><FirstBadge /></div>}
            <h3 className={`font-display text-2xl font-semibold leading-snug ${s.first ? "text-[#F7F5EE]" : "text-[#12251B]"}`}>{s.t}</h3>
            <p className={`mt-3 text-sm leading-relaxed ${s.first ? "text-[#c9d3c4]" : "text-[#526055]"}`}>{s.d}</p>
          </motion.li>
        </Reveal>
      ))}
    </ul>
  </div>
);

// For people who have asked their device for less motion: the grown tree, standing still.
const StillTree = ({ groups }) => {
  const ref = useRef(null);
  const left = useRef(null);
  const right = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const painter = createTreePainter(buildTree(1));
    const paint = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      painter.resize(w, h, dpr, false);
      const cam = painter.draw(canvas.getContext("2d"), END, 0);
      placeFarmers(left.current, -1, cam, 1);
      placeFarmers(right.current, 1, cam, 1);
    };
    const size = new ResizeObserver(paint);
    size.observe(canvas);
    return () => size.disconnect();
  }, []);
  return (
    <section className="mx-auto max-w-[1400px] px-5 pb-16 pt-14 sm:px-8">
      <Headline />
      <p className="mt-8 max-w-2xl text-base leading-relaxed text-[#526055]">{INTRO}</p>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#526055]" data-testid="starting-first-notice">{NOTICE}</p>
      <div className="relative mb-14 mt-10 h-[70svh] overflow-hidden rounded-[32px]">
        <canvas ref={ref} aria-hidden="true" className="h-full w-full" />
        <Farmers side={-1} groupRef={left} />
        <Farmers side={1} groupRef={right} />
      </div>
      {groups.map((g, gi) => <Group key={g.title} g={g} gi={gi} />)}
    </section>
  );
};

export const ServiceTree = ({ groups }) => (useReducedMotion() ? <StillTree groups={groups} /> : <GrowingTree groups={groups} />);
