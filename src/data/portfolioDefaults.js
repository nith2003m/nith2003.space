export const defaultProjects = [
  {
    id: 101,
    Title: "In Silico Molecular Docking & Interaction Analysis",
    Description: "Investigating Streptomyces-derived bioactive compounds against key virulence proteins of Fusarium verticillioides through molecular docking and interaction analysis.",
    Img: `${import.meta.env.BASE_URL}project-docking.svg`,
    Link: "https://doi.org/10.1016/j.bcab.2026.104122",
    Github: "https://github.com/nith2003m",
    Features: ["Molecular docking", "Protein interaction analysis", "Pharmacophore modeling"],
    TechStack: ["Bioinformatics", "Molecular docking", "Data analysis"],
  },
  {
    id: 102,
    Title: "Structural & Functional Genomics of Pantoea ananatis",
    Description: "Whole-genome and comparative genomic characterization, including annotation, interpretation, and computational analysis workflows.",
    Img: `${import.meta.env.BASE_URL}project-genomics.svg`,
    Link: "",
    Github: "https://github.com/nith2003m",
    Features: ["Whole-genome analysis", "Genome annotation", "Comparative genomics"],
    TechStack: ["WGS", "Galaxy", "Nextflow", "Phylogenetics"],
  },
  {
    id: 103,
    Title: "LINC01583 Expression Analysis in Oral Squamous Cell Carcinoma",
    Description: "Gene-expression and biological data analysis in cancer research, with statistical interpretation and scientific reporting.",
    Img: `${import.meta.env.BASE_URL}project-expression.svg`,
    Link: "",
    Github: "https://github.com/nith2003m",
    Features: ["Gene-expression analysis", "Biological data interpretation", "Research reporting"],
    TechStack: ["Data analysis", "Cancer biology", "Scientific writing"],
  },
];

export const defaultCertificates = [
  { id: 201, Title: "The Data Scientist’s Toolbox", Issuer: "Johns Hopkins University · Coursera" },
  { id: 202, Title: "Big Data Specialization", Issuer: "University of California, San Diego · Coursera" },
  { id: 203, Title: "Big Data Integration and Processing", Issuer: "University of California, San Diego · Coursera" },
  { id: 204, Title: "Advanced Learning Algorithms", Issuer: "DeepLearning.AI & Stanford Online · Coursera" },
  { id: 205, Title: "Writing in the Sciences", Issuer: "Stanford University · Coursera" },
  { id: 206, Title: "Google AI Essentials", Issuer: "Google · Coursera" },
];

export const defaultTechStacks = [
  { name: "HTML", logo_url: "/html.svg", order_index: 1 },
  { name: "CSS", logo_url: "/css.svg", order_index: 2 },
  { name: "JavaScript", logo_url: "/javascript.svg", order_index: 3 },
  { name: "Tailwind CSS", logo_url: "/tailwind.svg", order_index: 4 },
  { name: "ReactJS", logo_url: "/reactjs.svg", order_index: 5 },
  { name: "Vite", logo_url: "/vite.svg", order_index: 6 },
  { name: "Node JS", logo_url: "/nodejs.svg", order_index: 7 },
  { name: "Bootstrap", logo_url: "/bootstrap.svg", order_index: 8 },
  { name: "Firebase", logo_url: "/firebase.svg", order_index: 9 },
  { name: "Material UI", logo_url: "/MUI.svg", order_index: 10 },
  { name: "Vercel", logo_url: "/vercel.svg", order_index: 11 },
  { name: "SweetAlert2", logo_url: "/SweetAlert.svg", order_index: 12 },
];
