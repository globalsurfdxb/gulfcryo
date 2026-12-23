import type { ComplianceData, FocusAreasData, HeroData, ImpactData, VisionData } from "./types";

export const heroData: HeroData = {
  titleOne: "Sustainable",
  titleTwo: "Innovation for a Greener Tomorrow",
  image: "/assets/images/sustainability/sustainable.jpg",
  imageAlt: "Aerial view of a river winding through a green forest",
};

export const visionData: VisionData = {
  titleOne: "Our Sustainability",
  titleTwo: "Vision",
  description:
    "We envision a future where sustainable practices are not just a choice, but a necessity. Our commitment to environmental stewardship drives every decision we make, from product development to operational efficiency. We believe in creating lasting positive impact through innovative solutions that protect our planet for future generations.",
  quote: "/assets/icons/quote.svg",
  image: "/assets/images/sustainability/bg.jpg",
  imageAlt: "Aerial view of a river winding through forest",
  mask: "/assets/images/sustainability/logo-mark.svg",
};

export const focusAreasData: FocusAreasData = {
  titleOne: "Key",
  titleTwo: "Focus Areas",
  items: [
    {
      title: "Carbon Reduction",
      description: "Implementing innovative solutions to minimize our carbon footprint and achieve net-zero emissions.",
      image: "/assets/images/sustainability/focus-area/1.jpg",
      imageAlt: "Forest with trees forming the letters CO2",
    },
    {
      title: "Energy Efficiency",
      description: "Optimising production and distribution to use less energy and draw more of it from renewable sources.",
      image: "/assets/images/sustainability/focus-area/2.jpg",
      imageAlt: "Solar panels on a green field",
    },
    {
      title: "Green Hydrogen & Circular Economy",
      description: "Investing in green hydrogen and recovering by-product gases so resources stay in use for longer.",
      image: "/assets/images/sustainability/focus-area/3.jpg",
      imageAlt: "Wind turbines beside an industrial plant",
    },
    {
      title: "Water Management",
      description: "Reducing water consumption across our plants through recycling, monitoring and efficient cooling.",
      image: "/assets/images/sustainability/focus-area/4.jpg",
      imageAlt: "A water droplet falling into still water",
    },
    {
      title: "Waste Reduction & Recycling",
      description: "Cutting waste at source and recycling cylinders, packaging and materials wherever possible.",
      image: "/assets/images/sustainability/focus-area/5.jpg",
      imageAlt: "Blue recycling bin with the recycling symbol",
    },
  ],
};

export const impactData: ImpactData = {
  titleOne: "Our",
  titleTwo: "Impact",
  background: "/assets/images/sustainability/impact/bg.jpg",
  items: [
    {
      label: "Carbon Reduction",
      icon: "/assets/images/sustainability/impact/icons/1.svg",
      value: "50K",
      unit: "Tons CO₂ Saved",
      description: "50,000 tons of CO₂ saved marks a major step in reducing our carbon footprint and protecting the planet through sustainable practices and green innovation.",
      image: "/assets/images/sustainability/impact/1.jpg",
      imageAlt: "Green forest beside a factory chimney behind torn paper",
    },
    {
      label: "Emissions Reduced",
      icon: "/assets/images/sustainability/impact/icons/2.svg",
      value: "35%",
      unit: "Lower Emissions",
      description: "Cleaner production, efficient logistics and on-site generation have cut emissions across our operations by more than a third.",
      image: "/assets/images/sustainability/impact/2.jpg",
      imageAlt: "Industrial chimneys against a clear blue sky",
    },
    {
      label: "Water Conserved",
      icon: "/assets/images/sustainability/impact/icons/3.svg",
      value: "2M",
      unit: "Litres Saved Every Year",
      description: "Closed-loop cooling and water recycling at our plants save millions of litres every year, protecting a vital resource in the region.",
      image: "/assets/images/sustainability/impact/3.jpg",
      imageAlt: "Water drops falling onto open hands",
    },
  ],
};

export const complianceData: ComplianceData = {
  titleOne: "Compliance &",
  titleTwo: "Sustainability",
  items: [
    {
      title: "UN SDG Alignment",
      icon: "/assets/images/sustainability/compliance/1.jpg",
      description: "We align with the UN Sustainable Development Goals to drive responsible environmental, social, and economic growth.",
    },
    {
      title: "Corporate Social Responsibility (CSR)",
      icon: "/assets/images/sustainability/compliance/2.jpg",
      description: "Our CSR initiatives focus on community development, education, and environmental protection, fostering long-term positive impact.",
    },
    {
      title: "Sustainable Economic Growth",
      icon: "/assets/images/sustainability/compliance/3.jpg",
      description: "Focuses on fostering sustained, inclusive and sustainable economic growth, full and productive employment, and decent work for all.",
    },
  ],
};
