"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type FocusEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BUTTON_FX, pressHandlers } from "./buttonFx";
import { headerData } from "./data";
import { STAGE_PINNED_EVENT } from "./events";
import MegaMenu from "./MegaMenu";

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
  const reduceMotion = useReducedMotion();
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
      if (pinned) setOpenIndex(null);
    };
    window.addEventListener(STAGE_PINNED_EVENT, onPinned);
    return () => window.removeEventListener(STAGE_PINNED_EVENT, onPinned);
  }, []);

  return (
    <header
      ref={headerRef}
      style={{ "--nav-col": NAV_COL } as CSSProperties}
      className={`fixed inset-x-0 top-0 z-50 shadow-[0_1px_6px_rgb(19_41_66/0.08)] transition-transform duration-500 ease-out ${hidden ? "-translate-y-full" : "translate-y-0"}`}
    >
      {/* row 1: — | quick links | socials */}
      <div className="hidden bg-primary text-white xl:block">
        <div className={`container h-[50px] ${columns}`}>
          <span aria-hidden="true" /> 
          <ul className="flex gap-6">
            {data.topLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="font-museo-sans-500 text-14 leading-[1.21428571] transition-colors duration-400 tracking-[-1%] hover:text-secondary">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="flex gap-1">
            {data.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} (opens in a new tab)`}
                  {...pressHandlers}
                  className={`relative flex size-8 3xl:size-[34px] items-center justify-center rounded-full border border-white hover:border-secondary before:bg-secondary ${BUTTON_FX}`}
                >
                  <Image src={social.icon} alt="" width={20} height={20} className="size-4 3xl:size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* row 2: logo | main nav | search + buttons */}
      <div className="bg-cream-background">
        <div ref={rowRef} className={`container relative h-[clamp(70px,4.526vw,86px)] ${columns}`}>
          <Link href="/" aria-label="Gulf Cryo home" className="w-fit">
            <Image src={data.logo} alt="Gulf Cryo" width={126} height={62} priority className="h-[clamp(46px,3.263vw,62px)] w-auto" />
          </Link>

          {/* full row height so the pointer can travel straight down into the panel */}
          <nav ref={navRef} aria-label="Main" onBlur={onMenuBlur} className="hidden self-stretch xl:block">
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
                className="absolute top-full hidden border-t border-[#BFBFBF]/40 bg-cream-background p-30 shadow-[0_12px_24px_rgb(19_41_66/0.1)] xl:block"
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

          <div className="col-start-3 flex items-center gap-2.5">
            <Link
              href={data.search.href}
              aria-label={data.search.label}
              {...pressHandlers}
              className={`group relative flex size-10 3xl:size-12.5 items-center justify-center rounded-full border border-secondary before:bg-secondary ${BUTTON_FX}`}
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
              {data.buttons.quote.label}
            </Link>
            <Link
              href={data.buttons.profile.href}
              {...pressHandlers}
              className={`relative hidden h-10 3xl:h-12.5 items-center rounded-full border border-secondary px-20 min-[1900px]:px-5.5 text-16 font-museo-sans-500 leading-[110.00000000000001%] uppercase text-[#5C5C5C] before:bg-secondary hover:text-white focus-visible:text-white md:flex ${BUTTON_FX}`}
            >
              {data.buttons.profile.label}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
