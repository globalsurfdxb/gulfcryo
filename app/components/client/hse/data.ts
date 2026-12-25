import type { CareData, CommitmentData, HeroData, PoliciesData, PolicyDocument, QualityData, CertificationsData, ReportChange, ReportsData, ExcellenceData } from "./types";

export const heroData: HeroData = {
  titleOne: "SHEQ – Safety, Health, Environment & Quality",
  image: "/assets/images/hse/banner.jpg",
  imageAlt: "Engineers in hard hats reviewing a laptop on a manufacturing floor",
};

export const careData: CareData = {
  titleOne: "Responsible",
  titleTwo: "Care",
  description:
    "Gulf Cryo L.L.C. is committed to a safe and healthy environment for all in our operations. We uphold the highest standards of health and safety across the gas industry.",
  items: [
    {
      title: "Sustainability",
      description: "Driving resource efficiency and reducing environmental impact for a safer, better future.",
      icon: "/assets/images/hse/care/icons/1.svg",
    },
    {
      title: "Community Responsibility",
      description: "Fostering community ties, supporting capacity, and creating impact through responsible actions.",
      icon: "/assets/images/hse/care/icons/2.svg",
    },
    {
      title: "Transparency",
      description: "Building trust through openness, clear communication, and accountable actions.",
      icon: "/assets/images/hse/care/icons/3.svg",
    },
    {
      title: "Continuous Improvement",
      description: "Advancing efficiency, enhancing capacity, and driving progress through innovation.",
      icon: "/assets/images/hse/care/icons/4.svg",
    },
  ],
};

export const commitmentData: CommitmentData = {
  quote: "We are one of the first in the region to commit to Responsible Care, ensuring our operations exceed international benchmarks.",
};

const documents = (): PolicyDocument[] => [
  { label: "EN", lang: "en", href: "#" },
  { label: "العربية", lang: "ar", href: "#" },
];

export const policiesData: PoliciesData = {
  listTitle: "HSE Policies",
  titleOne: "Health, Safety &",
  titleTwo: "Environment (HSE)",
  paragraphs: [
    "At Gulf Cryo L.L.C., we are committed to providing a safe and healthy work environment for all our employees, contractors, visitors, and other stakeholders. As part of this commitment, we have developed this Health and Safety policy to guide our operations within the gas industry.",
    "We implement risk-based controls, behavior-based safety, and emergency preparedness across operations.",
  ],
  items: [
    {
      title: "Safety Policy",
      description: "Commitment to eliminating harm through risk controls and safe systems of work.",
      documents: documents(),
    },
    {
      title: "Health & Wellbeing Policy",
      description: "Protecting the physical and mental wellbeing of our people through prevention and support.",
      documents: documents(),
    },
    {
      title: "Environmental Policy",
      description: "Reducing emissions, waste, and resource use across every site we operate.",
      documents: documents(),
    },
    {
      title: "Quality Policy (HSE Integration)",
      description: "Delivering consistent product quality with safety and environmental care built in.",
      documents: documents(),
    },
    {
      title: "Sustainability & Climate Policy",
      description: "Advancing low-carbon operations and long-term resilience across the business.",
      documents: documents(),
    },
    {
      title: "Stakeholder Safety Policy",
      description: "Extending our safety standards to contractors, visitors, customers, and communities.",
      documents: documents(),
    },
  ],
};

