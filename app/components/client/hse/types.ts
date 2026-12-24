export type HeroData = {
  titleOne: string;
  image: string;
  imageAlt: string;
};

export type CareItem = {
  title: string;
  description: string;
  icon: string;
};

export type CareData = {
  titleOne: string;
  titleTwo: string;
  description: string;
  items: CareItem[];
};

export type CommitmentData = {
  quote: string;
};
