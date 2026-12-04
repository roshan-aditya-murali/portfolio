// All site content lives here. Edit this file to update the site.

export const profile = {
  name: "Roshan Aditya Murali",
  short: "RM",
  handle: "roshan",
  host: "corvallis",
  location: "Corvallis, OR",
  workAuth: "Authorized to work in the US",
  roles: ["Full-stack engineer", "AI agent builder", "Software engineering researcher"],
  pitch:
    "I build full-stack web software and LLM agents, and research how to check that programs, and the models writing them, do what they claim.",
  education: "M.Eng. CS, Oregon State (Dec 2026)",
  status: "Open to new-grad SWE roles",
  email: "roshanaditya23@gmail.com",
  github: "https://github.com/roshan-aditya-murali",
  linkedin: "https://www.linkedin.com/in/roshan-aditya-murali-577a831b3/",
  resume: "Resume.pdf", // file in /public
  photo: "profile.jpg", // file in /public. Empty shows initials.
};

export const stats = [
  { value: "1 yr", label: "shipping production code" },
  { value: "2", label: "research papers, 1 under review" },
  { value: "19 / 312", label: "flagged LLM failures that held up under human review" },
  { value: "Dec '26", label: "M.Eng. graduation" },
];

export type Study = {
  question: string;
  title: string;
  role: string;
  body: string;
  stack: string[];
  status: string;
};

export const research: Study[] = [
  {
    question: "Do LLMs actually behave the way their system cards say they do?",
    title: "LEST: specification-based testing of LLM safety claims",
    role: "Co-author. I built the claim-extraction pipeline and the fairness mutation operator (identity substitution), and annotated all generated resources.",
    body:
      "LEST treats the safety claims in published system cards as behavioral specifications. It extracts claims, decides which can be tested through black-box prompting, maps each one to the benchmark prompts that actually exercise it, then mutates those prompts with seven operators behind automated validity checks. Every failure flagged by a three-judge classifier ensemble is validated by hand and traced back to the claim it contradicts. On Claude Opus 4.8 and GPT-5.5, only 29 of 56 documented claims were prompt-testable, and only 17 of those were covered by SORRY-Bench. Both models refused over 95% of the original prompts, yet across 1,836 mutated prompts, 19 human-validated failures contradicted 6 of the 9 covered refusal claims. Automated judges alone would have reported 312.",
    stack: ["Python", "spaCy", "Hugging Face", "MiniLM", "T5 paraphrasing", "WildGuard", "SORRY-Bench", "LLM APIs"],
    status: "Under review at FSE 2027",
  },
  {
    question: "Can invariants inferred by an LLM tell a correct patch from one that only passes the tests?",
    title: "LLM-inferred program invariants for patch correctness",
    role: "I owned the validation side: running Daikon to generate ground-truth invariants and comparing them against the LLM-inferred ones, and building the shell-scripted Defects4J harness that runs the experiments on Linux.",
    body:
      "Automated program repair produces many patches that pass the tests but are still wrong. This project has a language model infer program invariants straight from buggy Java source, checks them for logical consistency with an SMT solver, and validates them against dynamically detected invariants from Daikon, removing the need for ground-truth patches and costly dynamic analysis. Evaluated on real bugs and fixes from the Defects4J benchmark.",
    stack: ["Python", "Java", "Daikon", "SMT", "Defects4J", "Bash", "Linux"],
    status: "Manuscript in preparation",
  },
];

export type Project = {
  title: string;
  tag: string;
  context: string; // the problem, in one or two sentences
  role: string; // solo / team, and what was yours
  built: string[]; // what you actually built
  impact: string; // the outcome or what it shows
  stack: string[];
  link?: string;
};

