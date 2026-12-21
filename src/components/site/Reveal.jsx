import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

export const Reveal = ({ children, delay = 0, className = "", y = 36 }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0.35, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.9, ease, delay }}
  >
    {children}
  </motion.div>
);

export const MaskLines = ({ lines, className = "", delay = 0.15, as: Tag = "h1", testId }) => (
  <Tag className={className} data-testid={testId}>
    {lines.map((line, i) => (
      <span key={i} className="block overflow-hidden pb-[0.08em]">
        <motion.span
          className="block"
          initial={{ y: "105%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 1.1, ease, delay: delay + i * 0.12 }}
        >
          {line}
        </motion.span>
      </span>
    ))}
  </Tag>
);

export const SectionHead = ({ eyebrow, title, text, light = false, testId }) => (
  <Reveal className="max-w-3xl">
    {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
    <h2 data-testid={testId} className={`font-display font-semibold tracking-tight text-4xl sm:text-5xl lg:text-6xl leading-[1.02] ${light ? "text-[#F7F5EE]" : "text-[#12251B]"}`}>
      {title}
    </h2>
    {text && <p className={`mt-6 text-base md:text-lg leading-relaxed max-w-2xl ${light ? "text-[#c9d3c4]" : "text-[#526055]"}`}>{text}</p>}
  </Reveal>
);
