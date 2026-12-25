export type BannerLink = {
  label: string;
  href: string;
};

export type BannerData = {
  titleOne: string;
  titleTwo: string;
  image: string;
  imageAlt: string;
  links: BannerLink[];
};

export type OverviewData = {
  titleOne: string;
  titleTwo: string;
  content: string;
};

export type SpecificationsData = {
  titleOne: string;
  titleTwo: string;
  description: string;
  image: string;
  imageAlt: string;
  cta: { label: string; href: string };
};

export type ApplicationItem = {
  title: string;
  description: string;
  icon: string;
  image: string;
};

export type ApplicationsData = {
  title: string;
  items: ApplicationItem[];
};

export type WhyChooseItem = {
  title: string;
  icon: string;
  image: string;
  imageAlt: string;
};

export type WhyChooseData = {
  titleOne: string;
  titleTwo: string;
  description: string;
  items: WhyChooseItem[];
};

export type DownloadItem = {
  title: string;
  meta: string;
  href: string;
};

export type DownloadsData = {
  title: string;
  description: string;
  items: DownloadItem[];
};

export type Product = {
  slug: string;
  title: string;
  banner: BannerData;
  overview: OverviewData;
  specifications: SpecificationsData;
  applications: ApplicationsData;
  whyChoose: WhyChooseData;
  downloads: DownloadsData;
};
