import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "@/app/components/common/ArrowIcon";
import { deliveryData } from "../data";

type Props = (typeof deliveryData.partners)[number] & {
  active: boolean;
  onActivate: () => void;
};


const PartnerCard = ({ name, description, image, imageAlt, href, stats, footer, active, onActivate }: Props) => {
  return (
    <Link
      href={href}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      // overflow-clip (not hidden) keeps the content-based minimum height, so the card can grow past its ratio
      className="relative isolate flex flex-1 aspect-527/686 flex-col overflow-clip rounded-[10px] bg-cream-background"
    >
      {/* active background: primary at the top → #6181B4 at the bottom; a separate layer so it can fade in */}
      <span
        aria-hidden="true"
        className={`absolute inset-0 -z-10 bg-linear-to-b from-primary to-[#6181B4] transition-opacity duration-500 ${active ? "opacity-100" : "opacity-0"}`}
      />

      {/* image sits on top of the layout: 337 tall inactive, 255 active, so shrinking it never reflows the card */}
      <div className="absolute inset-x-0 top-0">
        <div
          className={`relative overflow-hidden rounded-[10px] transition-[padding] duration-500 ease-out ${active ? "pt-[48.39%]" : "pt-[63.95%]"}`}
        >
          <Image src={image} alt={imageAlt} fill className="object-cover" />
          {/* inactive only: darkens the lower half of the image */}
          <span
            aria-hidden="true"
            className={`absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_49.85%,rgba(0,0,0,0.2)_100%)] transition-opacity duration-500 ${active ? "opacity-0" : "opacity-100"}`}
          />
        </div>
      </div>

      {/* reserves the active image height in the flow */}
      <div aria-hidden="true" className="shrink-0 pt-[48.39%]" />

      {/* both states share one grid cell, so this section is as tall as the larger of the two */}
      <div className="grid flex-1">
        {/* inactive: name, description, outlined arrow at the bottom; the extra top padding clears the taller image */}
        <div
          className={`col-start-1 row-start-1 flex flex-col px-30 pt-[calc(15.56%+var(--space-50))] pb-40 transition-opacity duration-300 ${active ? "opacity-0" : "opacity-100 delay-150"}`}
        >
          <h3 className="text-subtitle text-text-color uppercase">{name}</h3>
          <p className="mt-[10px] text-description-3 text-text-color/60">{description}</p>
          <span className="mt-auto flex size-12 3xl:size-15 items-center justify-center rounded-full border border-secondary text-secondary">
            <ArrowIcon className="size-5 3xl:size-6.5 -rotate-45 text-primary" />
          </span>
        </div>

        {/* active: name with filled arrow, stats, footer note */}
        <div
          className={`col-start-1 row-start-1 flex flex-col px-30 py-40 text-white transition-opacity duration-300 ${active ? "opacity-100 delay-150" : "opacity-0"}`}
        >
          <div className="flex items-center justify-between gap-20">
            <h3 className="text-subtitle uppercase">{name}</h3>
            <span className="flex size-12 3xl:size-15 shrink-0 items-center justify-center rounded-full bg-secondary">
              <ArrowIcon className="size-5 3xl:size-6.5 -rotate-45" />
            </span>
          </div>

          <dl className="mt-50 flex flex-col">
            {stats.map((stat, i) => (
              <div key={stat.label} className={`flex items-baseline gap-2.5 ${i > 0 ? "mt-6 border-t border-white/20 pt-6" : ""}`}>
                <dt className="shrink-0 font-museo-sans-300 text-50 leading-[0.8]">{stat.value}</dt>
                <dd className="min-w-0 text-description leading-[-1%] line-clamp-1" title={stat.label}>
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>

          {/* mt-auto pushes the note to the bottom; pt-30 is the minimum gap above it */}
          {footer && (
            <div className="pt-50">
              <p className="rounded-[8px] bg-white/10 px-[17px] py-3 text-description text-white/80 leading-[-1%]" title={footer}>
                <span className="line-clamp-1">{footer}</span>
              </p>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

export default PartnerCard;
