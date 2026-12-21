import { MessageCircle } from "lucide-react";
import { MaskLines } from "../components/site/Reveal";
import { PHONE_RAW } from "../data/content";

const ask = (name) => `https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(`Hello AgroStart, I would like to know more about ${name}.`)}`;

// Crop rows running to the horizon.
const FieldArt = () => (
  <svg viewBox="0 0 700 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="absolute inset-0 h-full w-full">
    <circle cx="520" cy="196" r="62" fill="#E2966C" />
    <path d="M0 226C150 176 290 206 420 190S620 176 700 206V420H0Z" fill="#2F6B3A" />
    <path d="M0 250C200 226 480 226 700 250V420H0Z" fill="#173A28" />
    {[-560, -380, -230, -110, 0, 110, 230, 380, 560].map((x) => (
      <path key={x} d={`M${350 + x * 0.18} 236Q${350 + x * 0.5} 310 ${350 + x * 1.15 - 24} 420H${350 + x * 1.15 + 24}Q${350 + x * 0.5 + 6} 310 ${350 + x * 0.18 + 3} 236Z`} fill="#5B8F3B" />
    ))}
    {[-230, -110, 0, 110, 230].map((x) => [0.35, 0.62, 0.95].map((t) => {
      const px = 350 + x * (0.18 + 0.97 * t * t);
      const s = 8 + t * 22;
      return <path key={`${x}${t}`} d={`M${px} ${240 + t * 165}q${-s} ${-s * 0.3} ${-s * 1.1} ${-s * 1.2}q${s} 0 ${s * 1.1} ${s * 1.2}q${s} ${-s * 0.3} ${s * 1.1} ${-s * 1.2}q${-s} 0 ${-s * 1.1} ${s * 1.2}`} fill="#9DBF4B" />;
    }))}
  </svg>
);

// A cow looking over the edge of the panel.
const CowArt = () => (
  <svg viewBox="0 0 700 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="absolute inset-0 h-full w-full">
    <circle cx="176" cy="176" r="62" fill="#EBC3A6" />
    <path d="M0 290C160 236 330 270 470 246S640 236 700 256V420H0Z" fill="#A84C27" />
    <path d="M180 420C196 336 262 310 350 310S504 336 520 420Z" fill="#EFE3D3" />
    <path d="M292 176C250 168 226 132 238 92C250 128 276 142 312 146Z" fill="#12251B" />
    <path d="M408 176C450 168 474 132 462 92C450 128 424 142 388 146Z" fill="#12251B" />
    <path d="M284 206C240 186 206 196 188 222C216 246 256 246 290 232Z" fill="#8A3A1B" />
    <path d="M416 206C460 186 494 196 512 222C484 246 444 246 410 232Z" fill="#8A3A1B" />
    <path d="M282 190C290 146 410 146 418 190C424 250 404 306 396 340C388 372 312 372 304 340C296 306 276 250 282 190Z" fill="#F7F5EE" />
    <path d="M282 190C286 168 316 156 344 157C338 200 330 246 296 262C286 236 279 212 282 190Z" fill="#8A3A1B" />
    <path d="M302 324C312 300 388 300 398 324C402 366 378 386 350 386S298 366 302 324Z" fill="#E2A98C" />
    <ellipse cx="330" cy="342" rx="8" ry="11" fill="#12251B" /><ellipse cx="370" cy="342" rx="8" ry="11" fill="#12251B" />
    <circle cx="312" cy="232" r="9" fill="#12251B" /><circle cx="388" cy="232" r="9" fill="#12251B" />
    <circle cx="315" cy="229" r="2.6" fill="#fff" /><circle cx="391" cy="229" r="2.6" fill="#fff" />
  </svg>
);

const PRODUCTS = [
  { name: "KhetiOS", line: "For the field", note: "Kheti means farming.", Art: FieldArt, bg: "bg-[#1E4731]", btn: "text-[#1E4731]" },
  { name: "PashuOS", line: "For the animals", note: "Pashu means livestock.", Art: CowArt, bg: "bg-[#C25E37]", btn: "text-[#8A3A1B]" },
];

export default function Product() {
  return (
    <main data-testid="product-page" className="mx-auto max-w-[1400px] px-5 pb-24 pt-12 sm:px-8 lg:pt-16">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <MaskLines testId="product-headline" className="font-display text-5xl font-semibold leading-[0.98] tracking-[-0.02em] text-[#12251B] sm:text-6xl lg:text-[5.5rem]"
          lines={["Two products.", <span key="2" className="italic text-[#C25E37]">One for crops, one for cattle.</span>]} />
      </div>
      <div className="mt-12 grid gap-4 lg:grid-cols-2">
        {PRODUCTS.map(({ name, line, note, Art, bg, btn }) => (
          <article key={name} className={`relative flex min-h-[34rem] flex-col overflow-hidden rounded-[36px] p-8 text-white sm:p-10 lg:min-h-[38rem] ${bg}`} data-testid={`product-${name.toLowerCase()}`}>
            <div className="absolute inset-x-0 bottom-0 h-[62%]"><Art /></div>
            <div className="relative flex flex-wrap items-start justify-between gap-6">
              <div>
                <h2 className="font-display text-6xl font-semibold leading-none sm:text-7xl">{name}</h2>
                <p className="mt-4 text-lg font-semibold">{line}</p>
                <p className="mt-1 max-w-xs text-sm leading-relaxed">{note} Full details will be added here soon.</p>
              </div>
              <a href={ask(name)} target="_blank" rel="noreferrer" data-testid={`ask-${name.toLowerCase()}`}
                className={`inline-flex min-h-11 items-center gap-2 rounded-full bg-[#F7F5EE] px-5 py-3 text-sm font-semibold transition-transform duration-300 hover:-translate-y-0.5 ${btn}`}>
                <MessageCircle className="h-4 w-4" /> {`Ask about ${name}`}
              </a>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
