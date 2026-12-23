"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import FloatingInput from "@/app/components/common/form/FloatingInput";
import FloatingTextarea from "@/app/components/common/form/FloatingTextarea";
import CommonButton from "@/app/components/common/CommonButton";
import { contactSchema, type ContactValues } from "../schema";
import type { ContactFormData } from "../types";

const plainText = (html: string) => html.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

const ContactForm = ({ data }: { data: ContactFormData }) => {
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
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      onChange={() => setSent(false)}
      className="grid overflow-hidden rounded-[10px] bg-secondary text-white lg:grid-cols-[27%_1fr]"
    >
      <fieldset className="min-w-0 border-b border-white/20 lg:border-r lg:border-b-0 lg:py-120 min-[1900px]:py-[125px]">
        <legend className="sr-only">Enquiry type</legend>
        <div className="flex overflow-x-auto scrollbar-hide lg:flex-col lg:overflow-visible">
          {data.enquiryTypes.map((type) => (
            <label
              key={plainText(type)}
              className="group relative shrink-0 cursor-pointer pl-40 pr-30 py-20 font-museo-sans-300 text-24 uppercase leading-[1.3] tracking-[0.015em] text-white has-checked:font-museo-sans-700 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-white after:transition-[scale] after:duration-400 after:ease-[cubic-bezier(0.65,0,0.35,1)] has-checked:after:scale-x-100 has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-white calm:after:transition-none lg:border-b lg:border-white/20 lg:pt-60 lg:pb-20 lg:first:pt-0 lg:after:-bottom-px"
            >
              <input type="radio" value={plainText(type)} {...register("enquiryType")} className="sr-only" />
              <span className="text-trim block whitespace-nowrap max-lg:[&_br]:hidden lg:whitespace-normal" dangerouslySetInnerHTML={{ __html: type }} />
            </label>
          ))}
        </div>
      </fieldset>

      <div className="px-[16px] py-40 lg:pl-70 lg:pr-50 lg:pt-120 lg:pb-100 min-[1900px]:pl-[73px] min-[1900px]:pt-[125px]">
        <div className="grid gap-x-60 min-[1900px]:gap-x-[65px] gap-y-[calc(var(--space-90)-var(--space-20)-1.5*var(--text-14)-6px)] md:grid-cols-2">
          <FloatingInput id="contact-first-name" label="First Name" autoComplete="given-name" tone="light" registration={register("firstName")} error={errors.firstName?.message} />
          <FloatingInput id="contact-last-name" label="Last Name" autoComplete="family-name" tone="light" registration={register("lastName")} error={errors.lastName?.message} />
          <FloatingInput id="contact-phone" label="Phone" type="tel" inputMode="tel" autoComplete="tel" tone="light" registration={register("phone")} error={errors.phone?.message} />
          <FloatingInput id="contact-email" label="Email" type="email" autoComplete="email" tone="light" registration={register("email")} error={errors.email?.message} />
          <FloatingTextarea id="contact-message" label="Message" tone="light" registration={register("message")} error={errors.message?.message} className="md:col-span-2" />
        </div>

        <div className="mt-[calc(var(--space-60)-1.5*var(--text-14)-6px)] flex flex-wrap items-center gap-x-30 gap-y-20">
          <CommonButton label={data.submitLabel} type="submit" variant="white" disabled={isSubmitting} />
          <p aria-live="polite" className="text-16">
            {sent ? data.successMessage : ""}
          </p>
        </div>
      </div>
    </form>
  );
};

export default ContactForm;
