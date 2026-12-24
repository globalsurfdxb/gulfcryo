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
