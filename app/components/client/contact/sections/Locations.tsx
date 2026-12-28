"use client";

import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/free-mode";
import Reveal from "@/app/components/common/Reveal";
import { LINE, LINES } from "@/app/components/common/lineReveal";
import WipeImages from "@/app/components/common/WipeImages";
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
    <div className="grid gap-80">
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

const Locations =({ data }: { data: LocationsData }) => {
  const { countries, defaultCountry, ring, icons, mapLabel } = data;
  const [countryIndex, setCountryIndex] = useState(() => Math.max(0, countries.findIndex((c) => c.label === defaultCountry)));
  const [officeIndex, setOfficeIndex] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const swiperRef = useRef<SwiperType | null>(null);
  const reduceMotion = useReduceMotion();

  const country = countries[countryIndex];
  const office = country.offices[officeIndex] ?? country.offices[0];
  const photos = useMemo(() => countries.map((c) => ({ src: c.image, alt: "" })), [countries]);
  const swap = reduceMotion ? {} : { variants: LINES, initial: "hidden", animate: "shown", exit: "gone" };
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
    <section className="py-140">
      <div className="container">
        <Reveal>
          <div role="tablist" aria-label="Countries" className="relative after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-[#1C1C1C4D]">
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
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        </Reveal>

        <Reveal index={1} className="mt-50">
          <div role="tabpanel" id="country-panel" aria-labelledby={`country-tab-${countryIndex}`} className="overflow-hidden rounded-[10px]">
            <div className="relative aspect-[2400/713] w-full min-h-[200px] max-h-[475px] overflow-hidden bg-primary">
              <WipeImages directional lazy next={hovered} images={photos} active={countryIndex} sizes="(min-width: 1900px) 1630px, 100vw" className="size-full" />
              <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(343.5deg,rgba(74,98,150,0)_67.25%,#0A2956_91.38%)]" />
              <Image src={ring} alt="" aria-hidden="true" width={473} height={475} className="absolute left-0 top-0 h-auto w-[29%] min-w-[160px]" />
              <h2 className="absolute left-40 top-40 grid overflow-hidden font-museo-sans-700 text-30 uppercase leading-[1.3] tracking-[0.012em] text-white">
                <AnimatePresence initial={false}>
                  <motion.span key={country.title} className="col-start-1 row-start-1 whitespace-nowrap" {...rise}>
                    {country.title}
                  </motion.span>
                </AnimatePresence>
              </h2>
            </div>

            <div className="grid rounded-b-[10px] border border-t-0 border-[#1C1C1C4D] lg:grid-cols-[41.5%_1fr]">
              <ul className="border-b border-[#1C1C1C4D] lg:border-r lg:border-b-0">
                {country.offices.map((o, i) => {
                  const active = o === office;
                  return (
                    <li key={o.name} className="border-b border-[#1C1C1C4D] last:border-b-0">
                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() => setOfficeIndex(i)}
                        className={`w-full cursor-pointer p-[min(var(--space-40),39px)] text-left text-24 uppercase leading-[1.3] tracking-[0.015em] transition-colors duration-300 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary ${active ? "font-museo-sans-700 text-text-color" : "font-museo-sans-300 text-text-color/80 hover:text-text-color"}`}
                      >
                        {o.name}
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="pt-[min(var(--space-40),39px)] pb-70 pl-40 pr-40 lg:pl-70 min-[1900px]:pl-[76px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={`${country.label}-${office.name}`} {...swap}>
                    <OfficeDetails office={office} icons={icons} mapLabel={mapLabel} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Locations;
