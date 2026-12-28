"use client";

import { useRef } from "react";
import Image from "next/image";
import { useInView } from "motion/react";
import ClipReveal from "@/app/components/common/ClipReveal";
import styles from "./PresenceMap.module.css";

const PresenceMap = ({ src }: { src: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 -z-1 aspect-[1005/837] h-full max-w-[1005px]">
      <ClipReveal to="left" className="relative size-full">
        <Image src={src} alt="" width={1005} height={837} className="size-full object-cover object-left opacity-28" />
        {inView && (
          <div className={`absolute inset-0 overflow-hidden ${styles.land}`} style={{ maskImage: `url("${src}")` }}>
            <span className={styles.wave} />
            <span className={styles.wave} />
            <span className={styles.wave} />
          </div>
        )}
      </ClipReveal>
    </div>
  );
};

export default PresenceMap;
