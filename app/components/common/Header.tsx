"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BUTTON_FX, pressHandlers } from "./buttonFx";
import { headerData } from "./data";
import { STAGE_PINNED_EVENT } from "./events";

type Props = {
  data: typeof headerData;
};

// shared 3-column grid for both rows
// fluid first column
const columns = "grid grid-cols-[clamp(140px,295px_-_(1900px_-_100vw)_/_4.27,295px)_minmax(0,1fr)_auto] items-center";

// fixed; hides on scroll down
const Header = ({ data }: Props) => {
  const [scrolledAway, setScrolledAway] = useState(false);
  // hidden while a section is pinned
  const [yielding, setYielding] = useState(false);
  const hidden = scrolledAway || yielding;
  const lastY = useRef(0);
  const headerRef = useRef<HTMLElement>(null);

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
      else if (y > lastY.current + 4) setScrolledAway(true);
      else if (y < lastY.current - 4) setScrolledAway(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // pinned state from RegionStage
  useEffect(() => {
    const onPinned = (event: Event) => setYielding((event as CustomEvent<boolean>).detail);
    window.addEventListener(STAGE_PINNED_EVENT, onPinned);
    return () => window.removeEventListener(STAGE_PINNED_EVENT, onPinned);
  }, []);

  return (
    <header
      ref={headerRef}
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
        <div className={`container h-[clamp(70px,4.526vw,86px)] ${columns}`}>
          <Link href="/" aria-label="Gulf Cryo home" className="w-fit">
            <Image src={data.logo} alt="Gulf Cryo" width={126} height={62} priority className="h-[clamp(46px,3.263vw,62px)] w-auto" />
          </Link>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex gap-30 3xl:gap-8">
              {data.nav.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-16 leading-[1.1875] text-[#5C5C5C] transition-colors duration-400 hover:text-primary tracking-[-1%] font-museo-sans-500">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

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
