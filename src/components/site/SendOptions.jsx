import { useEffect, useRef } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { EMAIL, PHONE } from "../../data/content";

const base = "inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-semibold transition-colors duration-300";

// The button's value says which app to open. The first one is used when the visitor presses Enter.
export const SendButtons = ({ testId, stacked = false }) => (
  <div>
    <div className={`flex gap-3 ${stacked ? "flex-col" : "flex-col sm:flex-row"}`}>
      <button type="submit" value="whatsapp" data-testid={`${testId}-whatsapp`} className={`${base} bg-[#C25E37] text-white hover:bg-[#A84C27]`}>
        <MessageCircle className="h-4 w-4" /> Send by WhatsApp
      </button>
      <button type="submit" value="email" data-testid={`${testId}-email`} className={`${base} border border-[#12251B]/25 text-[#12251B] hover:border-[#12251B]`}>
        <Mail className="h-4 w-4" /> Send by email
      </button>
    </div>
    <p className="mt-3 text-sm text-[#526055]">Your app opens with these details filled in. You press send there.</p>
  </div>
);

export const SentPanel = ({ via, links, onEdit, testId }) => {
  const ref = useRef(null);
  useEffect(() => ref.current?.focus(), []);
  const app = via === "email" ? "email app" : "WhatsApp";
  return (
    <div ref={ref} tabIndex={-1} role="status" className="rounded-3xl bg-[#12251B] p-8 text-[#F7F5EE] outline-none" data-testid={testId}>
      <p className="font-display text-3xl leading-snug">{`One more step: press send in your ${app}.`}</p>
      <p className="mt-4 text-sm leading-relaxed text-[#c9d3c4]">Your details reach us only after you send the message. If nothing opened, try again below, or contact us:</p>
      <p className="mt-1 text-sm text-[#c9d3c4]" translate="no">{PHONE} · {EMAIL}</p>
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
        <a href={links.whatsapp} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-white">Open WhatsApp</a>
        <a href={links.email} className="underline underline-offset-4 hover:text-white">Open email</a>
        <button type="button" onClick={onEdit} className="underline underline-offset-4 hover:text-white">Change my details</button>
      </div>
    </div>
  );
};
