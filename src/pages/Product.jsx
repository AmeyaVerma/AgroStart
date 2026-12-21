import { MessageCircle, Droplets, Thermometer, Clock } from "lucide-react";
import { MaskLines, Reveal } from "../components/site/Reveal";
import { PHONE_RAW } from "../data/content";

const ask = (name) =>
  `https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(`Hello AgroStart, I would like to know more about ${name}.`)}`;

const VISION_GRID_STYLE = {
  backgroundImage:
    "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
  backgroundSize: "56px 56px",
};

const LivePill = ({ label = "Preview" }) => (
  <span className="absolute right-4 top-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#101C16]/85 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
    <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80] shadow-[0_0_0_3px_rgba(74,222,128,0.25)]" />
    {label}
  </span>
);

const EdgePill = ({ icon: Icon, label, tone = "green", className = "" }) => (
  <span
    className={`hidden sm:inline-flex absolute z-20 items-center gap-2 whitespace-nowrap rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-[#12251B] shadow-[0_14px_30px_-10px_rgba(18,37,27,0.28)] ring-1 ring-[#12251B]/5 ${className}`}
  >
    <span
      className={`grid h-[22px] w-[22px] place-items-center rounded-full ${
        tone === "terra" ? "bg-[#FBECE6] text-[#C25E37]" : "bg-[#E9F5EC] text-[#2E7D32]"
      }`}
    >
      <Icon className="h-3 w-3" />
    </span>
    {label}
  </span>
);

