"use client";

import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/free-mode";
import { LINE, LINES } from "@/app/components/common/lineReveal";
import WipeImages from "@/app/components/common/WipeImages";
import StackedPanel from "@/app/components/common/StackedPanel";
import useStackedTabs from "@/app/components/common/useStackedTabs";
import styles from "@/app/components/common/Breathe.module.css";
import RichText from "@/app/components/common/RichText";
import { useReduceMotion } from "@/app/components/common/motionMode";
import type { LocationsData, Office } from "../types";

const WIPE_EASE = [0.65, 0, 0.35, 1] as const;
const telHref = (n: string) => `tel:${n.split("/")[0].replace(/[^\d+]/g, "")}`;

const ContactLine = ({ icon, children }: { icon: string; children: React.ReactNode }) => (
  <motion.div variants={LINE} className="flex items-center gap-[min(var(--space-20),16px)]">
    <Image src={icon} alt="" aria-hidden="true" width={28} height={28} className="size-[clamp(20px,1.5vw,28px)] shrink-0" />
    {children}
  </motion.div>
);

const OfficeDetails = ({ office, icons, mapLabel }: { office: Office } & Pick<LocationsData, "icons" | "mapLabel">) => {
  return (
    <div className="grid gap-50 lg:gap-80">
      <div>
        <motion.address variants={LINE} className="not-italic">
          <RichText html={office.address} className="[&_p]:text-text-color!" />
        </motion.address>
        {office.map && (
          <motion.a variants={LINE} href={office.map} target="_blank" rel="noopener noreferrer" className="mt-[min(var(--space-30),29px)] inline-block font-museo-sans-700 text-24 leading-[130%] tracking-[0.015em] text-secondary underline underline-offset-4 transition-colors duration-300 hover:text-primary">
            {mapLabel}
          </motion.a>
        )}
      </div>

      <div className="grid gap-[min(var(--space-40),38px)] text-24 leading-[130%] tracking-[0.015em]">
        {(office.phones.length > 0 || office.fax) && (
          <div className="flex flex-wrap gap-x-[min(var(--space-60),53px)] gap-y-[min(var(--space-40),38px)]">
            {office.phones.map((phone) => (
              <ContactLine key={phone} icon={icons.phone}>
                <a href={telHref(phone)} className="transition-colors duration-300 hover:text-secondary">
                  <span className="sr-only">Phone: </span>
                  {phone}
                </a>
              </ContactLine>
            ))}
            {office.fax && (
              <ContactLine icon={icons.fax}>
                <span>
                  <span className="sr-only">Fax: </span>
                  {office.fax}
                </span>
              </ContactLine>
            )}
          </div>
        )}
        <ContactLine icon={icons.mail}>
          <a href={`mailto:${office.email}`} className="break-all transition-colors duration-300 hover:text-secondary">
            {office.email}
          </a>
        </ContactLine>
        {office.website && (
          <ContactLine icon={icons.web}>
            <a href={`https://${office.website.replace(/^https?:\/\//, "")}`} target="_blank" rel="noopener noreferrer" className="break-all transition-colors duration-300 hover:text-secondary">
              {office.website}
            </a>
          </ContactLine>
        )}
      </div>
    </div>
  );
};

const OUT = [0.16, 1, 0.3, 1] as const;
const TAB = {
  hidden: { opacity: 0, y: 26 },
  shown: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.8, ease: OUT, delay: 0.1 + i * 0.06 } }),
};
const PHOTO = {
  hidden: { clipPath: "inset(0% 0% 100% 0%)" },
  shown: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.2, ease: WIPE_EASE }, transitionEnd: { clipPath: "none" } },
};
const ZOOM = {
  hidden: { scale: 1.25 },
  shown: { scale: 1, transition: { duration: 1.9, ease: OUT, delay: 0.1 } },
};
const RING = {
  hidden: { opacity: 0, x: "-30%", scale: 0.85 },
  shown: { opacity: 1, x: "0%", scale: 1, transition: { duration: 1.4, ease: OUT, delay: 0.5 } },
};
const TITLE = {
  hidden: { y: "110%" },
  shown: { y: "0%", transition: { duration: 0.9, ease: OUT, delay: 0.7 } },
};
const TABLE = {
  hidden: { clipPath: "inset(0% 0% 100% 0%)" },
  shown: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.9, ease: WIPE_EASE, delay: 0.45 }, transitionEnd: { clipPath: "none" } },
};
const OFFICE = {
  hidden: { opacity: 0, x: -24 },
  shown: (i: number) => ({ opacity: 1, x: 0, transition: { duration: 0.8, ease: OUT, delay: 0.2 + i * 0.1 } }),
};

