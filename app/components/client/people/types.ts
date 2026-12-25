export type CoreValuesData = {
  titleOne: string;
  titleTwo: string;
  description: string;
  image: string;
};

export type TogetherImage = {
  src: string;
  alt: string;
};

export type TogetherStat = {
  value: number;
  suffix: string;
  label: string;
};

export type TogetherData = {
  titleOne: string;
  titleTwo: string;
  intro: string;
  description: string;
  images: TogetherImage[];
  stats: TogetherStat[];
};

export type StoryItem = {
  name: string;
  role: string;
  quote: string;
  image: string;
  shade?: [number, number];
};

export type StoriesData = {
  titleOne: string;
  titleTwo: string;
  description: string;
  background: string;
  items: StoryItem[];
};

export type FamilyImage = {
  src: string;
  alt: string;
};

export type FamilyData = {
  titleOne: string;
  titleTwo: string;
  description: string;
  videoLabel: string;
  video: string;
  images: FamilyImage[];
};
