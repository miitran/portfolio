export const portfolio = {
  name: "Himanshu Prajapati",
  brand: "HP",
  roleLine: "Full-Stack Developer · Agentic AI Developer · AI/ML Enthusiast",
  availability: "Open to internships & opportunities",
  location: "Greater Noida, Uttar Pradesh, India",
  graduation: "B.Tech CSE (AI)",
  email: "himanshu9294hp@gmail.com",
  profileImage: "", // Add /images/profile.jpg when you add your photo.
  resumeUrl: "/Himanshu%20Prajapati%20Resume.pdf",

  intro:
    "I build full-stack applications and AI-powered solutions, with a growing focus on intelligent agents, practical machine learning, and thoughtful user experiences.",

  about:
    "I am a Computer Science and Engineering student specializing in Artificial Intelligence, interested in building useful software from end to end. I enjoy working across frontend interfaces, backend systems, databases, and AI integrations—turning ideas into working products.",

  stats: [
    { value: "3+", label: "Projects built" },
    { value: "Full-Stack", label: "Development focus" },
    { value: "AI + Agents", label: "Current interests" },
    { value: "DSA", label: "Problem solving" }
  ],

  skills: [
    { title: "Frontend", items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"] },
    { title: "Backend & Databases", items: ["Node.js", "Express.js", "MongoDB", "SQL", "REST APIs"] },
    { title: "Programming", items: ["C++", "Java", "C", "Python"] },
    { title: "AI & Agentic Systems", items: ["AI/ML fundamentals", "LLMs", "AI agents", "Prompt engineering"] },
    { title: "Tools & Platforms", items: ["Git", "GitHub", "Postman", "VS Code", "Linux"] },
    { title: "Engineering", items: ["Problem solving", "API integration", "Responsive UI", "Debugging"] }
  ],

  projects: [
    {
      number: "01",
      category: "FULL-STACK DEVELOPMENT",
      title: "AI-Powered E-Commerce Platform",
      description: "A full-stack commerce experience combining product discovery, user-facing workflows, and AI-assisted functionality. Update this description to match the features implemented in your repository.",
      tags: ["React", "Node.js", "MongoDB", "AI"],
      github: "",
      live: ""
    },
    {
      number: "02",
      category: "INTERNET OF THINGS",
      title: "IoT-Based Smart Weather Forecast Station",
      description: "An IoT project focused on collecting environmental readings and presenting weather-related information through a connected monitoring experience. Add the exact sensors and capabilities you implemented.",
      tags: ["ESP32", "Arduino", "DHT11", "IoT"],
      github: "",
      live: ""
    },
    {
      number: "03",
      category: "AGENTIC AI",
      title: "SetCareer AI",
      description: "An AI-assisted career platform concept focused on resume analysis, job matching, and interview preparation, with local model experimentation and structured skill evidence.",
      tags: ["React", "Node.js", "Python", "FastAPI", "Ollama"],
      github: "https://github.com/miitran/SetCareer-AI",
      live: ""
    }
  ],

  education: [
    {
      period: "2024 — 2028",
      title: "B.Tech — Computer Science & Engineering (AI)",
      institution: "GL Bajaj Institute of Technology & Management",
      location: "Greater Noida, Uttar Pradesh"
    }
  ],

  highlights: [
    {
      title: "Adobe University Hackathon",
      description: "Qualified the DSA round and participated in Round 2."
    },
    {
      title: "Continuous project development",
      description: "Building practical projects across full-stack development, IoT, and AI."
    }
  ],

  codingProfiles: [
    { name: "LeetCode", url: "https://leetcode.com/u/miitran777/" },
    { name: "Codeforces", url: "https://codeforces.com/profile/miitran7" },
    { name: "CodeChef", url: "https://www.codechef.com/users/miitran7" },
    { name: "GitHub", url: "https://github.com/miitran" }
  ],

  socials: [
    { name: "GitHub", url: "https://github.com/miitran" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/ihimanshuprajapati" }
  ]
} as const;
