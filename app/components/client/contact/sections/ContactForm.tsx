"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import FloatingInput from "@/app/components/common/form/FloatingInput";
import FloatingTextarea from "@/app/components/common/form/FloatingTextarea";
import ScrollTabs from "@/app/components/common/ScrollTabs";
import CommonButton from "@/app/components/common/CommonButton";
import { contactSchema, type ContactValues } from "../schema";
import type { ContactFormData } from "../types";

const plainText = (html: string) => html.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

const OUT = [0.16, 1, 0.3, 1] as const;
const IN_OUT = [0.65, 0, 0.35, 1] as const;
const PANEL = {
  hidden: { clipPath: "inset(0% 0% 100% 0% round 10px)" },
  shown: { clipPath: "inset(0% 0% 0% 0% round 10px)", transition: { duration: 1, ease: IN_OUT }, transitionEnd: { clipPath: "none" } },
};
const TAB = {
  hidden: { opacity: 0, clipPath: "inset(0% 100% -2% 0%)" },
  shown: (i: number) => ({
    opacity: 1,
    clipPath: "inset(0% 0% -2% 0%)",
    transition: { duration: 0.9, ease: IN_OUT, delay: 0.35 + i * 0.1 },
    transitionEnd: { clipPath: "none" },
  }),
};
const FIELD = {
  hidden: { opacity: 0, y: 20, clipPath: "inset(-20% 100% 0% 0%)" },
  shown: (i: number) => ({
    opacity: 1,
    y: 0,
    clipPath: "inset(-20% 0% 0% 0%)",
    transition: { duration: 1, ease: IN_OUT, delay: 0.45 + i * 0.1, y: { duration: 0.9, ease: OUT, delay: 0.45 + i * 0.1 } },
    transitionEnd: { clipPath: "none" },
  }),
};
const SUBMIT = {
  hidden: { opacity: 0, y: 24 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.8, ease: OUT, delay: 1.05 } },
};

const ContactForm = ({ data }: { data: ContactFormData }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { enquiryType: plainText(data.enquiryTypes[0]), firstName: "", lastName: "", phone: "", email: "", message: "" },
  });

  const onSubmit = async () => {
    reset({ ...getValues(), firstName: "", lastName: "", phone: "", email: "", message: "" });
    setSent(true);
  };

  return (
    <div ref={ref}>
      <motion.form
        variants={PANEL}
        initial="hidden"
        animate={inView ? "shown" : "hidden"}
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        onChange={() => setSent(false)}
        className="grid overflow-hidden rounded-[10px] bg-secondary text-white lg:grid-cols-[27%_1fr]"
      >
        <fieldset className="min-w-0 border-b border-white/20 lg:border-r lg:border-b-0 lg:py-120 min-[1900px]:py-[125px]">
          <legend className="sr-only">Enquiry type</legend>
          <ScrollTabs label="enquiry type" className="lg:flex-col lg:overflow-visible">
            {data.enquiryTypes.map((type, i) => (
              <motion.label
                custom={i}
                variants={TAB}
                key={plainText(type)}
                className="relative shrink-0 cursor-pointer pl-40 pr-30 py-50 font-museo-sans-300 text-24 max-sm:text-[13px] uppercase leading-[1.3] tracking-[0.015em] text-white has-checked:font-museo-sans-700 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-white after:transition-[scale] after:duration-400 after:ease-[cubic-bezier(0.65,0,0.35,1)] has-checked:after:scale-x-100 has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-white calm:after:transition-none lg:border-b lg:border-white/20 lg:pt-60 lg:pb-20 lg:first:pt-0 lg:after:-bottom-px"
              >
                <input type="radio" value={plainText(type)} {...register("enquiryType")} className="sr-only" />
                <span className="text-trim block whitespace-nowrap max-lg:[&_br]:hidden lg:whitespace-normal" dangerouslySetInnerHTML={{ __html: type }} />
              </motion.label>
            ))}
          </ScrollTabs>
        </fieldset>

        <div className="px-[16px] py-40 lg:pl-70 lg:pr-50 lg:pt-120 lg:pb-100 min-[1900px]:pl-[73px] min-[1900px]:pt-[125px]">
          <div className="grid gap-x-60 min-[1900px]:gap-x-[65px] gap-y-[calc(var(--space-90)-var(--space-20)-1.5*var(--text-14)-6px)] md:grid-cols-2">
            <motion.div custom={0} variants={FIELD}>
              <FloatingInput id="contact-first-name" label="First Name" autoComplete="given-name" tone="light" registration={register("firstName")} error={errors.firstName?.message} />
            </motion.div>
            <motion.div custom={1} variants={FIELD}>
              <FloatingInput id="contact-last-name" label="Last Name" autoComplete="family-name" tone="light" registration={register("lastName")} error={errors.lastName?.message} />
            </motion.div>
            <motion.div custom={2} variants={FIELD}>
              <FloatingInput id="contact-phone" label="Phone" type="tel" inputMode="tel" autoComplete="tel" tone="light" registration={register("phone")} error={errors.phone?.message} />
            </motion.div>
            <motion.div custom={3} variants={FIELD}>
              <FloatingInput id="contact-email" label="Email" type="email" autoComplete="email" tone="light" registration={register("email")} error={errors.email?.message} />
            </motion.div>
            <motion.div custom={4} variants={FIELD} className="md:col-span-2">
              <FloatingTextarea id="contact-message" label="Message" tone="light" registration={register("message")} error={errors.message?.message} />
            </motion.div>
          </div>

          <div className="mt-[calc(var(--space-60)-1.5*var(--text-14)-6px)] flex flex-wrap items-center gap-x-30 gap-y-20">
            <motion.div variants={SUBMIT}>
              <CommonButton label={data.submitLabel} type="submit" variant="white" disabled={isSubmitting} />
            </motion.div>
            <p aria-live="polite" className="text-16">
              {sent ? data.successMessage : ""}
            </p>
          </div>
        </div>
      </motion.form>
    </div>
  );
};

export default ContactForm;