export const projects: Project[] = [
  {
    title: "Agentic computer-use automation",
    tag: "Take-home assessment",
    context:
      "Many internal tools, like a bank teller app, have no API, so automating them means driving the interface itself. The goal was an agent that learns an app's workflows once and then runs them reliably, with a person approving anything risky.",
    role: "Solo, end to end: architecture, agent, replay engine, and tests.",
    built: [
      "A discovery agent on the Claude API that explores a mock bank-teller web app on its own and records each workflow it finds.",
      "A capability-artifact schema that stores each learned workflow as structured, reviewable data.",
      "A deterministic replayer that runs saved workflows step by step without asking the model again.",
      "A human-in-the-loop state machine that pauses risky steps until a person approves them, plus integration tests covering the full discover, replay, and approve flow.",
    ],
    impact:
      "Learned workflows replay the same way every time, so the expensive, unpredictable LLM step happens once, and humans keep control of sensitive actions.",
    stack: ["Claude API", "Computer use", "State machines", "Integration tests"],
  },
  {
    title: "AI coding agent",
    tag: "Agents",
    context:
      "I wanted to understand how coding agents work under the hood, so I built one: a command-line agent that takes a task and calls tools in a loop until it's done.",
    role: "Solo, built on the architecture from Boot.dev's AI agents course.",
    built: [
      "A function-calling loop on Gemini 2.5 Flash that plans, picks a tool, reads the result, and repeats.",
      "Tools to list, read, and write files and run Python scripts, all locked to one working directory so the model can't touch anything outside it.",
      "A separate pytest suite for each tool.",
    ],
    impact:
      "Taught me the pieces a production agent needs: clear tool schemas, a bounded loop, and guardrails on what the model can reach.",
    stack: ["Python", "Gemini 2.5 Flash", "Function calling", "pytest"],
    link: "https://github.com/roshan-aditya-murali/coding-agent",
  },
  {
    title: "AI virtual mouse",
    tag: "Computer vision",
    context: "Controlling a computer without touching it, using only a regular webcam and hand gestures.",
    role: "Solo: tracking, gesture recognition, and cursor control.",
    built: [
      "Real-time hand tracking with MediaPipe, which finds 21 hand landmarks in every webcam frame.",
      "Cursor movement that follows the index fingertip, mapped from camera coordinates to the screen.",
      "Gesture controls: an index-and-thumb pinch for left click, plus gestures to scroll up and down.",
    ],
    impact: "Full hands-free mouse control (move, click, and scroll) with any standard webcam and no extra hardware.",
    stack: ["Python", "OpenCV", "MediaPipe"],
    // link: "https://github.com/roshan-aditya-murali/REPO", // add if the repo is public
  },
  {
    title: "Emotion-aware music recommender",
    tag: "Multimodal ML",
    context:
      "Music apps recommend by history, not by how you feel right now. This app estimates your current mood and picks songs to match.",
    role: "Solo: both models, the fusion step, and the web interface.",
    built: [
      "Facial-expression classification with a CNN on webcam frames captured through OpenCV.",
      "Vocal emotion analysis on a short voice recording.",
      "A fusion step that combines both signals into one emotion estimate, which drives recommendations in a web interface.",
    ],
    impact:
      "Using two signals instead of one makes the mood estimate harder to fool, for example by a neutral face over an upset voice.",
    stack: ["Python", "OpenCV", "CNN", "Audio features"],
  },
];

export type Job = { when: string; role: string; org: string; points: string[] };

export const experience: Job[] = [
  {
    when: "Apr 2026 – Sept 2026",
    role: "Website Coordinator",
    org: "ASOSU, Oregon State University",
    points: ["Maintained the student government's public website, with attention to accessible markup and content."],
  },
  {
    when: "Jun 2023 – Jun 2024",
    role: "Software Engineer (freelance)",
    org: "Soreal Inc.",
    points: [
      "Added API pagination so the app's map loads about 30% faster.",
      "Built React front-end features, including the address-lookup map.",
      "Set up CI/CD with GitHub Actions for automated test and deploy.",
    ],
  },
  {
    when: "May 2022 – Aug 2022",
    role: "Data Analytics & Front-End Intern",
    org: "Ford Motor Company",
    points: [
      "Reduced manual reporting effort by 20% by writing SQL queries and building Power BI KPI dashboards on optimized data pipelines, turning cross-functional requirements into shipped reporting.",
    ],
  },
  {
    when: "Sept 2021 – Oct 2021",
    role: "Data Science & Business Analytics Intern",
    org: "The Sparks Foundation",
    points: ["Ran exploratory data analysis on business datasets and built visualizations to surface trends and insights."],
  },
];

export const education = [
  { when: "Expected Dec 2026", degree: "M.Eng., Computer Science", school: "Oregon State University" },
  { when: "July 2019 – June 2023", degree: "B.Tech., Computer Science", school: "Vellore Institute of Technology" },
];

export type SkillGroup = { name: string; icon: "code" | "layers" | "cloud" | "bot" | "flask"; items: string[] };

export const skills: SkillGroup[] = [
  { name: "Languages", icon: "code", items: ["Java", "TypeScript", "JavaScript", "Python", "SQL", "Bash"] },
  { name: "Web & backend", icon: "layers", items: ["React", "Next.js", "Node.js", "Spring Boot", "REST APIs", "PostgreSQL", "MySQL"] },
  { name: "Cloud & DevOps", icon: "cloud", items: ["AWS Lambda", "EC2", "RDS", "DynamoDB", "S3", "API Gateway", "CDK", "CloudFormation", "Docker", "Kubernetes", "GitHub Actions"] },
  { name: "AI & agents", icon: "bot", items: ["Claude API", "OpenAI API", "Gemini API", "Tool calling", "Computer use", "Human-in-the-loop", "Hugging Face", "spaCy", "Safety classifiers", "scikit-learn", "OpenCV", "MediaPipe"] },
  { name: "Testing & analysis", icon: "flask", items: ["Mutation testing", "Fuzzing", "Specification-based testing", "Daikon", "SMT solving", "Defects4J", "pytest", "Integration testing"] },
];