const StatusCard = ({ title, rows, tone = "green", className = "" }) => (
  <div
    className={`relative z-20 mt-3 w-full rounded-[18px] border border-white/90 bg-white/95 px-4 py-3.5 shadow-[0_20px_44px_-16px_rgba(18,37,27,0.3)] backdrop-blur-md sm:absolute sm:bottom-0 sm:mt-0 sm:w-[238px] ${className}`}
  >
    <div
      className={`mb-2 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${
        tone === "terra" ? "text-[#8A3A1B]" : "text-[#1E4731]"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80] shadow-[0_0_0_3px_rgba(74,222,128,0.25)]" />
      {title}
    </div>
    <div className="divide-y divide-[#12251B]/[0.08]">
      {rows.map(([k, v]) => (
        <div key={k} className="flex items-center justify-between py-1.5 text-xs">
          <span className="text-[#526055]">{k}</span>
          <b className="font-semibold text-[#12251B]">{v}</b>
        </div>
      ))}
    </div>
  </div>
);

export default function Product() {
  return (
    <main data-testid="product-page" className="bg-[#EFECE1] pb-24 pt-14 sm:pt-20">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <header className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">AgroStart Products</p>
          <MaskLines
            testId="product-headline"
            className="mt-4 font-display text-5xl font-semibold leading-[0.95] tracking-[-0.025em] text-[#12251B] sm:text-6xl lg:text-[5.2rem]"
            lines={[
              "Two products.",
              <span key="2" className="italic text-[#C25E37]">
                One for crops, one for cattle.
              </span>,
            ]}
          />
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#526055] sm:text-base">
            Built to keep farm and livestock guidance calm, local, and practical. Full details will be added here soon.
          </p>
        </header>

        <div className="mt-14 flex flex-col gap-10">
          {/* Card 1: KhetiOS — Info Left | Smart Photo Right */}
          <Reveal>
            <article
              data-testid="product-khetios"
              className="grid items-center gap-10 rounded-[36px] border border-[#D8D2C2]/80 bg-white p-7 shadow-[0_30px_70px_-40px_rgba(18,37,27,0.22)] sm:p-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16 lg:p-14"
            >
              <div>
                <div className="mb-4 flex items-center gap-3 font-display text-lg font-semibold italic text-[#1E4731]">
                  <span>01 · Kheti means farming.</span>
                  <span className="h-px w-10 bg-[#1E4731]/40" aria-hidden="true" />
                </div>
                <h2 className="font-display text-5xl font-semibold leading-[0.95] text-[#12251B] sm:text-6xl lg:text-[4.4rem]">
                  KhetiOS
                </h2>
                <p className="mt-3 text-lg font-semibold text-[#1E4731]">For the field</p>
                <p className="mt-4 max-w-md text-[0.96rem] leading-[1.72] text-[#526055]">
                  Practical support for everyday crop and field work in your own language — keeping soil care, crop planning, and timely advice clear and simple.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["Crop & soil", "Odia · Hindi · EN", "Sample UI"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#D8D2C2] bg-[#F7F5EE] px-3 py-1.5 text-xs font-semibold text-[#12251B]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={ask("KhetiOS")}
                  target="_blank"
                  rel="noreferrer"
                  data-testid="ask-khetios"
                  className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1E4731] px-6 py-3.5 text-sm font-semibold text-[#F7F5EE] transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[#12251B]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Ask about KhetiOS
                </a>
              </div>

              <div className="relative sm:px-5 sm:pb-7 sm:pt-3">
                <div className="relative overflow-hidden rounded-[28px] shadow-[0_30px_60px_-26px_rgba(18,37,27,0.38)]">
                  <img
                    src="/img/khetios-field.jpg"
                    alt="Odisha farmer examining young moringa leaves in morning sunlight"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0" style={VISION_GRID_STYLE} aria-hidden="true" />
                  <LivePill label="Preview" />
                  <div className="absolute left-[6%] top-[18%] z-20 rounded-xl border border-white/15 bg-[#101E18]/85 px-3 py-2 text-[11px] text-white backdrop-blur-md">
                    <span className="block text-[10px] text-white/70">Leaf Health</span>
                    <strong className="inline-flex items-center gap-1.5 font-semibold">
                      Healthy
                      <span className="rounded-full bg-[#22A055] px-1.5 py-0.5 text-[9px] font-bold">Normal</span>
                    </strong>
                  </div>
                </div>

                <EdgePill icon={MessageCircle} label="WhatsApp Alerts" className="right-0 top-[34%]" />
                <EdgePill icon={Droplets} label="Soil & Crop Care" className="bottom-[22%] right-3" />
                <StatusCard
                  title="Field Status · Sample"
                  className="sm:left-0"
                  rows={[
                    ["Crop", "Moringa · Paddy"],
                    ["Languages", "OR · HI · EN"],
                    ["Advisory", "WhatsApp Ready"],
                  ]}
                />
              </div>
            </article>
          </Reveal>

          {/* Card 2: PashuOS — Smart Photo Left | Info Right */}
          <Reveal delay={0.08}>
            <article
              data-testid="product-pashuos"
              className="grid items-center gap-10 rounded-[36px] border border-[#D8D2C2]/80 bg-[#F7F5EE] p-7 shadow-[0_30px_70px_-40px_rgba(18,37,27,0.22)] sm:p-10 lg:grid-cols-[1.18fr_0.82fr] lg:gap-16 lg:p-14"
            >
              <div className="relative order-2 sm:px-5 sm:pb-7 sm:pt-3 lg:order-1">
                <div className="relative overflow-hidden rounded-[28px] shadow-[0_30px_60px_-26px_rgba(126,53,26,0.34)]">
                  <img
                    src="/img/pashuos-cow.jpg"
                    alt="Rural Odisha woman farmer tending a healthy indigenous brown dairy cow"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <LivePill label="Preview" />
                </div>

                <EdgePill icon={Thermometer} label="Heat Detection" tone="terra" className="left-0 top-[10%]" />
                <EdgePill icon={Clock} label="Lameness Scoring" tone="terra" className="bottom-[28%] left-0" />
                <StatusCard
                  title="Herd Status · Sample"
                  tone="terra"
                  className="sm:right-0"
                  rows={[
                    ["Health Risk", "Low"],
                    ["Daily Gait", "Planned"],
                    ["Alerts", "WhatsApp"],
                  ]}
                />
              </div>

              <div className="order-1 lg:order-2">
                <div className="mb-4 flex items-center gap-3 font-display text-lg font-semibold italic text-[#C25E37]">
                  <span>02 · Pashu means livestock.</span>
                  <span className="h-px w-10 bg-[#C25E37]/40" aria-hidden="true" />
                </div>
                <h2 className="font-display text-5xl font-semibold leading-[0.95] text-[#12251B] sm:text-6xl lg:text-[4.4rem]">
                  PashuOS
                </h2>
                <p className="mt-3 text-lg font-semibold text-[#8A3A1B]">For the animals</p>
                <p className="mt-4 max-w-md text-[0.96rem] leading-[1.72] text-[#526055]">
                  Focused on calm, daily cattle and dairy care — helping rural households and cooperatives stay attentive to animal health and clear farm alerts.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["Cattle & dairy", "Health monitoring", "Sample UI"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#D8D2C2] bg-white px-3 py-1.5 text-xs font-semibold text-[#12251B]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={ask("PashuOS")}
                  target="_blank"
                  rel="noreferrer"
                  data-testid="ask-pashuos"
                  className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#C25E37] px-6 py-3.5 text-sm font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[#A84C27]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Ask about PashuOS
                </a>
              </div>
            </article>
          </Reveal>
        </div>

        <p className="mt-8 text-center text-xs font-medium text-[#526055]">
          Sample UI overlays show illustrative preview labels only. Pictures are illustrations made with AI.
        </p>
      </div>
    </main>
  );
}
