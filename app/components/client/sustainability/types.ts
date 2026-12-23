export type HeroData = {
  titleOne: string;
  titleTwo: string;
  image: string;
  imageAlt: string;
};

export type VisionData = {
  titleOne: string;
  titleTwo: string;
  description: string;
  quote: string;
  image: string;
  imageAlt: string;
  mask: string;
};

export type FocusArea = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type FocusAreasData = {
  titleOne: string;
  titleTwo: string;
  items: FocusArea[];
};
