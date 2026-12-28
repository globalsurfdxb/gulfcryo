"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type Props = {
  title: string;
};

const ShareArticle = ({ title }: Props) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({ title, url }).catch(() => {});
      return;
    }
    await navigator.clipboard?.writeText(url);
    setCopied(true);
  };

  return (
    <button
      type="button"
      onClick={share}
      className="group inline-flex cursor-pointer items-center gap-3 lg:gap-6 outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      <Image src="/assets/icons/share.svg" alt="" width={40} height={45} className="h-[27px] w-6 lg:h-[45px] lg:w-10 transition-transform duration-500 group-hover:scale-110 calm:transition-none" />
      <span className="text-subtitle max-lg:text-[18px] text-text-color/70 transition-colors duration-500 group-hover:text-primary group-focus-visible:text-primary calm:transition-none" aria-live="polite">
        {copied ? "Link Copied" : "Share Article"}
      </span>
    </button>
  );
};

export default ShareArticle;
