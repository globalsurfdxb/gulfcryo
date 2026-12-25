import Image from "next/image";
import Reveal from "@/app/components/common/Reveal";
import ArrowIcon from "@/app/components/common/ArrowIcon";
import SplitHeader from "../sub-sections/SplitHeader";
import type { ReportChange, ReportsData } from "../types";

const COLS = "grid grid-cols-[minmax(0,845fr)_minmax(0,312fr)_minmax(0,286fr)] items-center min-[1900px]:grid-cols-[920px_313px_minmax(0,1fr)]";
const GOOD = "bg-secondary";
const BAD = "bg-[#DC2626]";

const Pill = ({ change }: { change: ReportChange }) => (
  <span className={`inline-flex h-[44px] items-center gap-[10px] rounded-[12px] px-[24px] font-museo-sans-300 text-24 leading-none text-white 3xl:h-[51px] ${change.improved ? GOOD : BAD}`}>
    <Image src="/assets/icons/arrow-up.svg" alt="" aria-hidden="true" width={24} height={24} className={`size-5 3xl:size-6 ${change.trend === "down" ? "rotate-180" : ""}`} />
    <span>
      <span className="sr-only">{change.trend === "up" ? "Up " : "Down "}</span>
      {change.value}
    </span>
  </span>
);

const Reports = ({ data }: { data: ReportsData }) => {
  return (
    <section className="py-140">
      <div className="container">
        <SplitHeader titleOne={data.titleOne} titleTwo={data.titleTwo} lineSpacing="mt-[18px] mb-60" />

        <Reveal index={1}>
          <div className="relative overflow-hidden rounded-[20px] bg-white bg-[linear-gradient(250.44deg,rgba(150,179,221,0.1)_24.76%,rgba(54,88,136,0.1)_89.35%)] before:pointer-events-none before:absolute before:inset-0 before:z-1 before:rounded-[inherit] before:p-[3px] before:bg-[linear-gradient(180deg,rgba(54,88,136,0.1)_0%,rgba(197,221,255,0.1)_100%)] before:[mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)]">
            <div className="flex flex-col gap-30 border-b border-[#1C1C1C4D] px-30 pt-30 pb-60 md:flex-row md:items-end md:justify-between 3xl:px-40 3xl:pt-40">
              <div>
                <h3 className="font-museo-sans-500 text-30 leading-[1.3] tracking-[0.36px] text-text-color uppercase">{data.panelTitle}</h3>
                <p className="mt-20 text-description tracking-[0.36px] text-text-color/60">{data.panelDescription}</p>
              </div>
              <a href={data.download.href} className="group flex shrink-0 items-center gap-20">
                <span className="font-museo-sans-500 text-16 tracking-[0.02em] text-text-color uppercase">{data.download.label}</span>
                <span className="grid size-[48px] place-items-center rounded-full bg-secondary text-white transition-colors duration-300 group-hover:bg-primary calm:transition-none 3xl:size-[58px]">
                  <ArrowIcon className="size-5 rotate-90 transition-[translate] duration-300 group-hover:translate-y-1 calm:transition-none md:size-6" />
                </span>
              </a>
            </div>

            <div className="overflow-x-auto px-20 pt-50 pb-50 md:px-40 min-[1900px]:px-[42px] min-[1900px]:pb-[54px]">
              <table className="block w-full min-w-[760px] text-left">
                <thead className="block">
                  <tr className={COLS}>
                    <th scope="col" className="pl-80 min-[1900px]:pl-[79px] font-museo-sans-700 text-24 leading-[1.3] tracking-[0.36px] text-text-color uppercase">{data.metricLabel}</th>
                    {data.columns.map((col) => (
                      <th key={col} scope="col" className="font-museo-sans-700 text-24 leading-[1.3] tracking-[0.36px] text-text-color uppercase">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="mt-[24px] grid gap-20">
                  {data.metrics.map((metric) => (
                    <tr key={metric.label} className={`${COLS} rounded-[10px] bg-white py-20 shadow-[0_0_0_2px_#3658880D]`}>
                      <th scope="row" className="pr-30 pl-80 min-[1900px]:pl-[79px] font-museo-sans-300 text-30 leading-[1.3] tracking-[0.36px] text-text-color">
                        {metric.label}
                      </th>
                      {metric.changes.map((change, i) => (
                        <td key={i}>
                          <Pill change={change} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>

              <ul className="mt-20 flex flex-wrap justify-end gap-x-60 gap-y-20">
                <li className="flex items-center gap-20 font-museo-sans-300 text-24 leading-[1.3] tracking-[0.36px] text-[#1C1C1C99]">
                  <span aria-hidden="true" className="size-[18px] rounded-full bg-secondary 3xl:size-6" />
                  {data.legend.improvement}
                </li>
                <li className="flex items-center gap-20 font-museo-sans-300 text-24 leading-[1.3] tracking-[0.36px] text-[#1C1C1C99]">
                  <span aria-hidden="true" className={`size-[18px] rounded-full 3xl:size-6 ${BAD}`} />
                  {data.legend.regression}
                </li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Reports;
