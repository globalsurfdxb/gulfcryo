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

export type GasItem = {
  label: string;
  icon: string;
  image: string;
  href: string;
};

export type GasesData = {
  titleOne: string;
  titleTwo: string;
  description: string;
  items: GasItem[];
};
