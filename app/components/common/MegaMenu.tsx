"use client";

import { useState } from "react";
import Link from "next/link";
import ArrowIcon from "./ArrowIcon";
import { INTRO_MARK } from "./introLogo";
import type { MegaMenu as MegaMenuData, MenuColumn, MenuLink } from "./data";

const EASE = "duration-400 ease-[cubic-bezier(0.4,0,0.2,1)]";

// hover: primary colour + small nudge right (inline-block so the translate applies)
const linkClass = `inline-block font-museo-sans-300 text-15 leading-[1.2] whitespace-nowrap tracking-[-1%] text-text-color transition-[color,translate] ${EASE} hover:translate-x-1 hover:text-primary focus-visible:translate-x-1 focus-visible:text-primary`;

const headingClass = "mb-3.5 font-museo-sans-500 text-15 uppercase leading-[1.2] tracking-[-1%] text-primary";

// pill label nudges right on hover, like the links
const pillLabelClass = `whitespace-nowrap transition-[translate] ${EASE} group-hover:translate-x-1 group-focus-visible:translate-x-1`;

// pill toggle: green when active, outlined otherwise (inactive turns primary on hover)
const pillClass = (active: boolean) =>
  `flex h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-full border border-secondary px-[15px] text-left font-museo-sans-300 text-16 leading-[1.2] tracking-[-1%] transition-colors ${EASE} ${
    active ? "bg-secondary text-white" : "bg-transparent text-[#5C5C5C] hover:text-primary focus-visible:text-primary"
  }`;

const LinkList = ({ links, className = "" }: { links: MenuLink[]; className?: string }) => (
  <ul className={`flex flex-col gap-3 ${className}`}>
    {links.map((link) => (
      <li key={link.label}>
        <Link href={link.href} className={linkClass}>
          {link.label}
        </Link>
      </li>
    ))}
  </ul>
);

const Column = ({ column, className = "" }: { column: MenuColumn; className?: string }) => (
  <div className={className}>
    <p className={headingClass}>{column.title}</p>
    <LinkList links={column.links} />
  </div>
);

// brand mark (the logo's square "O"), bottom-left of the card: full-strength gradient
// fill, with the whole layer at 15% — as in the design
const CardShape = () => (
  <svg
    viewBox="0 6.32947 46.4286 46.7517"
    preserveAspectRatio="none"
    aria-hidden="true"
    className="pointer-events-none absolute -bottom-0.5 left-0 h-[244px] w-[242px] opacity-15"
  >
    <defs>
      {/* = linear-gradient(36.25deg, #365888 1.35%, rgba(255,255,255,0) 62.58%), bottom-left → top-right */}
      <linearGradient id="mega-card-shape" x1="0.085" y1="1.061" x2="0.915" y2="-0.061">
        <stop offset="1.35%" stopColor="#365888" />
        <stop offset="62.58%" stopColor="#FFFFFF" stopOpacity="0" />
      </linearGradient>
    </defs>
    <path d={INTRO_MARK.d} fill="url(#mega-card-shape)" />
  </svg>
);

