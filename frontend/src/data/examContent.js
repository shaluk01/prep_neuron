const examContent = {
  NEET: {
    title: "NEET (National Eligibility Entrance Test)",
    syllabus: [
      "Biology: Genetics & Evolution",
      "Human Physiology",
      "Plant Physiology",
      "Ecology & Environment",
      "Chemistry: Organic, Inorganic, Physical",
      "Physics: Mechanics, Thermodynamics, Optics"
    ],
    notes: "/notes/neet/NEET_Notes.pdf",
    youtube: [
      { label: "NEET Biology Crash Course", link: "https://www.youtube.com/watch?v=RdepD7TV5Bc" },
      { label: "NEET Physics Key Concepts", link: "https://www.youtube.com/watch?v=DfG-G1YpHwI" }
    ],
    mockLink: "/exam/neet/mock-test"
  },

  JEE: {
    title: "JEE (Joint Entrance Exam)",
    syllabus: [
      "Physics: Kinematics, Waves, Electricity",
      "Chemistry: Organic, Inorganic, Physical",
      "Mathematics: Calculus, Algebra, Trigonometry"
    ],
    notes: "/notes/jee/JEE_Notes.pdf",
    youtube: [
      { label: "JEE Physics Lecture", link: "https://www.youtube.com/watch?v=P8Pewr6gBe8" }
    ],
    mockLink: "/exam/jee/mock-test"
  },

  RRB: {
    title: "RRB Railway Exam",
    syllabus: [
      "General Awareness",
      "Arithmetic",
      "General Intelligence",
      "Reasoning"
    ],
    notes: "/notes/rrb/RRB_Notes.pdf",
    youtube: [
      { label: "RRB Maths Crash Course", link: "https://www.youtube.com/watch?v=k4YDaGJYyGw" }
    ],
    mockLink: "/exam/rrb/mock-test"
  },

  SSC: {
    title: "SSC Exam (Staff Selection Commission)",
    syllabus: [
      "Quantitative Aptitude",
      "General Intelligence",
      "English Language",
      "General Awareness"
    ],
    notes: "/notes/ssc/SSC_Notes.pdf",
    youtube: [
      { label: "SSC Maths Preparation", link: "https://www.youtube.com/watch?v=qeIXXl7k3A8" }
    ],
    mockLink: "/exam/ssc/mock-test"
  },

  UPSC: {
    title: "UPSC (Civil Services Exam)",
    syllabus: [
      "Polity",
      "Economy",
      "Geography",
      "History",
      "Environment",
      "General Studies"
    ],
    notes: "/notes/upsc/UPSC_Notes.pdf",
    youtube: [
      { label: "UPSC GS Preparation", link: "https://www.youtube.com/watch?v=_GkA6ACvp1I" }
    ],
    mockLink: "/exam/upsc/mock-test"
  },

  CAT: {
    title: "CAT (MBA Entrance Test)",
    syllabus: [
      "Quantitative Ability",
      "Verbal Ability",
      "Reading Comprehension",
      "Logical Reasoning",
      "Data Interpretation"
    ],
    notes: "/notes/cat/CAT_Notes.pdf",
    youtube: [
      { label: "CAT Quant Basics", link: "https://www.youtube.com/watch?v=y9YewsG32iY" }
    ],
    mockLink: "/exam/cat/mock-test"
  },

  TNPSC: {
    title: "TNPSC (Tamil Nadu PSC Exam)",
    syllabus: [
      "General Studies",
      "Aptitude & Mental Ability",
      "History, Politics & Tamil Culture"
    ],
    notes: "/notes/tnpsc/TNPSC_Notes.pdf",
    youtube: [
      { label: "TNPSC Preparation Guide", link: "https://www.youtube.com/watch?v=ppYlBletFh4" }
    ],
    mockLink: "/exam/tnpsc/mock-test"
  }
};

export default examContent;
