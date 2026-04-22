export type LearningTrack = {
  slug: string;
  title: string;
  category: string;
  duration: string;
  level: string;
  tagline: string;
  summary: string;
  tools: string[];
  modules: string[];
  outcomes: string[];
  capstone: string;
  certification: string;
};

export const academyMetrics = [
  { label: "Flagship learning tracks", value: "4" },
  { label: "Guided practical labs", value: "32" },
  { label: "Capstone simulations", value: "12" },
  { label: "Admin control hub", value: "1" }
];

export const learningTracks: LearningTrack[] = [
  {
    slug: "sql-mastery",
    title: "SQL Mastery for Analysts",
    category: "SQL",
    duration: "8 weeks",
    level: "Beginner to Intermediate",
    tagline: "Move from basic queries to production-style reporting logic.",
    summary:
      "Students learn relational thinking, joins, window functions, KPI modeling, and interview-ready problem solving through business datasets and reporting scenarios.",
    tools: ["SQL Server", "SSMS", "CTEs", "Window Functions"],
    modules: [
      "Relational design and query foundations",
      "Joins, aggregates, and real business reporting cases",
      "Window functions, ranking, and cohort analysis",
      "Stored procedures, views, and performance review habits"
    ],
    outcomes: [
      "Write clean analytical SQL for reports and dashboards",
      "Model recurring business questions with reusable query patterns",
      "Confidently solve practical assessment tasks under time pressure"
    ],
    capstone: "Revenue diagnostics pack for a multi-branch operations dataset",
    certification: "Latent SQL Practitioner Certificate"
  },
  {
    slug: "excel-executive",
    title: "Excel for Executive Decision Systems",
    category: "Excel",
    duration: "6 weeks",
    level: "Beginner to Advanced",
    tagline: "Turn spreadsheets into dependable business operating systems.",
    summary:
      "Learners master formulas, dashboards, cleanup flows, lookup strategies, automation-friendly structures, and stakeholder-ready summary sheets.",
    tools: ["Excel", "Power Query", "Pivot Tables", "Dashboards"],
    modules: [
      "Formula fluency and workbook architecture",
      "Power Query cleanup workflows",
      "Pivot analysis, variance review, and dashboard layouts",
      "Executive storytelling with protected templates"
    ],
    outcomes: [
      "Build reliable spreadsheet systems instead of fragile one-off files",
      "Prepare large operational exports for decision-making",
      "Present leadership-ready dashboards with audit-friendly logic"
    ],
    capstone: "Finance and operations monthly command workbook",
    certification: "Latent Excel Operations Certificate"
  },
  {
    slug: "python-analytics",
    title: "Python Analytics Engineering",
    category: "Python",
    duration: "10 weeks",
    level: "Intermediate",
    tagline: "Bridge notebooks, automation, and analyst-grade data products.",
    summary:
      "This path covers Python syntax, pandas workflows, reusable analysis scripts, file handling, API basics, visualization, and automation habits for data teams.",
    tools: ["Python", "Pandas", "Jupyter", "Automation Scripts"],
    modules: [
      "Python foundations for working professionals",
      "Pandas pipelines, reshaping, and quality checks",
      "Visual summaries, notebooks, and script packaging",
      "Automation projects for recurring business workflows"
    ],
    outcomes: [
      "Clean and transform datasets with repeatable code",
      "Automate recurring reports and file-based workflows",
      "Create project artifacts that translate to real delivery work"
    ],
    capstone: "Automated KPI generation workflow with notebook and script handoff",
    certification: "Latent Python Delivery Certificate"
  },
  {
    slug: "applied-ai",
    title: "Applied AI for Data Professionals",
    category: "AI",
    duration: "7 weeks",
    level: "Intermediate to Advanced",
    tagline: "Use AI responsibly to accelerate analysis, reporting, and experimentation.",
    summary:
      "Students learn prompt architecture, analyst copilots, data interpretation workflows, retrieval patterns, guardrails, and practical AI use cases for business teams.",
    tools: ["Prompt Design", "LLM Workflows", "AI Guardrails", "Evaluation"],
    modules: [
      "Prompt systems for analytical work",
      "AI-assisted summarization and research workflows",
      "Evaluation, governance, and hallucination controls",
      "Building lightweight analyst copilots and reusable templates"
    ],
    outcomes: [
      "Design prompts that improve reporting and exploratory analysis",
      "Use AI with measurable safeguards and review practices",
      "Build portfolio-ready AI use cases grounded in data work"
    ],
    capstone: "AI-powered insight briefing assistant for leadership reviews",
    certification: "Latent AI Analyst Certificate"
  }
];

export const methodologySteps = [
  {
    title: "Role-Based Learning Paths",
    description:
      "The academy structure follows the strongest pattern used in current certification ecosystems: learners move through level-based tracks, not disconnected tutorials."
  },
  {
    title: "Signal Rooms",
    description:
      "Each track includes practical labs where students upload or inspect data, generate findings, and convert theory into delivery-ready work."
  },
  {
    title: "Evidence-Led Certification",
    description:
      "Certificates are earned through lab completion, a capstone brief, and a final review rubric so they reflect capability, not just content consumption."
  }
];

export const certificationStages = [
  {
    title: "Foundation Sprint",
    description: "Structured lessons, guided notes, and weekly practical checkpoints."
  },
  {
    title: "Lab Validation",
    description: "Hands-on submissions that prove learners can apply concepts on real-style datasets."
  },
  {
    title: "Capstone Review",
    description: "A business scenario that combines analysis, communication, and tool fluency."
  },
  {
    title: "Digital Badge Issued",
    description: "Credential-ready completion outcome with track-specific recognition."
  }
];

export const leadershipOutcomes = [
  "Train teams on SQL, Excel, Python, and AI without juggling multiple disconnected platforms.",
  "Use the built-in admin view to monitor enrolments, practical activity, and certification movement.",
  "Convert portfolio-style labs into interview proof, internal upskilling, or academy-style cohort delivery."
];

export const admissionsFaq = [
  {
    question: "Who is the academy built for?",
    answer:
      "Aspiring analysts, working professionals, students, and internal corporate teams who need structured upskilling with practical output."
  },
  {
    question: "Do students get certification?",
    answer:
      "Yes. Each core track is tied to a certification pathway that combines lab work, capstone review, and completion criteria."
  },
  {
    question: "Can this platform support both self-learning and managed batches?",
    answer:
      "Yes. The current build supports direct student sign-up while also giving an admin a central operational view for managing the academy."
  }
];

export function findTrack(slug: string) {
  return learningTracks.find((track) => track.slug === slug);
}
