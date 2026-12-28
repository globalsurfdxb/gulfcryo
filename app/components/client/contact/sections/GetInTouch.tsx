import SectionHeader from "@/app/components/common/SectionHeader";
import Reveal from "@/app/components/common/Reveal";
import ContactForm from "./ContactForm";
import type { ContactData } from "../types";

const GetInTouch = ({ data }: { data: ContactData }) => {
  return (
    <section className="pt-page">
      <div className="container">
        <SectionHeader titleOne={data.titleOne} description={data.description} as="h1" lineColor="border-[#1C1C1C4D]" />

        <Reveal index={1}>
          <p className="mt-80 text-24 leading-[130%] font-museo-sans-300 text-text-color/60 tracking-[0.015em]">
            {data.intro}{" "}
            <a href={`mailto:${data.email.replace(/\.$/, "")}`} className="font-museo-sans-700 text-primary underline-offset-4 hover:underline">
              {data.email}
            </a>
          </p>
        </Reveal>

        <Reveal index={2} className="mt-30">
          <ContactForm data={data.form} />
        </Reveal>
      </div>
    </section>
  );
};

export default GetInTouch;
