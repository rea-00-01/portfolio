// ============================================================
// PORTFOLIO CONTENT — edit everything here.
// No component files need to change when your resume updates.
// ============================================================

export const profile = {
  name: "Riya Kanwar",
  role: "Computer Science Undergraduate",
  tagline: "AI/ML Engineer",
  email: "riya48379@gmail.com",
  phone: "+91-9641937430",
  links: {
    github: "https://github.com/rea-00-01",
    linkedin: "https://linkedin.com/in/riya-kanwar-501b08305",
    instagram: "https://www.instagram.com/riya_shekhawat_02/",
    // Resume PDF: drop the file at /public/resume.pdf (replace the file directly
    // to update it — filename must stay "resume.pdf", no code changes needed)
    resume: "/resume.pdf",
    email: "mailto:riya48379@gmail.com",
    phone: "tel:+919641937430",

  },
  contactFormEndpoint: "https://formspree.io/f/meakewbe",

};

// TODO: Riya — write your own personal bio here whenever ready.
// This is placeholder text adapted from your resume's career objective.
export const aboutMe = {
bio: `I'm a Computer Science undergraduate passionate about
building practical solutions to real-world problems using
AI/ML. I see technology as a means to make processes
smarter, solve problems efficiently, and turn complex
ideas into working solutions.

My projects reflect this approach: DocuMind, a RAG-based
document analysis system; Deep Learning-Based Channel
Estimation, exploring CNN architectures for OFDM systems;
SignBridge, a computer vision-based sign language
translation project; and CafeScope, a data analytics
project exploring Jaipur's cafe market.

I enjoy navigating ambiguity, bringing structure to
complex problems, and taking ideas from exploration
to implementation. I'm naturally curious, quick to
explore unfamiliar concepts, and always eager to learn,
experiment and take on challenges beyond my comfort zone.`,

  education: [
    {
      id: "edu-college",
      institution: "The LNM Institute of Information Technology",
      location: "Jaipur, Rajasthan",
      degree: "B.Tech in Computer Science and Engineering",
      years: "2023–2027",
      url: null,
    },
    {
      id: "edu-school",
      institution: "Vidya Bharati Public School",
      location: "Sikar, Rajasthan",
      degree: "CBSE",
      years: "2014–2023",
      url: "http://vps.ac.in",
    },
  ],
};

// Group skills however you like — groups render as separate clusters
// in the eye-search Skills section.

export const skills = [
  {
    group: "Programming Languages",
    items: ["Python", "SQL", "C/C++"],
  },
  {
    group: "Machine Learning & Deep Learning",
    items: [
      "PyTorch",
      "TensorFlow",
      "CNN",
      "SRCNN",
      "DnCNN",
      "ResNet",
      "Model Evaluation",
    ],
  },
  {
    group: "LLMs & Generative AI",
    items: [
      "LLMs",
      "RAG",
      "Agentic AI",
      "LangChain",
      "Hugging Face",
      "Prompt Engineering",
      "Generative AI",
    ],
  },
  {
    group: "Data Analysis & Processing",
    items: [
      "NumPy",
      "Pandas",
      "EDA",
      "Data Pipelines",
    ],
  },
  {
    group: "NLP & Computer Vision",
    items: [
      "NLP",
      "OpenCV",
      "MediaPipe",
      "OCR",
    ],
  },
  {
    group: "Databases & ML Infrastructure",
    items: [
      "FAISS",
      "ChromaDB",
      "Embeddings",
      "MySQL",
      "FastAPI",
    ],
  },
  {
    group: "MLOps & Cloud Tools",
    items: [
      "Docker",
      "AWS",
      "Git",
      "GitHub",
    ],
  },
];

