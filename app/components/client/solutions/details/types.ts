export type SolutionExpertise = {
  titleOne: string;
  titleTwo: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type Product = {
  symbol: string;
  title: string;
  description: string;
  image: string;
  href: string;
};

export type SolutionProducts = {
  titleOne: string;
  titleTwo: string;
  description: string;
  items: Product[];
};

export type Application = {
  title: string;
  gases: string[];
  description: string;
  benefits: string[];
  supplyMode: string;
  image: string;
};

export type SolutionApplications = {
  titleOne: string;
  titleTwo: string;
  benefitsLabel: string;
  supplyModeLabel: string;
  bullet: string;
  cta: { label: string; href: string };
  items: Application[];
};

export type Solution = {
  slug: string;
  title: string;
  expertise: SolutionExpertise;
  products: SolutionProducts;
  applications: SolutionApplications;
};
