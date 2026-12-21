import { EMAIL, PHONE_RAW } from "../data/content";

// There is no server. The visitor's own WhatsApp or email app opens with the
// details filled in, and they press send there.
export const buildLinks = (subject, rows) => {
  const text = rows
    .filter(([, v]) => String(v ?? "").trim())
    .map(([k, v]) => `${k}: ${String(v).trim()}`)
    .join("\n");
  return {
    whatsapp: `https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(`${subject}\n\n${text}`)}`,
    email: `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`,
  };
};

export const openLink = (via, links) => {
  if (via === "email") window.location.href = links.email;
  else window.open(links.whatsapp, "_blank", "noopener");
};
