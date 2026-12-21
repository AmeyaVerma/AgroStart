export const PHONE = "+91 94385 26400";
export const PHONE_RAW = "919438526400";
export const EMAIL = "agrostart@skilldesk.ai";
export const ADDRESS = "Bhubaneswar, Odisha, India";
export const LINKEDIN = "https://www.linkedin.com/company/agrostart-agribusiness-pvt-ltd/";
export const LEGAL_NAME = "AgroStart Agribusiness (OPC) Pvt. Ltd.";

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/product", label: "Product" },
  { to: "/academy", label: "Academy" },
];

export const LANGS = [
  { code: "en", label: "English", name: "English" },
  { code: "hi", label: "हिन्दी", name: "Hindi" },
  { code: "or", label: "ଓଡ଼ିଆ", name: "Odia" },
];

export const STEPS = [
  { t: "Tell us what you need", d: "By WhatsApp, phone or our form." },
  { t: "Get a free consultation", d: "We suggest the services that fit." },
  { t: "Agree a plan", d: "For your farm, nursery, processing or training." },
  { t: "Work in the field", d: "We carry it out with your farmers and team." },
];

export const LEARN_STEPS = [
  { t: "Choose your language", d: "Odia, Hindi or English." },
  { t: "Learn on your phone", d: "Short lessons as video, text and voice." },
  { t: "Practise in the field", d: "Hands-on sessions with trainers." },
  { t: "Take a short test", d: "Pass it and get a certificate." },
];

export const ORG_SERVICES = [
  { t: "Training and content", img: "/img/ai-training.jpg", pos: "50% 40%", d: "Multilingual, AI-enabled training, learning content and skill programmes." },
  { t: "Farm and projects", img: "/img/ai-farm.jpg", pos: "72% 40%", d: "Technical support from farm development to smart farming and crop management." },
  { t: "Enterprise and market", img: "/img/ai-processing.jpg", pos: "50% 40%", d: "Business development, value chains and market readiness for FPOs and agri-enterprises." },
  { t: "Digital and advisory", img: "/img/ai-digital.jpg", pos: "68% 30%", d: "AI-enabled platforms, farm management tools and real-time advice." },
  { t: "Programmes and consulting", img: "/img/ai-programmes.jpg", pos: "45% 40%", d: "Programme design, project management, monitoring and evaluation for NGOs, CSR and government." },
];

// Plants and fields only. These are AI images, so they carry no place or date.
export const FIELD_PICTURES = [
  { src: "/img/ai-classroom.jpg", w: 1920, h: 960 },
  { src: "/img/ai-seedling-lesson.jpg", w: 1100, h: 1375 },
  { src: "/img/ai-happy-together.jpg", w: 1100, h: 1375 },
];

const TBC = "Paid, price to be confirmed";

export const COURSES = [
  {
    slug: "using-a-smartphone-for-farming",
    title: "Using a Smartphone for Farming",
    desc: "Weather, market prices and learning videos on a basic phone.",
    topic: "Digital Agriculture", level: "Beginner", hours: 2,
    languages: ["Odia", "Hindi", "English"], mode: "Digital", free: true,
    learn: ["Check weather and market prices on your phone", "Find and watch learning videos in your language"],
    modules: ["Phone basics for farmers", "Weather and market information", "Learning videos and sharing"],
  },
  {
    slug: "soil-health-basics",
    title: "Soil Health Basics",
    desc: "Understand your soil and how to read a soil health card.",
    topic: "Farm Practices", level: "Beginner", hours: 3,
    languages: ["Odia", "Hindi", "English"], mode: "Digital + Field", free: true,
    learn: ["Understand what makes soil healthy", "Read a soil health card and act on it"],
    modules: ["What is in your soil", "Reading a soil health card", "Simple steps to improve soil"],
  },
  {
    slug: "fpo-governance-essentials",
    title: "FPO Governance Essentials",
    desc: "Roles, meetings, records and compliance for FPO leaders.",
    topic: "FPO Management", level: "Intermediate", hours: 6,
    languages: ["Hindi", "English"], mode: "Digital + Classroom", free: false,
    learn: ["Understand the roles of board members and staff", "Keep meetings and records in good order"],
    modules: ["Roles and responsibilities", "Running meetings and keeping records", "Basic compliance for FPOs"],
  },
  {
    slug: "starting-an-agri-enterprise",
    title: "Starting an Agri Enterprise",
    desc: "From idea to first sale: planning, costs and records.",
    topic: "Agri-Entrepreneurship", level: "Intermediate", hours: 8,
    languages: ["Odia", "English"], mode: "Digital + Classroom", free: false,
    learn: ["Turn an idea into a simple business plan", "Work out costs and keep basic records"],
    modules: ["From idea to plan", "Costs and pricing", "First sale and record keeping"],
  },
  {
    slug: "training-of-trainers",
    title: "Training of Trainers",
    desc: "Run short, practical field sessions for farmer groups.",
    topic: "Training of Trainers", level: "Advanced", hours: 10,
    languages: ["Hindi", "English"], mode: "Classroom + Field", free: false,
    learn: ["Plan a short, practical field session", "Teach adults and check that they learned"],
    modules: ["How adults learn", "Designing a field session", "Checking learning"],
  },
  {
    slug: "safe-use-of-farm-inputs",
    title: "Safe Use of Farm Inputs",
    desc: "Safe handling and storage. Content to be reviewed by a subject expert before launch.",
    topic: "Farm Practices", level: "Beginner", hours: 2,
    languages: ["Odia", "Hindi"], mode: "Digital + Field", free: true,
    learn: ["Handle and store farm inputs safely", "Know when to ask an expert"],
    modules: ["Reading labels", "Safe handling and storage", "When to get expert help"],
  },
].map((c) => ({ ...c, price: c.free ? "Free" : TBC }));

