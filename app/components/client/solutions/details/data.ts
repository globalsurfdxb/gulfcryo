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
    applications: {
      titleOne: "Our",
      titleTwo: "Applications",
      benefitsLabel: "Benefits",
      supplyModeLabel: "Supply Mode",
      bullet: "/assets/images/solutions/applications/bullet.svg",
      cta: { label: "Contact Us", href: "/contact" },
      items: [
        {
          title: "Modified Atmosphere Packaging (MAP)",
          gases: ["Carbon Dioxide", "Nitrogen", "Oxygen"],
          description: "To extend shelf life and maintain food freshness without chemical preservatives, Gulf Cryo offers Modified Atmosphere Packaging (MAP), which replaces air in packaging with gases like Nitrogen, Carbon Dioxide, or Oxygen to reduce food waste and preserve quality.",
          benefits: ["Enhance sustainability by reducing food spoilage and waste", "Preserve food quality in the distribution cold chain in hot climates", "Retain the taste, texture, and appearance of the food product"],
          supplyMode: "Gulf Cryo delivers CO₂, N₂, and O₂ in cylinders or cryogenic tanks with on-site mixing for efficiency.",
          image: "/assets/images/solutions/applications/1.jpg",
        },
        {
          title: "Food Chilling and Freezing",
          gases: ["Nitrogen", "Carbon Dioxide"],
          description: "Cryogenic chilling and freezing with liquid nitrogen or carbon dioxide brings products to temperature in minutes, locking in cell structure, moisture and flavour far better than mechanical refrigeration.",
          benefits: ["Freeze products quickly to protect texture and moisture", "Increase line throughput with compact tunnel and spiral freezers", "Reduce dehydration losses and improve product yield"],
          supplyMode: "Gulf Cryo supplies liquid N₂ and CO₂ in bulk cryogenic tanks, with freezing equipment and on-site technical support.",
          image: "/assets/images/solutions/applications/2.jpg",
        },
        {
          title: "Cold Transportation",
          gases: ["Carbon Dioxide", "Nitrogen"],
          description: "Dry ice and liquid nitrogen keep chilled and frozen goods at a steady temperature in transit, with silent, emission-free cooling that does not depend on a running engine.",
          benefits: ["Hold stable temperatures from plant to point of sale", "Cut fuel use and noise compared with diesel-driven units", "Protect quality across long routes in hot climates"],
          supplyMode: "Gulf Cryo delivers dry ice pellets and blocks, and liquid N₂ for in-transit cooling systems.",
          image: "/assets/images/solutions/applications/3.jpg",
        },
        {
          title: "Carbonation in Beverages",
          gases: ["Carbon Dioxide"],
          description: "Food-grade carbon dioxide gives soft drinks, sparkling water and beer their fizz, and is used to purge and pressurise tanks and lines throughout the filling process.",
          benefits: ["Consistent carbonation and taste in every batch", "Beverage-grade purity that meets international standards", "Reliable supply that keeps filling lines running"],
          supplyMode: "Gulf Cryo supplies beverage-grade CO₂ in cylinders or bulk cryogenic tanks with on-site storage.",
          image: "/assets/images/solutions/applications/4.jpg",
        },
        {
          title: "Liquid Nitrogen Dosing",
          gases: ["Nitrogen"],
          description: "A precise drop of liquid nitrogen added before sealing pressurises cans and PET bottles of still drinks, giving them rigidity while removing oxygen from the headspace.",
          benefits: ["Add rigidity so lighter containers can be used", "Remove headspace oxygen to protect flavour", "Accurate dosing at high line speeds"],
          supplyMode: "Gulf Cryo delivers liquid N₂ in bulk tanks with dosing equipment integrated into the filling line.",
          image: "/assets/images/solutions/applications/5.jpg",
        },
        {
          title: "Dry Ice Cleaning",
          gases: ["Carbon Dioxide"],
          description: "Dry ice blasting cleans ovens, moulds and conveyors in place, lifting baked-on residue without water, chemicals or abrasive media, so equipment returns to production sooner.",
          benefits: ["Clean equipment in place with less downtime", "No water, chemicals or secondary waste", "Gentle on surfaces, electrical parts and seals"],
          supplyMode: "Gulf Cryo supplies dry ice pellets on a schedule matched to your cleaning programme.",
          image: "/assets/images/solutions/applications/6.jpg",
        },
        {
          title: "Inerting and Blanketing",
          gases: ["Nitrogen"],
          description: "Nitrogen blanketing displaces oxygen in tanks, silos and process vessels, protecting oils, juices and ingredients from oxidation while reducing fire and explosion risk.",
          benefits: ["Prevent oxidation and rancidity in stored products", "Improve safety around flammable dusts and vapours", "Extend storage life of ingredients and finished goods"],
          supplyMode: "Gulf Cryo delivers N₂ in cylinders, bulk liquid tanks or on-site generation systems.",
          image: "/assets/images/solutions/applications/7.jpg",
        },
      ],
    },
    services: {
      titleOne: "Our",
      titleTwo: "Services",
      items: [
        {
          title: "Hygienic Gas Applications",
          image: "/assets/images/solutions/services/1.jpg",
          imageAlt: "Worker in protective suit sanitising a warehouse aisle",
        },
        {
          title: "On-Site Solutions",
          image: "/assets/images/solutions/services/2.jpg",
          imageAlt: "Industrial storage tanks at a waterfront terminal",
        },
        {
          title: "Carbonation Systems",
          image: "/assets/images/solutions/services/3.jpg",
          imageAlt: "Glass bottles moving along a bottling line",
        },
        {
          title: "Cryogenic Freezing",
          image: "/assets/images/solutions/services/4.jpg",
          imageAlt: "Berries surrounded by cold nitrogen vapour",
        },
        {
          title: "Regulatory Compliance",
          image: "/assets/images/solutions/services/5.jpg",
          imageAlt: "Food technicians in protective gear inspecting production",
        },
      ],
    },
    brochure: {
      titleOne: "Download",
      titleTwo: "Our Brochure",
      description: "Explore Gulf Cryo’s complete range of gas solutions for the food and beverage industry—designed to enhance quality, safety, and shelf life.",
      image: "/assets/images/solutions/brochure/brochure.jpg",
      imageAlt: "Gulf Cryo food and beverage brochure cover",
      cta: { label: "Download Brochure", href: "#" },
    },
  },
];

export const getSolution = (slug: string) => solutionsData.find((s) => s.slug === slug);
