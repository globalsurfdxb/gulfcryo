import type { Solution } from "./types";

export const solutionsData: Solution[] = [
  {
    slug: "food-and-beverage",
    title: "Food & Beverage",
    expertise: {
      titleOne: "Gulf Cryo",
      titleTwo: "Expertise in F&B",
      description:
        "Gulf Cryo brings decades of experience and innovation to the Food & Beverage industry, delivering high-purity gases and advanced application solutions that enhance product quality, safety, and shelf life. From modified atmosphere packaging and cryogenic freezing to beverage carbonation and hygienic processing, Gulf Cryo supports every stage of the food production and distribution process. With a strong commitment to regulatory compliance and customized service, Gulf Cryo is a trusted partner for F&B manufacturers across the region.",
      image: "/assets/images/solutions/f-and-b.jpg",
      imageAlt: "Chef plating a dish in a commercial kitchen",
    },
    products: {
      titleOne: "Our",
      titleTwo: "Products",
      description: "Gulf Cryo provides high-purity gases like CO₂, N₂, and O₂ in cylinders, cryogenic tanks, and custom mixes. Our solutions serve diverse industries with a focus on quality, safety, and reliability.",
      items: [
        {
          symbol: "CO<sub>2</sub>",
          title: "Carbon Dioxide",
          description: "Carbon dioxide carbonates beverages and extends shelf life through modified atmosphere packaging and fast, even chilling.",
          image: "/assets/images/solutions/products/1.jpg",
          href: "#",
        },
        {
          symbol: "O<sub>2</sub>",
          title: "Oxygen",
          description: "Oxygen keeps fresh meat its natural colour in modified atmosphere packs and supports aerobic water treatment.",
          image: "/assets/images/solutions/products/2.jpg",
          href: "#",
        },
        {
          symbol: "N<sub>2</sub>",
          title: "Nitrogen",
          description: "Nitrogen preserves food and enhances beverage flavor, texture, and shelf life, offering freshness, stability.",
          image: "/assets/images/solutions/products/3.jpg",
          href: "#",
        },
        {
          symbol: "<sub>Solid</sub><br/>N<sub>2</sub>",
          title: "Dry Ice",
          description: "Dry ice keeps chilled and frozen goods cold in transit and cleans processing equipment without water or chemicals.",
          image: "/assets/images/solutions/products/4.jpg",
          href: "#",
        },
      ],
    },
  },
];

export const getSolution = (slug: string) => solutionsData.find((s) => s.slug === slug);
