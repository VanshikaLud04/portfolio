export const profile = {
  name: "Vanshika Ludhani",
  identity: "Backend Engineering · Distributed Systems · LLM Infrastructure",
  headline: "I build the systems behind intelligent products.",
  supporting:
    "Backend infrastructure, distributed workflows and LLM systems — engineered with curiosity and measured with evidence.",
  location: "Jamshedpur, India",
  email: "vanshikaludani2004@mail.com",
  resume: "/Vanshika-Ludhani-Resume.pdf",
  links: {
    github: "https://github.com/VanshikaLud04",
    linkedin: "https://www.linkedin.com/in/vanshika-ludhani-1a7a5a1a5/",
  },
};

export type Metric = {
  value: string;
  label: string;
  note?: string;
};

export type DiagramKind = "cost-guard" | "ragbench" | "focus-lock" | "numpy";

export type Project = {
  index: string;
  slug: string;
  name: string;
  kicker: string;
  tagline: string;
  problem: string;
  approach: string[];
  stack: string[];
  metrics: Metric[];
  evidence?: string[];
  link: string;
  diagram: DiagramKind;
  featured: boolean;
};

export const projects: Project[] = [
  {
    index: "01",
    slug: "llm-cost-guard",
    name: "LLM Cost Guard",
    kicker: "AI gateway / token-budget enforcement",
    tagline: "One controlled gateway in front of every model call.",
    problem:
      "Multi-provider LLM applications leak money at the seams: budgets are enforced per service, concurrent requests double-spend the same tokens, and persistence work competes with the request that is waiting on a model.",
    approach: [
      "Built an AI gateway that centralises token-budget enforcement, provider abstraction and request-level rate limiting behind one FastAPI surface.",
      "Implemented atomic token reservation in Redis before provider invocation, so concurrent requests cannot consume the same budget twice.",
      "Defined a common provider interface for pluggable routing across OpenAI, Anthropic and Groq without leaking provider specifics into request handling.",
      "Moved persistence and accounting onto a RabbitMQ / Celery pipeline, keeping latency-sensitive API handling separate from background work.",
      "Validated policy enforcement under a load test of 7,100+ requests.",
    ],
    stack: ["FastAPI", "PostgreSQL", "Redis", "Celery", "RabbitMQ", "Docker"],
    metrics: [
      {
        value: "7,100+",
        label: "requests in load test",
        note: "Locust test volume validated through the gateway — not a throughput-per-second claim.",
      },
      {
        value: "110 ms",
        label: "p95 latency",
        note: "Measured across the 7,100+ request load test.",
      },
      {
        value: "0.63 ms",
        label: "Redis idempotency overhead",
        note: "Atomic reservation happens before the provider call to prevent duplicate budget consumption.",
      },
    ],
    link: "https://github.com/VanshikaLud04/llm-cost-guard",
    diagram: "cost-guard",
    featured: true,
  },
  {
    index: "02",
    slug: "ragos",
    name: "RAGOS",
    kicker: "AutoML for RAG pipelines",
    tagline: "Retrieval quality is a search problem, not a guessing game.",
    problem:
      "A RAG pipeline has dozens of moving parts — chunk size, retriever, embedder, generator — and hand-tuning them is slow and unrepeatable. RAGOS treats pipeline configuration as a search space: it explores combinations under real latency and cost limits and returns the Pareto frontier of pipelines that are actually worth shipping.",
    approach: [
      "Built a framework-agnostic experimentation and optimization platform for Retrieval-Augmented Generation, with a plugin registry for retrievers, embedders, generators and evaluators.",
      "Implemented constraint-aware Random Search that optimises chunking, retrieval and generation under latency and cost constraints, evaluating 100+ configurations.",
      "Added async experiment orchestration with automated evaluation, LiteLLM token-cost profiling and Pareto-frontier pipeline selection.",
      "Kept evaluation reproducible: every configuration is scored by the same harness, so a winner is Pareto-optimal, not just accurate.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "ChromaDB", "LiteLLM", "Docker", "AsyncIO"],
    metrics: [
      {
        value: "100+",
        label: "configurations evaluated",
        note: "Constraint-aware Random Search across chunking, retrieval and generation.",
      },
      { value: "Pareto", label: "frontier of pipelines", note: "Quality traded against latency and cost." },
      { value: "Plugin", label: "retrievers · embedders · generators", note: "New components added without touching the core engine." },
    ],
    evidence: [
      "Same evaluation harness used for every configuration compared, so results are reproducible.",
      "Latency and cost are first-class constraints, not afterthoughts measured at the end.",
    ],
    link: "https://github.com/VanshikaLud04/Rag-bench",
    diagram: "ragbench",
    featured: true,
  },
  {
    index: "03",
    slug: "focus-lock",
    name: "Focus Lock",
    kicker: "Real-time distraction detection",
    tagline: "A camera pipeline that notices distraction, then gets out of the way.",
    problem:
      "Always-on webcam inference burns CPU for nothing when a person is sitting still and focused. A useful attention system has to detect distraction reliably, stay under a tight latency budget and stop paying for frames it does not need.",
    approach: [
      "Combined YOLOv8n object detection with MediaPipe head-pose estimation so distraction is inferred from both objects and posture.",
      "Built an entropy-based adaptive frame sampler that drops inference frequency when the scene is idle and raises it again when motion returns.",
      "Designed a threaded camera and inference pipeline with lock-safe queues, keeping capture, detection, telemetry and analytics from blocking each other.",
      "Implemented event-driven telemetry, session analytics and an FSM-based macOS lockout mechanism for sustained distraction.",
    ],
    stack: ["Python", "YOLOv8n", "OpenCV", "MediaPipe", "Flask-SocketIO"],
    metrics: [
      { value: "97.2%", label: "distraction recall", note: "Measured on manually labelled webcam recordings." },
      { value: "<30 ms", label: "end-to-end inference latency" },
      {
        value: "93%",
        label: "fewer frames when idle",
        note: "Inference sampling dropped from 5 FPS to roughly 0.33 FPS during idle periods.",
      },
    ],
    link: "https://github.com/VanshikaLud04/focus-lock",
    diagram: "focus-lock",
    featured: true,
  },
  {
    index: "04",
    slug: "numpy-neural-net",
    name: "NumPy Neural Network",
    kicker: "Field note / learning in public",
    tagline: "A multilayer perceptron with no framework hiding the maths.",
    problem:
      "Calling model.fit() teaches very little about what a network is actually doing. This experiment rebuilds the whole loop — forward pass, backpropagation, gradient descent — as raw matrix operations.",
    approach: [
      "Implemented a fully connected MLP in pure Python and NumPy: input 64 → hidden 16 with ReLU → output 10 with softmax.",
      "Wrote cross-entropy loss and SGD by hand, without PyTorch, TensorFlow or an autograd library.",
      "Trained for 1,000 epochs on the sklearn digits dataset with an 80/20 train–test split.",
    ],
    stack: ["Python 3", "NumPy", "Linear algebra", "scikit-learn"],
    metrics: [
      { value: "93.61%", label: "test accuracy", note: "sklearn digits dataset, 1,000 epochs." },
      { value: "2.30 → 0.18", label: "training loss" },
    ],
    link: "https://github.com/VanshikaLud04/numpy-neural-net",
    diagram: "numpy",
    featured: false,
  },
];

export const about = {
  lede: "I am an Electrical Engineering undergraduate at NIT Jamshedpur, and I build software the way I was trained to read circuits: find the current path, measure the load, remove the bottleneck.",
  body: [
    "My work sits in backend engineering and distributed systems — asynchronous pipelines, queues, concurrency, caches and the unglamorous correctness questions underneath them. I care about systems that behave predictably when a hundred requests arrive at once, not only when the demo runs once.",
    "Alongside that, I build LLM infrastructure: gateways that enforce budgets, retrieval frameworks that make evaluation reproducible, and tooling that treats model calls as an engineering resource with latency, cost and failure modes.",
    "I am most useful where the problem is still a diagram on paper: unclear boundaries, competing constraints, and a result that needs to be measured rather than asserted.",
  ],
  notes: [
    { label: "Currently", value: "B.Tech Electrical Engineering, NIT Jamshedpur" },
    { label: "Focus", value: "Backend · Distributed systems · LLM infrastructure" },
    { label: "Approach", value: "Understand the failure mode before choosing the tool" },
    { label: "Off the clock", value: "Coffee, cassettes, and side projects that never ship" },
  ],
};

export const experience = [
  {
    role: "Open Source Software Engineering Contributor",
    org: "Cordum",
    date: "April 2026",
    summary:
      "Policy enforcement for agent execution, rebuilt around an asynchronous approval pipeline.",
    points: [
      "Redesigned policy enforcement by replacing synchronous HTTP checks with an asynchronous job pipeline, removing blocking evaluation from the execution path.",
      "Developed cordum-langchain-guard, a Python sidecar service implementing asynchronous approval workflows for LLM policy evaluation.",
      "Implemented deterministic 403 policy-denial handling and real-time execution routing.",
      "Contributed to a merged pull request with 26/26 passing integration tests.",
    ],
    proof: { value: "26/26", label: "integration tests passing" },
    link: { label: "Merged pull request", url: "https://github.com/cordum-io/cordum-packs/pull/264" },
  },
  {
    role: "Research Intern",
    org: "NIT Jamshedpur & IIT Guwahati",
    date: "June 2025 — April 2026",
    summary:
      "Simulation infrastructure for underwater autonomy experiments in the ArduPilot ecosystem.",
    points: [
      "Developed and validated 20+ Python and C++ simulation pipelines for ArduSub ROV/AUV testing.",
      "Integrated OpenCV vision modules into the simulation stack for underwater feature tracking.",
      "Integrated ArduPilot SITL environments to simulate hardware telemetry without physical vehicles.",
      "Improved testing reliability and supported low-latency autonomy experimentation with researchers across both institutions.",
    ],
    proof: { value: "20+", label: "simulation pipelines built" },
    link: {
      label: "Appointment letter",
      url: "https://drive.google.com/file/d/1z5axLIsBYDNrZiSYIq-uQ7fEEPqZg0AX/view?usp=sharing",
    },
  },
];

export const education = [
  {
    institution: "National Institute of Technology Jamshedpur",
    degree: "B.Tech, Electrical Engineering",
    detail: "CGPA 7.72/10 · Core electrical, systems electives",
    date: "Expected May 2028",
    location: "Jamshedpur, India",
  },
  {
    institution: "Cambridge Court High School",
    degree: "Class XII — 90% · Class X — 96.4%",
    detail: "Science stream",
    date: "Completed 2023",
    location: "Jaipur, India",
  },
];

export const achievements = [
  {
    label: "National Finalist",
    event: "MeitY SWAYAAN Challenge",
    detail: "Architected the computer vision pipeline for an autonomous drone using YOLO, reaching 85% detection accuracy.",
    figure: "85%",
    figureLabel: "detection accuracy",
  },
  {
    label: "Top 30",
    event: "HackOdisha 2025",
    detail: "Ranked among the top 30 of 441 projects for VeriChain, a Java and blockchain-based academic credential verification platform.",
    figure: "30 / 441",
    figureLabel: "projects shortlisted",
  },
  {
    label: "2nd Position",
    event: "ElectroHack '25",
    detail: "Placed second among more than 200 participants with an integrated hardware–software solution.",
    figure: "2nd",
    figureLabel: "among 200+ participants",
  },
];

export const skillGroups = [
  {
    title: "Languages",
    note: "The substrate",
    items: ["Python", "C++", "C", "JavaScript", "SQL", "Java"],
  },
  {
    title: "Distributed Systems & Backend",
    note: "Where the load lands",
    items: ["AsyncIO", "Concurrency", "Event-Driven Architecture", "FastAPI", "REST APIs", "Celery", "RabbitMQ"],
  },
  {
    title: "Infrastructure & Cloud",
    note: "How it ships",
    items: ["Docker", "Kubernetes", "AWS", "OpenTelemetry"],
  },
  {
    title: "Databases & Caching",
    note: "State, held carefully",
    items: ["PostgreSQL", "Redis", "SQLite", "pgvector", "ChromaDB"],
  },
  {
    title: "LLM Systems",
    note: "Intelligence as infrastructure",
    items: ["LiteLLM", "RAG", "LLM Evaluation", "Vector Search", "Information Retrieval"],
  },
  {
    title: "Software Engineering",
    note: "The discipline",
    items: ["System Design", "OOP", "Git", "GitHub Actions", "Linux"],
  },
];
