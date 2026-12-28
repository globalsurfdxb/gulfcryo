"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type FocusEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useReduceMotion } from "@/app/components/common/motionMode";
import { BUTTON_FX, pressHandlers } from "./buttonFx";
import { headerData } from "./data";
import { STAGE_PINNED_EVENT } from "./events";
import MegaMenu from "./MegaMenu";
import ArrowIcon from "./ArrowIcon";
import type { MegaMenu as MegaMenuData, MenuColumn, MenuLink } from "./data";

type Props = {
  data: typeof headerData;
};

// shared 3-column grid for both rows
// fluid first column, also used to line the mega menu up with the nav
const NAV_COL = "clamp(140px, 295px - (1900px - 100vw) / 4.27, 295px)";
const columns = "grid grid-cols-[var(--nav-col)_minmax(0,1fr)_auto] items-center";

// mega menu widths at 1920
const MENU_WIDTH = { tabs: 1162, products: 1121, columns: 797 } as const;
// panel sits this far left of the nav text
const MENU_INSET = 18;
// grace period for crossing the gap between a nav item and its panel
const CLOSE_DELAY = 150;

// mega menu motion: expo-out to arrive, quick ease-in to leave
const EASE_OUT = [0.16, 1, 0.3, 1] as const;
const EASE_IN = [0.4, 0, 1, 1] as const;
// curtain reveal from the nav edge; negative side/bottom insets keep the drop shadow unclipped
const PANEL_CLIP = {
  closed: "inset(0% -10% 100% -10%)",
  open: "inset(0% -10% -20% -10%)",
  leaving: "inset(0% -10% 35% -10%)",
} as const;

// phone menu: a mega menu flattened into titled link groups (Solutions keeps its summary + CTA)
type MobileSection = MenuColumn & { text?: string; cta?: MenuLink };
const menuSections = (menu: MegaMenuData): MobileSection[] => {
  if (menu.type === "tabs")
    return menu.tabs.map((tab) => ({ title: tab.label, links: tab.links, text: tab.card.text, cta: tab.card.cta }));
  if (menu.type === "products") return [...menu.gases.groups.map((g) => ({ title: g.label, links: g.links })), ...menu.columns];
  return menu.columns;
};

// phone menu views slide sideways: deeper comes in from the right, back from the left
const DRILL = {
  enter: (dir: number) => ({ x: dir * 48, opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.45, ease: EASE_OUT, staggerChildren: 0.04, delayChildren: 0.05 } },
  exit: (dir: number) => ({ x: dir * -48, opacity: 0, transition: { duration: 0.2, ease: EASE_IN } }),
};
// rows/cards inside a view rise in one after another
const RISE = {
  enter: { opacity: 0, y: 10 },
  center: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_OUT } },
};

// phone menu rows and links
const MOBILE_ITEM =
  "py-[14px] font-museo-sans-500 text-16 uppercase tracking-[-1%] text-[#5C5C5C] transition-colors duration-400 hover:text-primary focus-visible:text-primary";
const MOBILE_LINK =
  "inline-block font-museo-sans-300 text-16 leading-[1.2] tracking-[-1%] text-text-color transition-[color,translate] duration-400 hover:translate-x-1 hover:text-primary focus-visible:translate-x-1 focus-visible:text-primary";

