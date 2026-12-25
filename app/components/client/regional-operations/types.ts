export type HeroData = {
  titleOne: string;
  image: string;
  imageAlt: string;
};

export type IntroData = {
  titleOne: string;
  titleTwo: string;
  description: string;
  button: { label: string; href: string };
};

export type PresenceStat = {
  value: number;
  suffix?: string;
  label: string;
};

export type PresenceData = {
  titleOne: string;
  titleTwo: string;
  description: string;
  map: string;
  stats: PresenceStat[];
};
