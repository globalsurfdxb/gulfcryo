// shared by the header and footer (links from gulfcryo.com)
const socials = {
  facebook: { label: "Facebook", href: "https://www.facebook.com/GulfCryo", icon: "/assets/icons/socials/fb.svg" },
  linkedin: { label: "LinkedIn", href: "https://www.linkedin.com/company/gulf-cryo", icon: "/assets/icons/socials/linkedin.svg" },
  instagram: { label: "Instagram", href: "https://www.instagram.com/gulfcryo/", icon: "/assets/icons/socials/insta.svg" },
  youtube: { label: "YouTube", href: "https://www.youtube.com/GulfCryoGroup", icon: "/assets/icons/socials/yt.svg" },
};

export const headerData = {
  logo: "/assets/logos/header-logo.svg",
  topLinks: [
    { label: "Locations", href: "#" },
    { label: "News", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Safety & Data Sheet", href: "#" },
  ],
  socials: [socials.linkedin, socials.facebook, socials.instagram, socials.youtube],
  nav: [
    { label: "Solutions", href: "#" },
    { label: "Products & Services", href: "#" },
    { label: "Energy Transition", href: "#" },
    { label: "Future Technologies", href: "#" },
    { label: "About Us", href: "#" },
  ],
  search: { label: "Search", href: "#" },
  buttons: {
    quote: { label: "Request a quote", href: "#" },
    profile: { label: "Company profile", href: "#" },
  },
};

export const footerData = {
  logo: "/assets/logos/footer-logo.svg",
  shape: "/assets/icons/footer-svg.svg",
  about: "Established 1953. Industrial gas production, supply, energy transition, and applied technology across 10 countries in MENAT.",
  brochure: { label: "Download brochure", href: "#" },
  socials: [socials.facebook, socials.linkedin, socials.instagram, socials.youtube],
  columns: [
    {
      title: "Product & services",
      links: [
        { label: "Gases", href: "#" },
        { label: "Equipment", href: "#" },
        { label: "Services", href: "#" },
      ],
    },
    {
      title: "Solutions by industry",
      links: [
        { label: "Oil & gas industry", href: "#" },
        { label: "Food & beverage", href: "#" },
        { label: "Healthcare", href: "#" },
        { label: "Metals", href: "#" },
        { label: "All industries", href: "#" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "#" },
        { label: "Energy transition", href: "#" },
        { label: "Future technologies", href: "#" },
        { label: "Locations", href: "#" },
        { label: "Certifications", href: "#" },
      ],
    },
    {
      title: "Connect",
      links: [
        { label: "Contact", href: "#" },
        { label: "Careers", href: "#" },
        { label: "News", href: "#" },
        { label: "Investor info", href: "#" },
        { label: "Privacy", href: "#" },
        { label: "Certificates", href: "#" },
      ],
    },
  ],
  copyright: "© 2026 Gulf Cryo Holding Company",
  countries: ["Kuwait", "UAE", "Saudi Arabia", "Bahrain", "Oman", "Qatar", "Jordan", "Egypt", "Iraq", "Turkey"],
};
