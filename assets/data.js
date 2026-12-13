/* =====================================================================
   SITE DATA — this is the ONLY file you need to edit for routine updates.
   Every page (Home, Publications, Talks, News, statistics, BibTeX,
   collaboration network) is built automatically from the lists below.

   Rules:  • keep each item inside { ... }   • put a comma after every item
           • text goes inside "double quotes"
   ===================================================================== */

const site = {
  name: "Moin Uddin",
  title: "Dr. Moin Uddin",
  lastUpdated: "December 2026",          // shown in the footer
  goatcounter: ""                        // optional: your GoatCounter code, e.g. "moinuddin"
};

const currentPosition = {
  title: "Postdoctoral Fellow",
  center: "Interdisciplinary Research Center for Smart Mobility and Logistics",
  institution: "King Fahd University of Petroleum & Minerals",
  shortInstitution: "KFUPM",
  location: "Dhahran, Saudi Arabia",
  startYear: "2025",
  url: "https://www.kfupm.edu.sa/"
};

/* Profile links (shown as icons in the hero and contact sections). */
const profiles = [
  { name: "Google Scholar", icon: "scholar",      url: "https://scholar.google.com/citations?user=GIhlsMgAAAAJ" },
  { name: "ORCID",          icon: "orcid",        url: "https://orcid.org/0009-0005-5530-0240" },
  { name: "Scopus",         icon: "scopus",       url: "https://www.scopus.com/authid/detail.uri?authorId=57891499400" },
  { name: "ResearchGate",   icon: "researchgate", url: "https://www.researchgate.net/profile/Moin-Uddin-14" },
  { name: "GitHub",         icon: "github",       url: "https://github.com/moinamu" }
];

const emails = ["moin.uddin@kfupm.edu.sa", "umoin2723@gmail.com"];

/* PUBLICATIONS — newest first.
   topics: any of "riemannian", "variational", "complexity", "splitting", "newton"
   Leave a field as "" if it does not apply. */
const publications = [
  { year: "2026", title: "Iteration complexity and asymptotic analysis of gradient-type methods with non-monotone line search on Riemannian manifolds",
    authors: ["Q. H. Ansari", "O. P. Ferreira", "Moin Uddin", "M. Alshahrani"],
    journal: "Journal of Scientific Computing", volume: "109", number: "35", pages: "1–36",
    doi: "10.1007/s10915-026-03456-9", topics: ["riemannian", "complexity"] },
  { year: "2026", title: "Projection and contraction methods with double inertial steps for variational inclusion problems on Hilbert spaces",
    authors: ["Moin Uddin", "M. Alshahrani", "Q. H. Ansari"],
    journal: "Journal of Computational and Applied Mathematics", volume: "491", article: "117993",
    doi: "10.1016/j.cam.2026.117993", arxiv: "2607.25203", topics: ["variational", "splitting"] },
  { year: "2024", title: "Convergence analysis of incremental quasi-subgradient method on Riemannian manifolds with lower bounded curvature",
    authors: ["Q. H. Ansari", "Moin Uddin"],
    journal: "Optimization", doi: "10.1080/02331934.2024.2414782", topics: ["riemannian"] },
  { year: "2024", title: "Modified proximal point algorithms for variational inclusion problems on Hadamard manifolds",
    authors: ["Q. H. Ansari", "Moin Uddin"],
    journal: "Soft Computing", volume: "28", pages: "6595–6606",
    doi: "10.1007/s00500-023-09562-2", topics: ["riemannian", "variational"] },
  { year: "2024", title: "Convergence of the Gauss–Newton method for convex composite optimization problems under majorant condition on Riemannian manifolds",
    authors: ["Q. H. Ansari", "Moin Uddin", "J.-C. Yao"],
    journal: "Journal of Complexity", volume: "80", article: "101788",
    doi: "10.1016/j.jco.2023.101788", topics: ["riemannian", "newton"] },
  { year: "2023", title: "Iterative algorithms for pseudomonotone variational inequalities and fixed point problems on Hadamard manifolds",
    authors: ["Q. H. Ansari", "Moin Uddin", "J.-C. Yao"],
    journal: "Journal of Nonlinear and Convex Analysis", volume: "24", number: "5", pages: "1043–1063",
    url: "https://www.researchgate.net/publication/373075888_Iterative_algorithms_for_pseudomonotone_variational_inequalities_and_fixed_point_problems_on_Hadamard_manifolds",
    topics: ["riemannian", "variational"] },
  { year: "2023", title: "Regularization methods for hierarchical variational inequality problems on Hadamard manifolds",
    authors: ["Q. H. Ansari", "Feeroz Babu", "Moin Uddin"],
    journal: "Arabian Journal of Mathematics", volume: "12", pages: "309–330",
    doi: "10.1007/s40065-022-00395-9", topics: ["riemannian", "variational"] }
];

