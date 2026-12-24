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

export type PolicyDocument = {
  label: string;
  lang: "en" | "ar";
  href: string;
};

export type PolicyItem = {
  title: string;
  description: string;
  documents: PolicyDocument[];
};

export type PoliciesData = {
  listTitle: string;
  titleOne: string;
  titleTwo: string;
  paragraphs: string[];
  items: PolicyItem[];
};

export type QualityItem = {
  title: string;
  description: string;
  icon: string;
  image: string;
};

export type QualityData = {
  titleOne: string;
  titleTwo: string;
  description: string;
  items: QualityItem[];
};

export type CertificationItem = {
  title: string;
  description: string;
  logo: string;
  logoAlt: string;
};

export type CertificationsData = {
  title: string;
  description: string;
  items: CertificationItem[];
};
