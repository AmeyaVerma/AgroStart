import { useParams, Link } from "react-router-dom";
import { LEGAL } from "../data/content";

export default function Legal() {
  const { slug } = useParams();
  const page = LEGAL.find((l) => l.slug === slug);
  return (
    <main className="mx-auto max-w-[1400px] px-5 sm:px-8 py-24 min-h-[50vh]" data-testid="legal-page">
      <p className="eyebrow mb-6">Legal</p>
      <h1 className="font-display text-5xl sm:text-6xl font-semibold text-[#12251B]">{page ? page.t : "Page not found"}</h1>
      <p className="mt-8 rounded-2xl border border-dashed border-[#C25E37] bg-[#fbf1ea] px-5 py-4 text-sm text-[#7a3518] max-w-xl" data-testid="legal-placeholder">Text to be provided by AgroStart.</p>
      <Link to="/" className="mt-10 inline-block text-sm font-semibold text-[#C25E37]">Back to home</Link>
    </main>
  );
}
