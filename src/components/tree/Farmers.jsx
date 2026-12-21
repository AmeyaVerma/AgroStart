// Drawn farmers who stand under the finished tree. Each figure stands on y = 0 and is about 310 units tall.
const SKIN = ["#8D5B3E", "#75472F", "#9C6A48"];
const HAIR = "#1C1713";
const CREAM = "#F7F5EE";
const WOOD = "#B9A98A";

const Limb = ({ d, color, w = 11 }) => <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
const Leaf = ({ x, y, a, s = 1, color = "#5B8F3B" }) => <path transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} d="M0 0C5-9 18-10 26 0C18 8 6 8 0 0Z" fill={color} />;

const Head = ({ skin }) => (
  <>
    <path d="M-8-264H8V-240Q0-232-8-240Z" fill={skin} />
    <ellipse cx="0" cy="-280" rx="18" ry="22" fill={skin} />
    <circle cx="-6.5" cy="-280" r="1.9" fill={HAIR} /><circle cx="6.5" cy="-280" r="1.9" fill={HAIR} />
    <path d="M-5-268Q0-264 5-268" fill="none" stroke={HAIR} strokeWidth="1.6" strokeLinecap="round" />
  </>
);

const Woman = ({ x, scale = 1, skin, saree, fold, blouse, veil, children, behind }) => (
  <g transform={`translate(${x} 0) scale(${scale})`}>
    {behind}
    <ellipse cx="-13" cy="-4" rx="12" ry="5" fill={skin} /><ellipse cx="13" cy="-4" rx="12" ry="5" fill={skin} />
    {veil ? <path d="M-27-236C-32-284-26-311 0-311S32-284 27-236Z" fill={fold} /> : <circle cx="16" cy="-268" r="11" fill={HAIR} />}
    <path d="M-29-176C-39-110-43-50-41-8H41C43-50 38-110 28-176Z" fill={saree} />
    <path d="M-42-26H42L41-8H-41Z" fill="#EBC3A6" />
    <path d="M-8-170C-14-110-10-60-14-26M10-170C16-120 14-70 20-26" fill="none" stroke={fold} strokeWidth="3" />
    <path d="M-29-174C-33-208-34-236-20-246H20C34-236 33-208 28-174Z" fill={blouse} />
    <path d="M-22-246C-4-250 12-224 30-172L-30-168C-32-190-30-222-22-246Z" fill={fold} />
    <Head skin={skin} />
    <path d={veil ? "M-21-276C-22-306 22-306 21-276C15-294-15-294-21-276Z" : "M-20-277C-24-312 24-312 20-277C14-294-6-299-20-277Z"} fill={HAIR} />
    <circle cx="0" cy="-289" r="2.2" fill="#C25E37" />
    {children}
  </g>
);

const Man = ({ x, scale = 1, skin, shirt, cloth, scarf, turban, children, behind }) => (
  <g transform={`translate(${x} 0) scale(${scale})`}>
    {behind}
    <Limb d="M-13-90V-8" color={skin} w={13} /><Limb d="M13-90V-8" color={skin} w={13} />
    <ellipse cx="-16" cy="-4" rx="13" ry="5" fill={skin} /><ellipse cx="16" cy="-4" rx="13" ry="5" fill={skin} />
    <path d="M-29-178C-37-130-35-84-30-54L-2-62H2L30-54C35-84 37-130 29-178Z" fill={cloth} />
    <path d="M0-170C-3-130 2-100 0-62M-16-168C-20-130-18-90-20-58" fill="none" stroke="#12251B" strokeOpacity="0.16" strokeWidth="3" />
    <path d="M-31-160C-34-210-36-238-20-248H20C36-238 34-210 31-160Z" fill={shirt} />
    <Head skin={skin} />
    <path d="M-7-272Q0-277 7-272" fill="none" stroke={HAIR} strokeWidth="3.4" strokeLinecap="round" />
    {turban
      ? <><path d="M-23-284C-30-318 28-324 23-284C12-296-10-297-23-284Z" fill={turban} /><path d="M-20-290C-6-306 10-306 22-292M-14-302C0-312 12-308 18-302" fill="none" stroke="#12251B" strokeOpacity="0.2" strokeWidth="2.4" /></>
      : <path d="M-20-280C-23-310 23-310 20-280C16-292-14-296-20-280Z" fill={HAIR} />}
    {scarf && <path d="M-17-250C-8-236 8-236 17-250L24-196L12-194L8-232C2-228-4-228-9-232L-14-182L-26-184Z" fill={scarf} />}
    {children}
  </g>
);

const BasketWoman = ({ x, scale }) => (
  <Woman x={x} scale={scale} skin={SKIN[0]} saree="#C25E37" fold="#A84C27" blouse="#2F6B3A">
    <Limb d="M-27-234L-41-200L-33-164" color={SKIN[0]} /><Limb d="M-27-234L-34-217" color="#2F6B3A" w={15} />
    {[[-26, -34], [-16, -70], [-4, -100], [8, -60], [18, -84], [26, -28]].map(([lx, a], i) => <Leaf key={lx} x={lx - 2} y={-322} a={a} s={1.1} color={i % 2 ? "#9DBF4B" : "#5B8F3B"} />)}
    <path d="M-40-326H40L28-300H-28Z" fill={WOOD} /><path d="M-37-318H37M-33-309H33" stroke="#8F7F62" strokeWidth="2" />
    <Limb d="M27-234L50-266L35-310" color={SKIN[0]} /><Limb d="M27-234L38-250" color="#2F6B3A" w={15} />
  </Woman>
);

