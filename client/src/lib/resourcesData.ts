export interface Resource {
  id: string;
  title: string;
  type: "video" | "textbook" | "paper" | "tutorial" | "course";
  url: string;
  author?: string;
  source?: string;
  description?: string;
  difficulty?: "beginner" | "intermediate" | "advanced";
}

export interface UnitResources {
  unitId: number;
  unitName: string;
  resources: Resource[];
}

export const UNIT_RESOURCES: UnitResources[] = [
  {
    unitId: 1,
    unitName: "Sets, Fuzzy Sets, Rough Sets",
    resources: [
      {
        id: "1-video-1",
        title: "Lecture 1: Sets, Set Operations and Mathematical Induction",
        type: "video",
        url: "https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/resources/18100a-lecture-1-multicammp4/",
        source: "MIT OpenCourseWare",
        author: "MIT",
        description: "Introduction to set theory and proof writing techniques",
        difficulty: "beginner",
      },
      {
        id: "1-video-2",
        title: "Fuzzy Rough Sets Applications to Machine Learning",
        type: "video",
        url: "https://www.youtube.com/watch?v=Akfpqph-YTI",
        source: "YouTube",
        author: "Prof. Dr. Cornelis (Ghent University)",
        description:
          "Practical applications of fuzzy and rough sets in machine learning",
        difficulty: "advanced",
      },
      {
        id: "1-video-3",
        title: "Fuzzy rough sets: Motivation, Definition and Application",
        type: "video",
        url: "https://www.youtube.com/watch?v=_CmOvYgRQck",
        source: "YouTube",
        description:
          "Comprehensive overview combining fuzzy sets and rough sets principles",
        difficulty: "intermediate",
      },
      {
        id: "1-textbook-1",
        title: "Fuzzy Set Theory—and Its Applications",
        type: "textbook",
        url: "https://www.springer.com/gp/book/9783642016561",
        author: "H.-J. Zimmermann",
        source: "Springer",
        description:
          "Foundational textbook on fuzzy set theory and applications",
        difficulty: "intermediate",
      },
      {
        id: "1-textbook-2",
        title: "Rough Sets: Mathematical Foundations",
        type: "textbook",
        url: "https://www.springer.com/gp/book/9783642308239",
        author: "Lech Polkowski",
        source: "Springer",
        description: "Mathematical foundations of rough set theory",
        difficulty: "advanced",
      },
      {
        id: "1-course-1",
        title: "Fuzzy Logic Courses and Certifications",
        type: "course",
        url: "https://www.classcentral.com/subject/fuzzy-logic",
        source: "Class Central",
        description: "Curated list of fuzzy logic and rough sets courses",
        difficulty: "beginner",
      },
    ],
  },
  {
    unitId: 2,
    unitName: "Linear Algebra",
    resources: [
      {
        id: "2-video-1",
        title: "MIT 18.06 Linear Algebra - Complete Course",
        type: "video",
        url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
        source: "MIT OpenCourseWare",
        author: "Gilbert Strang",
        description:
          "Comprehensive linear algebra course with full video lectures",
        difficulty: "beginner",
      },
      {
        id: "2-video-2",
        title: "Lecture 29: Singular Value Decomposition",
        type: "video",
        url: "https://www.youtube.com/watch?v=TX_vooSnhm8",
        source: "YouTube",
        author: "Gilbert Strang",
        description: "In-depth explanation of SVD and its applications",
        difficulty: "intermediate",
      },
      {
        id: "2-video-3",
        title: "A Vision of Linear Algebra - Singular Values",
        type: "video",
        url: "https://ocw.mit.edu/courses/res-18-010-a-2020-vision-of-linear-algebra-spring-2020/resources/singular-values-and-singular-vectors/",
        source: "MIT OpenCourseWare",
        author: "Gilbert Strang",
        description:
          "Modern perspective on singular values and matrix decomposition",
        difficulty: "intermediate",
      },
      {
        id: "2-course-1",
        title: "Mathematics for Machine Learning and Data Science",
        type: "course",
        url: "https://www.coursera.org/specializations/mathematics-machine-learning-data-science",
        source: "Coursera",
        author: "Andrew Ng",
        description:
          "Linear algebra for machine learning with practical applications",
        difficulty: "intermediate",
      },
      {
        id: "2-paper-1",
        title: "Linear Algebra Review and Reference",
        type: "paper",
        url: "https://cs229.stanford.edu/section/cs229-linalg.pdf",
        source: "Stanford CS229",
        description:
          "Quick reference guide for linear algebra in machine learning",
        difficulty: "intermediate",
      },
      {
        id: "2-textbook-1",
        title: "Introduction to Linear Algebra",
        type: "textbook",
        url: "https://math.mit.edu/~gs/linearalgebra/",
        author: "Gilbert Strang",
        source: "MIT",
        description: "Comprehensive textbook with applications to data science",
        difficulty: "beginner",
      },
    ],
  },
  {
    unitId: 3,
    unitName: "Optimization and Search Techniques",
    resources: [
      {
        id: "3-video-1",
        title: "Introduction to Convex Optimization",
        type: "video",
        url: "https://ocw.mit.edu/courses/6-079-introduction-to-convex-optimization-fall-2009/",
        source: "MIT OpenCourseWare",
        description: "Fundamental course on convex optimization",
        difficulty: "intermediate",
      },
      {
        id: "3-video-2",
        title: "Convex Analysis and Optimization - MIT 6.253",
        type: "video",
        url: "https://ocw.mit.edu/courses/6-253-convex-analysis-and-optimization-spring-2012/",
        source: "MIT OpenCourseWare",
        author: "Dimitri Bertsekas",
        description:
          "Advanced course on convexity, duality, and optimization algorithms",
        difficulty: "advanced",
      },
      {
        id: "3-video-3",
        title: "Stanford EE364A: Convex Optimization I",
        type: "video",
        url: "https://www.youtube.com/playlist?list=PLoROMvodv4rMJqxxviPa4AmDClvcbHi6h",
        source: "YouTube",
        author: "Stephen Boyd",
        description: "Complete lecture series on convex optimization",
        difficulty: "intermediate",
      },
      {
        id: "3-video-4",
        title: "Lecture 1 | Convex Optimization I (Stanford)",
        type: "video",
        url: "https://www.youtube.com/watch?v=McLq1hEq3UY",
        source: "YouTube",
        author: "Stephen Boyd",
        description:
          "Introduction to convex optimization with practical applications",
        difficulty: "beginner",
      },
      {
        id: "3-textbook-1",
        title: "Convex Optimization",
        type: "textbook",
        url: "https://web.stanford.edu/~boyd/cvxbook/",
        author: "Stephen Boyd and Lieven Vandenberghe",
        source: "Stanford",
        description: "Definitive textbook on convex optimization",
        difficulty: "advanced",
      },
      {
        id: "3-course-1",
        title: "Optimization Methods - Deep Learning Specialization",
        type: "course",
        url: "https://www.coursera.org/specializations/deep-learning",
        source: "Coursera",
        author: "Andrew Ng",
        description:
          "Optimization algorithms for machine learning and deep learning",
        difficulty: "intermediate",
      },
    ],
  },
  {
    unitId: 4,
    unitName: "Number Theory",
    resources: [
      {
        id: "4-video-1",
        title: "Lecture 4: Number Theory I - MIT 6.042J",
        type: "video",
        url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/resources/lecture-4-number-theory-i/",
        source: "MIT OpenCourseWare",
        author: "Marten van Dijk",
        description:
          "Basics of number theory with state machines and algorithms",
        difficulty: "beginner",
      },
      {
        id: "4-video-2",
        title: "Lecture 5: Number Theory II - MIT 6.042J",
        type: "video",
        url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/resources/lecture-5-number-theory-ii/",
        source: "MIT OpenCourseWare",
        author: "Marten van Dijk",
        description: "Encryption, decryption, and modular arithmetic",
        difficulty: "intermediate",
      },
      {
        id: "4-video-3",
        title: "Lecture 10: Cryptography - MIT 6.1200J",
        type: "video",
        url: "https://www.youtube.com/watch?v=hRDOmMEZtPo",
        source: "YouTube",
        description: "Cryptography applications of number theory",
        difficulty: "intermediate",
      },
      {
        id: "4-course-1",
        title: "Number Theory I - MIT 18.785",
        type: "course",
        url: "https://ocw.mit.edu/courses/18-785-number-theory-i-fall-2021/",
        source: "MIT OpenCourseWare",
        description:
          "Graduate-level course in algebraic and analytic number theory",
        difficulty: "advanced",
      },
      {
        id: "4-course-2",
        title: "Number Theory and Cryptography",
        type: "course",
        url: "https://www.coursera.org/learn/number-theory-cryptography",
        source: "Coursera",
        author: "UC San Diego",
        description:
          "Number theory fundamentals with cryptographic applications",
        difficulty: "beginner",
      },
      {
        id: "4-textbook-1",
        title: "Introduction to Number Theory",
        type: "textbook",
        url: "https://www.amazon.com/Introduction-Number-Theory-Martin-Erickson/dp/1466579617",
        author: "Martin Erickson and Anthony Vazzana",
        source: "Amazon",
        description: "Comprehensive introduction to number theory",
        difficulty: "intermediate",
      },
    ],
  },
  {
    unitId: 5,
    unitName: "Probability and Statistics",
    resources: [
      {
        id: "5-video-1",
        title: "Introduction to Probability and Statistics - MIT 18.05",
        type: "video",
        url: "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/",
        source: "MIT OpenCourseWare",
        description: "Elementary introduction to probability and statistics",
        difficulty: "beginner",
      },
      {
        id: "5-video-2",
        title: "MIT RES.6-012 Introduction to Probability - Spring 2018",
        type: "video",
        url: "https://www.youtube.com/playlist?list=PLUl4u3cNGP60hI9ATjSFgLZpbNJ7myAg6",
        source: "YouTube",
        description: "Complete probability course with video lectures",
        difficulty: "intermediate",
      },
      {
        id: "5-video-3",
        title: "Stanford CS109 Probability for Computer Scientists",
        type: "video",
        url: "https://www.youtube.com/playlist?list=PLoROMvodv4rOpr_A7B9SriE_iZmkanvUg",
        source: "YouTube",
        author: "Chris Piech",
        description:
          "Probability fundamentals for computer science applications",
        difficulty: "intermediate",
      },
      {
        id: "5-course-1",
        title: "Machine Learning Specialization",
        type: "course",
        url: "https://www.coursera.org/specializations/machine-learning-introduction",
        source: "Coursera",
        author: "Andrew Ng",
        description: "Probability and statistics for machine learning",
        difficulty: "intermediate",
      },
      {
        id: "5-textbook-1",
        title: "Probability for Computer Scientists",
        type: "textbook",
        url: "https://chrispiech.github.io/probabilityForComputerScientists/en/",
        author: "Chris Piech",
        source: "Stanford",
        description: "Probability theory with computer science applications",
        difficulty: "intermediate",
      },
      {
        id: "5-textbook-2",
        title:
          "Probability, Statistics, and Queuing Theory with Computer Science Applications",
        type: "textbook",
        url: "https://www.amazon.com/Probability-Statistics-Queuing-Computer-Applications/dp/0120644703",
        author: "Arnold O Allen",
        source: "Academic Press",
        description: "Comprehensive reference for probability and statistics",
        difficulty: "advanced",
      },
    ],
  },
  {
    unitId: 7,
    unitName: "Signal and Image Transforms",
    resources: [
      {
        id: "7-video-1",
        title: "MIT RES.6-007 Signals and Systems",
        type: "video",
        url: "https://ocw.mit.edu/courses/res-6-007-signals-and-systems-spring-2011/video_galleries/video-lectures/",
        source: "MIT OpenCourseWare",
        author: "Alan V. Oppenheim",
        description: "Introduction to analog and digital signal processing",
        difficulty: "beginner",
      },
      {
        id: "7-video-2",
        title: "Lecture 16: Fourier Transform",
        type: "video",
        url: "https://ocw.mit.edu/courses/6-003-signals-and-systems-fall-2011/resources/lecture-16-fourier-transform/",
        source: "MIT OpenCourseWare",
        author: "Dennis Freeman",
        description: "Fourier transform concepts and applications",
        difficulty: "intermediate",
      },
      {
        id: "7-video-3",
        title: "Stanford EE261: The Fourier Transform and its Applications",
        type: "video",
        url: "https://see.stanford.edu/Course/EE261",
        source: "Stanford Online",
        author: "Brad Osgood",
        description:
          "Comprehensive course on Fourier transform theory and applications",
        difficulty: "intermediate",
      },
      {
        id: "7-video-4",
        title: "Digital Signal Processing Lecture Series",
        type: "video",
        url: "https://www.youtube.com/playlist?list=PLXOYj6DUOGrpVb7_cCB1pZuGH4BFlp61B",
        source: "YouTube",
        description:
          "Complete DSP course covering Fourier analysis and transforms",
        difficulty: "intermediate",
      },
      {
        id: "7-paper-1",
        title:
          "EE 261 Lecture Notes: The Fourier Transform and its Applications",
        type: "paper",
        url: "https://see.stanford.edu/materials/lsoftaee261/book-fall-07.pdf",
        source: "Stanford",
        author: "Brad Osgood",
        description: "Comprehensive lecture notes on Fourier transforms",
        difficulty: "intermediate",
      },
    ],
  },
  {
    unitId: 8,
    unitName: "Special Functions",
    resources: [
      {
        id: "8-video-1",
        title: "Bessel Functions - Complete Concept",
        type: "video",
        url: "https://www.youtube.com/watch?v=U1TBfopR0rk",
        source: "YouTube",
        description:
          "Comprehensive tutorial on Bessel functions and applications",
        difficulty: "advanced",
      },
      {
        id: "8-textbook-1",
        title: "Special Functions for Scientists and Engineers",
        type: "textbook",
        url: "https://www.amazon.com/Special-Functions-Scientists-Engineers-Mathematics/dp/048668629X",
        author: "W.W. Bell",
        source: "Courier Corporation",
        description: "Comprehensive reference for special functions",
        difficulty: "advanced",
      },
      {
        id: "8-tutorial-1",
        title: "Special Functions - Mathematics LibreTexts",
        type: "tutorial",
        url: "https://math.libretexts.org/Bookshelves/Differential_Equations/A_Second_Course_in_Ordinary_Differential_Equations%3A_Dynamical_Systems_and_Boundary_Value_Problems_(Herman)/07%3A_Special_Functions",
        source: "LibreTexts",
        description:
          "Interactive tutorial on Legendre, Hermite, and Bessel functions",
        difficulty: "intermediate",
      },
      {
        id: "8-paper-1",
        title: "Special Functions - BYU Engineering Notes",
        type: "paper",
        url: "https://www.et.byu.edu/~vps/ET502WWW/NOTES/CH5.pdf",
        source: "BYU",
        description:
          "Engineering applications of Bessel and Legendre functions",
        difficulty: "advanced",
      },
    ],
  },
  {
    unitId: 9,
    unitName: "Interpolation and Numerical Methods",
    resources: [
      {
        id: "9-video-1",
        title: "Introduction to Numerical Analysis - MIT 18.330",
        type: "video",
        url: "https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/",
        source: "MIT OpenCourseWare",
        description:
          "Comprehensive course on numerical methods and interpolation",
        difficulty: "intermediate",
      },
      {
        id: "9-video-2",
        title: "Interpolation - Lecture 43 Numerical Methods",
        type: "video",
        url: "https://www.youtube.com/watch?v=RpxoN9-i7Jc",
        source: "YouTube",
        description: "Detailed explanation of interpolation techniques",
        difficulty: "beginner",
      },
      {
        id: "9-video-3",
        title: "Numerical Methods Made Easy - Full Course",
        type: "video",
        url: "https://www.youtube.com/watch?v=jvuBnc8C6Js",
        source: "YouTube",
        description:
          "Complete numerical methods course with practical examples",
        difficulty: "beginner",
      },
      {
        id: "9-paper-1",
        title: "Chapter 3: Interpolation - MIT Lecture Notes",
        type: "paper",
        url: "https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/fd3b0e48e1babfcc36db7c012078318d_MIT18_330S12_Chapter3.pdf",
        source: "MIT",
        description: "Lecture notes on interpolation methods",
        difficulty: "intermediate",
      },
      {
        id: "9-textbook-1",
        title: "Numerical Mathematical Analysis",
        type: "textbook",
        url: "https://www.amazon.com/Numerical-Mathematical-Analysis-J-Scarborough/dp/0801401348",
        author: "J B Scarborough",
        source: "Amazon",
        description: "Classic textbook on numerical analysis",
        difficulty: "advanced",
      },
    ],
  },
  {
    unitId: 10,
    unitName: "Programming",
    resources: [
      {
        id: "10-video-1",
        title: "MIT 6.0001 Introduction to CS and Programming in Python",
        type: "video",
        url: "https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/",
        source: "MIT OpenCourseWare",
        author: "Ana Bell",
        description: "Introduction to Python programming with applications",
        difficulty: "beginner",
      },
      {
        id: "10-video-2",
        title: "MIT 6.100L Introduction to CS and Programming Using Python",
        type: "video",
        url: "https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/",
        source: "MIT OpenCourseWare",
        author: "Ana Bell",
        description: "Modern Python programming course with latest techniques",
        difficulty: "beginner",
      },
      {
        id: "10-course-1",
        title: "Applied Data Science with Python Specialization",
        type: "course",
        url: "https://www.coursera.org/specializations/data-science-python",
        source: "Coursera",
        author: "University of Michigan",
        description:
          "Python for data science and machine learning applications",
        difficulty: "intermediate",
      },
      {
        id: "10-tutorial-1",
        title: "Scientific Computing with Python: NumPy and Matplotlib",
        type: "tutorial",
        url: "https://sebastianraschka.com/blog/2020/numpy-intro.html",
        source: "Sebastian Raschka",
        description: "NumPy and Matplotlib for scientific computing",
        difficulty: "intermediate",
      },
      {
        id: "10-tutorial-2",
        title: "Introduction to Numerical Computing with NumPy",
        type: "tutorial",
        url: "https://www.youtube.com/watch?v=ZB7BZMhfPgk",
        source: "YouTube",
        description: "NumPy tutorial for numerical computing",
        difficulty: "beginner",
      },
      {
        id: "10-textbook-1",
        title: "Scientific Computing in Python: Mastering NumPy and SciPy",
        type: "textbook",
        url: "https://www.amazon.com/Scientific-Computing-Python-Mastering-Numpy/dp/1964899044",
        source: "Amazon",
        description: "Comprehensive guide to scientific computing with Python",
        difficulty: "intermediate",
      },
    ],
  },
];

export function getResourcesByUnit(unitId: number): Resource[] {
  const unitResources = UNIT_RESOURCES.find(ur => ur.unitId === unitId);
  return unitResources?.resources || [];
}

export function getAllResources(): Resource[] {
  return UNIT_RESOURCES.flatMap(ur => ur.resources);
}

export function getResourcesByType(type: Resource["type"]): Resource[] {
  return getAllResources().filter(r => r.type === type);
}
