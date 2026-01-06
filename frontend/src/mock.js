// Real data for Amit Lulla's Portfolio

export const personalInfo = {
  name: "Amit Lulla",
  title: "Senior Generative AI Developer",
  tagline: "Weaving the Future with AI",
  bio: "Innovative Senior Generative AI Developer with 3.5+ years of experience in backend development and LLM integration. Expert in building conversational agents, designing RAG workflows, and deploying scalable Python applications. Just like Spider-Man learned to embrace his powers, I've embraced the transformative potential of Generative AI.",
  email: "tech.dev.amit@gmail.com",
  github: "https://github.com/tech-dev-amit/tech-dev-amit",
  linkedin: "https://www.linkedin.com/in/amit-lulla-techgenius",
  phone: "+91 8459140840",
  location: "Nashik, Maharashtra, India"
};

export const skills = [
  { name: "Python", level: 95, icon: "Code2" },
  { name: "LangChain", level: 92, icon: "Link" },
  { name: "LLMs (GPT-4, Gemini, Claude)", level: 90, icon: "Brain" },
  { name: "RAG Workflows", level: 88, icon: "Sparkles" },
  { name: "Django", level: 85, icon: "Server" },
  { name: "Node.js & Express.js", level: 82, icon: "Zap" },
  { name: "NLP (Spacy, NLTK)", level: 87, icon: "MessageSquare" },
  { name: "Vector Databases", level: 83, icon: "Database" },
  { name: "Docker", level: 80, icon: "Package" },
  { name: "AWS Lambda", level: 78, icon: "Cloud" },
  { name: "SQL (MySQL)", level: 85, icon: "Layers" },
  { name: "Prompt Engineering", level: 90, icon: "Wand2" }
];

export const projects = [
  {
    id: 1,
    title: "Spider-Verse Text Generator",
    description: "Fine-tuned GPT model to generate comic book narratives in the style of Spider-Man comics. Trained on 50+ years of Spider-Man stories.",
    technologies: ["GPT-4", "PyTorch", "HuggingFace"],
    image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800&h=600&fit=crop",
    category: "NLP",
    aiGenerated: true,
    github: "https://github.com/milesmorales/spiderverse-textgen",
    demo: "https://spiderverse-textgen.demo"
  },
  {
    id: 2,
    title: "Web-Slinger Vision AI",
    description: "Computer vision model that detects optimal web-shooting trajectories. Uses YOLO and custom physics simulation.",
    technologies: ["YOLO v8", "OpenCV", "TensorFlow"],
    image: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=800&h=600&fit=crop",
    category: "Computer Vision",
    aiGenerated: true,
    github: "https://github.com/milesmorales/webslinger-vision"
  },
  {
    id: 3,
    title: "Multiverse Image Diffusion",
    description: "Stable Diffusion model fine-tuned on Spider-Verse art style. Creates stunning comic-style artwork with halftone patterns.",
    technologies: ["Stable Diffusion", "LoRA", "Gradio"],
    image: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=800&h=600&fit=crop",
    category: "Generative Art",
    aiGenerated: true,
    demo: "https://multiverse-diffusion.demo"
  },
  {
    id: 4,
    title: "Spider-Sense Anomaly Detector",
    description: "Real-time anomaly detection system for network security. Predicts threats before they happen, just like Spider-Sense.",
    technologies: ["Transformers", "LSTM", "Python"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop",
    category: "ML/Security",
    aiGenerated: false,
    github: "https://github.com/milesmorales/spidersense-detector"
  },
  {
    id: 5,
    title: "Neural Web RAG System",
    description: "Retrieval-Augmented Generation system for AI documentation. Uses vector embeddings to create a neural web of knowledge.",
    technologies: ["LangChain", "ChromaDB", "OpenAI"],
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=600&fit=crop",
    category: "RAG Systems",
    aiGenerated: true,
    github: "https://github.com/milesmorales/neural-web-rag",
    demo: "https://neural-web.demo"
  },
  {
    id: 6,
    title: "Venom Chatbot Assistant",
    description: "Conversational AI assistant with memory and context awareness. Sometimes helpful, sometimes chaotic - just like Venom.",
    technologies: ["GPT-4", "LangChain", "FastAPI"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
    category: "Chatbots",
    aiGenerated: true,
    github: "https://github.com/milesmorales/venom-chatbot",
    demo: "https://venom-chat.demo"
  }
];

export const certificates = [
  {
    id: 1,
    title: "Deep Learning Specialization",
    issuer: "DeepLearning.AI",
    date: "2024",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&h=400&fit=crop",
    credentialUrl: "https://coursera.org/verify/SPIDER123"
  },
  {
    id: 2,
    title: "Advanced NLP with Transformers",
    issuer: "Hugging Face",
    date: "2024",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop",
    credentialUrl: "https://huggingface.co/verify/MILES456"
  },
  {
    id: 3,
    title: "Generative AI with LLMs",
    issuer: "AWS",
    date: "2025",
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&h=400&fit=crop",
    credentialUrl: "https://aws.amazon.com/verify/GEN789"
  },
  {
    id: 4,
    title: "MLOps Engineering",
    issuer: "Google Cloud",
    date: "2025",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop",
    credentialUrl: "https://cloud.google.com/verify/MLOPS321"
  }
];

export const experience = [
  {
    id: 1,
    title: "Senior AI Engineer",
    company: "Oscorp Industries",
    period: "2024 - Present",
    description: "Leading the development of next-generation AI models for biotechnology research. Building LLM-powered research assistants.",
    skills: ["GPT-4", "PyTorch", "LangChain"]
  },
  {
    id: 2,
    title: "Machine Learning Engineer",
    company: "Stark Industries",
    period: "2023 - 2024",
    description: "Developed computer vision models for advanced robotics. Implemented real-time object detection systems.",
    skills: ["TensorFlow", "YOLO", "OpenCV"]
  },
  {
    id: 3,
    title: "AI Research Intern",
    company: "Brooklyn Visions Academy",
    period: "2022 - 2023",
    description: "Researched neural network architectures for educational applications. Published paper on attention mechanisms.",
    skills: ["Python", "Research", "PyTorch"]
  }
];

export const education = [
  {
    degree: "M.S. in Artificial Intelligence",
    school: "MIT",
    year: "2023",
    focus: "Deep Learning & Generative Models"
  },
  {
    degree: "B.S. in Computer Science",
    school: "Brooklyn Visions Academy",
    year: "2021",
    focus: "Machine Learning & Algorithms"
  }
];