/*
  HOW TO ADD OR CHANGE A PROJECT FILE

  Each project has an "items" list. Each item is a button on the page, shown in the
  order written here. Keep the newest item first.

  An item needs only a label and a url:
    { label: "Poster", url: "PASTE THE LINK OR FILE PATH HERE" }

  What you can paste as the url:
    - A Google Slides link         (docs.google.com/presentation/d/...)
    - A Google Docs link           (docs.google.com/document/d/...)
    - A Google Drive PDF or image  (drive.google.com/file/d/...)
    - A file in this folder        (assets/hippocampal-capstone/poster.pdf)
    - Any other web link opens in a new tab instead of showing on the page

  For Google links, set sharing to "Anyone with the link can view" first.
  Leave url as "" to show a greyed out "coming soon" button until the link is ready.
*/

const PROJECTS = [
  {
    title: "Comparing Spikes and LFP in the Rat Hippocampus",
    dates: "Sept 2026 to Present",
    status: "Ongoing",
    summary: "Rats smelled a fixed series of five odors while electrodes recorded two kinds of signals from the hippocampus, a brain region central to memory. Spikes are single neurons firing, and the local field potential (LFP) is the combined activity of many neurons. We asked whether the two carry the same information about an odor. I led the part of our five-person team's analysis that looked at the two signals together, tetrode by tetrode, where a tetrode is a bundle of four electrodes. The signals carried largely overlapping information but were organized differently: LFP information was similar between neighboring tetrodes, spike information showed no spatial pattern, and only 5 of the 20 to 22 tetrodes per rat were needed to nearly match full accuracy in 3 of 5 rats.",
    tags: ["Neuroscience", "Spikes and LFP", "Multimodal Analysis", "Decoding"],
    items: [
      { label: "Poster", url: "assets/hippocampal-capstone/poster.pdf" },
      { label: "Check-up 3: Final presentation", url: "assets/hippocampal-capstone/check-up-3-final-presentation.pdf" },
      { label: "Final report", url: "assets/hippocampal-capstone/final-report.pdf" },
      { label: "Check-up 2: Analysis and findings", url: "assets/hippocampal-capstone/check-up-2-analysis.pdf" },
      { label: "Check-up 1: Exploratory data analysis", url: "assets/hippocampal-capstone/check-up-1-eda.pdf" }
    ]
  },
  {
    title: "Decoding Odor Order from Rat Brain Waves",
    dates: "July 2026 to Aug 2026",
    status: "Summer research",
    summary: "Brain recordings contain rhythms at different speeds, like the separate notes in a chord. I used a Fourier transform to split rat hippocampal LFP recordings into these brain-wave frequency bands, then built simple, interpretable logistic regression models in R to test which bands tell us whether an odor came in the right order. Comparing each model against a baseline showed which bands carry real signal, reaching 73% mean balanced accuracy across 5 rats.",
    tags: ["Neuroscience", "LFP", "Fourier Transform", "Logistic Regression"],
    items: [
      { label: "Summer presentation", url: "assets/hippocampal-lfp/summer-presentation.pdf" }
    ]
  },
  {
    title: "Predicting How Far Wildfire Smoke Spreads",
    dates: "Jan 2025 to May 2025",
    status: "2025 ICS Project Expo",
    summary: "Wildfire smoke can affect the air people breathe far from the fire. Our team of four combined satellite records of fires and smoke with weather data to find out what best explains how far smoke spreads. Fire size and wind speed stood out, and a machine learning model predicted smoke spread much better than simpler approaches. I led the team and built the part of the pipeline that lines events up in time.",
    tags: ["XGBoost", "SHAP", "Geospatial"],
    items: [
      { label: "Poster", url: "assets/wildfire-smoke/poster.pdf" },
      { label: "Midterm presentation", url: "assets/wildfire-smoke/midterm-presentation.pdf" }
    ]
  }
];
