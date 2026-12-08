/* ==========================================================================
   Devansh Jani Portfolio — 3D Graphics Engines & Interactive Logic
   ========================================================================== */

(() => {
  "use strict";

  const PROJECTS = [
    {
      id: "sentinel-ai",
      title: "Sentinel AI",
      category: "ai",
      categoryLabel: "AI & Agents",
      source: "GitHub • TypeScript / Python",
      summary:
        "Asynchronous, agentic AI Instagram Content Strategy Engine powered by FastAPI, LangGraph, Google Gemini, Apify, and Next.js 15.",
      tech: ["FastAPI", "LangGraph", "Google Gemini", "Next.js 15", "Prisma", "D3-force"],
      pipeline: ["Next.js 15 UI", "FastAPI Async", "Apify Trends", "LangGraph + Gemini", "Strategy Blueprint"],
      github: "https://github.com/djman323/sentinel-ai",
      demo: null,
      highlights: [
        "Orchestrates multi-step creator strategy generation using LangGraph StateGraph and Gemini.",
        "Analyzes public creator profiles alongside viral niche trends via Apify scraping layers.",
        "Includes a Next.js 15 / React 19 / TypeScript frontend with Prisma, NextAuth, and D3-force visualizations."
      ]
    },
    {
      id: "instapulse-ai",
      title: "InstaPulse AI",
      category: "fullstack",
      categoryLabel: "Full-Stack Web",
      source: "GitHub • TypeScript / SaaS",
      summary:
        "Full-stack Instagram intelligence & viral content recommendation SaaS connecting Meta Graph API v19.0 with Google Gemini.",
      tech: ["Next.js 14", "TypeScript", "Meta Graph API", "Google Gemini", "Radix UI", "Tailwind CSS"],
      pipeline: ["Meta OAuth 2.0", "Graph API v19", "Next.js App Router", "Google Gemini", "Hook & Script SaaS"],
      github: "https://github.com/djman323/instapulse-ai",
      demo: null,
      highlights: [
        "Dual authentication architecture supporting Meta OAuth 2.0 and an instant sandbox demo flow.",
        "Analyzes creator performance patterns to recommend 3-second opening hooks and scene-by-scene scripts.",
        "Generates tiered hashtag clusters inside a responsive Radix UI + Tailwind interface."
      ]
    },
    {
      id: "querycraft",
      title: "QueryCraft",
      category: "tools",
      categoryLabel: "Dev Tools & Utilities",
      source: "GitHub • Live on Vercel",
      summary:
        "Modern, scalable in-browser SQL editor with Monaco Editor integration, WebAssembly SQLite execution, and schema visualization.",
      tech: ["Next.js 15", "React 19", "TypeScript", "SQL.js (WASM)", "Monaco Editor", "PostgreSQL"],
      pipeline: ["Monaco Editor", "SQL.js WASM", "Knex / PG Adapter", "Schema Visualizer", "Realtime Results"],
      github: "https://github.com/djman323/QueryCraft",
      demo: "https://query-craft-liard.vercel.app",
      highlights: [
        "Executes SQL queries directly in the browser using SQL.js (SQLite compiled to WebAssembly).",
        "Pairs Monaco Editor autocomplete and shortcuts with Knex and PostgreSQL support.",
        "Provides real-time schema visualization and animated interactions via Framer Motion."
      ]
    },
    {
      id: "adhikar-ai",
      title: "Adhikar AI",
      category: "ai",
      categoryLabel: "AI & Agents",
      source: "GitHub • Hybrid RAG",
      summary:
        "Constitution-focused legal advisory AI assistant delivering source-linked answers via hybrid FAISS + BM25 retrieval.",
      tech: ["Python", "Flask", "FAISS", "BM25", "Google Gemini", "Ollama"],
      pipeline: ["Constitution PDF", "FAISS + BM25 Index", "Hybrid Reranker", "Gemini / Ollama", "Cited Legal Answer"],
      github: "https://github.com/djman323/AdhikarAI",
      demo: null,
      highlights: [
        "Builds a hierarchical index over the Indian Constitution for grounded, verifiable legal Q&A.",
        "Combines dense FAISS vector search with sparse BM25 retrieval and reranking.",
        "Supports both cloud Gemini inference and private offline Ollama execution."
      ]
    },
    {
      id: "learnku",
      title: "LearnKU",
      category: "fullstack",
      categoryLabel: "Full-Stack Web",
      source: "GitHub • Live on Vercel",
      summary:
        "Online academic resource portal built for Karnavati University (UIT) students to browse department & semester materials.",
      tech: ["Next.js 14", "React", "JavaScript", "Framer Motion"],
      pipeline: ["PDF Folder Tree", "Build-Time Scanner", "Next.js Static App", "Framer Motion", "Vercel Edge CDN"],
      github: "https://github.com/djman323/LearnKU",
      demo: "https://learn-ku.vercel.app",
      highlights: [
        "Automatically scans and organizes department and semester study PDFs at build time.",
        "Provides frictionless public access with zero login barriers for university peers.",
        "Clean departmental hierarchy across AIML, CE, ME, and core engineering subjects."
      ]
    },
    {
      id: "easefer",
      title: "Easefer",
      category: "tools",
      categoryLabel: "Dev Tools & Utilities",
      source: "Resume & GitHub • Live",
      summary:
        "Lightweight, private multi-device and local-network file transfer app built with Python, Streamlit, and socket programming.",
      tech: ["Python", "Streamlit", "Socket Programming"],
      pipeline: ["Sender Device", "Local Socket Stream", "Streamlit Web UI", "Zero-Cloud Transfer", "Receiver Device"],
      github: "https://github.com/djman323/easefer",
      demo: "https://easefer-app.streamlit.app/",
      highlights: [
        "Designed for fast, zero-cloud file sharing directly within your local network.",
        "Supports multi-file uploads and cross-device downloads across mobile and desktop browsers.",
        "Featured on Devansh's resume as a flagship local-first utility."
      ]
    },
    {
      id: "vaccinsetu",
      title: "VaccinSetu",
      category: "data",
      categoryLabel: "Data & Python",
      source: "GitHub • Predictive AI",
      summary:
        "AI-driven predictive analytics model identifying vaccine hesitancy regions in India through news and social sentiment.",
      tech: ["Python", "Sentiment Analysis", "Predictive Modeling", "Data Analytics"],
      pipeline: ["News & Social Data", "NLP Sentiment", "Regional Scoring", "Predictive Model", "Outreach Insights"],
      github: "https://github.com/djman323/VaccinSetu",
      demo: null,
      highlights: [
        "Analyzes public datasets, social signals, and news trends to spot regional misinformation patterns.",
        "Helps health workers and NGOs prioritize community outreach and awareness campaigns."
      ]
    },
    {
      id: "watchlane",
      title: "WatchLane",
      category: "fullstack",
      categoryLabel: "Full-Stack Web",
      source: "Resume • React.js",
      summary:
        "Modern e-commerce storefront for luxury watches featuring dynamic product browsing and smooth cart workflows.",
      tech: ["React.js", "JavaScript", "CSS3", "Responsive UI"],
      pipeline: ["Catalog State", "React Components", "Dynamic Product View", "Cart Management", "Responsive Storefront"],
      github: "https://github.com/djman323/ecom",
      demo: null,
      highlights: [
        "Crafted a refined storefront tailored to premium timepiece collections.",
        "Implemented dynamic product detail views and interactive cart state management.",
        "Featured on Devansh's resume showcasing frontend product polish."
      ]
    },
    {
      id: "convometrics",
      title: "ConvoMetrics",
      category: "data",
      categoryLabel: "Data & Python",
      source: "GitHub • Python Analytics",
      summary:
        "WhatsApp chat analyzer uncovering message volume trends, top participants, word frequencies, and media-sharing patterns.",
      tech: ["Python", "Data Processing", "Chat Analytics"],
      pipeline: ["Chat Export TXT", "Regex Preprocessor", "Stats Engine", "Activity Timeline", "Analytics Visuals"],
      github: "https://github.com/djman323/ConvoMetrics",
      demo: null,
      highlights: [
        "Parses exported WhatsApp group and personal chat logs into actionable visual metrics.",
        "Tracks temporal activity spikes, participant engagement, and shared media counts."
      ]
    }
  ];

  const SKILLS = [
    { name: "JavaScript", category: "languages", catLabel: "Language", context: "Full-stack web apps, WatchLane, LearnKU" },
    { name: "TypeScript", category: "languages", catLabel: "Language", context: "QueryCraft, Sentinel AI, InstaPulse AI" },
    { name: "Python", category: "languages", catLabel: "Language", context: "FastAPI, RAG pipelines, Easefer, Analytics" },
    { name: "SQL", category: "languages", catLabel: "Language", context: "QueryCraft, relational schema design" },
    { name: "C / C++", category: "languages", catLabel: "Language", context: "Core DSA & systems programming" },
    { name: "HTML5 & CSS3", category: "languages", catLabel: "Language", context: "Semantic markup, 3D transforms & Grid" },

    { name: "React", category: "frontend", catLabel: "Frontend", context: "WatchLane, QueryCraft, LearnKU, UI systems" },
    { name: "Next.js", category: "frontend", catLabel: "Frontend", context: "App Router SaaS & portals (v14 / v15)" },
    { name: "Angular", category: "frontend", catLabel: "Frontend", context: "Structured enterprise frontend architecture" },
    { name: "Tailwind CSS", category: "frontend", catLabel: "Frontend", context: "Utility-first design systems & dark UIs" },
    { name: "Framer Motion", category: "frontend", catLabel: "Frontend", context: "Fluid micro-interactions & transitions" },
    { name: "Figma", category: "frontend", catLabel: "Design", context: "Interface prototyping & design handoff" },

    { name: "Node.js", category: "backend", catLabel: "Backend", context: "Runtime services & API orchestration" },
    { name: "Express.js", category: "backend", catLabel: "Backend", context: "REST APIs & middleware pipelines" },
    { name: "FastAPI", category: "backend", catLabel: "Backend", context: "Async AI backends (Sentinel AI)" },
    { name: "Flask", category: "backend", catLabel: "Backend", context: "Lightweight Python services (Adhikar AI)" },
    { name: "Streamlit", category: "backend", catLabel: "Backend", context: "Rapid Python web apps (Easefer)" },
    { name: "Meta Graph API", category: "backend", catLabel: "API", context: "OAuth 2.0 & creator insights (InstaPulse)" },

    { name: "Agno Framework", category: "ai", catLabel: "Agentic AI", context: "Multi-agent orchestration & tool-calling systems" },
    { name: "Google ADK", category: "ai", catLabel: "Agentic AI", context: "Google Agent Development Kit workflows" },
    { name: "Google Gemini API", category: "ai", catLabel: "AI / LLM", context: "Content engines, RAG & reasoning flows" },
    { name: "AI & Cloud SDKs", category: "ai", catLabel: "SDK", context: "GenAI SDKs, Meta Graph & cloud integrations" },
    { name: "LangGraph & LangChain", category: "ai", catLabel: "Agentic AI", context: "Stateful multi-step agent graphs" },
    { name: "FAISS & BM25 RAG", category: "ai", catLabel: "Retrieval", context: "Hybrid dense + sparse legal search" },
    { name: "Ollama (Local LLMs)", category: "ai", catLabel: "Local AI", context: "Offline private model inference" },
    { name: "TensorFlow & PyTorch", category: "ai", catLabel: "ML", context: "Deep learning experimentation & models" },
    { name: "OpenCV", category: "ai", catLabel: "Vision", context: "Computer vision utilities & processing" },

    { name: "Supabase", category: "databases", catLabel: "BaaS / DB", context: "Managed Postgres, Auth & realtime APIs" },
    { name: "PostgreSQL", category: "databases", catLabel: "Database", context: "Scalable relational schemas & QueryCraft" },
    { name: "GCP (Google Cloud)", category: "databases", catLabel: "Cloud", context: "Cloud infrastructure, APIs & AI deployment" },
    { name: "AWS", category: "databases", catLabel: "Cloud", context: "Cloud compute, storage & scalable hosting" },
    { name: "MongoDB", category: "databases", catLabel: "Database", context: "Document models & full-stack apps" },
    { name: "MySQL", category: "databases", catLabel: "Database", context: "Structured SQL databases & coursework" },
    { name: "Firebase", category: "databases", catLabel: "BaaS", context: "Realtime data & cloud app integration" },
    { name: "Prisma & SQL.js", category: "databases", catLabel: "ORM / WASM", context: "Type-safe DB access & browser SQLite" },
    { name: "Git, GitHub & Vercel", category: "databases", catLabel: "Infra", context: "Version control, CI & edge deploys" }
  ];

  const TERMINAL_TABS = {
    profile: [
      '{',
      '  "engineer": "Devansh Jani",',
      '  "role": "CEO, Obsidian Studioz | Full-Stack & AI",',
      '  "education": {',
      '    "current": "B.Tech CSE — Karnavati University (UIT)",',
      '    "diploma": "VPMP Polytechnic (9.33 CGPA)"',
      '  },',
      '  "cloud": ["GCP", "AWS", "Supabase", "Vercel"],',
      '  "current_project": "Voltara"',
      '}'
    ].join("\n"),
    voltara: [
      '# Current Flagship Initiative: Voltara',
      'STATUS      : Active Development (2026)',
      'FOCUS       : Full-Stack Architecture + Intelligent Workflows',
      'PHASE       : [=====>      ] Core Engineering & UI Polish',
      'DESIGN_ETHOS: Speed, Precision, Practical AI',
      '',
      '> Reach out via #contact for early preview & collaboration.'
    ].join("\n"),
    stack: [
      'export DEV_STACK=(',
      '  "TypeScript" "Python" "Next.js" "React" "FastAPI"',
      '  "Agno" "Google ADK" "LangGraph" "AI SDKs"',
      '  "GCP" "AWS" "Supabase" "PostgreSQL" "MongoDB"',
      ')',
      '# CEO @ Obsidian Studioz | @djman323'
    ].join("\n")
  };

  const state = {
    activeFilter: "all",
    searchQuery: "",
    activeSkillCat: "all",
    highlightedSkill: null,
    lastFocusedEl: null,
    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === "string") el.textContent = text;
    return el;
  }

  function getThemePalette() {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    return isLight
      ? {
          cyan: "rgba(2, 132, 199, ",
          volt: "rgba(217, 119, 6, ",
          ink: "rgba(15, 23, 42, "
        }
      : {
          cyan: "rgba(34, 211, 238, ",
          volt: "rgba(245, 158, 11, ",
          ink: "rgba(244, 244, 245, "
        };
  }

  /* ------------------------------------------------------------------------
     1. 3D Geodesic Lattice & Volumetric Particle Field (#hero3dCanvas)
     ------------------------------------------------------------------------ */
  function initHero3DScene() {
    const canvas = $("#hero3dCanvas");
    const hero = $("#hero");
    if (!canvas || !hero) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let isVisible = true;
    let animId = null;

    // Build Icosahedron vertices & edges
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
    ].map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return { x: x / len, y: y / len, z: z / len };
    });

    const icoEdges = [];
    for (let i = 0; i < rawVerts.length; i++) {
      for (let j = i + 1; j < rawVerts.length; j++) {
        const dist = Math.hypot(
          rawVerts[i].x - rawVerts[j].x,
          rawVerts[i].y - rawVerts[j].y,
          rawVerts[i].z - rawVerts[j].z
        );
        if (dist < 1.15) icoEdges.push([i, j]);
      }
    }

    // Orbiting particle cloud
    const particles = Array.from({ length: 64 }, (_, i) => {
      const theta = i * 2.39996;
      const y = 1 - (i / 63) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const scale = 1.45 + (i % 5) * 0.28;
      return {
        x: Math.cos(theta) * radiusAtY * scale,
        y: y * scale,
        z: Math.sin(theta) * radiusAtY * scale,
        size: 1.3 + (i % 3) * 0.65,
        isVolt: i % 5 === 0
      };
    });

    let rotX = 0.25;
    let rotY = 0.4;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;

    function resize() {
      const rect = hero.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function rotatePoint(p, ax, ay) {
      // Rotate Y then X
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.z * cosY + p.x * sinY;

      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = z1 * cosX + p.y * sinX;
      return { x: x1, y: y2, z: z2 };
    }

    function project(p, centerX, centerY, scale, fov = 5.2) {
      const perspective = fov / (fov + p.z);
      return {
        x: centerX + p.x * scale * perspective,
        y: centerY + p.y * scale * perspective,
        z: p.z,
        scale: perspective
      };
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);
      const palette = getThemePalette();

      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;

      if (!state.reducedMotion) {
        rotY += 0.0032;
        rotX += 0.0014;
      }

      const ax = rotX + mouseY * 0.35;
      const ay = rotY + mouseX * 0.45;

      const centerX = width > 900 ? width * 0.72 : width * 0.5;
      const centerY = height * 0.48;
      const coreScale = Math.min(width, height) * (width > 900 ? 0.32 : 0.28);

      // Draw outer particles first (depth-sorted)
      const projectedParticles = particles
        .map((pt) => {
          const r = rotatePoint(pt, ax * 0.7, ay * 0.85);
          const pr = project(r, centerX, centerY, coreScale);
          return { ...pr, size: pt.size, isVolt: pt.isVolt };
        })
        .sort((a, b) => b.z - a.z);

      projectedParticles.forEach((pt) => {
        const alpha = Math.max(0.12, Math.min(0.85, (1.8 - pt.z) * 0.38));
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size * pt.scale, 0, Math.PI * 2);
        ctx.fillStyle = (pt.isVolt ? palette.volt : palette.cyan) + alpha.toFixed(2) + ")";
        ctx.fill();
      });

      // Draw Geodesic Polyhedron wireframe
      const projectedVerts = rawVerts.map((v) => {
        const r = rotatePoint(v, ax, ay);
        return project(r, centerX, centerY, coreScale);
      });

      icoEdges.forEach(([i, j]) => {
        const a = projectedVerts[i];
        const b = projectedVerts[j];
        const avgZ = (a.z + b.z) * 0.5;
        const alpha = Math.max(0.08, Math.min(0.45, (1.2 - avgZ) * 0.25));
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = palette.cyan + alpha.toFixed(2) + ")";
        ctx.lineWidth = 1.1;
        ctx.stroke();
      });

      // Draw glowing geodesic nodes
      projectedVerts.forEach((v, idx) => {
        const alpha = Math.max(0.2, Math.min(0.9, (1.3 - v.z) * 0.45));
        ctx.beginPath();
        ctx.arc(v.x, v.y, 2.4 * v.scale, 0, Math.PI * 2);
        ctx.fillStyle = (idx % 3 === 0 ? palette.volt : palette.cyan) + alpha.toFixed(2) + ")";
        ctx.fill();
      });

      if (!state.reducedMotion && isVisible && !document.hidden) {
        animId = requestAnimationFrame(drawFrame);
      }
    }

    function startLoop() {
      if (animId) cancelAnimationFrame(animId);
      drawFrame();
    }

    hero.addEventListener("pointermove", (e) => {
      const rect = hero.getBoundingClientRect();
      targetMouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetMouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    });

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
          if (isVisible) startLoop();
        },
        { threshold: 0.05 }
      );
      obs.observe(hero);
    }

    window.addEventListener("resize", () => {
      resize();
      if (state.reducedMotion) drawFrame();
    });

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && isVisible) startLoop();
    });

    // Re-draw on theme change
    document.addEventListener("dj-theme-change", () => {
      if (state.reducedMotion) drawFrame();
    });

    resize();
    startLoop();
  }

  /* ------------------------------------------------------------------------
     2. Interactive 3D Tech Sphere (#skills3dCanvas)
     ------------------------------------------------------------------------ */
  function initSkillSphere3D() {
    const canvas = $("#skills3dCanvas");
    const readout = $("#sphereReadout");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const sphereSkills = [
      { label: "TypeScript", cat: "languages", highlight: "TypeScript" },
      { label: "Python", cat: "languages", highlight: "Python" },
      { label: "Next.js", cat: "frontend", highlight: "Next.js" },
      { label: "React", cat: "frontend", highlight: "React" },
      { label: "Agno", cat: "ai", highlight: "Agno Framework" },
      { label: "Google ADK", cat: "ai", highlight: "Google ADK" },
      { label: "AI SDKs", cat: "ai", highlight: "AI & Cloud SDKs" },
      { label: "Supabase", cat: "databases", highlight: "Supabase" },
      { label: "GCP", cat: "databases", highlight: "GCP (Google Cloud)" },
      { label: "AWS", cat: "databases", highlight: "AWS" },
      { label: "FastAPI", cat: "backend", highlight: "FastAPI" },
      { label: "LangGraph", cat: "ai", highlight: "LangGraph & LangChain" },
      { label: "Gemini AI", cat: "ai", highlight: "Google Gemini API" },
      { label: "PostgreSQL", cat: "databases", highlight: "PostgreSQL" },
      { label: "Node.js", cat: "backend", highlight: "Node.js" },
      { label: "SQL.js", cat: "databases", highlight: "Prisma & SQL.js" },
      { label: "MongoDB", cat: "databases", highlight: "MongoDB" },
      { label: "FAISS RAG", cat: "ai", highlight: "FAISS & BM25 RAG" },
      { label: "Angular", cat: "frontend", highlight: "Angular" },
      { label: "Tailwind", cat: "frontend", highlight: "Tailwind CSS" },
      { label: "Firebase", cat: "databases", highlight: "Firebase" }
    ];

    // Fibonacci sphere layout
    const nodes = sphereSkills.map((item, i) => {
      const k = i + 0.5;
      const phi = Math.acos(1 - (2 * k) / sphereSkills.length);
      const theta = Math.PI * (1 + Math.sqrt(5)) * k;
      return {
        ...item,
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.cos(phi),
        z: Math.sin(phi) * Math.sin(theta)
      };
    });

    let width = 300;
    let height = 300;
    let dpr = 1;
    let ax = 0.2;
    let ay = 0.3;
    let velX = 0.0025;
    let velY = 0.0045;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let pointerX = -999;
    let pointerY = -999;
    let hoveredNode = null;
    let isVisible = true;
    let animId = null;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = Math.max(220, rect.width);
      height = Math.max(220, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawSphere() {
      ctx.clearRect(0, 0, width, height);
      const palette = getThemePalette();

      if (!dragging && !state.reducedMotion) {
        ax += velX;
        ay += velY;
      }

      const radius = Math.min(width, height) * 0.36;
      const cx = width * 0.5;
      const cy = height * 0.5;

      // Subtle wireframe equator guide
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = palette.cyan + "0.14)";
      ctx.lineWidth = 1;
      ctx.stroke();

      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);

      const projected = nodes
        .map((n) => {
          const x1 = n.x * cosY - n.z * sinY;
          const z1 = n.z * cosY + n.x * sinY;
          const y2 = n.y * cosX - z1 * sinX;
          const z2 = z1 * cosX + n.y * sinX;
          const fov = 3.2;
          const scale = fov / (fov + z2);
          return {
            ...n,
            px: cx + x1 * radius * scale,
            py: cy + y2 * radius * scale,
            pz: z2,
            scale
          };
        })
        .sort((a, b) => b.pz - a.pz);

      // Find nearest node to pointer
      let nearest = null;
      let minDist = 36;
      projected.forEach((n) => {
        const d = Math.hypot(n.px - pointerX, n.py - pointerY);
        if (d < minDist) {
          minDist = d;
          nearest = n;
        }
      });

      if (hoveredNode?.label !== nearest?.label) {
        hoveredNode = nearest;
        if (readout) {
          if (nearest) {
            const skillObj = SKILLS.find((s) => s.name === nearest.highlight);
            readout.textContent = "";
            const strong = createEl("strong", "", `${nearest.label} `);
            const detail = document.createTextNode(
              skillObj ? `— ${skillObj.context}` : "— Click to filter category"
            );
            readout.append(strong, detail);
          } else {
            readout.textContent = "";
            const strong = createEl("strong", "", "Hover or click any orbiting skill ");
            readout.append(strong, document.createTextNode("— filter by category on the right."));
          }
        }
      }

      // Draw connections from center
      projected.forEach((n) => {
        const isHot = hoveredNode && hoveredNode.label === n.label;
        const depthAlpha = Math.max(0.22, Math.min(0.95, (1.4 - n.pz) * 0.46));

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(n.px, n.py);
        ctx.strokeStyle = palette.cyan + (isHot ? "0.45)" : "0.08)");
        ctx.lineWidth = isHot ? 1.4 : 0.8;
        ctx.stroke();

        // Node dot
        ctx.beginPath();
        ctx.arc(n.px, n.py, isHot ? 5 : 3 * n.scale, 0, Math.PI * 2);
        ctx.fillStyle = (n.cat === "ai" ? palette.volt : palette.cyan) + depthAlpha.toFixed(2) + ")";
        ctx.fill();

        // Node label
        const fontSize = Math.round(10.5 + n.scale * 2.2);
        ctx.font = `${isHot ? "700" : "500"} ${fontSize}px "JetBrains Mono", monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = isHot
          ? palette.volt + "1)"
          : palette.ink + depthAlpha.toFixed(2) + ")";
        ctx.fillText(n.label, n.px, n.py - 12);
      });

      if (!state.reducedMotion && isVisible && !document.hidden) {
        animId = requestAnimationFrame(drawSphere);
      }
    }

    canvas.addEventListener("pointerdown", (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    });

    window.addEventListener("pointerup", () => {
      dragging = false;
    });

    canvas.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;

      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        ay += dx * 0.008;
        ax += dy * 0.008;
        velY = dx * 0.0008 || velY;
        velX = dy * 0.0008 || velX;
        lastX = e.clientX;
        lastY = e.clientY;
      }
    });

    canvas.addEventListener("pointerleave", () => {
      pointerX = -999;
      pointerY = -999;
    });

    canvas.addEventListener("click", () => {
      if (!hoveredNode) return;
      const tab = $(`.skill-tab[data-skill-cat="${hoveredNode.cat}"]`);
      tab?.click();
      showToast(`Filtered stack: ${hoveredNode.label}`);
    });

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
          if (isVisible) {
            if (animId) cancelAnimationFrame(animId);
            drawSphere();
          }
        },
        { threshold: 0.05 }
      );
      obs.observe(canvas);
    }

    window.addEventListener("resize", () => {
      resize();
      if (state.reducedMotion) drawSphere();
    });

    document.addEventListener("dj-theme-change", () => {
      if (state.reducedMotion) drawSphere();
    });

    resize();
    drawSphere();
  }

  /* ------------------------------------------------------------------------
     3. 3D Perspective Card Tilt + Cursor Specular Glare
     ------------------------------------------------------------------------ */
  function attachTiltToElement(card) {
    if (card.dataset.tiltBound === "true") return;
    if (state.reducedMotion || !window.matchMedia("(pointer: fine)").matches) return;

    card.dataset.tiltBound = "true";
    const maxDeg = card.classList.contains("hero-card") ? 6 : 5;

    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * maxDeg * 2;
      const ry = (px - 0.5) * maxDeg * 2;

      card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
      card.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  }

  function init3DTiltCards() {
    $$("[data-tilt]").forEach(attachTiltToElement);
  }

  /* ------------------------------------------------------------------------
     4. Animated Metric Counters
     ------------------------------------------------------------------------ */
  function initMetricCounters() {
    if (state.reducedMotion) return;
    const counters = $$("[data-count-target]");
    if (!counters.length || !("IntersectionObserver" in window)) return;

    const obs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseFloat(el.dataset.countTarget || "0");
          const decimals = parseInt(el.dataset.countDecimals || "0", 10);
          const suffix = el.dataset.countSuffix || "";
          const duration = 900;
          const start = performance.now();

          const step = (now) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            const val = (target * eased).toFixed(decimals);
            el.textContent = `${val}${suffix}`;
            if (t < 1) requestAnimationFrame(step);
          };

          requestAnimationFrame(step);
          o.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach((c) => obs.observe(c));
  }

  /* ------------------------------------------------------------------------
     5. Theme Switcher
     ------------------------------------------------------------------------ */
  function initTheme() {
    const toggle = $("#themeToggle");
    const saved = localStorage.getItem("dj-portfolio-theme");
    const initial = saved === "light" || saved === "dark" ? saved : "dark";
    document.documentElement.setAttribute("data-theme", initial);

    if (toggle) {
      toggle.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "dark";
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("dj-portfolio-theme", next);
        document.dispatchEvent(new CustomEvent("dj-theme-change", { detail: next }));
        showToast(`Switched to ${next} theme`);
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    const menuBtn = $("#mobileMenuBtn");
    const drawer = $("#mobileDrawer");
    if (!menuBtn || !drawer) return;

    const closeDrawer = () => {
      drawer.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
    };

    menuBtn.addEventListener("click", () => {
      const isOpen = !drawer.hidden;
      if (isOpen) {
        closeDrawer();
      } else {
        drawer.hidden = false;
        menuBtn.setAttribute("aria-expanded", "true");
      }
    });

    $$(".mobile-nav-link", drawer).forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !drawer.hidden) {
        closeDrawer();
        menuBtn.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Hero Avatar Fallback & Terminal Tabs
     ------------------------------------------------------------------------ */
  function initHeroCard() {
    const avatar = $("#heroAvatar");
    if (avatar) {
      avatar.addEventListener("error", () => {
        avatar.parentElement?.classList.add("is-fallback");
      });
    }

    const tabs = $$(".tab-btn");
    const body = $("#terminalBody");
    if (!tabs.length || !body) return;

    const renderCode = (key) => {
      const text = TERMINAL_TABS[key] || TERMINAL_TABS.profile;
      const pre = createEl("pre", "code-block");
      const code = createEl("code", "", text);
      pre.appendChild(code);
      body.replaceChildren(pre);
    };

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        tabs.forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        renderCode(btn.dataset.tab);
      });
    });

    renderCode("profile");
  }

  /* ------------------------------------------------------------------------
     8. Projects Rendering, Filtering & Architecture Modal
     ------------------------------------------------------------------------ */
  function renderProjects() {
    const grid = $("#projectsGrid");
    const emptyState = $("#projectsEmpty");
    if (!grid || !emptyState) return;

    const q = state.searchQuery.trim().toLowerCase();
    const filtered = PROJECTS.filter((project) => {
      const matchesCat = state.activeFilter === "all" || project.category === state.activeFilter;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = [
        project.title,
        project.summary,
        project.categoryLabel,
        project.source,
        ...project.tech
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    grid.replaceChildren();

    if (!filtered.length) {
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;

    filtered.forEach((project) => {
      const card = createEl("article", "project-card tilt-card");
      card.setAttribute("data-tilt", "");
      card.appendChild(createEl("div", "tilt-glare"));

      const top = createEl("div", "project-card-top");
      top.appendChild(createEl("span", "project-category", project.categoryLabel));
      top.appendChild(createEl("span", "project-source", project.source));

      const title = createEl("h3", "project-title", project.title);
      const summary = createEl("p", "project-summary", project.summary);

      const tags = createEl("div", "tag-row");
      project.tech.slice(0, 4).forEach((t) => {
        tags.appendChild(createEl("span", "tech-tag", t));
      });

      const links = createEl("div", "project-links");
      if (project.github) {
        const ghLink = createEl("a", "project-link-btn", "GitHub ↗");
        ghLink.href = project.github;
        ghLink.target = "_blank";
        ghLink.rel = "noopener noreferrer";
        links.appendChild(ghLink);
      }
      if (project.demo) {
        const demoLink = createEl("a", "project-link-btn", "Live Demo ↗");
        demoLink.href = project.demo;
        demoLink.target = "_blank";
        demoLink.rel = "noopener noreferrer";
        links.appendChild(demoLink);
      }

      const detailsBtn = createEl("button", "project-link-btn project-link-btn--details", "Details →");
      detailsBtn.type = "button";
      detailsBtn.addEventListener("click", () => openProjectModal(project, detailsBtn));
      links.appendChild(detailsBtn);

      card.append(top, title, summary, tags, links);
      grid.appendChild(card);
      attachTiltToElement(card);
    });
  }

  function openProjectModal(project, triggerEl) {
    const modal = $("#projectModal");
    const content = $("#modalContent");
    const closeBtn = $("#modalCloseBtn");
    if (!modal || !content) return;

    state.lastFocusedEl = triggerEl || document.activeElement;
    content.replaceChildren();

    const meta = createEl("div", "modal-meta");
    meta.appendChild(createEl("span", "badge badge-obsidian", project.categoryLabel));
    meta.appendChild(createEl("span", "badge badge-volt", project.source));

    const title = createEl("h3", "modal-title", project.title);
    title.id = "modalTitle";

    const desc = createEl("p", "modal-desc", project.summary);

    // Visual System Pipeline
    if (project.pipeline?.length) {
      content.append(meta, title, desc, createEl("div", "modal-list-title", "System Architecture Flow"));
      const pipe = createEl("div", "pipeline-diagram");
      project.pipeline.forEach((step, idx) => {
        pipe.appendChild(createEl("span", "pipeline-node", step));
        if (idx < project.pipeline.length - 1) {
          pipe.appendChild(createEl("span", "pipeline-arrow", "→"));
        }
      });
      content.appendChild(pipe);
    } else {
      content.append(meta, title, desc);
    }

    const listTitle = createEl("div", "modal-list-title", "Engineering Highlights");
    const ul = createEl("ul", "modal-highlights");
    project.highlights.forEach((h) => {
      ul.appendChild(createEl("li", "", h));
    });

    const stackTitle = createEl("div", "modal-list-title", "Tech Stack");
    const tagRow = createEl("div", "tag-row");
    project.tech.forEach((t) => {
      tagRow.appendChild(createEl("span", "tech-tag", t));
    });

    const actions = createEl("div", "modal-actions");
    if (project.demo) {
      const demoBtn = createEl("a", "btn btn-sm btn-primary", "Open Live Demo ↗");
      demoBtn.href = project.demo;
      demoBtn.target = "_blank";
      demoBtn.rel = "noopener noreferrer";
      actions.appendChild(demoBtn);
    }
    if (project.github) {
      const repoBtn = createEl("a", "btn btn-sm btn-secondary", "View Source on GitHub ↗");
      repoBtn.href = project.github;
      repoBtn.target = "_blank";
      repoBtn.rel = "noopener noreferrer";
      actions.appendChild(repoBtn);
    }

    content.append(listTitle, ul, stackTitle, tagRow, actions);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn?.focus();
  }

  function initProjectsControls() {
    const filterBtns = $$(".filter-btn");
    const searchInput = $("#projectSearch");
    const resetBtn = $("#resetFiltersBtn");

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.activeFilter = btn.dataset.filter || "all";
        renderProjects();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        renderProjects();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.activeFilter = "all";
        state.searchQuery = "";
        if (searchInput) searchInput.value = "";
        filterBtns.forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
        renderProjects();
      });
    }

    const modal = $("#projectModal");
    const closeBtn = $("#modalCloseBtn");
    const closeModal = () => {
      if (!modal || modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = "";
      if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
        state.lastFocusedEl.focus();
      }
    };

    closeBtn?.addEventListener("click", closeModal);
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal && !modal.hidden) {
        closeModal();
      }
    });

    renderProjects();
  }

  /* ------------------------------------------------------------------------
     9. Skills Matrix
     ------------------------------------------------------------------------ */
  function renderSkills() {
    const grid = $("#skillsGrid");
    if (!grid) return;

    const list =
      state.activeSkillCat === "all"
        ? SKILLS
        : SKILLS.filter((s) => s.category === state.activeSkillCat);

    grid.replaceChildren();
    list.forEach((skill) => {
      const card = createEl("article", "skill-card");
      const head = createEl("div", "skill-card-head");
      head.appendChild(createEl("strong", "", skill.name));
      head.appendChild(createEl("span", "skill-cat-tag", skill.catLabel));
      const context = createEl("p", "skill-context", skill.context);
      card.append(head, context);
      grid.appendChild(card);
    });
  }

  function initSkillsTabs() {
    const tabs = $$(".skill-tab");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        state.activeSkillCat = tab.dataset.skillCat || "all";
        renderSkills();
      });
    });

    renderSkills();
  }

  /* ------------------------------------------------------------------------
     10. Developer Command Palette (Ctrl+K / Cmd+K)
     ------------------------------------------------------------------------ */
  function initCommandPalette() {
    const btn = $("#cmdPaletteBtn");
    const modal = $("#cmdModal");
    const input = $("#cmdInput");
    const listEl = $("#cmdList");
    if (!modal || !input || !listEl) return;

    const commands = [
      { title: "Jump to Voltara (Current Build)", type: "Section", run: () => $("#ventures")?.scrollIntoView() },
      { title: "Jump to Obsidian Studioz", type: "Section", run: () => $("#ventures")?.scrollIntoView() },
      { title: "Jump to 3D Tech Stack", type: "Section", run: () => $("#skills")?.scrollIntoView() },
      { title: "Jump to Education (Karnavati University & VPMP)", type: "Section", run: () => $("#education")?.scrollIntoView() },
      { title: "Jump to Contact / Hire Devansh", type: "Section", run: () => $("#contact")?.scrollIntoView() },
      ...PROJECTS.map((p) => ({
        title: `Project: ${p.title} (${p.categoryLabel})`,
        type: "Modal",
        run: () => openProjectModal(p, btn)
      })),
      { title: "Toggle Dark / Light Theme", type: "Action", run: () => $("#themeToggle")?.click() },
      { title: "Download Resume PDF (Devansh_Jani_Resume.pdf)", type: "Action", run: () => downloadResumePdf() },
      {
        title: "Copy Email (devansjani@gmail.com)",
        type: "Action",
        run: async () => {
          try {
            await navigator.clipboard.writeText("devansjani@gmail.com");
          } catch {}
          showToast("Copied: devansjani@gmail.com");
        }
      }
    ];

    const closeCmd = () => {
      modal.hidden = true;
      document.body.style.overflow = "";
    };

    const renderCmdList = (q = "") => {
      const needle = q.trim().toLowerCase();
      const matched = commands.filter((c) => !needle || c.title.toLowerCase().includes(needle));
      listEl.replaceChildren();
      matched.forEach((cmd) => {
        const item = createEl("button", "cmd-item");
        item.type = "button";
        item.appendChild(createEl("span", "cmd-item-title", cmd.title));
        item.appendChild(createEl("span", "cmd-item-type", cmd.type));
        item.addEventListener("click", () => {
          closeCmd();
          cmd.run();
        });
        listEl.appendChild(item);
      });
    };

    const openCmd = () => {
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      input.value = "";
      renderCmdList("");
      input.focus();
    };

    btn?.addEventListener("click", openCmd);
    input.addEventListener("input", (e) => renderCmdList(e.target.value));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeCmd();
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (modal.hidden) openCmd();
        else closeCmd();
      } else if (e.key === "Escape" && !modal.hidden) {
        closeCmd();
      }
    });
  }

  /* ------------------------------------------------------------------------
     11. Scroll Progress, ScrollSpy, Reveal & Back-to-Top
     ------------------------------------------------------------------------ */
  function initScrollFeatures() {
    const progressBar = $("#scrollProgress");
    const backToTop = $("#backToTopBtn");

    const updateScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      if (progressBar) progressBar.style.width = `${pct.toFixed(1)}%`;
      if (backToTop) backToTop.hidden = scrollTop < 420;
    };

    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();

    backToTop?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    const reveals = $$(".reveal");
    if ("IntersectionObserver" in window) {
      const revealObs = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
      );
      reveals.forEach((el) => revealObs.observe(el));

      const sections = $$("main section[id]");
      const navLinks = $$(".nav-link");
      const mobileLinks = $$(".mobile-nav-link");

      const spyObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            [...navLinks, ...mobileLinks].forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((s) => spyObs.observe(s));
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }
  }

  /* ------------------------------------------------------------------------
     12. Copy Buttons, Toast, Print & Contact Form
     ------------------------------------------------------------------------ */
  let toastTimer = null;

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  function downloadResumePdf() {
    const link = document.createElement("a");
    link.href = "./Devansh_Jani_Resume.pdf";
    link.download = "Devansh_Jani_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();
    showToast("Downloading Devansh_Jani_Resume.pdf...");
  }

  function initContactAndActions() {
    $$(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const value = btn.dataset.copy;
        if (!value) return;
        try {
          await navigator.clipboard.writeText(value);
          showToast(`Copied: ${value}`);
        } catch {
          showToast(value);
        }
      });
    });

    [$("#downloadResumeBtn"), $("#mobileDownloadResumeBtn")].forEach((btn) => {
      btn?.addEventListener("click", () => {
        showToast("Downloading Devansh_Jani_Resume.pdf...");
      });
    });

    const form = $("#contactForm");
    const feedback = $("#formFeedback");
    if (!form || !feedback) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = ($("#senderName")?.value || "").trim();
      const email = ($("#senderEmail")?.value || "").trim();
      const topic = $("#senderTopic")?.value || "Portfolio Inquiry";
      const message = ($("#senderMessage")?.value || "").trim();

      feedback.classList.remove("is-error");

      if (!name || !email || !message) {
        feedback.textContent = "Please fill in your name, email, and message.";
        feedback.classList.add("is-error");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        feedback.textContent = "Please enter a valid email address.";
        feedback.classList.add("is-error");
        return;
      }

      const subject = encodeURIComponent(`[Portfolio] ${topic} — from ${name}`);
      const body = encodeURIComponent(
        `Hi Devansh,\n\n${message}\n\n---\nFrom: ${name}\nReply-to: ${email}\nTopic: ${topic}`
      );

      feedback.textContent = "Opening your email client with the pre-filled message...";
      showToast("Email draft ready!");
      window.location.href = `mailto:devansjani@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  /* ------------------------------------------------------------------------
     13. Optional Live GitHub Enrichment (Graceful Fallback)
     ------------------------------------------------------------------------ */
  async function syncGitHubProfile() {
    const repoMetric = $("#repoCountMetric");
    const badge = $("#ghLiveBadge");
    try {
      const res = await fetch("https://api.github.com/users/djman323", {
        headers: { Accept: "application/vnd.github+json" }
      });
      if (!res.ok) return;
      const data = await res.json();
      if (typeof data.public_repos === "number" && repoMetric) {
        repoMetric.dataset.countTarget = String(data.public_repos);
        repoMetric.dataset.countSuffix = "";
        repoMetric.textContent = `${data.public_repos}`;
      }
      if (badge) {
        badge.textContent = "GitHub Live";
      }
    } catch {
      // Static verified fallback remains displayed cleanly
    }
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initMobileNav();
    initHeroCard();
    initHero3DScene();
    initSkillSphere3D();
    initProjectsControls();
    initSkillsTabs();
    init3DTiltCards();
    initMetricCounters();
    initCommandPalette();
    initScrollFeatures();
    initContactAndActions();
    syncGitHubProfile();
  });
})();
