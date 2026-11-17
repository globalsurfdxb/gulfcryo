"use client";

import Image from "next/image";
import Link from "next/link";
import { BUTTON_FX, pressHandlers } from "./buttonFx";
import { footerData } from "./data";
import CommonButton from "./CommonButton";
import styles from "./Breathe.module.css";

type Props = {
  data: typeof footerData;
};

const Footer = ({ data }: Props) => {
  return (
    // on large, tall-enough screens it sticks to the bottom behind the page, so the page lifts off it
    <footer className="relative isolate overflow-hidden bg-primary text-white lg:[@media(min-height:700px)]:sticky lg:[@media(min-height:700px)]:bottom-0">
      {/* decorative left shape */}
      <Image
        src={data.shape}
        alt=""
        aria-hidden="true"
        width={835}
        height={838}
        className={`${styles.breathe} pointer-events-none absolute top-0 left-0 origin-left -z-10 h-full w-auto max-w-none`}
      />

      <div className="container pt-120 min-[1900px]:pt-[123px]">
        {/* top: logo + brochure */}
        <div className="flex flex-wrap items-end justify-between gap-40 border-b border-white/30 pb-40 min-[1900px]:pb-[46px]">
          <Link href="/" aria-label="Gulf Cryo home" className="w-[clamp(160px,14vw,266px)]">
            <Image src={data.logo} alt="Gulf Cryo" width={266} height={131} className="h-auto w-full pointer-events-none" />
          </Link>
          <CommonButton label={data.brochure.label} href={data.brochure.href} variant="secondary" direction="down" />
        </div>

        {/* middle: about + socials, then the link columns */}
        <div className="flex flex-col gap-60 pt-80 pb-80 lg:flex-row lg:justify-between">
          <div className="max-w-[340px]">
            <p className="text-15 uppercase leading-[1.6] tracking-[0.024em]">{data.about}</p>
            <ul className="mt-30 flex gap-2.5">
              {data.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} (opens in a new tab)`}
                    {...pressHandlers}
                    className={`relative flex size-11.5 items-center justify-center rounded-full bg-white/10 before:bg-secondary ${BUTTON_FX}`}
                  >
                    <Image src={social.icon} alt="" width={20} height={20} className="pointer-events-none size-4 3xl:size-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-40 gap-y-50 md:flex md:gap-x-90">
            {data.columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-16 font-museo-sans-700 uppercase leading-[1.1875] tracking-[0.0225em]">{column.title}</h3>
                <ul className="mt-30 min-[1900px]:mt-8 flex flex-col gap-5">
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
            ))}
          </nav>
        </div>

        {/* bottom: copyright + countries */}
        <div className="flex flex-col gap-20 border-t border-white/30 py-50 text-15 leading-[120%] tracking-[0.024em] text-white/60 lg:flex-row lg:items-center">
          <p>{data.copyright}</p>
          <p className="lg:ml-[27.3%]">{data.countries.join(" · ")}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