const Locations =({ data }: { data: LocationsData }) => {
  const { countries, defaultCountry, ring, icons, mapLabel } = data;
  const [countryIndex, setCountryIndex] = useState(() => Math.max(0, countries.findIndex((c) => c.label === defaultCountry)));
  const { activeIndex: officeIndex, setActiveIndex: setOfficeIndex, select: selectOffice } = useStackedTabs("office");
  const [hovered, setHovered] = useState<number | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const swiperRef = useRef<SwiperType | null>(null);
  const reduceMotion = useReduceMotion();
  const tabsRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);
  const tabsIn = useInView(tabsRef, { once: true, margin: "0px 0px -8% 0px" });
  const photoIn = useInView(photoRef, { once: true, margin: "0px 0px -20% 0px" });
  const tableIn = useInView(tableRef, { once: true, margin: "0px 0px -10% 0px" });

  const country = countries[countryIndex];
  const office = country.offices[officeIndex] ?? country.offices[0];
  const photos = useMemo(() => countries.map((c) => ({ src: c.image, alt: "" })), [countries]);
  const swap = reduceMotion ? {} : { variants: LINES, initial: "hidden", animate: tableIn ? "shown" : "hidden", exit: "gone" };
  const rise = reduceMotion ? {} : { initial: { y: "110%" }, animate: { y: "0%" }, exit: { y: "-110%" }, transition: { duration: 0.75, ease: WIPE_EASE } };

  const selectCountry = (i: number) => {
    setCountryIndex(i);
    setOfficeIndex(0);
    const swiper = swiperRef.current;
    if (swiper && !swiper.slides[i]?.classList.contains("swiper-slide-fully-visible")) swiper.slideTo(i);
  };

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    const edge = { Home: 0, End: countries.length - 1 }[e.key];
    if (step === undefined && edge === undefined) return;
    e.preventDefault();
    const next = edge ?? (countryIndex + step! + countries.length) % countries.length;
    selectCountry(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="locations" className="py-140">
      <div className="container">
        <motion.div ref={tabsRef} initial="hidden" animate={tabsIn ? "shown" : "hidden"}>
          <div
            role="tablist"
            aria-label="Countries"
            className={`relative after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-[#1C1C1C4D] after:transition-[scale] after:duration-1200 after:ease-[cubic-bezier(0.65,0,0.35,1)] calm:after:transition-none ${tabsIn ? "after:scale-x-100" : "after:scale-x-0"}`}
          >
            <Swiper
              modules={[FreeMode]}
              slidesPerView="auto"
              initialSlide={countryIndex}
              freeMode
              grabCursor
              watchSlidesProgress
              onSwiper={(s) => {
                swiperRef.current = s;
              }}
              className="relative z-1 overflow-x-clip! overflow-y-visible!"
            >
              {countries.map((c, i) => {
                const active = i === countryIndex;
                return (
                  <SwiperSlide key={c.label} className="w-auto! pr-70 first:pl-[15px] last:pr-[15px]">
                    <motion.div custom={i} variants={TAB}>
                      <button
                        ref={(el) => {
                          tabs.current[i] = el;
                        }}
                        type="button"
                        role="tab"
                        id={`country-tab-${i}`}
                        aria-selected={active}
                        aria-controls="country-panel"
                        tabIndex={active ? 0 : -1}
                        onClick={() => selectCountry(i)}
                        onPointerEnter={() => setHovered(i)}
                        onKeyDown={onTabKey}
                        className={`relative flex cursor-pointer items-end whitespace-nowrap pb-[12px] text-24 3xl:h-[55px] uppercase tracking-[0.015em] transition-colors duration-300 after:absolute after:-inset-x-[15px] after:bottom-0 after:h-[5px] after:origin-center after:bg-secondary after:transition-[scale] after:duration-400 after:ease-[cubic-bezier(0.65,0,0.35,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary calm:after:transition-none ${active ? "text-text-color after:scale-x-100" : "text-text-color/60 after:scale-x-0 hover:text-text-color"}`}
                      >
                        {c.label}
                      </button>
                    </motion.div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        </motion.div>

        <div className="mt-50">
          <div role="tabpanel" id="country-panel" aria-labelledby={`country-tab-${countryIndex}`} className="overflow-hidden rounded-[10px]">
            <div ref={photoRef}>
              <motion.div variants={PHOTO} initial="hidden" animate={photoIn ? "shown" : "hidden"} className="relative aspect-[2400/713] w-full min-h-[200px] max-h-[475px] overflow-hidden bg-primary">
                <motion.div variants={ZOOM} className="size-full">
                  <WipeImages directional lazy next={hovered} images={photos} active={countryIndex} sizes="(min-width: 1900px) 1630px, 100vw" className="size-full" />
                </motion.div>
                <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(343.5deg,rgba(74,98,150,0)_67.25%,#0A2956_91.38%)]" />
                <motion.div variants={RING} aria-hidden="true" className="absolute left-0 top-0 w-[29%] min-w-[160px] origin-left">
                  <Image src={ring} alt="" width={473} height={475} className={`${styles.breathe} ${styles.more} h-auto w-full origin-left`} />
                </motion.div>
                <h2 className="absolute left-40 top-40 grid overflow-hidden font-museo-sans-700 text-30 uppercase leading-[1.3] tracking-[0.012em] text-white">
                  <motion.span variants={TITLE} className="grid">
                    <AnimatePresence initial={false}>
                      <motion.span key={country.title} className="col-start-1 row-start-1 whitespace-nowrap" {...rise}>
                        {country.title}
                      </motion.span>
                    </AnimatePresence>
                  </motion.span>
                </h2>
              </motion.div>
            </div>

            <div ref={tableRef}>
              <motion.div variants={TABLE} initial="hidden" animate={tableIn ? "shown" : "hidden"} className="grid rounded-b-[10px] border border-t-0 border-[#1C1C1C4D] lg:grid-cols-[41.5%_1fr]">
                <ul className="border-[#1C1C1C4D] [overflow-anchor:none] lg:border-r">
                  {country.offices.map((o, i) => {
                    const active = o === office;
                    return (
                      <motion.li key={o.name} custom={i} variants={OFFICE} className="border-b border-[#1C1C1C4D] last:border-b-0">
                        <button
                          type="button"
                          id={`office-tab-${i}`}
                          aria-pressed={active}
                          aria-controls={`office-panel-${i}`}
                          onClick={(event) => selectOffice(event.currentTarget, i)}
                          className={`w-full scroll-mt-(--header-h) cursor-pointer p-[min(var(--space-40),39px)] text-left text-24 uppercase leading-[1.3] tracking-[0.015em] transition-colors duration-300 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary ${active ? "font-museo-sans-700 text-text-color" : "font-museo-sans-300 text-text-color/80 hover:text-text-color"}`}
                        >
                          {o.name}
                        </button>

                        <StackedPanel role="group" prefix="office" index={i} active={active}>
                          <div className="px-40 pb-40">
                            <OfficeDetails office={o} icons={icons} mapLabel={mapLabel} />
                          </div>
                        </StackedPanel>
                      </motion.li>
                    );
                  })}
                </ul>

                <div className="pt-[min(var(--space-40),39px)] pb-70 pr-40 max-lg:hidden lg:pl-70 min-[1900px]:pl-[76px]">
                  <AnimatePresence mode="wait">
                    <motion.div key={`${country.label}-${office.name}`} {...swap}>
                      <OfficeDetails office={office} icons={icons} mapLabel={mapLabel} />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Locations;
