import type { Product } from "./types";

export const productsData: Product[] = [
  {
    slug: "air-gases",
    title: "Air Gases",
    banner: {
      titleOne: "Air Gas",
      titleTwo: "Manufacturer and Supplier",
      image: "/assets/images/product-details/banner.jpg",
      imageAlt: "Gulf Cryo logo on the side of a storage tank",
      links: [
        { label: "Nitrogen", href: "#" },
        { label: "Oxygen", href: "#" },
        { label: "Argon", href: "#" },
        { label: "+ More Gases", href: "/products" },
      ],
    },
  },
];

export const getProduct = (slug: string) => productsData.find((p) => p.slug === slug);