export const qualityData: QualityData = {
  titleOne: "Quality",
  titleTwo: "Assurance",
  description: "At Gulf Cryo, Quality Assurance ensures consistent, safe, and reliable products through strict standards and continuous improvement.",
  items: [
    {
      title: "Safety & Compliance",
      description: "Gulf Cryo ensuring compliant operations.",
      icon: "/assets/images/hse/quality/icons/1.svg",
      image: "/assets/images/hse/quality/1.jpg",
    },
    {
      title: "Process Control",
      description: "Guaranteeing safe, consistent, reliable products.",
      icon: "/assets/images/hse/quality/icons/2.svg",
      image: "/assets/images/hse/quality/2.jpg",
    },
    {
      title: "Calibration & Testing",
      description: "Calibration and testing ensure accuracy.",
      icon: "/assets/images/hse/quality/icons/3.svg",
      image: "/assets/images/hse/quality/3.jpg",
    },
    {
      title: "Training & Competency",
      description: "Training and competency ensure skills and safety.",
      icon: "/assets/images/hse/quality/icons/4.svg",
      image: "/assets/images/hse/quality/4.jpg",
    },
  ],
};

export const certificationsData: CertificationsData = {
  title: "Certifications",
  description: "Our certifications demonstrate commitment to global standards, ensuring quality, safety, and trust.",
  items: [
    {
      title: "ISO 14001:2015",
      description: "Environmental Management",
      logo: "/assets/images/hse/certifications/1.svg",
      logoAlt: "ISO 14001 certification mark",
    },
    {
      title: "ISO 9001:2015",
      description: "Quality Management",
      logo: "/assets/images/hse/certifications/1.svg",
      logoAlt: "ISO 9001 certification mark",
    },
    {
      title: "ISO 45001:2018",
      description: "Occupational Health & Safety",
      logo: "/assets/images/hse/certifications/1.svg",
      logoAlt: "ISO 45001 certification mark",
    },
    {
      title: "ISO 9001:2015",
      description: "Quality Management",
      logo: "/assets/images/hse/certifications/1.svg",
      logoAlt: "ISO 9001 certification mark",
    },
  ],
};

const up = (value: string, improved = true): ReportChange => ({ value, trend: "up", improved });
const down = (value: string, improved = true): ReportChange => ({ value, trend: "down", improved });

export const reportsData: ReportsData = {
  titleOne: "Sustainability",
  titleTwo: "& SHEQ Reports",
  panelTitle: "Reports & Performance Data",
  panelDescription: "Download reports and explore year-by-year performance highlights.",
  download: { label: "Download Reports", href: "#" },
  metricLabel: "Metric",
  columns: ["24 vs 23", "24 vs 22"],
  metrics: [
    { label: "Safe Manhours in Million", changes: [up("81%"), up("119%")] },
    { label: "Safe Km (High Severity) Million", changes: [up("79%"), up("119%")] },
    { label: "LTIR (Lost Time Injury Rate)", changes: [down("-45%"), down("-54%")] },
    { label: "SVIR (High Severity Vehicle Incident Rate)", changes: [down("-44%"), down("-54%")] },
    { label: "RVIR (Rollover Vehicle Incident Rate)", changes: [down("-70%"), down("-77%")] },
    { label: "High Severity non driving Incident Rate", changes: [up("66%"), up("83%")] },
    { label: "High Severity Operation & Others Incident Rate", changes: [up("-25%", false), up("100%")] },
    { label: "Manhours in Million", changes: [up("21%"), up("46%")] },
    { label: "Km in Million", changes: [up("34%"), up("464%")] },
  ],
  legend: { improvement: "Improvement", regression: "Regression" },
};

export const excellenceData: ExcellenceData = {
  titleOne: "Excellence in",
  titleTwo: "QHSE",
  items: [
    {
      title: "Visible Leadership",
      description: "9 Monthly Safety KPIs Every Leader Must Drive to Demonstrate Accountability and a True Commitment to Safety Excellence",
      icon: "/assets/images/hse/excellence/1.svg",
    },
    {
      title: "Safety Campaigns",
      description: "Continuous safety engagement through toolbox talks, workshops, and year-round campaigns — led by one major annual safety campaign.",
      icon: "/assets/images/hse/excellence/2.svg",
    },
    {
      title: "Safety Moments",
      description: "Every meeting with more than five participants opens with a Safety Moment — a habit that keeps safety front of mind.",
      icon: "/assets/images/hse/excellence/3.svg",
    },
  ],
};
