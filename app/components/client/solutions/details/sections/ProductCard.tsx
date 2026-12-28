import Image from "next/image";
import Link from "next/link";
import type { Product } from "../types";

const ProductCard = ({ symbol, title, description, image, href }: Product) => {
  return (
    <Link
      href={href}
      className="group relative isolate flex h-[clamp(380px,23.7vw,450px)] flex-col justify-between overflow-hidden rounded-[10px] py-40 pl-40 pr-30 text-white outline-none focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
    >
      <Image src={image} alt="" fill sizes="(min-width: 1280px) 25vw, (min-width: 768px) 45vw, 85vw" className="-z-3 object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-2 bg-[linear-gradient(180deg,rgba(0,0,0,0)_50%,#000000_100%)]" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-1 bg-[linear-gradient(180deg,#365888_0%,#173250_100%)] opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:opacity-100 group-focus-visible:opacity-100 calm:transition-none"
      />

      <div className="flex items-start justify-between gap-20">
        <span
          className="flex size-[clamp(76px,5.27vw,100px)] shrink-0 items-center justify-center rounded-[7.69px] bg-primary px-[10px] text-subtitle text-white transition-colors duration-500 group-hover:bg-white group-hover:text-primary group-focus-visible:bg-white group-focus-visible:text-primary calm:transition-none"
        >
          <span className="[&_sub]:bottom-0 [&_sub]:font-museo-sans-100 [&_sub]:text-24 [&_sub]:leading-[130%] [&_sub]:tracking-[0.015em]" dangerouslySetInnerHTML={{ __html: symbol }} />
        </span>
        <span
          aria-hidden="true"
          className="grid size-12 3xl:size-15 shrink-0 place-items-center rounded-full border border-white/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 calm:transition-none"
        >
          <Image src="/assets/icons/btn-arrow-right-primary.svg" alt="" width={25} height={24} className="block size-[25.46px] -rotate-45 brightness-0 invert" />
        </span>
      </div>

      <div>
        <h3 className="text-32 leading-none tracking-[0.012em]">{title}</h3>
        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr] calm:transition-none">
          <p className="overflow-hidden text-description text-white/60 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 calm:transition-none">
            <span className="block pt-[min(var(--space-30),24px)]">{description}</span>
          </p>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
