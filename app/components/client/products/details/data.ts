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
    applications: {
      title: "Applications",
      items: [
        {
          title: "Healthcare & Medical",
          description: "Oxygen and medical air support breathing, anesthesia, and life-support, ensuring safe patient care.",
          icon: "/assets/images/product-details/applications/icons/healthcare.svg",
          image: "/assets/images/product-details/applications/1.jpg",
        },
        {
          title: "Food & Beverage",
          description: "CO₂ and nitrogen safely preserve freshness and quality in food and beverages.",
          icon: "/assets/images/product-details/applications/icons/food-beverage.svg",
          image: "/assets/images/product-details/applications/2.jpg",
        },
        {
          title: "Electronics & Manufacturing",
          description: "High-purity gases ensure precision and reliability in electronics and manufacturing.",
          icon: "/assets/images/product-details/applications/icons/electronics.svg",
          image: "/assets/images/product-details/applications/3.jpg",
        },
        {
          title: "Oil & Gas",
          description: "Air and oxygen efficiently support combustion and refining in the oil and gas industry.",
          icon: "/assets/images/product-details/applications/icons/oil-gas.svg",
          image: "/assets/images/product-details/applications/4.jpg",
        },
        {
          title: "Metal & Steel Processing",
          description: "Oxygen and nitrogen efficiently support cutting, welding, and refining in steel processing.",
          icon: "/assets/images/product-details/applications/icons/metal-steel.svg",
          image: "/assets/images/product-details/applications/5.jpg",
        },
        {
          title: "Chemical & Pharmaceutical",
          description: "High-purity gases support synthesis, analysis, and production in chemical and pharmaceutical processes.",
          icon: "/assets/images/product-details/applications/icons/chemical.svg",
          image: "/assets/images/product-details/applications/6.jpg",
        },
        {
          title: "Research & Laboratories",
          description: "Specialty gases support testing, analysis, and innovation in research and laboratories.",
          icon: "/assets/images/product-details/applications/icons/research.svg",
          image: "/assets/images/product-details/applications/7.jpg",
        },
      ],
    },
    whyChoose: {
      titleOne: "Why Choose",
      titleTwo: "Gulf Cryo",
      description: "Partner with the region's most trusted industrial gas supplier for reliability, quality, and service excellence",
      items: [
        {
          title: "Regional Leader",
          icon: "/assets/images/product-details/why-choose/1.svg",
          image: "/assets/images/product-details/why-choose/highlights/1.jpg",
          imageAlt: "Two engineers in hard hats reviewing a tablet on a factory floor",
        },
        {
          title: "Reliable Supply Chain",
          icon: "/assets/images/product-details/why-choose/2.svg",
          image: "/assets/images/product-details/why-choose/highlights/2.jpg",
          imageAlt: "Gas tanker truck on an open highway under a blue sky",
        },
        {
          title: "Sustainability Focus",
          icon: "/assets/images/product-details/why-choose/3.svg",
          image: "/assets/images/product-details/why-choose/highlights/3.jpg",
          imageAlt: "Field of solar mirrors arranged in curved rows across dry terrain",
        },
        {
          title: "Technical Support",
          icon: "/assets/images/product-details/why-choose/4.svg",
          image: "/assets/images/product-details/why-choose/highlights/4.jpg",
          imageAlt: "Technician in a hard hat and face shield testing an electrical control panel",
        },
      ],
    },
    downloads: {
      title: "Downloads",
      description: "Access datasheets, SDS, and brochures.",
      items: [
        { title: "Download Brochure", meta: "PDF 1.2MB", href: "#" },
        { title: "Safety Data Sheet (SDS)", meta: "PDF 2.2MB", href: "#" },
        { title: "Product Brochure", meta: "PDF 3.2MB", href: "#" },
      ],
    },
  },
];

export const getProduct = (slug: string) => productsData.find((p) => p.slug === slug);
