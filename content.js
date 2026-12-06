// ─────────────────────────────────────────────────────────────
//  ALL SITE CONTENT LIVES HERE. Edit this file, not the HTML.
//  Anything that starts with "TODO" is highlighted on the page.
// ─────────────────────────────────────────────────────────────

window.CONTENT = {
  name: "Loubna Bouzenzen",
  first: "Loubna",
  photo: "", // to show a photo, put it in this folder and write its name here, e.g. "photo.jpg"
  cv: "cv-tech.pdf", // drop your tech CV in this folder with this name; the button appears by itself
  location: "Annaba, Algeria",

  // Short intro under "Hi, I'm Loubna"
  intro:
    "I'm a Software Engineer with 2+ years building mobile and web apps, and a Master's in Big Data Management and Analysis. I work with Flutter, React and Python.",


  links: {
    email: "loubnabouzenzen@outlook.com",
    github: "https://github.com/Elby2112",
    linkedin: "https://www.linkedin.com/in/loubna-bouzenzen-86a6441b8/",
    medium: "https://iamloubna.medium.com/",
    youtube: "https://www.youtube.com/@elbylit",
  },

  about: [
    "I'm based in Annaba, Algeria. By day I'm a Software Engineer leading Flutter app development at Wajeez. Before that I built Java tools for hydraulic simulation software used in oil & gas, power and water.",
    "I did my Master's in Big Data Management and Analysis, where I worked on machine learning, statistics and optimization.",
    "Outside of code, I love books, writing and public speaking.",
  ],

  skills: {
    "Mobile & web": ["Flutter", "Dart", "React"],
    "Languages": ["Python", "Java", "SQL", "R", "C"],
    "Data & ML": ["pandas", "NumPy", "SciPy", "scikit-learn", "PyTorch", "TensorFlow", "Matplotlib", "Excel"],
    "Optimization": ["SQP", "Genetic algorithms", "Particle swarm", "Gurobi", "CPLEX"],
    "Tools": ["Git", "Docker", "Google Colab", "PyCharm"],
  },

  // Project categories, shown in this order on the page
  categories: [
    { id: "apps", title: "Mobile & web apps" },
    { id: "ml", title: "Data & machine learning" },
    { id: "opt", title: "Optimization" },
  ],

  // category: one of the ids above
  // featured: true → shown straight away; the rest sit behind "Show more" in that category
  // video: a YouTube id → its thumbnail is used as the card image
  projects: [
    {
      category: "apps",
      featured: true,
      title: "PauZ",
      kind: "Web app · AI",
      summary: "An AI journaling assistant: free, guided and voice journaling, with mood tracking.",
      tags: ["Python", "React", "Gemini"],
      video: "vQgk3l4Avk4",
      links: {
        demo: "https://www.youtube.com/watch?v=vQgk3l4Avk4",
        article: "https://iamloubna.medium.com/pauz-my-ai-powered-journaling-assistant-a4b9295a7a59",
        code: "https://github.com/Elby2112/PAUZ",
      },
    },
    {
      category: "opt",
      featured: true,
      title: "Water Distribution Network Optimization",
      kind: "MSc thesis · Optimization",
      summary:
        "Compared Sequential Quadratic Programming with a Genetic Algorithm on the Hanoi benchmark network. Tested 3 parameter setups over repeated runs and analyzed cost, running time and convergence with statistics and sensitivity analysis.",
      tags: ["Java", "SQP", "Genetic algorithm", "Statistics"],
      links: {},
    },
    {
      category: "apps",
      featured: true,
      title: "Prospera",
      kind: "Web app · Hackathon winner",
      award: "🏆 Winner",
      summary:
        "An AI salary negotiation assistant: salary benchmarks and tailored negotiation scripts. Won the Google Women Techmakers Hackathon.",
      tags: ["React", "Golang", "Gemini"],
      video: "eeTv_fCXkmw",
      links: {
        demo: "https://www.youtube.com/watch?v=eeTv_fCXkmw",
        article: "https://devpost.com/software/prospera-74c1le",
        code: "https://github.com/doniacld/prospera",
      },
    },
    {
      category: "ml",
      featured: true,
      title: "Gluce",
      kind: "Full-stack · Machine learning",
      summary:
        "Predicts metabolic syndrome risk with regression, classification and Random Forest models, and uses Gemini to suggest recommendations.",
      tags: ["FastAPI", "React", "scikit-learn", "Gemini"],
      links: { code: "https://github.com/Elby2112/GLUCE" },
    },
    {
      category: "apps",
      featured: true,
      title: "AppWhiz",
      kind: "Web game · AI",
      summary: "Read an AI-generated short story and guess which real-world app inspired it.",
      tags: ["React", "Python", "Perplexity"],
      video: "fzAtj5TnM0M",
      links: {
        demo: "https://www.youtube.com/watch?v=fzAtj5TnM0M",
        code: "https://github.com/Elby2112/appwhiz-perplexity-backend",
      },
    },
    {
      category: "ml",
      featured: true,
      title: "Network Intrusion Detection",
      kind: "Deep learning",
      summary:
        "Built my own dataset by capturing ICMP, SYN and UDP attacks with Wireshark, then trained an MLP classifier: 76% accuracy.",
      tags: ["Python", "Wireshark", "MLP"],
      links: { code: "https://github.com/Elby2112/CyberSec-Attack-Classification-MLP" },
    },
    {
      category: "apps",
      title: "Speedo",
      kind: "Mobile app",
      summary: "A truck delivery app for large items, with separate user and driver apps.",
      tags: ["Flutter", "Dart"],
      links: { code: "https://github.com/Elby2112/Speedo-App" },
    },
    {
      category: "ml",
      featured: true,
      title: "Oil Spill Detection",
      kind: "Machine learning",
      summary: "A decision tree that classifies satellite image patches as oil spill or not.",
      tags: ["Python", "Decision trees"],
      links: {
        code: "https://github.com/Elby2112/OilSpill-Detection-DecisionTree",
        article: "https://iamloubna.medium.com/classification-with-decision-trees-488ce99823f1",
      },
    },
    {
      category: "ml",
      title: "MBA Admission Prediction",
      kind: "Machine learning",
      summary: "Predicts MBA admission from GPA, GMAT score and work experience, with the decision tree visualized.",
      tags: ["Python", "Decision trees"],
      links: { code: "https://github.com/Elby2112/Classification-Decision-Trees" },
    },
    {
      category: "opt",
      featured: true,
      title: "MIQP / MIQCQP MPS Parser",
      kind: "Optimization",
      summary: "Parses mixed-integer quadratic problems in MPS format, ready for Gurobi.",
      tags: ["Python", "Gurobi"],
      links: { code: "https://github.com/Elby2112/MPSParser" },
    },
    {
      category: "opt",
      title: "SQP Solver",
      kind: "Optimization",
      summary: "A constrained optimization solver implementing Sequential Quadratic Programming.",
      tags: ["Java"],
      links: {
        code: "https://github.com/Elby2112/SequentialQuadraticProgramming",
        article: "https://iamloubna.medium.com/what-is-sequential-quadratic-programming-sqp-4d5a34b4d53b",
      },
    },
    {
      category: "opt",
      title: "Particle Swarm on Rosenbrock",
      kind: "Optimization",
      summary: "Particle swarm optimization on the Rosenbrock benchmark function.",
      tags: ["Java"],
      links: {
        code: "https://github.com/Elby2112/particle-swarm-optimization-rosenbrock",
        article: "https://iamloubna.medium.com/particle-swarm-optimization-pso-61cd637f28d4",
      },
    },
    {
      category: "opt",
      title: "Genetic Algorithm for Knapsack",
      kind: "Optimization",
      summary: "A genetic algorithm for the classic knapsack problem.",
      tags: ["Python"],
      links: {
        code: "https://github.com/Elby2112/Knapsack_with_GeneticAlgorithm",
        article: "https://iamloubna.medium.com/an-introduction-to-genetic-algorithm-from-theory-to-practice-part-one-2d1b63e84a3f",
      },
    },
    {
      category: "opt",
      featured: true,
      title: "Puzzle-a-Day Solver",
      kind: "Search · Optimization",
      summary: "Solves a calendar puzzle for any date with backtracking, memoization and an experimental genetic algorithm.",
      tags: ["Python"],
      links: { code: "https://github.com/Elby2112/puzzle-a-day" },
    },
  ],

  // Tech articles (side decides which view lists them first)
  writing: [
    { side: "software", date: "Dec 2025", title: "PauZ: My AI-Powered Journaling Assistant", where: "Medium", url: "https://iamloubna.medium.com/pauz-my-ai-powered-journaling-assistant-a4b9295a7a59", tags: ["AI", "Web app"] },
    { side: "software", date: "2024", title: "Prospera: AI assistant empowering you to earn what you deserve", where: "Devpost", url: "https://devpost.com/software/prospera-74c1le", tags: ["Hackathon"] },
    { side: "data", date: "Oct 2024", title: "Understanding Random Forest", where: "Medium", url: "https://iamloubna.medium.com/understanding-random-forest-7230a9fd95bc", tags: ["Machine learning"] },
    { side: "data", date: "Oct 2024", title: "Classification with Decision Trees", where: "Medium", url: "https://iamloubna.medium.com/classification-with-decision-trees-488ce99823f1", tags: ["Machine learning"] },
    { side: "data", date: "Oct 2024", title: "Particle Swarm Optimization (PSO)", where: "Medium", url: "https://iamloubna.medium.com/particle-swarm-optimization-pso-61cd637f28d4", tags: ["Optimization"] },
    { side: "data", date: "Oct 2024", title: "What is Sequential Quadratic Programming (SQP)?", where: "Medium", url: "https://iamloubna.medium.com/what-is-sequential-quadratic-programming-sqp-4d5a34b4d53b", tags: ["Optimization"] },
    { side: "data", date: "Jan 2024", title: "An Introduction to Genetic Algorithm: from Theory to Practice (Part One)", where: "Medium", url: "https://iamloubna.medium.com/an-introduction-to-genetic-algorithm-from-theory-to-practice-part-one-2d1b63e84a3f", tags: ["Optimization"] },
    { side: "data", date: "Jan 2024", title: "An Introduction to Genetic Algorithm: from Theory to Practice (Part Two)", where: "Medium", url: "https://iamloubna.medium.com/an-introduction-to-genetic-algorithm-from-theory-to-practice-part-two-4cdab53007e2", tags: ["Optimization"] },
  ],

  experience: [
    {
      role: "Software Engineer",
      org: "Wajeez",
      dates: "Nov 2025 – Present",
      points: [
        "Lead development of Flutter apps for food delivery, e-commerce and flight booking.",
        "Design app architecture, integrate APIs and improve performance.",
        "Mentor junior developers.",
      ],
    },
    {
      role: "Software Engineer",
      org: "Processtool",
      dates: "Jan 2024 – Jul 2025",
      points: ["Built Java tools for Flowmax, a hydraulic simulation software used in oil & gas, power and water."],
    },
    {
      role: "UX/UI Designer & Flutter Developer Intern",
      org: "Nahla Delivery",
      dates: "2022",
      points: ["Improved a grocery delivery app in Flutter based on user feedback."],
    },
  ],

  education: [
    { degree: "MSc Computer Science: Big Data Management & Analysis", org: "Badji Mokhtar Annaba University", dates: "2024" },
    { degree: "BSc Computer Science: Information Systems", org: "Badji Mokhtar Annaba University", dates: "2022" },
  ],

  // Awards, speaking, community, certifications
  highlights: [
    { icon: "🏆", title: "Winner, Google Women Techmakers Hackathon", text: "With Prospera, an AI salary negotiation assistant." },
    { icon: "🎤", title: "Speaker, Hive Speaking Club", text: "Public speaking is one of my favorite things." },
    { icon: "🎨", title: "Volunteer organizer, TEDxBoumerdes", text: "Designed the social media posts, posters and print materials." },
    { icon: "📜", title: "Amadeus Travel Reservation System Training", text: "Certification, 2024." },
  ],

  languages: ["Arabic: native", "French: C1 (TCF Canada)", "English: B2 (IELTS)"],
};
