export type MenuLink = { label: string; href: string };
export type MenuColumn = { title: string; links: MenuLink[] };

// header mega menu, one shape per layout
export type MegaMenu =
  | {
      type: "tabs";
      tabs: {
        label: string;
        href: string;
        links: MenuLink[];
        card: { title: string; text: string; cta: MenuLink };
      }[];
    }
  | {
      type: "products";
      gases: { title: string; groups: { label: string; links: MenuLink[] }[] };
      columns: MenuColumn[];
    }
  | { type: "columns"; columns: MenuColumn[] };

export type NavItem = { label: string; href: string; menu?: MegaMenu };

// TODO: real hrefs once the pages exist
const links = (...labels: string[]): MenuLink[] => labels.map((label) => ({ label, href: "#" }));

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
    { label: "Locations", href: "/contact#locations" },
    { label: "News", href: "/news" },
    { label: "Careers", href: "#" },
    { label: "Safety & Data Sheet", href: "#" },
  ],
  socials: [socials.linkedin, socials.facebook, socials.instagram, socials.youtube],
  nav: [
    {
      label: "Solutions",
      href: "#",
      menu: {
        type: "tabs",
        tabs: [
          {
            label: "Solution by industry",
            href: "#",
            links: [
              ...links("Oil, gas & petrochemicals"),
              { label: "Food & beverage", href: "/solutions/food-and-beverage" },
              ...links("Metals & steel", "Healthcare", "Chemicals & refining", "Manufacturing", "Energy & utilities", "Water & environmental", "Laboratories"),
            ],
            card: {
              title: "Solutions by Industry",
              text: "Sector-specific gas supply, equipment and service packages built around how your plant actually runs.",
              cta: { label: "All industries", href: "#" },
            },
          },
          {
            label: "Solutions by Applications",
            href: "#",
            // TODO: placeholder list; confirm with content team
            links: links(
              "Welding & cutting",
              "Food freezing & chilling",
              "Inerting & blanketing",
              "Heat treatment",
              "Water treatment",
              "Beverage carbonation",
              "Medical oxygen supply",
              "Laser cutting",
              "Enhanced oil recovery",
              "Cryogenic grinding",
            ),
            card: {
              title: "Solutions by Applications",
              text: "Process-led gas solutions matched to the job, from cutting and freezing to inerting and treatment.",
              cta: { label: "All applications", href: "#" },
            },
          },
        ],
      },
    },
    {
      label: "Products & Services",
      href: "/products",
      menu: {
        type: "products",
        gases: {
          title: "Gases",
          groups: [
            {
              label: "Industrial Gases",
              links: [
                { label: "Air gases", href: "/products/air-gases" },
                ...links("Oxygen", "Nitrogen", "Argon", "Hydrogen", "Helium", "Carbon dioxide", "Acetylene", "Dry ice"),
              ],
            },
            {
              label: "Medical Gases",
              // TODO: placeholder list; confirm with content team
              links: links("Medical oxygen", "Medical air", "Nitrous oxide", "Entonox", "Medical CO₂", "Heliox"),
            },
            {
              label: "Specialty Gases",
              // TODO: placeholder list; confirm with content team
              links: links("High-purity gases", "Calibration mixtures", "Laser gases", "Welding mixtures", "Refrigerants", "SF₆"),
            },
          ],
        },
        columns: [
          {
            title: "Equipment",
            links: links("Cryogenic storage tanks", "Vaporizers", "Manifold racks & regulators", "Cylinders & dewars", "Dry ice blasting equipment"),
          },
          {
            title: "Services",
            links: links(
              "Storage & installation",
              "Maintenance & gas management",
              "Engineering & construction",
              "Analytical & calibration services",
              "Equipment rental",
            ),
          },
          {
            title: "Supply mode",
            links: links(
              "Bulk & cryogenic liquid",
              "Cylinder & packaged",
              "On-site generation (ASU)",
              "Pipeline supply",
              "Mobile Distribution System",
              "Cross-border logistics",
            ),
          },
        ],
      },
    },
    { label: "Energy Transition", href: "#" },
    { label: "Future Technologies", href: "#" },
    {
      label: "About Us",
      href: "/about/overview",
      menu: {
        type: "columns",
        columns: [
          {
            title: "Company",
            links: [
              { label: "Overview", href: "/about/overview" },
              { label: "History", href: "/about/overview#history" },
              { label: "Leadership", href: "/about/leadership" },
              { label: "Governance", href: "/about/leadership#governance" },
            ],
          },
          {
            title: "Operations",
            links: [
              { label: "Footprint", href: "/regional-operations" },
              { label: "HSE", href: "/hse" },
              ...links("Engineering & construction"),
              { label: "Certifications", href: "/hse#certifications" },
              { label: "Sustainability", href: "/sustainability" },
            ],
          },
          { title: "Connect", links: [...links("Careers"), { label: "News", href: "/news" }, { label: "Contact", href: "/contact" }] },
        ],
      },
    },
  ] satisfies NavItem[] as NavItem[],
  search: { label: "Search", href: "#" },
  buttons: {
    quote: { label: "Request a quote", href: "/contact" },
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
        { label: "Gases", href: "/products" },
        { label: "Equipment", href: "#" },
        { label: "Services", href: "#" },
      ],
    },
    {
      title: "Solutions by industry",
      links: [
        { label: "Oil & gas industry", href: "#" },
        { label: "Food & beverage", href: "/solutions/food-and-beverage" },
        { label: "Healthcare", href: "#" },
        { label: "Metals", href: "#" },
        { label: "All industries", href: "#" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/about/overview" },
        { label: "Energy transition", href: "#" },
        { label: "Future technologies", href: "#" },
        { label: "Locations", href: "/contact#locations" },
        { label: "Certifications", href: "/hse#certifications" },
      ],
    },
    {
      title: "Connect",
      links: [
        { label: "Contact", href: "/contact" },
        { label: "Careers", href: "#" },
        { label: "News", href: "/news" },
        { label: "Investor info", href: "#" },
        { label: "Privacy", href: "#" },
        { label: "Certificates", href: "/hse#certifications" },
      ],
    },
  ],
  copyright: "© 2026 Gulf Cryo Holding Company",
  countries: ["Kuwait", "UAE", "Saudi Arabia", "Bahrain", "Oman", "Qatar", "Jordan", "Egypt", "Iraq", "Turkey"],
};