export const DURATIONS = [
  { v: "short", label: "Up to 3 hours", test: (h) => h <= 3 },
  { v: "mid", label: "4 to 8 hours", test: (h) => h > 3 && h <= 8 },
  { v: "long", label: "More than 8 hours", test: (h) => h > 8 },
];

export const SERVICE_GROUPS = [
  {
    title: "Training and content services",
    d: "Practical, multilingual, AI-enabled training, digital learning content and skill development programmes for farmers, rural youth, FPOs and agri-entrepreneurs.",
    short: "Training and content",
    items: [
      { t: "Custom training module creation", first: true, d: "Building courses for institutions, companies or government in several languages." },
      { t: "Training of trainers", first: true, d: "Preparing facilitators, extension staff and agri-input dealers to teach." },
      { t: "Multilingual content and translation", d: "Course videos, handouts and audio in Odia, Hindi and English." },
      { t: "Assessment and certification design", d: "Tests, practical checklists and certificates." },
      { t: "Corporate and CSR skilling programmes", d: "Ready-to-run programmes for company CSR and farmer outreach." },
    ],
  },
  {
    title: "Farm and project services",
    d: "End-to-end technical support for farm development, project implementation, smart farming, crop management and sustainable agricultural practices.",
    short: "Farm and projects",
    items: [
      { t: "Farm design and layout", first: true, d: "Plot planning, spacing, bed and irrigation layout for crops like drumstick (moringa) and G9 banana." },
      { t: "Crop plans and package of practices", d: "Crop-wise calendars and packages of practices, adapted to local conditions." },
      { t: "Nursery set-up and planting material", d: "Starting a nursery and linking farmers to quality seedlings." },
      { t: "Soil and water guidance", d: "Sampling support and fertiliser and irrigation advice." },
      { t: "Feasibility and project reports", d: "Costings for farm, processing or nursery enterprises, useful for bank loans and schemes." },
    ],
  },
  {
    title: "Enterprise and market services",
    d: "Support for FPOs, agri-enterprises and rural entrepreneurs through business development, enterprise management, value-chain development and market readiness.",
    short: "Enterprise and market",
    items: [
      { t: "Value-addition and processing set-up", first: true, d: "Layouts, equipment guidance and product ideas, such as moringa powder or banana products." },
      { t: "Business plans and incubation", d: "Mentoring for agripreneurs and SHG enterprises." },
      { t: "FPO and SHG capacity building", d: "Governance, accounts, aggregation and marketing support." },
      { t: "Market, buyer and credit linkage", d: "Connecting trained learners to buyers, banks and schemes." },
      { t: "Branding, packaging and licensing help", d: "Brand identity, labels and FSSAI support." },
    ],
  },
  {
    title: "Digital and advisory services",
    d: "AI-enabled digital platforms, farm management tools, real-time advisory and data-driven solutions that improve agricultural productivity and decision-making.",
    short: "Digital and advisory",
    items: [
      { t: "Digital advisory", d: "Crop advice through WhatsApp or an app, with AI support through SkillDesk.ai." },
      { t: "Learning platform for partners", d: "A white-label learning site for FPOs, colleges or companies." },
      { t: "Farm record keeping and tracking tools", d: "Simple digital tools for farm records and costs." },
      { t: "Impact measurement", d: "Surveys and outcome tracking for funders and government programmes." },
    ],
  },
  {
    title: "Programme and consulting services",
    d: "Professional consultancy, programme design, project management, monitoring and evaluation, and implementation support for NGOs, CSR organisations, government institutions and development agencies.",
    short: "Programmes and consulting",
    items: [
      { t: "Project implementation partner", d: "Running pilot programmes for other organisations." },
      { t: "Demonstration plots and model farms", d: "Field sites where learners practise." },
      { t: "Field days, exposure visits and events", d: "Farmer meets and study tours." },
      { t: "Research and baseline studies", d: "Surveys and skill-gap studies for institutions." },
    ],
  },
];

