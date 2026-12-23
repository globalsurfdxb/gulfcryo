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

export type Solution = {
  slug: string;
  title: string;
  expertise: SolutionExpertise;
  products: SolutionProducts;
};
