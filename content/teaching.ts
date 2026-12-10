export type Work = { project: string; students: string; term: string; pages: number[]; link?: { text: string; href: string }; videos?: { src: string; cap: string }[] };

export type Course = {
  slug: string;
  code: string;
  title: string;
  terms: string;
  place: string;
  instructors: string;
  institution: "University of Missouri" | "Ahsanullah University of Science and Technology";
  cover: string;
  short: string;
  summary: string[];
  deliverables: string[];
  prerequisites: string;
  work: Work[];
  pods?: boolean;
};

export const philosophy = {
  lead: "My goal is to develop students as designers who think with evidence, who build skills step by step, ground every idea in making and measuring, and learn in a class where they feel supported.",
  points: [
    ["Learning with others", "Following situated learning, I treat learning as participation in shared work. Students learn from peers in pin-ups and group projects, and from people outside the discipline, such as the engineering teams who build sensors with my fabrication students."],
    ["Building complexity in stages", "Following cognitive apprenticeship, I first model a skill, then coach students as they practice it, and then step back as they work on their own. In Digital Fabrication, students start with a pet house, enter a design competition, and end with a client project. My studios move from charcoal studies of a single space to a 3D scale-up, and only then to a full project such as a library."],
    ["Making and measuring", "Sketches, models and coding basics come first, because these slower methods teach students to see. Only then do I bring in AI, under direct instruction, with every use cited and every prediction discussed for uncertainty and ethics."],
  ],
  questions: [
    "What is the one idea I want students to leave with?",
    "How does this idea connect to something they can build, measure, or observe?",
    "Am I giving students enough context to see why this matters, without giving them more than they can use yet?",
  ],
};