// Solutions: tabs left, links middle, summary card right
const TabsMenu = ({ menu }: { menu: Extract<MegaMenuData, { type: "tabs" }> }) => {
  const [active, setActive] = useState(0);
  const tab = menu.tabs[active];

  return (
    <div className="grid grid-cols-[minmax(clamp(200px,12.6vw,242px),max-content)_1px_minmax(0,1fr)_clamp(260px,17.2vw,330px)] gap-x-40">
      <ul className="flex flex-col gap-3">
        {menu.tabs.map((item, index) => (
          <li key={item.label}>
            <Link
              href={item.href}
              aria-current={index === active ? "true" : undefined}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              className={`group ${pillClass(index === active)}`}
            >
              <span className={pillLabelClass}>{item.label}</span>
              <ArrowIcon
                className={`size-6 shrink-0 transition-[color,translate] ${EASE} group-hover:translate-x-1 ${index === active ? "text-white" : "text-primary"}`}
              />
            </Link>
          </li>
        ))}
      </ul>

      <span aria-hidden="true" className="bg-[#D9D9D9]" />

      <ul className="grid grid-flow-col grid-rows-[repeat(5,auto)] content-start justify-start gap-x-50 gap-y-3">
        {tab.links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className={linkClass}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="relative flex min-h-[278px] flex-col overflow-hidden rounded-md bg-[linear-gradient(180deg,rgb(54_88_136/0.05)_0%,rgb(97_129_180/0.05)_100%)] p-[25px]">
        <CardShape />
        <p className="relative font-museo-sans-300 text-30 leading-[1.1] text-primary">{tab.card.title}</p>
        <p className="relative mt-5 font-museo-sans-300 text-16 leading-[1.35] tracking-[0.01em] text-[#5C5C5C]">{tab.card.text}</p>
        <Link
          href={tab.card.cta.href}
          className="group relative mt-auto flex w-fit items-center gap-4 pt-6 font-museo-sans-500 text-16 uppercase leading-[1.2] text-text-color"
        >
          {tab.card.cta.label}
          <ArrowIcon className={`size-6 text-primary transition-[translate] ${EASE} group-hover:translate-x-1`} />
        </Link>
      </div>
    </div>
  );
};

// Products & Services: gas groups left, plain columns right
const ProductsMenu = ({ menu }: { menu: Extract<MegaMenuData, { type: "products" }> }) => {
  const [active, setActive] = useState(0);
  const group = menu.gases.groups[active];

  return (
    <div className="grid grid-cols-[max-content_repeat(3,minmax(max-content,1fr))] gap-x-60 3xl:grid-cols-[max-content_repeat(3,max-content)] 3xl:gap-x-80">
      {/* column is as wide as its widest child (pills or gas box), never under 242 —
          pills, divider and box always share one width */}
      <div className="min-w-[clamp(200px,12.6vw,242px)] 3xl:min-w-[242px]">
        <p className={headingClass}>{menu.gases.title}</p>
        <div className="flex flex-col gap-3 border-b border-[#D9D9D9] pb-5">
          {menu.gases.groups.map((item, index) => (
            <button
              key={item.label}
              type="button"
              aria-pressed={index === active}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              onClick={() => setActive(index)}
              className={`group max-w-[242px] ${pillClass(index === active)}`}
            >
              <span className={pillLabelClass}>{item.label}</span>
              <ArrowIcon
                className={`size-6 shrink-0 rotate-90 transition-[color,translate] ${EASE} group-hover:translate-y-0.5 ${index === active ? "text-white" : "text-primary"}`}
              />
            </button>
          ))}
        </div>
        {/* two columns filled top-down; the box grows with the active group's names (no wrapping) */}
        <ul
          aria-live="polite"
          style={{ gridTemplateRows: `repeat(${Math.ceil(group.links.length / 2)}, auto)` }}
          className="mt-5 grid grid-flow-col grid-cols-[repeat(2,max-content)] gap-x-30 rounded-[7px] bg-[#BFBFBF]/10 px-5 py-4"
        >
          {group.links.map((link) => (
            <li key={link.label} className="py-1">
              <Link href={link.href} className={linkClass}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      {/* 3xl: gas pills to first column is 60px (58px from 1900px); pulls back the 80 gap by 20 */}
      {menu.columns.map((column, index) => (
        <Column
          key={column.title}
          column={column}
          className={index === 0 ? "3xl:-ml-20 min-[1900px]:-ml-[22px]" : ""}
        />
      ))}
    </div>
  );
};

// About Us: plain columns
const ColumnsMenu = ({ menu }: { menu: Extract<MegaMenuData, { type: "columns" }> }) => (
  <div className="grid grid-cols-[repeat(3,200px)] gap-x-70">
    {menu.columns.map((column) => (
      <Column key={column.title} column={column} />
    ))}
  </div>
);

const MegaMenu = ({ menu }: { menu: MegaMenuData }) => {
  if (menu.type === "tabs") return <TabsMenu menu={menu} />;
  if (menu.type === "products") return <ProductsMenu menu={menu} />;
  return <ColumnsMenu menu={menu} />;
};

export default MegaMenu;
