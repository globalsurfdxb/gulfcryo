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
  },
];

export const getSolution = (slug: string) => solutionsData.find((s) => s.slug === slug);
