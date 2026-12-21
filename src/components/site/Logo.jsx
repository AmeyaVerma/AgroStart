// The real AgroStart mark. It sits on white because its colours are made for a light background.
export const Logo = ({ light = false, large = false }) => (
  <span className="flex items-center gap-3">
    <img src="/brand/logo-mark.webp" alt="" width="160" height="160" className={`rounded-full bg-white p-1 ${large ? "h-[3.15rem] w-[3.15rem] sm:h-[3.45rem] sm:w-[3.45rem]" : "h-11 w-11 sm:h-12 sm:w-12"}`} />
    <span className="leading-none" translate="no">
      <span className={`block font-display ${large ? "text-[1.725rem]" : "text-2xl"} font-bold tracking-tight ${light ? "text-[#F7F5EE]" : "text-[#12251B]"}`}>AgroStart</span>
      <span className={`block font-mono ${large ? "text-[11.5px]" : "text-[10px]"} uppercase whitespace-nowrap tracking-[0.08em] sm:tracking-[0.18em] mt-1 ${light ? "text-[#c9d3c4]" : "text-[#526055]"}`}>Agriculture Solutions</span>
    </span>
  </span>
);
