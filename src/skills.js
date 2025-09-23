const EdAI = (() => {
  const PROFILE = {
    name: "Eduardo Gaborit",
    currentTitle: "AI/ML Engineer • Researcher",
    location: "Chicago, IL",
    yearsExperience: 7,
    email: "you@domain.com",
    availability: "Open to full-time and select consulting",
    summary:
      "I design and ship ML-backed products (RAG, real-time inference, eval) with strong full-stack fundamentals.",
    skills: {
      python: [
        "RAG systems with vector DBs (FAISS/pgvector), tool-use chains",
        "FastAPI microservices with auth/metrics/observability",
        "Data pipelines (pandas/Polars, DuckDB), feature stores",
        "Eval harnesses, prompt tests, offline A/B",
        "GPU serving (Triton/Torch), ONNX/TF-Serving basics"
      ],
      cpp: [
        "Perf-critical modules, bindings, SIMD where sensible",
        "Low-latency services & messaging",
        "Interfacing with CV/robotics pipelines"
      ],
      js: ["TypeScript/React, Node, canvas/WebGL"]
    },
    projects: [
      { name: "KeyStrict", role: "Lead", stack: "RAG, FastAPI, pgvector", outcome: "Compliance QA 95% hit@1", eta: "Nov 2025" },
      { name: "Axis Four", role: "Engineer", stack: "C++/Python, CV", outcome: "Realtime telemetry", eta: "Aug 2025" },
      { name: "Ed Command", role: "Owner", stack: "TS/Canvas/AI", outcome: "Interactive recruiter hub", eta: "Ongoing" }
    ],
    education: "B.S. in Computer Science",
    links: {
      linkedin: "https://linkedin.com/in/yourhandle",
      github: "https://github.com/yourhandle",
      resume: "/resume.pdf"
    }
  };

  const SYN = {
    title: ["title","position","role","job","what do you do"],
    experience: ["experience","years","background"],
    python: ["python","py","pytorch","fastapi"],
    cpp: ["c++","cpp","c plus plus"],
    resume: ["resume","cv"],
    projects: ["projects","work","portfolio","cases","case studies"],
    contact: ["email","contact","reach","book","meeting","call"],
    availability: ["availability","open","hiring","start"],
    education: ["education","degree","school"],
    location: ["location","based","where"]
  };

  const STOP = new Set(["the","a","an","to","for","of","and","in","on","with","do","you","your","my","is","are","me"]);
  const tok = s => s.toLowerCase().replace(/[^a-z0-9\s]/g," ").split(/\s+/).filter(w=>w && !STOP.has(w));
  function expand(tokens){
    const out = new Set(tokens);
    tokens.forEach(t=>{
      for (const [canon, arr] of Object.entries(SYN)) {
        if (canon===t || arr.includes(t)) out.add(canon);
      }
    });
    return Array.from(out);
  }
  const sim = (a,b)=>{const A=new Set(a),B=new Set(b);let i=0;A.forEach(x=>{if(B.has(x))i++;});const u=new Set([...A,...B]).size;return u?i/u:0;};

  const INTENTS = [
    {
      name: "greeting",
      examples: ["hello","hi","hey","good morning","good afternoon","good evening"],
      handler: () => ({
        text: greet() + ` I'm ${PROFILE.name}. Ask about my title, Python work, projects, or grab my resume.`,
        chips: ["Current title","Python work","Projects","Resume"]
      })
    },
    {
      name: "title",
      keywords: ["title","role","position"],
      examples: ["what's your current title","what do you do","your role"],
      handler: () => ({ text: `Current title: ${PROFILE.currentTitle}. ${PROFILE.summary}` })
    },
    {
      name: "experience",
      keywords: ["experience","years","background"],
      examples: ["how many years","tell me your experience"],
      handler: () => ({ text: `About ${PROFILE.yearsExperience}+ years building ML systems and full-stack products.` })
    },
    {
      name: "python",
      keywords: ["python","pytorch","fastapi"],
      examples: ["show python work","what python projects"],
      handler: () => ({ text: "Python highlights:\n– " + PROFILE.skills.python.join("\n– "), chips: ["Projects","Resume"] })
    },
    {
      name: "cpp",
      keywords: ["c++","cpp"],
      examples: ["c++ work","do you code in c++"],
      handler: () => ({ text: "C/C++ highlights:\n– " + PROFILE.skills.cpp.join("\n– ") })
    },
    {
      name: "projects",
      keywords: ["projects","portfolio","work","case"],
      examples: ["what projects have you done","show projects"],
      handler: () => ({
        text: "Recent projects:\n" + PROFILE.projects.map(p=>`• ${p.name} — ${p.stack} (${p.outcome})`).join("\n"),
        chips: PROFILE.projects.map(p=>p.name)
      })
    },
    {
      name: "resume",
      keywords: ["resume","cv"],
      examples: ["open resume","can i get your resume"],
      handler: () => ({ text: `You can open my resume here: ${PROFILE.links.resume}`, open: PROFILE.links.resume })
    },
    {
      name: "contact",
      keywords: ["email","contact","book","meeting","call"],
      examples: ["how do i contact you","book a call"],
      handler: () => ({ text: `Email: ${PROFILE.email}. Availability: ${PROFILE.availability}. LinkedIn: ${PROFILE.links.linkedin}`, chips: ["Copy email","LinkedIn","GitHub"] })
    },
    {
      name: "availability",
      keywords: ["availability","open","hiring","start"],
      examples: ["are you open to roles"],
      handler: () => ({ text: PROFILE.availability })
    },
    {
      name: "education",
      keywords: ["education","degree","school"],
      examples: ["what did you study"],
      handler: () => ({ text: PROFILE.education })
    },
    {
      name: "location",
      keywords: ["location","based","where"],
      examples: ["where are you based"],
      handler: () => ({ text: PROFILE.location })
    }
  ];

  function route(input){
    const t = expand(tok(input));
    if (!t.length) return fallback();
    let best = null;
    for (const intent of INTENTS){
      const kw = intent.keywords || [];
      const keyScore = kw.length ? kw.reduce((acc,k)=>acc + (t.includes(k) ? 1 : 0),0) / kw.length : 0;
      const exScore = (intent.examples||[]).reduce((m, ex)=> Math.max(m, sim(t, expand(tok(ex)))), 0);
      const score = Math.max(keyScore, exScore);
      if (!best || score > best.score) best = { intent, score };
    }
    if (best && best.score >= 0.18) return best.intent.handler(input);
    if (t.includes("help")) return { text: "You can ask for my title, experience, Python/C++ work, projects, resume, or contact info." };
    return fallback();
  }

  function fallback(){
    return { text: `I didn't fully catch that. Try “current title”, “show Python work”, “projects”, “resume”, or “contact”.`, chips: ["Current title","Python work","Projects","Resume","Contact"] };
  }

  function greet(){
    const h = new Date().getHours();
    if (h < 12) return "Good morning.";
    if (h < 18) return "Good afternoon.";
    return "Good evening.";
  }

  return { handle: route, profile: PROFILE };
})();
window.EdAI = EdAI;
