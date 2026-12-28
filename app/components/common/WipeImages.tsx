"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import ScrollZoomImage from "@/app/components/common/ScrollZoomImage";
import { useReduceMotion } from "@/app/components/common/motionMode";

type Props = {
  images: { src: string; alt: string }[];
  active: number;
  sizes: string;
  className?: string;
  directional?: boolean;
  lazy?: boolean;
  next?: number | null;
  effect?: "wipe" | "dissolve";
  scrollZoom?: boolean;
};

const wipe = (back: boolean): Keyframe[] => [{ clipPath: back ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0%)" }];
const slide = (back: boolean): Keyframe[] => [
  { translate: back ? "10% 0" : "-10% 0", scale: 1.2 },
  { translate: "0% 0", scale: 1 },
];
const TIMING: KeyframeAnimationOptions = { duration: 750, easing: "cubic-bezier(0.65,0,0.35,1)" };

const DISSOLVE: Keyframe[] = [{ opacity: 0 }, { opacity: 1 }];
const SETTLE: Keyframe[] = [{ scale: 1.12 }, { scale: 1 }];

const WipeImages = ({ images, active, sizes, className = "", directional = false, lazy = false, next = null, effect = "wipe", scrollZoom = false }: Props) => {
  const [order, setOrder] = useState(() => [...images.map((_, i) => i).filter((i) => i !== active), active]);
  const [loaded, setLoaded] = useState<number[]>([active]);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const shown = useRef(active);
  const reduceMotion = useReduceMotion();

  if (order[order.length - 1] !== active) setOrder([...order.filter((i) => i !== active), active]);

  const wanted = [active, next].filter((i): i is number => i !== null && !loaded.includes(i));
  if (lazy && wanted.length) setLoaded([...loaded, ...new Set(wanted)]);

  useLayoutEffect(() => {
    if (shown.current === active) return;
    const back = directional && active < shown.current;
    shown.current = active;
    const layer = layers.current[active];
    if (!layer || reduceMotion) return;
    const image = layer.firstElementChild;
    const photo = layer.querySelector("img");
    [layer, image].forEach((el) => el?.getAnimations().forEach((a) => a.cancel()));
    const play = () => {
      layer.style.visibility = "";
      if (effect === "dissolve") {
        layer.animate(DISSOLVE, { duration: 900, easing: "cubic-bezier(0.4,0,0.2,1)" });
        image?.animate(SETTLE, { duration: 1600, easing: "cubic-bezier(0.16,1,0.3,1)" });
        return;
      }
      layer.animate(wipe(back), TIMING);
      image?.animate(slide(back), TIMING);
    };
    if (!photo || photo.complete) {
      play();
      return;
    }
    let current = true;
    layer.style.visibility = "hidden";
    photo
      .decode()
      .catch(() => undefined)
      .then(() => current && play());
    return () => {
      current = false;
      layer.style.visibility = "";
    };
  }, [active, directional, effect, reduceMotion]);

  return (
    <div className={`relative isolate overflow-hidden ${className}`}>
      {images.map((image, i) => (
        <div
          key={image.src}
          ref={(el) => {
            layers.current[i] = el;
          }}
          style={{ zIndex: order.indexOf(i) }}
          className="absolute inset-0 overflow-hidden"
        >
          {(!lazy || loaded.includes(i)) &&
            (scrollZoom ? (
              <ScrollZoomImage src={image.src} alt={active === i ? image.alt : ""} sizes={sizes} />
            ) : (
              <Image src={image.src} alt={active === i ? image.alt : ""} fill sizes={sizes} className="object-cover" />
            ))}
        </div>
      ))}
    </div>
  );
};

export default WipeImages;
