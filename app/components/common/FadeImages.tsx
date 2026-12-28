"use client";

import { useEffect, useRef, useState } from "react";
import Image, { getImageProps } from "next/image";
import { useInView } from "motion/react";
import { useReduceMotion } from "@/app/components/common/motionMode";

type Props = {
  images: string[];
  active: number;
  sizes: string;
  className?: string;
};

type LayerProps = {
  src: string;
  sizes: string;
  first: boolean;
  onDone: () => void;
};

const Layer = ({ src, sizes, first, onDone }: LayerProps) => {
  const layerRef = useRef<HTMLDivElement>(null);
  const done = useRef(onDone);
  const reduceMotion = useReduceMotion();
  const instant = first || Boolean(reduceMotion);
  const still = useRef(instant);

  useEffect(() => {
    const layer = layerRef.current;
    const photo = layer?.querySelector("img");
    if (!layer || !photo || first) return;
    let current = true;
    const running: Animation[] = [];
    photo
      .decode()
      .catch(() => undefined)
      .then(() => {
        if (!current) return;
        layer.style.opacity = "1";
        if (still.current) {
          done.current();
          return;
        }
        const fade = layer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: "cubic-bezier(0.4,0,0.2,1)" });
        const settle = photo.animate([{ scale: 1.1 }, { scale: 1 }], { duration: 1800, easing: "cubic-bezier(0.16,1,0.3,1)" });
        running.push(fade, settle);
        fade.onfinish = () => done.current();
      });
    return () => {
      current = false;
      running.forEach((animation) => animation.cancel());
    };
  }, [first]);

  return (
    <div ref={layerRef} style={first ? undefined : { opacity: 0 }} className="absolute inset-0 overflow-hidden">
      <Image src={src} alt="" fill sizes={sizes} loading={first ? "lazy" : "eager"} className="object-cover" />
    </div>
  );
};

const FadeImages = ({ images, active, sizes, className = "" }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true });
  const [stack, setStack] = useState([{ id: 0, index: active }]);
  const top = stack[stack.length - 1];

  if (top.index !== active) setStack([...stack, { id: top.id + 1, index: active }]);

  useEffect(() => {
    if (!near) return;
    const loaders = images.map((src) => {
      const { props } = getImageProps({ src, alt: "", fill: true, sizes });
      const loader = new window.Image();
      loader.sizes = props.sizes ?? "";
      loader.srcset = props.srcSet ?? "";
      return loader;
    });
    return () => loaders.forEach((loader) => loader.removeAttribute("srcset"));
  }, [near, images, sizes]);

  return (
    <div ref={ref} aria-hidden="true" className={`overflow-hidden ${className}`}>
      {stack.map(({ id, index }) => (
        <Layer key={id} src={images[index]} sizes={sizes} first={id === 0} onDone={() => setStack((layers) => layers.filter((layer) => layer.id >= id))} />
      ))}
    </div>
  );
};

export default FadeImages;
