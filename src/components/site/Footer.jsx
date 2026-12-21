import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle, Linkedin } from "lucide-react";
import { Logo } from "./Logo";
import { NAV, LEGAL, PHONE, PHONE_RAW, EMAIL, ADDRESS, LINKEDIN, LEGAL_NAME } from "../../data/content";

const year = new Date().getFullYear();

export const Footer = () => (
  <footer className="relative grain bg-[#12251B] text-[#F7F5EE]" data-testid="site-footer">
    <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 pt-20 pb-10">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Logo light />
          <p className="mt-8 font-display text-2xl sm:text-3xl leading-snug text-[#F7F5EE] max-w-md">
            Practical agriculture solutions: farm planning, training, processing set-up and digital advice.
          </p>
        </div>
        <div className="lg:col-span-2">
          <p className="eyebrow !text-[#e08a63] mb-5">Pages</p>
          <ul className="space-y-3 text-sm">
            {NAV.map((n) => (
              <li key={n.to}><Link to={n.to} className="text-[#c9d3c4] hover:text-white transition-colors" data-testid={`footer-${n.label.toLowerCase()}`}>{n.label}</Link></li>
            ))}
            <li><Link to="/about" className="text-[#c9d3c4] hover:text-white transition-colors" data-testid="footer-about">About AgroStart</Link></li>
            <li><Link to="/partner" className="text-[#c9d3c4] hover:text-white transition-colors" data-testid="footer-partner">Partner with us</Link></li>
          </ul>
        </div>
        <div className="lg:col-span-2">
          <p className="eyebrow !text-[#e08a63] mb-5">Legal</p>
          <ul className="space-y-3 text-sm">
            {LEGAL.map((l) => (
              <li key={l.slug}><Link to={`/legal/${l.slug}`} className="text-[#c9d3c4] hover:text-white transition-colors" data-testid={`footer-legal-${l.slug}`}>{l.t}</Link></li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <p className="eyebrow !text-[#e08a63] mb-5">Contact</p>
          <ul className="space-y-3 text-sm text-[#c9d3c4]">
            <li><a href={`tel:+${PHONE_RAW}`} className="flex items-center gap-2 hover:text-white" data-testid="footer-phone"><Phone className="h-4 w-4" />{PHONE}</a></li>
            <li><a href={`https://wa.me/${PHONE_RAW}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white" data-testid="footer-whatsapp"><MessageCircle className="h-4 w-4" />WhatsApp {PHONE}</a></li>
            <li><a href={`mailto:${EMAIL}`} className="flex items-center gap-2 hover:text-white" data-testid="footer-email"><Mail className="h-4 w-4" />{EMAIL}</a></li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4" />{ADDRESS}</li>
            <li><a href={LINKEDIN} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white" data-testid="footer-linkedin"><Linkedin className="h-4 w-4" />LinkedIn</a></li>
          </ul>
        </div>
      </div>
      <p className="mt-20 font-display font-bold leading-none tracking-tighter text-[18vw] lg:text-[13rem] text-[#1E4731] opacity-50 select-none" aria-hidden="true" translate="no">AgroStart</p>
      <div className="mt-6 flex flex-col sm:flex-row justify-between gap-3 border-t border-[#1E4731] pt-6 text-xs text-[#c9d3c4]">
        <span data-testid="footer-copyright" translate="no">© {year} {LEGAL_NAME}</span>
        <span data-testid="footer-ai-note">Pictures of farmers and fields on this site are illustrations made with AI.</span>
        <span translate="no">English / हिन्दी / ଓଡ଼ିଆ</span>
      </div>
    </div>
  </footer>
);
