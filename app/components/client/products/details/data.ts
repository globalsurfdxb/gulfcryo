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
    overview: {
      titleOne: "What Are",
      titleTwo: "Air Gases?",
      content:
        "<p>Industrial air gases, including nitrogen, oxygen, and argon, are essential components in numerous industrial processes. These gases are extracted from the atmosphere through air separation techniques and play critical roles in various applications, from manufacturing and welding to food processing and healthcare. Their unique properties, such as inertness, reactivity, and cryogenic capabilities, make them indispensable for enhancing efficiency, safety, and quality across diverse sectors.</p><p>Gulf Cryo offers a wide range of industrial air gases with varying grades and purity levels to meet specific industry requirements, ensuring optimal performance and compliance with standards. Detailed specifications are provided for each grade, enabling customers to select the most suitable gas for their applications. To accommodate diverse needs, we also offer flexible packaging and delivery options, with products available in cylinders, dewars, and bulk tanks. Backed by an extensive distribution network, Gulf Cryo guarantees safe, reliable, and timely supply solutions for businesses of all sizes.</p>",
    },
    specifications: {
      titleOne: "Product",
      titleTwo: "Specifications",
      description:
        "Gulf Cryo provides industrial gases in a variety of grades and purity levels to match specific industry applications, supported by detailed specifications for assured performance and compliance. To meet diverse customer needs, we offer flexible packaging and delivery options including cylinders, dewars, bulk tanks, and pipeline supply, ensuring safe, reliable, and timely distribution.",
      image: "/assets/images/product-details/specifications/1.jpg",
      imageAlt: "Gulf Cryo air separation column and storage tanks under a blue sky",
      cta: { label: "Download Brochure", href: "#" },
    },
  },
];

export const getProduct = (slug: string) => productsData.find((p) => p.slug === slug);
