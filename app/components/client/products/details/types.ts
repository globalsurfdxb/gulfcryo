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

export type Product = {
  slug: string;
  title: string;
  banner: BannerData;
  overview: OverviewData;
};
