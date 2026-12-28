"use client";

import { useState } from "react";
import { motion } from "motion/react";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import type { PoliciesData } from "../types";

const EASE = "duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] calm:transition-none";

const OUT = [0.16, 1, 0.3, 1] as const;
const rowDelay = (i: number) => 0.15 + Math.min(i, 5) * 0.1;
const ROW = {
  hidden: { opacity: 0, y: 50, scale: 0.96 },
  shown: (i: number) => ({ opacity: 1, y: 0, scale: 1, transition: { duration: 0.9, ease: OUT, delay: rowDelay(i) } }),
};
const ROW_TITLE = {
  hidden: { opacity: 0, x: -24 },
  shown: (i: number) => ({ opacity: 1, x: 0, transition: { duration: 0.8, ease: OUT, delay: rowDelay(i) + 0.15 } }),
};
const ROW_ICON = {
  hidden: { scale: 0, rotate: -180 },
  shown: (i: number) => ({ scale: 1, rotate: 0, transition: { duration: 0.9, ease: OUT, delay: rowDelay(i) + 0.25 } }),
};
const ROW_BODY = {
  hidden: { opacity: 0, y: 16 },
  shown: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.8, ease: OUT, delay: rowDelay(i) + 0.35 } }),
};

const Policies = ({ data }: { data: PoliciesData }) => {
  const [listOpen, setListOpen] = useState(true);
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="pt-140">
      <div className="container">
        <div className="grid gap-60 lg:grid-cols-[minmax(0,753fr)_minmax(0,802fr)] lg:items-start lg:gap-x-40 min-[1900px]:gap-x-[48px]">
          <div className="lg:pt-50 min-[1900px]:pt-[52px]">
            <SectionTitle titleOne={data.titleOne} titleTwo={data.titleTwo} />
            <Reveal index={1}>
              <div className="mt-30 flex flex-col gap-30">
                {data.paragraphs.map((text) => (
                  <p key={text} className="text-description text-text-color/60">
                    {text}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal className="lg:order-first">
            <div className="rounded-[20px] bg-cream-background p-20 md:p-30">
              <div className="flex items-center justify-between gap-20">
                <h3 className="font-museo-sans-500 text-30 leading-[1.3] tracking-[0.012em] text-text-color uppercase">{data.listTitle}</h3>
                <button
                  type="button"
                  aria-expanded={listOpen}
                  aria-controls="hse-policies-list"
                  aria-label={listOpen ? `Collapse ${data.listTitle}` : `Expand ${data.listTitle}`}
                  onClick={() => setListOpen((v) => !v)}
                  className="grid size-[40px] shrink-0 cursor-pointer place-items-center rounded-full bg-white text-primary 3xl:size-[47px]"
                >
                  <svg viewBox="0 0 18 10" fill="none" aria-hidden="true" className={`w-[17.84px] transition-transform ${EASE} ${listOpen ? "rotate-0" : "-rotate-180"}`}>
                    <path
                      d="M16.1327 0.292893C16.5232 -0.0976049 17.1563 -0.0975525 17.5468 0.292893C17.9373 0.683417 17.9373 1.31643 17.5468 1.70696L11.0273 8.22746C9.86674 9.38788 7.97292 9.38794 6.81242 8.22746L0.292893 1.70696C-0.0976311 1.31643 -0.0976311 0.683417 0.292893 0.292893C0.683417 -0.0976311 1.31643 -0.0976311 1.70696 0.292893L8.22746 6.81242C8.60694 7.19188 9.23374 7.19189 9.61321 6.81242L16.1327 0.292893Z"
                      fill="currentColor"
                    />
                  </svg>
                </button>
              </div>

              <div id="hse-policies-list" className={`grid transition-[grid-template-rows,opacity] ${EASE} ${listOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <ul inert={!listOpen} className="flex min-h-0 flex-col gap-20 overflow-hidden">
                  {data.items.map((item, i) => {
                    const active = open === i;
                    return (
                      <motion.li
                        key={item.title}
                        custom={i}
                        variants={ROW}
                        initial="hidden"
                        whileInView="shown"
                        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                        className={`rounded-[20px] bg-primary px-20 py-20 text-white ${i === 0 ? "mt-30" : ""}`}
                      >
                        <h4>
                          <button
                            type="button"
                            id={`hse-policy-${i}`}
                            aria-expanded={active}
                            aria-controls={`hse-policy-panel-${i}`}
                            onClick={() => setOpen(active ? null : i)}
                            className="flex w-full cursor-pointer items-center justify-between gap-20 text-left"
                          >
                            <motion.span custom={i} variants={ROW_TITLE} className={`text-30 leading-[1.3] tracking-[0.012em] ${active ? "font-museo-sans-700" : "font-museo-sans-300"}`}>
                              {item.title}
                            </motion.span>
                            <motion.span custom={i} variants={ROW_ICON} aria-hidden="true" className="grid size-[40px] shrink-0 place-items-center rounded-full bg-white text-primary 3xl:size-[47px]">
                              <svg viewBox="0 0 24 24" fill="none" className="size-[20px] 3xl:size-[24px]">
                                <path d="M6 12H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path
                                  d="M12 18V6"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className={`origin-center transition-[scale] [transform-box:fill-box] ${EASE} ${active ? "scale-y-0" : "scale-y-100"}`}
                                />
                              </svg>
                            </motion.span>
                          </button>
                        </h4>

                        <div
                          id={`hse-policy-panel-${i}`}
                          role="region"
                          aria-labelledby={`hse-policy-${i}`}
                          className={`grid transition-[grid-template-rows,opacity] ${EASE} ${active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                        >
                          <motion.div custom={i} variants={ROW_BODY} inert={!active} className="min-h-0 overflow-hidden">
                            <p className="pt-2.5 text-description-3 font-museo-sans-100 text-white tracking-normal">{item.description}</p>
                            <div className="mt-2.5 flex flex-wrap gap-3.5">
                              {item.documents.map((doc) => (
                                <a
                                  key={doc.lang}
                                  href={doc.href}
                                  lang={doc.lang}
                                  dir={doc.lang === "ar" ? "rtl" : undefined}
                                  className={`${doc.lang === "ar" ? "font-['Geeza_Pro','Noto_Sans_Arabic','Segoe_UI',Tahoma,sans-serif]" : ""} inline-flex h-[40px] items-center rounded-full bg-[#7DAEF21C] px-20 text-24 leading-none text-white transition-colors duration-300 hover:bg-secondary hover:text-white/60 focus-visible:bg-secondary focus-visible:text-white/60 calm:transition-none 3xl:h-[49px]`}
                                >
                                  <span className={doc.lang === "ar" ? "" : "text-trim"}>{doc.label}</span>
                                </a>
                              ))}
                            </div>
                          </motion.div>
                        </div>
                      </motion.li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Policies;
