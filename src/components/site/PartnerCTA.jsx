import { Reveal } from "./Reveal";
import { PartnerButton } from "./Navbar";

export const PartnerCTA = ({ title = "Bring AgroStart training to your community", text = "Customised programmes for institutions, CSR and government teams, FPOs and agri companies.", button = "Partner with us", testId = "partner-cta" }) => (
  <section className="px-5 sm:px-8 pb-24 sm:pb-32" data-testid={testId}>
    <Reveal className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[36px] bg-[#12251B]">
      <img src="/img/ai-digital.jpg" alt="" className="absolute inset-0 h-full w-full object-cover object-[70%_0%] opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#12251B] via-[#12251B]/85 to-transparent" />
      <div className="relative px-8 py-20 sm:px-16 sm:py-28 max-w-3xl">
        <h2 className="font-display text-4xl sm:text-6xl font-semibold leading-[1.02] text-[#F7F5EE]">{title}</h2>
        <p className="mt-6 text-base md:text-lg text-[#e6ece3]">{text}</p>
        <PartnerButton testId={`${testId}-btn`} className="mt-10 px-7 py-4">{button}</PartnerButton>
      </div>
    </Reveal>
  </section>
);