export const MISSION = [
  "Democratise agri-training with short, practical, affordable courses that anyone can access, whatever their education, location or language.",
  "Combine field demonstrations and hands-on practice with multilingual online content and AI-enabled support through SkillDesk.ai.",
  "Link learning to livelihoods by teaching crop skills together with value addition, processing, market linkage and enterprise building.",
  "Build partnerships with government, research institutions, FPOs, industry and funders so training reaches scale and leads to jobs or income.",
];

export const VISION = "To make quality agricultural skills accessible to every farmer and agri-entrepreneur in India, in their own language, so that farming becomes a profitable and dignified livelihood.";

export const MISSION_SHORT = [
  "Short, practical, affordable training anyone can follow, in their own language.",
  "Field practice combined with phone lessons and AI support through SkillDesk.ai.",
  "Crop skills linked to processing, markets and enterprise.",
  "Partnerships with government, research, FPOs, industry and funders.",
];

export const GOALS_SHORT = [
  { when: "First year", t: "Odisha pilot, including the planned training of 1,200 farmers on moringa and G9 banana." },
  { when: "Years 2 to 3", t: "Expand across Odisha and neighbouring states, with certification and a trainer network." },
  { when: "By 2030", t: "Reach 1,000,000+ farmers." },
];

export const PHYGITAL = [
  { t: "Digital", d: "Short lessons on your phone, in your language." },
  { t: "Physical", d: "Classroom sessions and field practice with a local facilitator." },
  { t: "Skills you can use", d: "Practical skills and a certificate." },
];

export const AUDIENCE = ["Young farmers and farm families", "Agri-entrepreneurs", "FPO members and managers"];
export const ALSO_WELCOME = "rural youth, women farmers and SHG members, agriculture students, extension and field staff.";

export const GOALS = [
  { when: "First year", items: ["Complete the Odisha pilot, including the planned programme to train 1,200 farmers on moringa and G9 banana", "Launch courses in Odia, Hindi and English", "Build a core set of short courses"] },
  { when: "Years 2 to 3", items: ["Expand across Odisha and into neighbouring states", "Introduce certification aligned with recognised skill bodies", "Build a trainer network"] },
  { when: "By 2030", items: ["Reach 1,000,000+ farmers. This is a target, not a result."] },
];

export const VALUES = ["Farmer-first", "Accessible to all", "Practical over theoretical", "Inclusive of women and youth", "Driven by outcomes"];

export const FAQ = [
  { q: "Do I need a smartphone?", a: "Courses are being made for basic phones, with an audio option planned. Group sessions with trainers are also planned." },
  { q: "Which languages are the courses in?", a: "Odia, Hindi and English are planned at launch, with more languages to follow." },
  { q: "Are the courses free?", a: "Some courses are planned to be free and some paid. The final list and prices will be confirmed by AgroStart." },
  { q: "Will I get a certificate?", a: "Learners who finish a course are planned to receive an AgroStart certificate of completion once the platform launches." },
  { q: "Can an FPO or organisation enrol a whole group?", a: "Yes. Group enrolment and customised programmes are available on request." },
  { q: "How do I get help?", a: "Message us on WhatsApp or write to us by email." },
];

export const PARTNER_WHO = [
  { t: "Academic institutions", d: "Practical, industry-ready skills for agriculture students, in their languages." },
  { t: "CSR and government programmes", d: "Reach farmers and rural youth, with participation and learning data for your reports." },
  { t: "FPOs", d: "Train your members and staff in governance, business and farm practices, with group enrolment." },
  { t: "Agri companies", d: "Build the skills of field teams, dealers and farmers with customised courses." },
];

export const PARTNER_WAYS = [
  { t: "Enrol your people", d: "Train your members, staff or students as a group." },
  { t: "Sponsor learners", d: "Pay for seats for farmers, women's groups or rural youth." },
  { t: "Help deliver", d: "Host classroom or field practice sessions with us." },
];

export const ORG_TYPES = ["Academic institution", "CSR or government programme", "FPO", "Agri company", "Other"];
export const PROGRAMME_INTEREST = ["Customised programme", "Group enrolment for an FPO", "Sponsored learner seats", "Training of Trainers", "Not sure yet"];
export const START_WHEN = ["Within 1 month", "1 to 3 months", "3 to 6 months", "Just exploring"];

export const LEGAL = [
  { slug: "privacy", t: "Privacy policy" },
  { slug: "terms", t: "Terms of use" },
  { slug: "refund", t: "Refund policy" },
  { slug: "accessibility", t: "Accessibility" },
];