// fixed; hides on scroll down
const Header = ({ data }: Props) => {
  const [scrolledAway, setScrolledAway] = useState(false);
  // hidden while a section is pinned
  const [yielding, setYielding] = useState(false);
  const hidden = scrolledAway || yielding;
  const lastY = useRef(0);
  const headerRef = useRef<HTMLElement>(null);

  // mega menu
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  // trigger centre, for panels centred under their item
  const [anchorX, setAnchorX] = useState(0);
  const closeTimer = useRef<number | undefined>(undefined);
  const rowRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const reduceMotion = useReduceMotion();
  // phone menu (below md, behind the hamburger)
  const [mobileOpen, setMobileOpen] = useState(false);
  // drilled-into nav item, and slide direction (1 deeper, -1 back)
  const [mobileSub, setMobileSub] = useState<number | null>(null);
  const [mobileDir, setMobileDir] = useState(1);
  const mobileSubItem = mobileSub === null ? null : data.nav[mobileSub];
  const mobilePanelRef = useRef<HTMLDivElement>(null);
  const drill = (index: number | null) => {
    setMobileDir(index === null ? -1 : 1);
    setMobileSub(index);
    // each view starts at its top
    mobilePanelRef.current?.scrollTo({ top: 0 });
  };
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const openItem = openIndex === null ? null : data.nav[openIndex];
  const menu = openItem?.menu;

  const cancelClose = () => window.clearTimeout(closeTimer.current);
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setOpenIndex(null), CLOSE_DELAY);
  };
  const openMenu = (index: number) => {
    cancelClose();
    if (!data.nav[index].menu) return setOpenIndex(null);
    const trigger = triggerRefs.current[index];
    const row = rowRef.current;
    if (trigger && row) {
      const t = trigger.getBoundingClientRect();
      setAnchorX(t.left + t.width / 2 - row.getBoundingClientRect().left);
    }
    setOpenIndex(index);
  };
  // close once focus leaves both the nav and the panel
  const onMenuBlur = (event: FocusEvent) => {
    const next = event.relatedTarget as Node | null;
    if (next && (navRef.current?.contains(next) || panelRef.current?.contains(next))) return;
    setOpenIndex(null);
  };

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      triggerRefs.current[openIndex]?.focus({ preventScroll: true });
      setOpenIndex(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex]);

  // phone menu: Escape closes and returns focus to the hamburger
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMobileOpen(false);
      hamburgerRef.current?.focus({ preventScroll: true });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  // page behind the open phone menu doesn't scroll
  useEffect(() => {
    if (!mobileOpen) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [mobileOpen]);

  // close the phone menu after growing past 2xl (hiding the header closes it in onScroll/onPinned)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1440px)");
    const onChange = () => mq.matches && setMobileOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // full-width panels line up with the nav; the rest centre on their item
  // the panel is at least its design width and grows with its content (e.g. a wider gas
  // group), capped at the space left in the header row
  const panelSize = (designWidth: number, room: string): CSSProperties => ({
    width: "max-content",
    minWidth: `min(${designWidth}px, ${room})`,
    maxWidth: `calc(${room})`,
  });
  const panelStyle: CSSProperties | undefined = menu
    ? menu.type === "columns"
      ? { left: anchorX, translate: "-50% 0", ...panelSize(MENU_WIDTH.columns, "100% - 30px") }
      : {
          left: `calc(var(--nav-col) + 15px - ${MENU_INSET}px)`,
          ...panelSize(MENU_WIDTH[menu.type], `100% - var(--nav-col) - 30px + ${MENU_INSET}px`),
        }
    : undefined;

  // header height when visible
  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const root = document.documentElement;
    const apply = () => root.style.setProperty("--header-offset", hidden ? "0px" : `${header.offsetHeight}px`);
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(header);
    return () => observer.disconnect();
  }, [hidden]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      // small tolerance; always shown near top
      if (y < 100) setScrolledAway(false);
      else if (y > lastY.current + 4) {
        setScrolledAway(true);
        // never leave a panel hanging off a hidden header
        setOpenIndex(null);
        setMobileOpen(false);
      }
      else if (y < lastY.current - 4) setScrolledAway(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // pinned state from RegionStage
  useEffect(() => {
    const onPinned = (event: Event) => {
      const pinned = (event as CustomEvent<boolean>).detail;
      setYielding(pinned);
      if (pinned) {
        setOpenIndex(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener(STAGE_PINNED_EVENT, onPinned);
    return () => window.removeEventListener(STAGE_PINNED_EVENT, onPinned);
  }, []);

  return (
    <header
      ref={headerRef}
      style={{ "--nav-col": NAV_COL } as CSSProperties}
      className={`fixed inset-x-0 top-0 z-50 shadow-[0_4px_30px_rgb(0_0_0/0.05)] transition-transform duration-500 ease-out ${hidden ? "-translate-y-full" : "translate-y-0"}`}
    >
      {/* row 1: — | quick links | socials. Shown on every device: below xl it's a simple
          links-left / socials-right bar; socials drop below sm, where they can't fit beside the links */}
      <div className="relative z-20 bg-primary text-white">
        <div className="container flex h-(--header-top-h) items-center justify-between gap-4 xl:grid xl:gap-0 xl:grid-cols-[var(--nav-col)_minmax(0,1fr)_auto]">
          <span aria-hidden="true" className="hidden xl:block" />
          <ul className="flex gap-4 xl:gap-6">
            {data.topLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="whitespace-nowrap font-museo-sans-500 text-14 leading-[1.21428571] transition-colors duration-400 tracking-[-1%] hover:text-secondary">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="hidden gap-1 sm:flex">
            {data.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} (opens in a new tab)`}
                  {...pressHandlers}
                  className={`relative flex size-7 xl:size-8 3xl:size-[34px] items-center justify-center rounded-full border border-white hover:border-secondary before:bg-secondary ${BUTTON_FX}`}
                >
                  <Image src={social.icon} alt="" width={20} height={20} className="size-3.5 xl:size-4 3xl:size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* row 2: logo | main nav | search + buttons */}
      {/* relative: the phone menu spans this full-width row */}
      <div className="relative z-10 bg-cream-background after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-[#5C5C5C33]">
        <div ref={rowRef} className={`container relative h-(--header-main-h) ${columns}`}>
          <Link href="/" aria-label="Gulf Cryo home" className="w-fit">
            <Image src={data.logo} alt="Gulf Cryo" width={126} height={62} preload className="h-[clamp(40px,3.263vw,62px)] w-auto" />
          </Link>

          {/* full row height so the pointer can travel straight down into the panel */}
          <nav ref={navRef} aria-label="Main" onBlur={onMenuBlur} className="hidden self-stretch 2xl:block">
            <ul className="flex h-full gap-30 3xl:gap-8">
              {data.nav.map((link, index) => (
                <li key={link.label} onMouseEnter={() => openMenu(index)} onMouseLeave={scheduleClose} className="flex">
                  <Link
                    ref={(el) => {
                      triggerRefs.current[index] = el;
                    }}
                    href={link.href}
                    onFocus={() => openMenu(index)}
                    aria-haspopup={link.menu ? "true" : undefined}
                    aria-expanded={link.menu ? openIndex === index : undefined}
                    className={`group grid items-center text-center text-16 leading-[1.1875] transition-colors duration-400 hover:text-primary tracking-[-1%] ${openIndex === index ? "text-primary" : "text-[#5C5C5C]"}`}
                  >
                    {/* 500 and 700 stacked in one cell and cross-faded; the 700 layer also
                        reserves the bold width, so the nav never shifts */}
                    <span
                      className={`col-start-1 row-start-1 font-museo-sans-500 transition-opacity duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:opacity-0 group-focus-visible:opacity-0 ${openIndex === index ? "opacity-0" : "opacity-100"}`}
                    >
                      {link.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`col-start-1 row-start-1 font-museo-sans-700 transition-opacity duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:opacity-100 group-focus-visible:opacity-100 ${openIndex === index ? "opacity-100" : "opacity-0"}`}
                    >
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* one panel for every menu: it unfolds from the nav on open, glides and resizes
              between menus while the content cross-fades, and folds away on close */}
          <AnimatePresence initial={false}>
            {menu && (
              <motion.div
                key="mega-panel"
                ref={panelRef}
                layout={!reduceMotion}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, clipPath: PANEL_CLIP.closed }}
                animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, clipPath: PANEL_CLIP.open }}
                exit={
                  reduceMotion
                    ? { opacity: 0, transition: { duration: 0.15 } }
                    : { opacity: 0, y: -6, clipPath: PANEL_CLIP.leaving, transition: { duration: 0.24, ease: EASE_IN } }
                }
                transition={{ duration: 0.55, ease: EASE_OUT, layout: { duration: 0.45, ease: EASE_OUT } }}
                onMouseEnter={cancelClose}
                onMouseLeave={scheduleClose}
                onBlur={onMenuBlur}
                // radii set here (not as classes) so motion keeps them round while the panel resizes
                style={{ ...panelStyle, borderBottomLeftRadius: 10, borderBottomRightRadius: 10 }}
                className="absolute top-full hidden border-t border-[#BFBFBF]/40 bg-cream-background p-30 shadow-[0_12px_24px_rgb(19_41_66/0.1)] 2xl:block"
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={openIndex}
                    layout={!reduceMotion}
                    initial={{ opacity: 0, y: reduceMotion ? 0 : 6 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: 0.35, delay: 0.08, ease: EASE_OUT } }}
                    exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  >
                    <MegaMenu menu={menu} />
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="col-start-3 flex items-center gap-2 sm:gap-2.5">
            <Link
              href={data.search.href}
              aria-label={data.search.label}
              {...pressHandlers}
              className={`group relative flex size-9 md:size-10 3xl:size-12.5 items-center justify-center rounded-full border border-secondary before:bg-secondary ${BUTTON_FX}`}
            >
              {/* primary icon; brightness-0 + invert turns it white on hover */}
              <Image
                src="/assets/icons/search.svg"
                alt=""
                width={20}
                height={20}
                aria-hidden="true"
                className="size-4 3xl:size-5 transition-[filter] duration-400 group-hover:brightness-0 group-hover:invert group-focus-visible:brightness-0 group-focus-visible:invert"
              />
            </Link>
            <Link
              href={data.buttons.quote.href}
              {...pressHandlers}
              className={`relative hidden h-10 3xl:h-12.5 items-center rounded-full border border-primary bg-primary px-20 min-[1900px]:px-5.5 text-16 font-museo-sans-500 leading-[110.00000000000001%] uppercase text-white before:bg-cream-background hover:text-primary focus-visible:text-primary md:flex ${BUTTON_FX}`}
            >
              <span className="text-trim">{data.buttons.quote.label}</span>
            </Link>
            <Link
              href={data.buttons.profile.href}
              {...pressHandlers}
              className={`relative hidden h-10 3xl:h-12.5 items-center rounded-full border border-secondary px-20 min-[1900px]:px-5.5 text-16 font-museo-sans-500 leading-[110.00000000000001%] uppercase text-[#5C5C5C] before:bg-secondary hover:text-white focus-visible:text-white md:flex ${BUTTON_FX}`}
            >
              <span className="text-trim">{data.buttons.profile.label}</span>
            </Link>

            {/* below 2xl the hamburger replaces the main nav; bars fold into an X when open */}
            <button
              ref={hamburgerRef}
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls={mobileOpen ? "mobile-menu" : undefined}
              onClick={() => setMobileOpen((open) => !open)}
              {...pressHandlers}
              className="relative flex size-9 md:size-10 cursor-pointer items-center justify-center rounded-full border border-secondary 2xl:hidden"
            >
              <span aria-hidden="true" className="relative h-3 w-4">
                {[0, 1, 2].map((bar) => (
                  <span
                    key={bar}
                    className={`absolute left-0 h-px w-full rounded-full bg-primary transition-[top,rotate,opacity] duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                      mobileOpen
                        ? bar === 1
                          ? "top-1/2 opacity-0"
                          : `top-1/2 ${bar === 0 ? "rotate-45" : "-rotate-45"}`
                        : bar === 0
                          ? "top-0"
                          : bar === 1
                            ? "top-1/2"
                            : "top-full"
                    }`}
                  />
                ))}
              </span>
            </button>
          </div>

        </div>

          {/* dims the page under the phone menu with a primary → deep navy wash; tapping it closes the menu */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                aria-hidden="true"
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.4, ease: EASE_OUT } }}
                exit={{ opacity: 0, transition: { duration: 0.24, ease: EASE_IN } }}
                className="absolute inset-x-0 top-full h-svh bg-linear-to-b from-primary/60 to-[#132942]/90 2xl:hidden"
              />
            )}
          </AnimatePresence>

          {/* phone menu: drops from the header row, same curtain motion as the mega menu;
              back to the top level once it has fully closed */}
          <AnimatePresence initial={false} onExitComplete={() => setMobileSub(null)}>
            {mobileOpen && (
              <motion.div
                id="mobile-menu"
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, clipPath: PANEL_CLIP.closed }}
                animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, clipPath: PANEL_CLIP.open }}
                exit={
                  reduceMotion
                    ? { opacity: 0, transition: { duration: 0.15 } }
                    : { opacity: 0, y: -6, clipPath: PANEL_CLIP.leaving, transition: { duration: 0.24, ease: EASE_IN } }
                }
                transition={{ duration: 0.55, ease: EASE_OUT }}
                ref={mobilePanelRef}
                className="absolute inset-x-0 top-full flex h-[calc(100svh-var(--header-offset,110px))] flex-col overflow-y-auto overscroll-contain border-t border-[#BFBFBF]/40 bg-cream-background shadow-[0_12px_24px_rgb(19_41_66/0.1)] 2xl:hidden"
              >
                {/* drill-down: items with a mega menu slide to a second view with their links */}
                {/* full panel width (each view carries the container) so the bottom divider can run edge to edge */}
                <nav aria-label="Mobile" className="flex flex-1 flex-col overflow-x-clip pt-20 pb-40">
                  <AnimatePresence mode="popLayout" initial={false} custom={mobileDir}>
                    {mobileSubItem?.menu ? (
                      <motion.div key={`sub-${mobileSub}`} custom={mobileDir} variants={DRILL} initial="enter" animate="center" exit="exit" className="container">
                        {/* back + title, pinned to the top of the panel while the groups scroll under it */}
                        <motion.div
                          variants={RISE}
                          className="sticky top-0 z-10 -mt-20 flex items-center gap-3.5 border-b border-[#BFBFBF]/40 bg-cream-background pt-20 pb-20"
                        >
                          <button
                            type="button"
                            onClick={() => drill(null)}
                            aria-label="Back to menu"
                            {...pressHandlers}
                            className={`group relative flex size-9 shrink-0 items-center justify-center rounded-full border border-secondary text-primary before:bg-secondary hover:text-white focus-visible:text-white ${BUTTON_FX}`}
                          >
                            <ArrowIcon className="size-4 rotate-180 transition-transform duration-400 group-hover:-translate-x-0.5" />
                          </button>
                          <Link
                            href={mobileSubItem.href}
                            onClick={() => setMobileOpen(false)}
                            className="font-museo-sans-500 text-18 uppercase leading-[1.2] tracking-[-1%] text-primary"
                          >
                            {mobileSubItem.label}
                          </Link>
                        </motion.div>

                        {/* one group per block, split by a bottom line; two columns from sm */}
                        <div className="grid sm:grid-cols-2 sm:gap-x-30">
                          {menuSections(mobileSubItem.menu).map((section) => (
                            <motion.div
                              key={section.title}
                              variants={RISE}
                              className="flex flex-col border-b border-[#BFBFBF]/40 py-[calc(var(--space-20)+3px)] last:border-b-0 sm:odd:nth-last-2:border-b-0"
                            >
                              <p className="font-museo-sans-500 text-16 uppercase leading-[1.2] tracking-[-1%] text-primary">{section.title}</p>
                              {section.text && (
                                <p className="mt-2 font-museo-sans-300 text-16 leading-[1.4] text-[#5C5C5C]">{section.text}</p>
                              )}
                              <ul className="mt-3.5 flex flex-col gap-2">
                                {section.links.map((link) => (
                                  <li key={link.label}>
                                    <Link href={link.href} onClick={() => setMobileOpen(false)} className={MOBILE_LINK}>
                                      {link.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                              {section.cta && (
                                <Link
                                  href={section.cta.href}
                                  onClick={() => setMobileOpen(false)}
                                  className="group mt-20 flex w-fit items-center gap-2.5 pt-1 font-museo-sans-500 text-16 uppercase text-text-color"
                                >
                                  {section.cta.label}
                                  <ArrowIcon className="size-5 text-primary transition-transform duration-400 group-hover:translate-x-1" />
                                </Link>
                              )}
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div key="root" custom={mobileDir} variants={DRILL} initial="enter" animate="center" exit="exit" className="container flex flex-1 flex-col">
                        <ul className="mb-30">
                          {data.nav.map((link, index) => (
                            <motion.li key={link.label} variants={RISE} className="border-b border-[#BFBFBF]/40">
                              {link.menu ? (
                                <button
                                  type="button"
                                  onClick={() => drill(index)}
                                  className={`${MOBILE_ITEM} flex w-full cursor-pointer items-center justify-between gap-20 text-left`}
                                >
                                  {link.label}
                                  <ArrowIcon className="size-5 shrink-0 text-primary" />
                                </button>
                              ) : (
                                <Link href={link.href} onClick={() => setMobileOpen(false)} className={`${MOBILE_ITEM} block`}>
                                  {link.label}
                                </Link>
                              )}
                            </motion.li>
                          ))}
                        </ul>

                        {/* buttons + socials sit at the bottom of the full-height panel, under a divider;
                            from md the header row shows the buttons, so the block (and its line) goes */}
                        <div className="relative mt-auto pt-30 before:absolute before:top-0 before:left-1/2 before:h-px before:w-screen before:-translate-x-1/2 before:bg-[#BFBFBF]/40 md:hidden">
                        {/* the header row already shows these from md */}
                        <motion.div variants={RISE} className="flex flex-wrap gap-2 sm:gap-2.5 md:hidden">
                          <Link
                            href={data.buttons.quote.href}
                            onClick={() => setMobileOpen(false)}
                            {...pressHandlers}
                            className={`relative flex h-10 items-center rounded-full border border-primary bg-primary px-20 text-14 font-museo-sans-500 uppercase text-white before:bg-cream-background hover:text-primary focus-visible:text-primary ${BUTTON_FX}`}
                          >
                            <span className="text-trim">{data.buttons.quote.label}</span>
                          </Link>
                          <Link
                            href={data.buttons.profile.href}
                            onClick={() => setMobileOpen(false)}
                            {...pressHandlers}
                            className={`relative flex h-10 items-center rounded-full border border-secondary px-20 text-14 font-museo-sans-500 uppercase text-[#5C5C5C] before:bg-secondary hover:text-white focus-visible:text-white ${BUTTON_FX}`}
                          >
                            <span className="text-trim">{data.buttons.profile.label}</span>
                          </Link>
                        </motion.div>

                        {/* the top bar drops its socials below sm, so they live here */}
                        <motion.ul variants={RISE} className="mt-30 flex gap-1.5 sm:gap-2.5 sm:hidden">
                          {data.socials.map((social) => (
                            <li key={social.label}>
                              <a
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${social.label} (opens in a new tab)`}
                                {...pressHandlers}
                                className={`relative flex size-9 items-center justify-center rounded-full bg-primary before:bg-secondary ${BUTTON_FX}`}
                              >
                                <Image src={social.icon} alt="" width={20} height={20} className="pointer-events-none size-4" />
                              </a>
                            </li>
                          ))}
                        </motion.ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
      </div>
    </header>
  );
};

export default Header;