// Add/remove/edit projects freely — the card grid renders however many
// entries are in this array.
export const projects = [
  // ==========================================
  // PRIORITY PROJECTS
  // ==========================================

  {
    id: "documind",
    title: "DocuMind – RAG-Based Document Analysis System",
    cardTone: "sage",
    summary:
      "An end-to-end RAG pipeline for question answering over PDFs and scanned documents using OCR, chunking, embeddings and FAISS. Includes a LangChain agent-based workflow for query routing between Q&A and summarization, served through FastAPI and Docker.",
    tech: ["Python", "LangChain", "LLM", "FAISS", "OCR", "FastAPI", "Docker"],
    links: { demo: null, repo: null },
  },

  {
    id: "deep-learning-channel-estimation",
    title: "Deep Learning-Based Channel Estimation",
    cardTone: "dustyrose",
    summary:
      "A deep learning-based OFDM channel estimation system using SRCNN, DnCNN, ResNet and SE-ResNet architectures. Achieved 0.001974 NMSE at 22 dB using SRCNN+DnCNN, compared to 0.018266 with classical RBF interpolation.",
    tech: ["Python", "PyTorch", "SRCNN", "DnCNN", "ResNet", "OFDM"],
    links: {
      demo: null,
      repo: "https://github.com/rea-00-01/Deep-Learning-Based-Channel-Estimation",
    },
  },

  {
    id: "signbridge",
    title: "SignBridge – Sign Language Translator",
    cardTone: "babyblue",
    summary:
      "A computer vision-based sign language translation system using OpenCV and MediaPipe to extract hand landmarks, with deep learning models for gesture recognition and translation into text.",
    tech: ["Python", "OpenCV", "MediaPipe", "Deep Learning"],
    links: { demo: null, repo: null },
  },

  // ==========================================
  // DATA ANALYTICS
  // ==========================================

  {
    id: "cafescope",
    title: "CafeScope – Jaipur Cafe Market Analytics",
    summary:
      "An exploratory data analysis project investigating Jaipur's cafe market. Uses data cleaning, feature engineering and SQL queries to analyse pricing, ratings, reviews and market trends.",
    tech: ["Python", "SQL", "MySQL", "Pandas", "NumPy", "EDA"],
    links: {
      demo: null,
      repo: "https://github.com/rea-00-01/CafeScope",
    },
  },

  {
    id: "crypto-sentiment-analysis",
    title: "Crypto Sentiment Analysis",
    summary: "Project description to be updated after reviewing the repository.",
    tech: ["Python", "Jupyter Notebook"],
    links: {
      demo: null,
      repo: "https://github.com/rea-00-01/crypto-sentiment-analysis",
    },
  },

  {
    id: "netflix-recommender",
    title: "Netflix Recommender",
    summary: "Project description to be updated after reviewing the repository.",
    tech: [],
    links: {
      demo: null,
      repo: "https://github.com/rea-00-01/Netflix-recommender",
    },
  },

  // ==========================================
  // NLP & MACHINE LEARNING
  // ==========================================

  {
    id: "finxplain",
    title: "FinXplain – Financial Sentiment Analysis",
    summary:
      "An explainable financial sentiment analysis pipeline combining FinBERT (109M parameters, fine-tuned on 4,674 Financial PhraseBank sentences) with GPT-2, achieving 78.4% test accuracy.",
    tech: ["FinBERT", "GPT-2", "Python", "NLP"],
    links: {
      demo: null,
      repo: "https://github.com/rea-00-01/finBERT-gpt-2",
    },
  },

  {
    id: "phishing-url-detection",
    title: "Phishing URL Detection",
    summary:
      "Feature extraction and preprocessing on large-scale URL datasets, using machine learning to detect suspicious patterns associated with phishing attacks and fraudulent domains.",
    tech: ["Python", "Scikit-learn", "Feature Engineering"],
    links: { demo: null, repo: null },
  },

  {
    id: "eeg-epilepsy-classification",
    title: "EEG Epilepsy Classification",
    summary: "Project description to be updated after reviewing the repository.",
    tech: ["Python"],
    links: {
      demo: null,
      repo: "https://github.com/rea-00-01/eeg-epilepsy-classifcation",
    },
  },

  {
    id: "metro-train-failure-prediction",
    title: "Metro Train Failure Prediction",
    summary:
      "Compared multiple ML models including Logistic Regression, KNN, Naive Bayes, Random Forest and SVM, improving failure prediction reliability through feature engineering and evaluation.",
    tech: ["Scikit-learn", "Python", "Pandas"],
    links: { demo: null, repo: null },
  },

  // ==========================================
  // COMPUTER VISION & GENERATIVE AI
  // ==========================================

  {
    id: "deepfuse",
    title: "DeepFuse",
    summary:
      "Latent-space fusion and ControlNet-based conditioning to preserve image geometry while enhancing texture, color and visual consistency through diffusion-guided synthesis.",
    tech: ["PyTorch", "OpenCV", "ControlNet", "Diffusion Models"],
    links: {
      demo: null,
      repo: "https://github.com/rea-00-01/image-fusion-proj",
    },
  },

  // ==========================================
  // AUTOMATION & OTHER PROJECTS
  // ==========================================

  {
    id: "trading-bot",
    title: "Trading Bot",
    summary: "Project description to be updated after reviewing the repository.",
    tech: [],
    links: {
      demo: null,
      repo: "https://github.com/rea-00-01/trading_bot",
    },
  },

  {
    id: "cold-mail-generation-tool",
    title: "Cold Mail Generation Tool",
    summary: "Project description to be updated after reviewing the repository.",
    tech: [],
    links: {
      demo: null,
      repo: "https://github.com/rea-00-01/cold_mail_generation_tool",
    },
  },

  // ==========================================
  // WEB DEVELOPMENT
  // ==========================================

  {
    id: "plinth-tech-fest-website",
    title: "Plinth Tech Fest Website",
    summary:
      "Interactive wireframes, high-fidelity mockups and reusable design components, collaborating with developers to ensure seamless design-to-development integration.",
    tech: ["Figma", "HTML", "CSS", "JavaScript"],
    links: { demo: null, repo: null },
  },

  {
    id: "amazon-clone",
    title: "Amazon Clone",
    summary:
      "A responsive e-commerce web application inspired by Amazon, with dynamic product listings, reusable UI components and seamless user navigation.",
    tech: ["React", "JavaScript", "CSS"],
    links: { demo: null, repo: null },
  },
];

export const experience = [
    {
    id: "crystal-tech",
    role: "Web Development Intern",
    company: "Crystal Tech e-Solutions",
    location: "Jaipur, India",
    dates: "June 2025 – July 2025",
    highlights: [
      "Worked on web development tasks using HTML, CSS and JavaScript.",

      "Contributed to responsive UI development and website interface improvements.",
    ],
  },
  {
    id: "ramata-shiv-shakti",
    role: "GenAI & Marketing Intern",
    company: "Ramata Shiv Shakti",
    location: "Ghaziabad, India",
    dates: "June 2026 – July 2026",
    highlights: [
      "Explored Generative AI and LLM tools for content creation, marketing workflows and business communication.",

      "Used AI-powered tools and prompt engineering to support digital marketing content development.",
    ],
  },
];

export const activities = [
  { org: "GDG Club", role: "Led AI/ML & UI/UX workshops and built websites for campus events." },
  { org: "EFx India", role: "Lead at EFx India 2026, organized at LNMIIT" },
  { org: "ASME Student Chapter", role: "Project head at ASME, LNMIIT" },
  { org: "SANKALP Club", role: "Organized outreach events for village students to promote education." },
  { org: "Plinth Organizing Team", role: "Managed PR and logistics for LNMIIT's tech fest." },
  { org: "ACM Student Chapter", role: "Contributed to tech events and peer learning initiatives." },
];