const underReview = [
  { year: "2025", title: "Logarithmic barrier method on Riemannian manifolds",
    authors: ["Q. H. Ansari", "G. C. Bento", "O. P. Ferreira", "Moin Uddin", "J.-C. Yao"],
    journal: "Set-Valued and Variational Analysis", status: "Under review", topics: ["riemannian"] }
];

/* Co-authors: affiliation and country are used by the collaboration map. */
const coauthors = {
  "Q. H. Ansari":   { full: "Qamrul Hasan Ansari", affiliation: "Aligarh Muslim University", country: "India", note: "Ph.D. supervisor" },
  "O. P. Ferreira": { full: "Orizon P. Ferreira", affiliation: "Federal University of Goiás", country: "Brazil", url: "https://orizonpereiraferreira.github.io/" },
  "M. Alshahrani":  { full: "Mohammed Alshahrani", affiliation: "King Fahd University of Petroleum & Minerals", country: "Saudi Arabia" },
  "J.-C. Yao":      { full: "Jen-Chih Yao", affiliation: "China Medical University", country: "Taiwan" },
  "G. C. Bento":    { full: "Glaydston C. Bento", affiliation: "Federal University of Goiás", country: "Brazil" },
  "Feeroz Babu":    { full: "Feeroz Babu", affiliation: "", country: "India" }
};

/* Talks, conferences and workshops — newest first. type: "talk" | "workshop" | "visit" */
const talks = [
  { date: "23–25 Jan 2024", year: "2024", type: "talk",
    title: "Gauss–Newton method for convex composite optimization problems on Riemannian manifolds",
    event: "International Halich Congress on Multidisciplinary Scientific Research VII", place: "Istanbul, Türkiye (online)" },
  { date: "30 Mar – 5 Apr 2024", year: "2024", type: "workshop",
    title: "International Workshop on Technical Writing Using LaTeX",
    event: "School of Electronics Engineering, VIT-AP University", place: "Amaravati, India" },
  { date: "23–25 Sep 2023", year: "2023", type: "talk",
    title: "Incremental quasi-subgradient method on Riemannian manifolds with lower bounded curvature",
    event: "International Conference on Variational Analysis and Optimization with Applications (ICVAOA)", place: "Aligarh Muslim University, India" },
  { date: "12 Oct – 11 Nov 2022", year: "2022", type: "visit",
    title: "Research visit",
    event: "Research Center for Interneural Computing, China Medical University Hospital, and Department of Applied Mathematics, National Sun Yat-sen University", place: "Taichung & Kaohsiung, Taiwan" },
  { date: "1–3 Jul 2022", year: "2022", type: "talk",
    title: "Iterative methods for hierarchical variational inequality problems on Hadamard manifolds",
    event: "International Conference on Dynamical Systems, Control and their Applications (ICDSCA)", place: "IIT Roorkee, India" },
  { date: "2–4 Feb 2020", year: "2020", type: "workshop",
    title: "Indo-French Seminar on Optimization, Variational Analysis and Applications",
    event: "Department of Mathematics, Banaras Hindu University", place: "Varanasi, India" }
];

/* Journals you review for. */
const service = [
  { role: "Reviewer", journal: "Journal of Optimization Theory and Applications", since: "2024" },
  { role: "Reviewer", journal: "Optimization", since: "2023" }
];

/* Career timeline (Home and Education pages). */
const positions = [
  { years: "2025 – present", role: "Postdoctoral Fellow", place: "IRC for Smart Mobility & Logistics, KFUPM, Saudi Arabia" },
  { years: "2024 – 2025",    role: "Assistant Professor", place: "School of Natural & Applied Sciences, Glocal University, India" },
  { years: "2022",           role: "Research Visitor",    place: "China Medical University Hospital & National Sun Yat-sen University, Taiwan" },
  { years: "2019 – 2024",    role: "Ph.D. researcher",    place: "Department of Mathematics, Aligarh Muslim University, India" }
];

/* Extra news items. Publications from the last 12 months and the current position are added automatically. */
const news = [
];
