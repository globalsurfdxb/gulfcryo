import type { StatCard } from "@/app/components/common/StatCards";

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

export type PlantItem = {
  title: string;
  region: string;
  tabRegion: string;
  description: string;
  image: string;
};

export type PlantsData = {
  titleOne: string;
  titleTwo: string;
  description: string;
  tabsLabel: string;
  defaultIndex?: number;
  items: PlantItem[];
};

export type StatsData = {
  stats: StatCard[];
};

export type NetworkImage = {
  src: string;
  alt: string;
};

export type NetworkData = {
  titleOne: string;
  titleTwo: string;
  description: string;
  intro: string;
  images: NetworkImage[];
};

export type QuoteData = {
  quote: string;
};
