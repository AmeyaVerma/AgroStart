import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Phone, Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { NAV, LANGS, PHONE, PHONE_RAW } from "../../data/content";
import { useLang } from "../../lib/lang";
import { cn } from "../../lib/utils";

const LangSwitch = ({ id }) => {
  const { lang, setLang } = useLang();
  return (
    <div className="flex items-center rounded-full border border-[#D8D2C2] bg-white p-1" role="group" aria-label="Language" data-testid={`lang-switcher-${id}`}>
      {LANGS.map((l, i) => (
        <button
          key={l.code}
          onClick={() => setLang(l.code)}
          data-testid={`lang-${l.code}-${id}`}
          aria-pressed={lang === l.code}
          className={`rounded-full px-[0.86rem] py-[0.43rem] text-[0.86rem] font-semibold transition-colors ${lang === l.code ? "bg-[#12251B] text-[#F7F5EE]" : "text-[#526055] hover:text-[#12251B]"}`}
        >
          {l.label}
          {i < LANGS.length - 1 && <span className="sr-only"> / </span>}
        </button>
      ))}
    </div>
  );
};

export const PartnerButton = ({ testId, children = "Partner with us", className = "" }) => (
  <Link
    to="/partner"
    data-testid={testId}
    className={cn("group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#C25E37] px-5 py-3 text-sm font-semibold text-white transition-[background-color,transform] duration-300 hover:bg-[#A84C27] hover:-translate-y-0.5", className)}
  >
    {children}
    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
  </Link>
);

const LangNotice = () => {
  const { lang } = useLang();
  const l = LANGS.find((x) => x.code === lang);
  if (lang === "en") return null;
  return (
    <div className="bg-[#1E4731] text-[#F7F5EE] text-xs sm:text-sm px-5 py-2 text-center" data-testid="lang-notice">
      <span className="font-semibold">{l.label}:</span> The {l.name} version is being prepared and will be checked by a native reader before launch. English is shown for now.
    </div>
  );
};

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const linkCls = ({ isActive }) =>
    `relative text-base font-medium transition-colors ${isActive ? "text-[#12251B]" : "text-[#526055] hover:text-[#12251B]"} after:absolute after:-bottom-1.5 after:left-0 after:h-[2px] after:bg-[#C25E37] after:transition-[width] after:duration-300 ${isActive ? "after:w-full" : "after:w-0 hover:after:w-full"}`;

  return (
    <header className={`sticky top-0 z-50 border-b transition-colors duration-300 ${scrolled ? "bg-[#F7F5EE]/90 backdrop-blur-md border-[#D8D2C2]" : "bg-[#F7F5EE] border-transparent"}`} data-testid="site-header">
      <LangNotice />
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-5 sm:px-8 py-[1.15rem]">
        <Link to="/" data-testid="nav-logo" aria-label="AgroStart home"><Logo large /></Link>
        <nav className="hidden lg:flex items-center gap-6 xl:gap-9" aria-label="Main">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === "/"} className={linkCls} data-testid={`nav-${n.label.toLowerCase()}`}>{n.label}</NavLink>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-3 xl:gap-4">
          <LangSwitch id="desktop" />
          <a href={`tel:+${PHONE_RAW}`} data-testid="nav-phone" className="hidden xl:flex items-center gap-2 text-base font-medium text-[#1E4731] hover:text-[#C25E37] transition-colors whitespace-nowrap">
            <Phone className="h-[1.15rem] w-[1.15rem]" /> {PHONE}
          </a>
          <PartnerButton testId="nav-partner-btn" className="px-[1.44rem] py-[0.86rem] text-base" />
        </div>
        <button className="lg:hidden rounded-full border border-[#D8D2C2] bg-white p-3" onClick={() => setOpen((o) => !o)} aria-label="Menu" data-testid="mobile-menu-toggle">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-[#D8D2C2] bg-[#F7F5EE] px-5 pb-8 pt-4" data-testid="mobile-menu">
          <nav className="flex flex-col" aria-label="Mobile">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.to === "/"} data-testid={`mobile-nav-${n.label.toLowerCase()}`} className="font-display text-4xl font-semibold py-2 text-[#12251B]">{n.label}</NavLink>
            ))}
          </nav>
          <div className="mt-6 flex flex-col gap-4">
            <LangSwitch id="mobile" />
            <a href={`tel:+${PHONE_RAW}`} className="flex items-center gap-2 text-base font-medium text-[#1E4731]" data-testid="mobile-phone"><Phone className="h-4 w-4" /> {PHONE}</a>
            <PartnerButton testId="mobile-partner-btn" className="justify-center" />
          </div>
        </div>
      )}
    </header>
  );
};
