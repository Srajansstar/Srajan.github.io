// Edit project content here.
window.PROJECTS = [
  {
    "id": "seizure",
    "featured": false,
    "category": "NeuroAI",
    "year": "2026 · Ongoing",
    "title": "Dynamic Graph Representations for EEG Seizure Detection",
    "subtitle": "Time-Evolving Functional Connectivity · Network Sketches",
    "text": "Developing compact graph representations of multichannel EEG signals and dynamic GNNs over time-evolving functional connectivity to track transient synchrony in epileptic seizures.",
    "detail": "Ongoing project at IDEA Lab, IISER TVM under Dr. Saptarshi Bej. Developing an algorithm for compact graph representations of multichannel EEG signals that maps spectral-spatial interactions into discrete network sketches, alongside dynamic graph neural networks over time-evolving functional connectivity to track transient synchrony patterns for epileptic seizure detection.",
    "kind": "network",
    "tags": [
      "Ongoing",
      "Dynamic GNNs",
      "EEG",
      "Network Sketches",
      "Seizure Detection"
    ],
    "status": "Ongoing"
  },
  {
    "id": "binary",
    "featured": true,
    "category": "Graph learning",
    "year": "ICLR 2027 · Major Thesis",
    "title": "NyS-Binary: A Feature-Free, Algebraic Framework for Binary Node Representation Learning",
    "subtitle": "Accepted at ICLR 2027 · Randomized Nyström Sketching",
    "text": "Achieved 0.33s average generation latency across 10 benchmarks (16.4× faster than Bi-GCN, up to 5300× faster than learned baselines) with 32× memory compression.",
    "detail": "Accepted at ICLR 2027 (Major thesis work and first-author paper at IDEA Lab, IISER TVM under Dr. Saptarshi Bej; earlier arXiv preprint: Extremely Fast and Compact Binary Graph Representations via Randomized Operator Sketching). Formulated an algebraic, feature-free hashing framework coupling randomized Nyström transition operator sketching with a leakage-safe semantic label-diffusion channel and adaptive median quantization. Achieved 0.33s average generation latency across 10 benchmarks (16.4× faster than Bi-GCN, up to 5300× faster than learned baselines) with 32× memory compression, achieving top accuracy among binary methods across 9 downstream probes and accelerating neuromorphic spiking networks (SADP: +26.96% over NodeSig, +9.60% over learned Bi-GCN).",
    "kind": "binary",
    "tags": [
      "ICLR 2027",
      "Major Thesis",
      "Binary Embeddings",
      "Nyström Sketching",
      "Spiking Networks",
      "First Author",
      "32× Compression"
    ],
    "status": "Accepted at ICLR 2027 · Major Thesis",
    "url": "https://openreview.net/forum?id=fbvBYNTB0C",
    "arxiv": "https://arxiv.org/html/2609.32641v1"
  },
  {
    "id": "cortical",
    "featured": true,
    "category": "NeuroAI",
    "year": "2026 · Ongoing",
    "title": "Cortical networks from EEG",
    "subtitle": "Source-localised EEG · Graph neural networks",
    "text": "Using graph models to study source-localised EEG and compare patterns in Alzheimer’s disease and frontotemporal dementia.",
    "detail": "At the Cajal Institute, CSIC, I work with Dr. Guiomar Niso on source-localised EEG and cortical graph models for Alzheimer’s disease versus frontotemporal dementia classification. The model combines Personalized PageRank diffusion over an anatomical graph with spectral-profile cosine attention. Participant-level splits address temporal epoch leakage; topology ablations and cortical Grad-CAM maps help examine what the graph contributes.",
    "kind": "network",
    "tags": [
      "MNE-Python",
      "PyTorch Geometric",
      "EEG",
      "NeuroAI"
    ],
    "status": "Manuscript in preparation"
  },
  {
    "id": "ibl",
    "featured": false,
    "category": "Neural decoding",
    "year": "2025",
    "title": "Decoding neural activity",
    "subtitle": "Neuropixels · Low-dimensional dynamics",
    "text": "Studying how recordings from visual and motor brain regions relate to a mouse’s perceptual choices.",
    "detail": "Using International Brain Laboratory Neuropixels data, I decoded mouse perceptual choices with PCA and generalised linear models. The project explores low-dimensional subspace trajectories across visual and motor neural populations.",
    "kind": "traces",
    "tags": [
      "Neuropixels",
      "PCA",
      "GLMs",
      "Neural Decoding"
    ],
    "status": "Research project",
    "github": "https://github.com/Srajansstar/IBL-Neural-Analysis"
  },
  {
    "id": "spikes",
    "featured": false,
    "category": "Neural decoding",
    "year": "2025-2026",
    "title": "Spike2Image",
    "subtitle": "Biologically inspired visual decoding",
    "text": "Reconstructing images from simulated spike trains using 3D CNNs to compare neural encoding strategies.",
    "detail": "Spike2Image evaluates four neural encoding schemes through an image reconstruction task. A 3D CNN decoder reconstructs visual stimuli from sparse spike trains; Poisson coding achieved highest fidelity among the evaluated schemes. Published on IEEE Xplore.",
    "kind": "spikes",
    "tags": [
      "Spiking representations",
      "3D CNN",
      "Visual decoding",
      "IEEE Xplore"
    ],
    "status": "Selected project",
    "url": "https://ieeexplore.ieee.org/document/11349096"
  },
  {
    "id": "imaging",
    "featured": false,
    "category": "NeuroAI",
    "year": "2024-2025",
    "title": "MRI and CT reconstruction",
    "subtitle": "Computational imaging · MRI & tomography",
    "text": "Recovering images from incomplete measurements with quantitative susceptibility mapping and tomographic reconstruction.",
    "detail": "With Dr. Raji Susan Mathew at IISER TVM, I implemented nonlinear phase unwrapping and background field removal for quantitative susceptibility mapping (QSM). I also worked on 3D sparse-angle tomographic reconstruction with Deep Image Prior and total-variation regularisation.",
    "kind": "imaging",
    "tags": [
      "QSM",
      "Deep Image Prior",
      "Inverse problems",
      "MRI"
    ],
    "status": "Undergraduate research"
  },
  {
    "id": "motor",
    "featured": false,
    "category": "Neural decoding",
    "year": "2025",
    "title": "Motor imagery EEG classification",
    "subtitle": "Motor imagery · Oscillatory representations",
    "text": "Classifying imagined movements from EEG using CSP spatial filtering and machine learning pipelines.",
    "detail": "Built an MNE-Python pipeline using common spatial patterns (CSP) and time-frequency features for six-class motor imagery classification, achieving 92.8% accuracy and benchmarking XGBoost against CNN-LSTM models.",
    "kind": "traces",
    "tags": [
      "MNE-Python",
      "Motor imagery",
      "Time-frequency",
      "CSP Filtering"
    ],
    "status": "Selected project",
    "github": "https://github.com/Srajansstar/-EEG-Classification-fingers"
  }
];

// Srajan's original hand-drawn artwork
window.SKETCHES = [
  {
    "image": "assets/sketch-01.jpg?v=2",
    "orientation": "portrait"
  },
  {
    "image": "assets/sketch-02.jpg",
    "orientation": "portrait"
  },
  {
    "image": "assets/sketch-03.jpg",
    "orientation": "landscape"
  }
];
