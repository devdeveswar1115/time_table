export interface Topic {
  name: string;
  description: string;
}

export interface Unit {
  id: number;
  name: string;
  topics: Topic[];
  lectureHours: number;
  tutorialHours: number;
  color: string;
  learningOutcome: string;
}

export interface DaySchedule {
  day: number;
  date: string;
  units: number[];
  topics: string[];
  lectureHours: number;
  tutorialHours: number;
  completed: boolean;
  notes?: string;
}

export const UNITS: Unit[] = [
  {
    id: 1,
    name: "Sets, Fuzzy Sets, Rough Sets",
    topics: [
      {
        name: "Basic Concepts",
        description: "Fundamental definitions and operations",
      },
      {
        name: "Fuzzy Sets",
        description: "Membership functions and fuzzy operations",
      },
      {
        name: "Rough Sets",
        description: "Approximation spaces and rough set theory",
      },
      {
        name: "Applications",
        description: "Real-world applications in AI/ML/DS",
      },
    ],
    lectureHours: 3,
    tutorialHours: 1,
    color: "#0d9488",
    learningOutcome:
      "Sets and their variants (fuzzy, rough) are extensively used in AI/ML/DS. Students are expected to become more knowledgeable.",
  },
  {
    id: 2,
    name: "Linear Algebra",
    topics: [
      {
        name: "Matrix Fundamentals",
        description: "Matrix operations and properties",
      },
      {
        name: "Matrix Decomposition",
        description: "SVD, QR, Cholesky decomposition",
      },
      {
        name: "Dimensionality Reduction",
        description: "PCA and other reduction techniques",
      },
      { name: "Vector Calculus", description: "Gradients, divergence, curl" },
      {
        name: "Backpropagation",
        description: "Automatic differentiation concepts",
      },
      {
        name: "Vector Spaces",
        description: "Basis, span, linear independence",
      },
      {
        name: "Numerical Methods",
        description: "Computational linear algebra",
      },
    ],
    lectureHours: 7,
    tutorialHours: 2,
    color: "#4f46e5",
    learningOutcome:
      "The student will develop knowledge and concepts about matrix algebra before they apply them in related problems.",
  },
  {
    id: 3,
    name: "Optimization and Search Techniques",
    topics: [
      {
        name: "Constrained Optimization",
        description: "Lagrange multipliers and constraints",
      },
      {
        name: "Linear Programming",
        description: "Simplex method and LP formulations",
      },
      {
        name: "Convex Optimization",
        description: "Convex sets and convex functions",
      },
      { name: "Fibonacci Search", description: "Unimodal function search" },
      {
        name: "Golden Section Search",
        description: "Optimal search algorithm",
      },
      {
        name: "Simulated Annealing",
        description: "Metaheuristic optimization approach",
      },
    ],
    lectureHours: 6,
    tutorialHours: 2,
    color: "#d97706",
    learningOutcome:
      "Students will learn about optimization and search techniques which are essentially used in dealing with data of high dimension and volume.",
  },
  {
    id: 4,
    name: "Number Theory",
    topics: [
      {
        name: "Basic Concepts",
        description: "Divisibility and number properties",
      },
      { name: "Primes", description: "Prime numbers and primality testing" },
      {
        name: "Linear Residues",
        description: "Modular arithmetic and congruences",
      },
      {
        name: "Quadratic Residues",
        description: "Quadratic congruences and properties",
      },
      {
        name: "Cryptographic Applications",
        description: "Number theory in security",
      },
    ],
    lectureHours: 7,
    tutorialHours: 2,
    color: "#e11d48",
    learningOutcome:
      "Students will develop concepts before they apply them in the field of cryptography to enhance security essentially urgent in the public domain.",
  },
  {
    id: 5,
    name: "Probability and Statistics",
    topics: [
      {
        name: "Probability Distributions",
        description: "Discrete and continuous distributions",
      },
      {
        name: "Density Estimation",
        description: "Kernel density estimation methods",
      },
      {
        name: "Gaussian Mixture Models",
        description: "GMM theory and applications",
      },
      {
        name: "Regression Techniques",
        description: "Linear and non-linear regression",
      },
      {
        name: "Statistical Analysis",
        description: "Hypothesis testing and inference",
      },
    ],
    lectureHours: 5,
    tutorialHours: 2,
    color: "#06b6d4",
    learningOutcome:
      "Students will develop skill in these tools and techniques and will become more comfortable in the fields where handling large data set or samples statistically.",
  },
  {
    id: 7,
    name: "Signal and Image Transforms",
    topics: [
      { name: "Fourier Transform", description: "Frequency domain analysis" },
      { name: "Wavelet Transform", description: "Time-frequency analysis" },
      {
        name: "Multiresolution Decomposition",
        description: "Hierarchical signal analysis",
      },
      {
        name: "Image Processing",
        description: "Image transforms and filtering",
      },
      { name: "Spectral Analysis", description: "Spectral domain techniques" },
    ],
    lectureHours: 3,
    tutorialHours: 1,
    color: "#7c3aed",
    learningOutcome:
      "These topics will help the students to deal with data in the form of signals and analyze them in both real and spectral domain with specified precision.",
  },
  {
    id: 8,
    name: "Special Functions",
    topics: [
      { name: "Beta Function", description: "Definition and properties" },
      {
        name: "Error Function",
        description: "Error function and complementary error function",
      },
      {
        name: "Hypergeometric Functions",
        description: "Generalized hypergeometric series",
      },
      {
        name: "Bessel Functions",
        description: "Cylindrical harmonics and applications",
      },
      {
        name: "Legendre Functions",
        description: "Spherical harmonics and orthogonal polynomials",
      },
      {
        name: "Applications",
        description: "Security, cryptography, computer vision",
      },
    ],
    lectureHours: 4,
    tutorialHours: 2,
    color: "#f97316",
    learningOutcome:
      "Special functions have applications in various field like security, cryptography, computer vision etc. The students will be able to deal with related problems with more confidence.",
  },
  {
    id: 9,
    name: "Interpolation and Numerical Methods",
    topics: [
      {
        name: "Interpolation Techniques",
        description: "Lagrange, Newton, spline interpolation",
      },
      {
        name: "Numerical Differentiation",
        description: "Finite difference methods",
      },
      {
        name: "Numerical Integration",
        description: "Quadrature rules and methods",
      },
      { name: "Error Analysis", description: "Truncation and rounding errors" },
    ],
    lectureHours: 4,
    tutorialHours: 2,
    color: "#10b981",
    learningOutcome:
      "Numerical techniques help solve problems efficiently from the programming perspective and the students will learn them.",
  },
  {
    id: 10,
    name: "Programming",
    topics: [
      {
        name: "Python Fundamentals",
        description: "Syntax, data structures, libraries",
      },
      {
        name: "Problem Solving",
        description: "Algorithm design and implementation",
      },
      {
        name: "MATLAB/Octave",
        description: "Scientific computing and visualization",
      },
      {
        name: "C/C++ Implementation",
        description: "High-performance computing",
      },
      {
        name: "Implementation Projects",
        description: "Applying learned concepts in code",
      },
    ],
    lectureHours: 3,
    tutorialHours: 0,
    color: "#0ea5e9",
    learningOutcome:
      "The students will learn about programming. They will be able to implement the methods they learn in all other modules.",
  },
];

