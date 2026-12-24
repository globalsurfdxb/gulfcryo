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

export type Product = {
  slug: string;
  title: string;
  banner: BannerData;
};
