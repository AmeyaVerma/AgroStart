import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Signal } from "lucide-react";

export const CourseCard = ({ course, index }) => (
  <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 24 }} className="h-full">
    <Link
      to={`/academy/${course.slug}`}
      data-testid={`course-card-${course.slug}`}
      className="group flex h-full flex-col rounded-3xl border border-[#D8D2C2] bg-white p-7 transition-[border-color,box-shadow] duration-300 hover:border-[#1E4731] hover:shadow-[0_24px_60px_-30px_rgba(18,37,27,0.45)]"
    >
      <div className="flex items-start justify-between">
        <span className="font-display text-6xl font-semibold leading-none text-[#D8D2C2] transition-colors duration-300 group-hover:text-[#C25E37]">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${course.free ? "bg-[#e7f3d4] text-[#2d5a10]" : "bg-[#f6e4da] text-[#8a3a1b]"}`} data-testid={`course-price-${course.slug}`}>
          {course.price}
        </span>
      </div>
      <p className="eyebrow mt-8 !text-[#1E4731]">{course.topic}</p>
      <h3 className="mt-3 font-display text-3xl font-semibold leading-tight text-[#12251B]">{course.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-[#526055]">{course.desc}</p>
      <div className="mt-auto pt-8">
        <div className="flex flex-wrap gap-2 text-xs text-[#1E4731]">
          <span className="flex items-center gap-1.5 rounded-full bg-[#EFECE1] px-3 py-1.5"><Signal className="h-3.5 w-3.5" />{course.level}</span>
          <span className="flex items-center gap-1.5 rounded-full bg-[#EFECE1] px-3 py-1.5"><Clock className="h-3.5 w-3.5" />{`${course.hours} hours`}</span>
          <span className="rounded-full bg-[#EFECE1] px-3 py-1.5">{course.mode}</span>
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-[#EFECE1] pt-5">
          <span className="text-xs font-medium text-[#526055]">{course.languages.join(" · ")}</span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#12251B] text-[#F7F5EE] transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  </motion.div>
);

export const SampleNotice = ({ children, testId }) => (
  <div className="flex items-start gap-3 rounded-2xl border border-dashed border-[#C25E37] bg-[#fbf1ea] px-5 py-4 text-sm text-[#7a3518]" data-testid={testId}>
    <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-[#C25E37]" />
    <span>{children}</span>
  </div>
);

export const TextLink = ({ to, children, testId, light = false }) => (
  <Link to={to} data-testid={testId} className={`group inline-flex items-center gap-2 text-sm font-semibold border-b pb-1 transition-colors ${light ? "text-[#F7F5EE] border-[#F7F5EE]/40 hover:border-[#F7F5EE]" : "text-[#12251B] border-[#12251B]/30 hover:border-[#C25E37] hover:text-[#C25E37]"}`}>
    {children}
    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
  </Link>
);