export const TIMETABLE: DaySchedule[] = [
  // Week 1
  {
    day: 1,
    date: "Day 1",
    units: [1],
    topics: ["Sets: Basic Concepts", "Set Operations"],
    lectureHours: 2,
    tutorialHours: 0.5,
    completed: false,
  },
  {
    day: 2,
    date: "Day 2",
    units: [1],
    topics: ["Fuzzy Sets: Membership Functions", "Fuzzy Operations"],
    lectureHours: 1,
    tutorialHours: 0.5,
    completed: false,
  },
  {
    day: 3,
    date: "Day 3",
    units: [1],
    topics: ["Rough Sets: Theory and Applications"],
    lectureHours: 1,
    tutorialHours: 1,
    completed: false,
  },
  {
    day: 4,
    date: "Day 4",
    units: [2],
    topics: ["Matrix Fundamentals", "Matrix Operations"],
    lectureHours: 2,
    tutorialHours: 0.5,
    completed: false,
  },
  {
    day: 5,
    date: "Day 5",
    units: [2],
    topics: ["Matrix Decomposition: SVD, QR"],
    lectureHours: 1.5,
    tutorialHours: 0.5,
    completed: false,
  },

  // Week 2
  {
    day: 6,
    date: "Day 6",
    units: [2],
    topics: ["Dimensionality Reduction: PCA"],
    lectureHours: 1.5,
    tutorialHours: 0.5,
    completed: false,
  },
  {
    day: 7,
    date: "Day 7",
    units: [2],
    topics: ["Vector Calculus: Gradients and Derivatives"],
    lectureHours: 1.5,
    tutorialHours: 0.5,
    completed: false,
  },
  {
    day: 8,
    date: "Day 8",
    units: [2],
    topics: ["Backpropagation and Automatic Differentiation"],
    lectureHours: 1.5,
    tutorialHours: 1,
    completed: false,
  },
  {
    day: 9,
    date: "Day 9",
    units: [3],
    topics: ["Optimization Basics: Constrained Optimization"],
    lectureHours: 2,
    tutorialHours: 0.5,
    completed: false,
  },
  {
    day: 10,
    date: "Day 10",
    units: [3],
    topics: ["Linear Programming and Simplex Method"],
    lectureHours: 1.5,
    tutorialHours: 0.5,
    completed: false,
  },

  // Week 3
  {
    day: 11,
    date: "Day 11",
    units: [3],
    topics: ["Convex Optimization"],
    lectureHours: 1.5,
    tutorialHours: 0.5,
    completed: false,
  },
  {
    day: 12,
    date: "Day 12",
    units: [3],
    topics: ["Search Techniques: Fibonacci and Golden Section"],
    lectureHours: 1.5,
    tutorialHours: 0.5,
    completed: false,
  },
  {
    day: 13,
    date: "Day 13",
    units: [3],
    topics: ["Simulated Annealing and Metaheuristics"],
    lectureHours: 1,
    tutorialHours: 0.5,
    completed: false,
  },
  {
    day: 14,
    date: "Day 14",
    units: [4],
    topics: ["Number Theory: Basic Concepts and Divisibility"],
    lectureHours: 2,
    tutorialHours: 0.5,
    completed: false,
  },
  {
    day: 15,
    date: "Day 15",
    units: [4],
    topics: ["Primes and Primality Testing"],
    lectureHours: 1.5,
    tutorialHours: 0.5,
    completed: false,
  },

  // Week 4
  {
    day: 16,
    date: "Day 16",
    units: [4],
    topics: ["Linear and Quadratic Residues"],
    lectureHours: 2,
    tutorialHours: 1,
    completed: false,
  },
  {
    day: 17,
    date: "Day 17",
    units: [5],
    topics: ["Probability Distributions and Density Estimation"],
    lectureHours: 2,
    tutorialHours: 0.5,
    completed: false,
  },
  {
    day: 18,
    date: "Day 18",
    units: [5],
    topics: ["Gaussian Mixture Models and Regression"],
    lectureHours: 1.5,
    tutorialHours: 1,
    completed: false,
  },
  {
    day: 19,
    date: "Day 19",
    units: [7, 8, 9, 10],
    topics: [
      "Signal Transforms",
      "Special Functions",
      "Interpolation",
      "Programming Implementation",
    ],
    lectureHours: 2,
    tutorialHours: 1,
    completed: false,
  },
  {
    day: 20,
    date: "Day 20",
    units: [7, 8, 9, 10],
    topics: [
      "Review and Comprehensive Assessment",
      "Final Project Implementation",
    ],
    lectureHours: 2,
    tutorialHours: 1,
    completed: false,
  },
];

export const TOTAL_LECTURE_HOURS = TIMETABLE.reduce(
  (sum, day) => sum + day.lectureHours,
  0
);
export const TOTAL_TUTORIAL_HOURS = TIMETABLE.reduce(
  (sum, day) => sum + day.tutorialHours,
  0
);
export const TOTAL_HOURS = TOTAL_LECTURE_HOURS + TOTAL_TUTORIAL_HOURS;
