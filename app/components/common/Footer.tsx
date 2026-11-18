"use client";

import { useRef, useState } from "react";
import { useInView } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { BUTTON_FX, pressHandlers } from "./buttonFx";
import { footerData } from "./data";
import CommonButton from "./CommonButton";
import styles from "./Breathe.module.css";
import Reveal from "./Reveal";

type Props = {
  data: typeof footerData;
};

const EASE = "duration-400 ease-[cubic-bezier(0.4,0,0.2,1)]";

const Footer = ({ data }: Props) => {
  // open accordion column on mobile
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // the sticky footer is always "on screen" to the browser, so its reveal is triggered by a
  // marker at the end of the page content — it reaches the screen as the page lifts off
  const markerRef = useRef<HTMLDivElement>(null);
  const shown = useInView(markerRef, { once: true, margin: "0px 0px -10% 0px" });

  return (
    <>
    <div ref={markerRef} aria-hidden="true" />
    {/* on large, tall-enough screens it sticks to the bottom behind the page, so the page lifts off it */}
    <footer className="relative isolate overflow-hidden bg-primary text-white lg:[@media(min-height:700px)]:sticky lg:[@media(min-height:700px)]:bottom-0">
      {/* decorative left shape */}
      <Image
        src={data.shape}
        alt=""
        aria-hidden="true"
        width={835}
        height={838}
        className={`${styles.breathe} ${styles.more} pointer-events-none absolute top-0 left-0 origin-left -z-10 h-full w-auto max-w-none`}
      />

      <div className="container pt-120 min-[1900px]:pt-[123px]">
        {/* top: logo + brochure */}
        <Reveal show={shown}>
          <div className="flex flex-wrap items-end justify-between gap-40 border-b border-white/30 pb-40 min-[1900px]:pb-[46px]">
            <Link href="/" aria-label="Gulf Cryo home" className="w-[clamp(160px,14vw,266px)]">
              <Image src={data.logo} alt="Gulf Cryo" width={266} height={131} className="h-auto w-full pointer-events-none" />
            </Link>
            <CommonButton label={data.brochure.label} href={data.brochure.href} variant="secondary" direction="down" />
          </div>
        </Reveal>

        {/* middle: about + socials, then the link columns */}
        {/* lg–2xl: about + socials share one row, the four link columns sit below; 2xl+: side by side */}
        <div className="flex flex-col gap-60 pt-40 sm:pt-80 lg:w-[92%] lg:pb-80 2xl:w-auto 2xl:flex-row 2xl:justify-between">
          <Reveal show={shown} index={1}>
          <div className="max-w-[340px] lg:flex lg:max-w-none lg:items-center lg:justify-between lg:gap-60 2xl:block 2xl:max-w-[340px]">
            <p className="text-15 uppercase leading-[1.6] tracking-[0.024em] lg:max-w-[260px] 2xl:max-w-none">{data.about}</p>
            <ul className="mt-30 flex gap-2.5 lg:mt-0 lg:shrink-0 2xl:mt-30">
              {data.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} (opens in a new tab)`}
                    {...pressHandlers}
                    className={`relative flex size-9 md:size-11.5 items-center justify-center rounded-full bg-white/10 before:bg-secondary ${BUTTON_FX}`}
                  >
                    <Image src={social.icon} alt="" width={20} height={20} className="pointer-events-none size-4 3xl:size-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          </Reveal>

          {/* below lg each column is an accordion (one open at a time); lg+ shows plain columns */}
          <nav aria-label="Footer" className="flex flex-col max-lg:border-t max-lg:border-white/20 lg:grid lg:grid-cols-[repeat(4,auto)] lg:justify-between lg:gap-x-60 2xl:flex 2xl:flex-row 2xl:gap-x-90">
            {data.columns.map((column, index) => {
              const open = openIndex === index;
              const panelId = `footer-col-${index}`;
              return (
                <Reveal key={column.title} show={shown} index={2 + index}>
                <div className="max-lg:border-b max-lg:border-white/20">
                  <h3 className="text-16 font-museo-sans-700 uppercase leading-[1.1875] tracking-[0.0225em]">
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(open ? null : index)}
                      className="flex w-full cursor-pointer items-center justify-between gap-20 py-20 text-left uppercase lg:hidden"
                    >
                      {column.title}
                      {/* plus that turns into a minus */}
                      <span aria-hidden="true" className="relative size-3.5 shrink-0">
                        <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white" />
                        <span
                          className={`absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white transition-transform ${EASE} ${open ? "rotate-90" : ""}`}
                        />
                      </span>
                    </button>
                    <span className="max-lg:hidden">{column.title}</span>
                  </h3>
                  {/* 0fr → 1fr animates the height; invisible keeps closed links out of the tab order */}
                  <div
                    id={panelId}
                    className={`grid transition-[grid-template-rows,visibility] ${EASE} lg:visible lg:grid-rows-[1fr] ${
                      open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <ul className="flex flex-col gap-5 max-lg:pb-30 lg:mt-30 min-[1900px]:mt-8">
                        {column.links.map((link) => (
                          <li key={link.label}>
                            <Link
                              href={link.href}
                              className="block w-fit text-15 uppercase leading-[120%] tracking-[0.024em] text-white transition-all duration-400 hover:text-secondary font-museo-sans-300"
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                </Reveal>
              );
            })}
          </nav>
        </div>

        {/* bottom: copyright + countries */}
        <Reveal show={shown} index={6}>
          <div className="flex flex-col gap-20 border-white/30 py-50 lg:border-t text-15 leading-[1.6] md:leading-[120%] tracking-[0.024em] text-white/60 lg:flex-row lg:items-center">
            <p>{data.copyright}</p>
            <p className="lg:ml-[27.3%]">{data.countries.join(" · ")}</p>
          </div>
        </Reveal>
      </div>
    </footer>
    </>
  );
};

export default Footer;