export const courses: Course[] = [
  {
    slug: "data-driven-design",
    code: "ARCHST 4325 / 7325",
    title: "Data-Driven Building Design",
    terms: "Fall 2025",
    place: "University of Missouri",
    instructors: "Jayedi Aman",
    institution: "University of Missouri",
    cover: "/img/covers/data-driven-design.jpg",
    short: "A research-intensive, AI-integrated course: simulation, Python and machine learning, ending in team research posters.",
    summary: [
      "Data-Driven Design teaches students to ask and answer building performance questions with data, simulation and AI. The course moves from small to large. Students begin with a short recap of climate and passive design, then simulate energy and daylight for a single building in Rhino and Grasshopper. They scale up to city blocks with urban modeling, then add environmental APIs, Python notebooks and machine learning prediction.",
      "The second half of the semester is team research. Each team frames a question, builds a reproducible workflow, and presents a poster at Show Me Research Week, with doctoral students also preparing a conference-ready paper. Students train machine learning models to predict energy use, comfort and daylight, and use generative AI as a research aid only in assigned tasks, citing each use. Each prediction exercise ends with a short discussion of uncertainty and ethics.",
    ],
    deliverables: [
      "Energy and daylight simulation of a single building (Rhino, Grasshopper, Ladybug Tools)",
      "Urban block model with environmental data from APIs",
      "Python notebook with a trained prediction model",
      "Team research poster for Show Me Research Week; a conference-ready paper for doctoral students",
    ],
    prerequisites: "No prior coding is required. Basic 3D modeling is helpful.",
    work: [
      { project: "Mizzouing Twin: ML-enhanced digital twin for housing affordability", students: "MD Obidul Haque", term: "Fall 2025", pages: [51] },
      { project: "Rec HVAC Sim: occupancy-driven HVAC scheduling in recreational facilities", students: "Aubry Boulware, Abigail Hillman", term: "Fall 2025", pages: [52], link: { text: "Became RecTwin", href: "/projects/rectwin/" } },
      { project: "Cultivation Tube: parametric workflows for bio-based materials", students: "Lancing Moore, Janelle Godwyll, Nate McCann, Neveah Neal, Bishop Lamm, Lani Redecker", term: "Fall 2025", pages: [53] },
      { project: "Rec Daylighting: daylighting the Student Recreation Center", students: "Student team", term: "Fall 2025", pages: [54] },
    ],
  },
  {
    slug: "sustainable-technologies",
    code: "ARCHST 4323 / 7323",
    title: "Sustainable Technologies and Systems",
    terms: "Fall 2025 – Fall 2026",
    place: "244 Stanley Hall, University of Missouri",
    instructors: "Jayedi Aman",
    institution: "University of Missouri",
    cover: "/img/covers/sustainable-technologies.jpg",
    short: "Building science one system at a time: envelopes, a simulation game, daylight by hand, then whole-building massing.",
    summary: [
      "Sustainable Technologies and Systems introduces building science and sustainable design to architecture and interior design students. Using LEED and the AIA 2030 Commitment as frameworks, students study climate, envelopes, HVAC, daylighting and carbon. Many arrive with little technical background, so the course builds understanding one system at a time instead of all at once.",
      "The sequence follows how performance is learned. Students first study the insulation of a single wall for a chosen climate. They then play the Green Building Design Studio, a simulation game I co-developed for an NSF middle school curriculum, sketching their predictions before play and revising them after. They sketch daylight by hand before they simulate it. Only then do they model a whole building in Autodesk Forma and Insight 360, in team projects. Pin-ups let them see how peers solved the same problem.",
    ],
    deliverables: [
      "Classwork 1: building envelope and R-value boards for a chosen US climate zone",
      "Assignment 2: simulation game, with pre- and post-game sketches",
      "Classwork 2: daylighting by hand, in plan and section",
      "Semester project: performance-driven massing in Forma, Revit and Insight 360, original against revised",
    ],
    prerequisites: "None. Open to architecture and interior design students.",
    work: [
      { project: "Classwork 1 and Assignment 2: envelopes across climate zones; the simulation game", students: "Class of Fall 2025", term: "Fall 2025", pages: [85, 86] },
      { project: "Classwork 2: daylighting by hand", students: "Class of Fall 2025", term: "Fall 2025", pages: [87] },
      { project: "Semester project: performance-driven massing", students: "Student teams", term: "Fall 2025", pages: [88] },
    ],
  },
  {
    slug: "digital-fabrication",
    code: "ARCHST 4950 / 7950",
    title: "Parametric Design and Digital Fabrication",
    terms: "Fall 2025 – Fall 2026",
    place: "143 Stanley Hall, University of Missouri",
    instructors: "Jayedi Aman, Debora Verniz",
    institution: "University of Missouri",
    cover: "/img/covers/digital-fabrication.jpg",
    short: "Grasshopper, laser cutting and 3D printing, from a guided pet house to a project for a real client.",
    summary: [
      "Parametric Design and Digital Fabrication introduces computational design and digital fabrication as part of the architectural design process. Students learn visual programming and parametric modeling in Rhino and Grasshopper, then fabricate their work with laser cutting and 3D printing.",
      "The course follows a staged sequence. Students begin with a guided pet house while I model most of the work, move on to small parametric objects and peer competitions, such as phone holders and coasters, and end with a project for a real client. My support fades at each step as students take on more of the design. In Fall 2026, the client project became a cross-course collaboration with the INFOTC 4980 Senior Capstone in Information Technology: the Pocket Sensor Pod.",
    ],
    deliverables: [
      "Pet house (guided)",
      "Small parametric object: phone holder",
      "Coaster competition, judged during Mizzou homecoming",
      "Client project, presented to the client",
      "Fall 2026: sensor pod enclosure and carry concept, co-designed with an engineering team",
    ],
    prerequisites: "Basic Rhino. No Grasshopper experience required.",
    work: [
      { project: "Phone holders", students: "Andrew Bush, Joshua Daly", term: "Fall 2025", pages: [90] },
      { project: "Coaster competition and phone holder", students: "Nora Shih, Ezra Stimac, Ben Hendricks, Lancing Moore", term: "Fall 2025", pages: [91] },
      { project: "Client projects: lamps, trellis, pen holder, keychain and more", students: "Austin Tinsley, Brandon Sfikas, Garrett Taylor, Dani Jennings, Joshua Daly, Emery Evans", term: "Fall 2025", pages: [92] },
      { project: "Informal Settlements (medal holder)", students: "Ben Hendricks, Milena Fischer", term: "Fall 2025", pages: [93], videos: [{ src: "/video/df-medal.mp4", cap: "Process video, Ben Hendricks and Milena Fischer." }] },
      { project: "Ar(More)", students: "Boris Murillo", term: "Fall 2025", pages: [94], videos: [{ src: "/video/df-armore.mp4", cap: "Process video, Boris Murillo." }] },
      { project: "Pocket Sensor Pod, cross-course collaboration", students: "Student groups with INFOTC 4980 teams", term: "Fall 2026", pages: [95, 96], link: { text: "Research project", href: "/projects/pocket-sensor-pod/" } },
    ],
    pods: true,
  },
  {
    slug: "studio-i",
    code: "Architecture Studio i",
    title: "Architecture Studio i",
    terms: "Fall 2021, Fall 2025",
    place: "236 Stanley Hall, University of Missouri",
    instructors: "Jayedi Aman",
    institution: "University of Missouri",
    cover: "/img/covers/studio-i.jpg",
    short: "Small structures drawn, modeled and tested in detail: a pavilion, a food cart, a live-work cabin.",
    summary: [
      "Architecture Studio i introduces design through small structures that students can draw, model and test in detail. Projects grow in scale and complexity across the semester, from a shelter pavilion for Peace Park, to a mobile food cart for fresh produce, to a live-work cabin near Rocheport, Missouri.",
      "Each project develops through sketches, orthographic drawings, axonometric views and physical models. In pin-ups, students see how peers answer the same brief and carry those lessons forward.",
    ],
    deliverables: [
      "Project 1: shelter assembly, a pavilion in Peace Park",
      "Project 2: food cart for fresh fruits and vegetables",
      "Project 3: live-work cabin in the woods",
      "For each: sketches, orthographic drawings, axonometrics and a physical model",
    ],
    prerequisites: "First design studio in the sequence.",
    work: [
      { project: "Shelter Assembly: Pavilion in Peace Park", students: "Joni Oswald", term: "Fall 2021", pages: [56, 57] },
      { project: "Food Cart for Fresh Fruits and Vegetables", students: "Miller Wagner", term: "Fall 2025", pages: [58, 59] },
      { project: "Food Cart for Fresh Fruits and Vegetables", students: "Pearl Zwingle", term: "Fall 2025", pages: [60, 61] },
      { project: "Live-Work Cabin in the Woods", students: "Sydney Flowers", term: "Fall 2021", pages: [62] },
    ],
  },
  {
    slug: "studio-ii",
    code: "ARCHST 3182",
    title: "Architecture Studio ii",
    terms: "Spring 2025 – Spring 2026",
    place: "236 Stanley Hall, University of Missouri",
    instructors: "Jayedi Aman, Debora Verniz, James Reittinger, Kate Stockton",
    institution: "University of Missouri",
    cover: "/img/covers/studio-ii.jpg",
    short: "From charcoal studies of a single space to the adaptive reuse of the Hall Theatre.",
    summary: [
      "Architecture Studio ii moves from small to large in stages. Students first study 2D composition through charcoal drawings of a single space, then scale that space into three dimensions through sketches and physical models, and only then take on a full building.",
      "The semester project is the adaptive reuse of the Hall Theatre in downtown Columbia, Missouri. Students fit a food hall and microapartment units into the existing building, resolving plans, sections, accessibility and structure while keeping the character of the historic theatre.",
    ],
    deliverables: [
      "2D composition in charcoal",
      "3D scale-up through sketches and physical models",
      "Adaptive reuse of the Hall Theatre: plans, sections, accessible unit layouts and renderings",
    ],
    prerequisites: "Architecture Studio i.",
    work: [
      { project: "Adaptive Reuse of Hall Theatre", students: "Joshua Daly", term: "Spring 2025", pages: [64] },
      { project: "Adaptive Reuse of Hall Theatre", students: "Erik Wagner", term: "Spring 2026", pages: [65, 66] },
    ],
  },
  {
    slug: "studio-iii",
    code: "ARCHST 4823",
    title: "Architecture Studio iii",
    terms: "Fall 2024 – Fall 2026",
    place: "236 Stanley Hall, University of Missouri",
    instructors: "Jayedi Aman, James Reittinger",
    institution: "University of Missouri",
    cover: "/img/covers/studio-iii.jpg",
    short: "A full public building, reached in stages: a magnet school, then the Hitt Street public library.",
    summary: [
      "Architecture Studio iii takes on a full public building, reached in stages. Students begin with 2D charcoal compositions and 3D studies of a single space. They then develop the building from site analysis and form studies to plans, sections, structure and rendered spaces.",
      "In Fall 2024 the brief was a magnet school, a public school organized around a specialized curriculum. In Fall 2026 it was a 20,000 SF public library on Hitt Street, begun from a single reading room and developed through group site studies, massing models and pin-ups.",
    ],
    deliverables: [
      "Constructed space: a reading room from a 2D cut-paper composition, at 1 inch to 1 foot, drawn in charcoal",
      "Site analysis and shared massing model",
      "Schematic design through design development: plans, sections, elevations, structure and rendered interiors",
    ],
    prerequisites: "Architecture Studio ii.",
    work: [
      { project: "Magnet School: The Turn School", students: "Andrew Bush", term: "Fall 2024", pages: [68, 69, 70, 71] },
      { project: "Library Room", students: "Megan Branstetter", term: "Fall 2026", pages: [72, 73, 74] },
      { project: "Hitt Street Public Library", students: "Madison Troesser", term: "Fall 2026", pages: [75, 76, 77, 78] },
    ],
  },
  {
    slug: "thesis-studio",
    code: "Thesis Architecture Studio",
    title: "Thesis Architecture Studio",
    terms: "2018",
    place: "Ahsanullah University of Science and Technology, Dhaka",
    instructors: "Jayedi Aman, Sujaul Khan, M. M. Muktadir, Nujaba Binte Kabir",
    institution: "Ahsanullah University of Science and Technology",
    cover: "/img/covers/thesis-studio.jpg",
    short: "The final B.Arch. studio: land ports on the border, a civic centre and a cultural institute.",
    summary: [
      "The Thesis Architecture Studio is the final design studio of the five-year Bachelor of Architecture program at Ahsanullah University of Science and Technology in Dhaka. Each student selects a site and a public program, then carries the project through a full semester, from research and site analysis to program, form, structure and models.",
      "The projects respond to conditions in Bangladesh, from land ports on the Indian border to civic and cultural centers. I worked with each student to build the case for the project, then to test it through drawings and physical models at several scales, from the site to the structural detail.",
    ],
    deliverables: [
      "Research, site analysis and program",
      "Form and structure studies through physical models",
      "Final drawings and models at several scales",
    ],
    prerequisites: "Final year of the B.Arch. program.",
    work: [
      { project: "Sheola Landport at Beanibazar", students: "Nazia Tasneem Nisa", term: "2018", pages: [80] },
      { project: "Civic Centre at Hathazari, Chittagong", students: "Rahat Islam", term: "2018", pages: [81] },
      { project: "Institute of Bangladesh Udichi Shilpigosthi", students: "Sirajum Munira Antara", term: "2018", pages: [82] },
      { project: "Tamabil Landport at Sylhet", students: "Auli Hasan", term: "2018", pages: [83] },
    ],
  },
];

export const pods = [
  { pod: "Pod 01", name: "", file: "Pod01" },
  { pod: "Pod 02", name: "Eureka", file: "Pod02" },
  { pod: "Pod 03", name: "BarbiHaus", file: "Pod03" },
  { pod: "Pod 04", name: "", file: "Pod04" },
  { pod: "Pod 05", name: "PIP-EN", file: "Pod05" },
  { pod: "Pod 06", name: "", file: "Pod06" },
];
