import type { GasesData, IntroData } from "./types";

export const introData: IntroData = {
  titleOne: "Industrial Gas",
  titleTwo: "Manufacturing and Supply",
  description:
    "The ultimate aim of the gas solutions at Gulf Cryo is to add value to our customers. Our gas solution help in increasing our customers’ efficiency and safety of operations and reducing environmental footprint. The industrial gas industry is vital to the operation of many different sectors such as oil & gas, steel and metallurgy, water and wastewater, and many more.",
  image: "/assets/images/products/intro.jpg",
  imageAlt: "Gulf Cryo air separation plant lit up at dusk",
  stats: [
    { value: 70, suffix: "+", label: "Years of Gas Excellence" },
    { value: 10, suffix: "", label: "Countries in operation" },
  ],
};

export const gasesData: GasesData = {
  titleOne: "Industrial",
  titleTwo: "Gases",
  description:
    "Gulf Cryo provides a wide range of industrial gases to support diverse industries. Our high-quality gases are produced and supplied.",
  items: [
    { label: "Air Gases", icon: "/assets/images/products/icons/air-gases.svg", image: "/assets/images/products/gases/air-gases.jpg", href: "/products/air-gases" },
    { label: "Acetylene", icon: "/assets/images/products/icons/acetylene.svg", image: "/assets/images/products/gases/acetylene.jpg", href: "#" },
    { label: "Carbon Dioxide", icon: "/assets/images/products/icons/carbon-dioxide.svg", image: "/assets/images/products/gases/carbon-dioxide.jpg", href: "#" },
    { label: "Hydrogen", icon: "/assets/images/products/icons/hydrogen.svg", image: "/assets/images/products/gases/hydrogen.jpg", href: "#" },
    { label: "Helium Gas", icon: "/assets/images/products/icons/helium.svg", image: "/assets/images/products/gases/helium.jpg", href: "#" },
    { label: "Specialty Gas", icon: "/assets/images/products/icons/specialty-gas.svg", image: "/assets/images/products/gases/specialty-gas.jpg", href: "#" },
    { label: "Dry Ice", icon: "/assets/images/products/icons/dry-ice.svg", image: "/assets/images/products/gases/dry-ice.jpg", href: "#" },
  ],
};
