// The real AgroStart mark. It sits on white because its colours are made for a light background.
export const Logo = ({ light = false }) => (
  <span className="flex items-center gap-3">
    <img src="/brand/logo-mark.webp" alt="" width="160" height="160" className="h-11 w-11 sm:h-12 sm:w-12 rounded-full bg-white p-1" />
    <span className="leading-none">
      <span className={`block font-display text-2xl font-bold tracking-tight ${light ? "text-[#F7F5EE]" : "text-[#12251B]"}`}>AgroStart</span>
      <span className={`block font-mono text-[10px] uppercase whitespace-nowrap tracking-[0.08em] sm:tracking-[0.18em] mt-1 ${light ? "text-[#c9d3c4]" : "text-[#526055]"}`}>Agriculture Solutions</span>
    </span>
  </span>
);