const HoeMan = ({ x, scale }) => (
  <Man x={x} scale={scale} skin={SKIN[1]} shirt="#5B8F3B" cloth={CREAM} scarf="#C25E37"
    behind={<><path d="M46-176L-58-306" stroke="#7A5A3C" strokeWidth="6" strokeLinecap="round" /><path d="M-64-300L-46-314L-62-340L-86-322Z" fill="#526055" /></>}>
    <Limb d="M-28-236L-42-200L-36-162" color={SKIN[1]} /><Limb d="M-28-236L-36-214" color="#5B8F3B" w={16} />
    <Limb d="M28-236L50-206L38-186" color={SKIN[1]} /><Limb d="M28-236L42-216" color="#5B8F3B" w={16} />
  </Man>
);

const CrateMan = ({ x, scale }) => (
  <Man x={x} scale={scale} skin={SKIN[2]} shirt="#EBC3A6" cloth="#1E4731">
    {[-26, -10, 8, 24].map((cx, i) => <circle key={cx} cx={cx} cy="-204" r="11" fill={i % 2 ? "#C25E37" : "#9DBF4B"} />)}
    <path d="M-40-202H40V-164H-40Z" fill={WOOD} /><path d="M-40-190H40M-40-177H40" stroke="#8F7F62" strokeWidth="2.4" />
    <Limb d="M-28-236L-47-204L-40-176" color={SKIN[2]} /><Limb d="M28-236L47-204L40-176" color={SKIN[2]} />
    <Limb d="M-28-236L-40-216" color="#EBC3A6" w={16} /><Limb d="M28-236L40-216" color="#EBC3A6" w={16} />
  </Man>
);

const PhoneMan = ({ x, scale }) => (
  <Man x={x} scale={scale} skin={SKIN[0]} shirt={CREAM} cloth="#2F6B3A" turban="#C25E37">
    <Limb d="M28-236L42-200L36-162" color={SKIN[0]} /><Limb d="M28-236L37-214" color={CREAM} w={16} />
    <Limb d="M-28-236L-44-200L-10-206" color={SKIN[0]} /><Limb d="M-28-236L-38-213" color="#E6E1D3" w={16} />
    <rect x="-13" y="-232" width="18" height="31" rx="3.5" fill="#12251B" /><rect x="-10.5" y="-228.5" width="13" height="23" rx="1.5" fill="#9DBF4B" />
  </Man>
);

const SeedlingWoman = ({ x, scale }) => (
  <Woman x={x} scale={scale} skin={SKIN[1]} saree="#9DBF4B" fold="#5B8F3B" blouse="#C25E37" veil>
    <Limb d="M-27-234L-40-200L-9-188" color={SKIN[1]} /><Limb d="M27-234L40-200L9-188" color={SKIN[1]} />
    <Limb d="M-27-234L-35-214" color="#C25E37" w={15} /><Limb d="M27-234L35-214" color="#C25E37" w={15} />
    <path d="M0-198V-226" stroke="#1E4731" strokeWidth="3.4" strokeLinecap="round" />
    <Leaf x={0} y={-224} a={-32} color="#1E4731" /><Leaf x={0} y={-224} a={-148} color="#1E4731" /><Leaf x={0} y={-212} a={-12} s={0.7} color="#2F6B3A" />
    <path d="M-14-199H14L9-178H-9Z" fill="#7A4B30" />
  </Woman>
);

const PaddyWoman = ({ x, scale }) => (
  <Woman x={x} scale={scale} skin={SKIN[2]} saree="#1E4731" fold="#2F6B3A" blouse="#EBC3A6">
    {[-30, -20, -10, 0, 10, 20].map((a) => <g key={a} transform={`translate(-10 -172) rotate(${a - 26}) scale(0.82)`}><path d="M0 34Q2-20 0-68" stroke="#9DBF4B" strokeWidth="3.4" fill="none" /><path d="M0-84Q8-70 0-54Q-8-70 0-84Z" fill="#E2B45C" /></g>)}
    <Limb d="M27-234L42-200L2-180" color={SKIN[2]} /><Limb d="M27-234L36-214" color="#EBC3A6" w={15} />
    <Limb d="M-27-234L-42-198L-14-172" color={SKIN[2]} /><Limb d="M-27-234L-36-213" color="#EBC3A6" w={15} />
  </Woman>
);

// The picture's inner edge sits beside the trunk, so one drawing serves each side.
export const WIDTH = 440;
export const HEIGHT = 350;
export const Farmers = ({ side, groupRef }) => (
  <svg ref={groupRef} viewBox={`0 ${-HEIGHT} ${WIDTH} ${HEIGHT}`} aria-hidden="true" data-testid={`farmers-${side < 0 ? "left" : "right"}`} className="pointer-events-none absolute left-0 top-0 origin-top-left overflow-visible" style={{ opacity: 0 }}>
    {side < 0
      ? <><CrateMan x={70} scale={0.97} /><BasketWoman x={212} scale={0.94} /><HoeMan x={362} scale={1} /></>
      : <><PhoneMan x={72} scale={1} /><SeedlingWoman x={214} scale={0.93} /><PaddyWoman x={360} scale={0.96} /></>}
  </svg>
);

// Stands a group on the ground line, walking in from its own side as `arrive` goes from 0 to 1.
export const placeFarmers = (el, side, cam, arrive) => {
  if (!el) return;
  el.style.opacity = arrive;
  if (arrive <= 0) return;
  const size = Math.max(cam.z * (cam.z > 0.28 ? 1.28 : 1.08), 0.17);
  const gap = Math.max(150 * cam.z, 26);
  const x = side < 0 ? cam.fx - gap - WIDTH * size : cam.fx + gap;
  const y = cam.fy - cam.y * cam.z + 4;
  el.style.width = `${WIDTH * size}px`;
  el.style.height = `${HEIGHT * size}px`;
  el.style.translate = `${x + side * (1 - arrive) * 150}px ${y - HEIGHT * size}px`;
};
