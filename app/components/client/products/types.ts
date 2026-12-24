export type IntroStat = {
  value: number;
  suffix: string;
  label: string;
};

export type IntroData = {
  titleOne: string;
  titleTwo: string;
  description: string;
  image: string;
  imageAlt: string;
  stats: IntroStat[];
};
