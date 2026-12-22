const RESUME = {
  name: "Ethan Lin Wong",
  tagline: "Master of Data Science graduate of UC Irvine, December 2026",
  photo: "assets/photo.jpeg",
  about: [
    "Hi! I'm Ethan, a Data Science graduate with a Master's from UC Irvine. At my core, I love taking messy, complex data and turning it into something clear, visual, and easy to understand, whether that's an intuitive diagram, a clean plot, or a slide deck. Right now I'm a research assistant at the Fortin Lab, where I'm working with collaborators to publish our findings from a post-hoc analysis of rat brain recordings, looking at how single neurons and combined brain signals carry information about memory.",
    "While I'm really interested in cognitive science, healthcare, and a lot of AI and ML, I'd love to expand and diversify my portfolio to challenge myself with new areas and problems. In my free time, you can usually find me playing D&D with friends or making random coding projects. Right now I'm focused on my research and on coding projects that help my D&D group, like custom scripts and a website.",
    "I’m always up to connect! Feel free to reach out anytime if you'd like to talk about what I've worked on, discuss open roles, share project ideas, or just chat."
  ],
  links: [
    { label: "Resume (PDF)", href: "assets/resume.pdf" },
    { label: "Email", href: "mailto:ethanlw1@uci.edu" },
    { label: "GitHub", href: "https://github.com/txchnothunder" },
    { label: "Website", href: "https://txchnothunder.github.io" }
  ],
  experience: [
    {
      title: "Research Assistant",
      org: "Fortin Lab, University of California, Irvine",
      dates: "July 2026 -- Present",
      bullets: [
        "Built interpretable logistic regression models in R on brain-wave bands of hippocampal local field potentials (LFP) to predict whether odors were shown in order, reaching 73% balanced accuracy in 5 rats.",
        "Led a comparison of LFP, the combined signal of many neurons, and spikes, the firing of single neurons, finding only 5 of 20 to 22 tetrodes, the electrode bundles, were needed to nearly match full accuracy in 3 of 5 rats.",
        "Showed that LFP information is similar between neighboring tetrodes, with a correlation of 0.16 and p < 0.001, while spike information has no spatial pattern."
      ]
    },
    {
      title: "Emission Modeling Intern",
      org: "California Air Resources Board, Air Quality Planning and Science Division",
      dates: "Sept. 2026 -- Dec. 2026",
      bullets: [
        "Created PowerPoint diagrams for new hires and for engineers explaining CARB's Excel VBA aircraft emission model, which turns airport flights into statewide nitrogen oxide (NOx) emissions in tons per day.",
        "Rewrote the VBA model as a modular Python package that projects statewide NOx emissions for 2022 to 2050, with regression tests to check the math.",
        "Built an offline HTML and JavaScript dashboard to run the model by year and season and chart emissions by source, with output for CEPAM, CARB's emissions projection system."
      ]
    },
    {
      title: "Statistics Tutor",
      org: "Pasadena City College",
      dates: "Sept. 2022 -- Aug. 2023",
      bullets: [
        "Taught students regression assumptions, model diagnostics, and parameter estimation to build strong data modeling skills."
      ]
    }
  ],
  projects: [
    {
      title: "Rubik's Cube Reinforcement Learning Solver",
      dates: "Nov. 2025 -- Dec. 2025",
      bullets: [
        "Modeled Rubik's Cubes as Markov Decision Processes, step-by-step decision problems with up to 4.3 × 10^19 states, and applied Policy Iteration in Python with rewards for partial progress.",
        "Built a non-learning HybridSolver using greedy search, known move sequences, and random exploration, reaching an 80% solve rate on 1 to 3 move scrambles over 250 attempts."
      ]
    },
    {
      title: "Wildfire Smoke Dispersion Modeling (2025 ICS Project Expo)",
      dates: "Jan. 2025 -- May 2025",
      bullets: [
        "Built a data pipeline in GeoPandas and PostgreSQL/PostGIS that matched 2023 to 2024 NOAA satellite fire detections to smoke plumes by location and time.",
        "Trained XGBoost models on 45 weather and fire features that explained 45% of the variation in smoke spread versus 20% for linear regression, and used SHAP to find fire area and wind speed as top drivers."
      ]
    }
  ],
  education: [
    {
      degree: "Master of Data Science",
      school: "University of California, Irvine",
      dates: "Dec. 2026",
      note: ""
    },
    {
      degree: "Bachelor of Science in Data Science",
      school: "University of California, Irvine",
      dates: "June 2025",
      note: ""
    }
  ],
  skills: [
    { label: "Machine Learning", items: "Deep Neural Networks (CNN, RNN), Reinforcement Learning, Supervised & Unsupervised Learning, Logistic Regression (GLM), Random Forest, XGBoost, Scikit-learn, Model Explainability (SHAP)" },
    { label: "Programming", items: "Python, R, SQL (PostgreSQL/PostGIS, MySQL), C++, Bash" },
    { label: "Libraries", items: "PyTorch, TensorFlow, Keras, NumPy, Pandas, GeoPandas, SciPy, Matplotlib, Seaborn, Plotly" },
    { label: "Data & Statistics", items: "Signal Processing (FFT), Cross-Validation, Time Series Analysis, Bayesian Inference, A/B Testing" },
    { label: "Tools", items: "Docker, Git/GitHub, Tableau, Jupyter Notebooks, LaTeX" }
  ]
};