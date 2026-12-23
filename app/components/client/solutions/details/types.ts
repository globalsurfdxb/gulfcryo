export type SolutionExpertise = {
  titleOne: string;
  titleTwo: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type Solution = {
  slug: string;
  title: string;
  expertise: SolutionExpertise;
};
