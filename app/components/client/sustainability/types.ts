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

export type ImpactItem = {
  label: string;
  icon: string;
  value: string;
  unit: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type ImpactData = {
  titleOne: string;
  titleTwo: string;
  background: string;
  items: ImpactItem[];
};

export type ComplianceItem = {
  title: string;
  description: string;
  icon?: string;
};

export type ComplianceData = {
  titleOne: string;
  titleTwo: string;
  items: ComplianceItem[];
};
