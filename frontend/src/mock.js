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
    title: "AutoTester AI",
    description: "No-code automation platform utilizing LangChain and LLM agents to interpret user intents and execute complex testing workflows. Revolutionary approach to software testing.",
    technologies: ["LangChain", "LLM Agents", "Python", "Automation"],
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=600&fit=crop",
    category: "AI Automation",
    aiGenerated: true,
    demo: "https://autotester.ai"
  },
  {
    id: 2,
    title: "Apper.io AI Integration",
    description: "Integrated multiple GenAI models (Google Gemini, OpenAI, Claude) enhancing platform with conversational capabilities and automated content generation features.",
    technologies: ["GPT-4", "Gemini", "Claude", "LangChain"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
    category: "Multi-Model AI",
    aiGenerated: true,
    demo: "https://apper.io"
  },
  {
    id: 3,
    title: "RAG Pipeline System",
    description: "Designed and optimized Retrieval-Augmented Generation pipelines to automate data collection and SEO content generation, significantly reducing manual documentation efforts.",
    technologies: ["RAG", "Vector DB", "Python", "NLP"],
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=600&fit=crop",
    category: "RAG Systems",
    aiGenerated: true,
    github: "https://github.com/tech-dev-amit"
  },
  {
    id: 4,
    title: "AI Customer Support Chatbot",
    description: "NLP-driven chatbot using Python and Django to automate customer interactions. Utilized intent detection to reduce response times and improve user satisfaction.",
    technologies: ["Python", "Django", "NLP", "Intent Detection"],
    image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800&h=600&fit=crop",
    category: "Chatbots",
    aiGenerated: true,
    github: "https://github.com/tech-dev-amit"
  },
  {
    id: 5,
    title: "AI Image Recognition System",
    description: "Computer vision system for e-commerce product tagging using Python, TensorFlow, and OpenCV. Improved categorization accuracy and streamlined inventory management.",
    technologies: ["TensorFlow", "OpenCV", "Python", "Computer Vision"],
    image: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=800&h=600&fit=crop",
    category: "Computer Vision",
    aiGenerated: true,
    github: "https://github.com/tech-dev-amit"
  },
  {
    id: 6,
    title: "Video & Doc Generator",
    description: "AI-powered platform that generates help guide videos and SEO documentation automatically, improving user engagement and reducing support ticket volume.",
    technologies: ["Python", "AI", "Automation", "SEO"],
    image: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=800&h=600&fit=crop",
    category: "Content Generation",
    aiGenerated: true,
    github: "https://github.com/tech-dev-amit"
  }
];

export const certificates = [
  {
    id: 1,
    title: "CS50's Introduction to AI with Python",
    issuer: "Harvard University (HarvardX)",
    date: "2024",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&h=400&fit=crop",
    credentialUrl: "https://courses.edx.org/certificates/d55e8b88e27b4a9dba846148c8399d4a"
  },
  {
    id: 2,
    title: "LangChain Essentials",
    issuer: "LangChain Academy",
    date: "2024",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop",
    credentialUrl: "https://academy.langchain.com/certificates/cv93zgd97t"
  },
  {
    id: 3,
    title: "Introduction to Docker and Containers",
    issuer: "Pearson (Coursera)",
    date: "2024",
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&h=400&fit=crop",
    credentialUrl: "https://www.coursera.org/account/accomplishments/verify/W5ZNKUL9EO48"
  },
  {
    id: 4,
    title: "Salesforce Platform Developer [Level 1]",
    issuer: "Salesforce",
    date: "2023",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop",
    credentialUrl: "https://www.salesforce.com"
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