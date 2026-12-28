import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import CommonButton from "@/app/components/common/CommonButton";
import styles from "@/app/components/common/Breathe.module.css";

const NotFoundView = () => (
  <section className="relative overflow-clip bg-cream-background pt-page pb-200">
    <span
      aria-hidden="true"
      className={`${styles.breathe} pointer-events-none absolute right-[-0.06em] bottom-[-0.18em] origin-bottom-right select-none font-museo-sans-700 text-[clamp(180px,30vw,560px)] leading-none text-primary/6`}
    >
      404
    </span>

    <div className="container relative">
      <Reveal>
        <p className="font-museo-sans-500 text-15 leading-[1.26666667] uppercase tracking-[0.1em] text-secondary">Error 404</p>
      </Reveal>
      <SectionTitle as="h1" lightFirst titleOne="Page" titleTwo="Not Found" className="mt-30" />
      <Reveal index={1}>
        <p className="mt-30 lg:mt-50 max-w-[640px] text-description text-text-color/60">
          The page you requested has moved or no longer exists. Use the links below to return to the homepage or continue
          to our company overview.
        </p>
      </Reveal>
      <Reveal index={2} className="mt-30 lg:mt-60 flex flex-wrap gap-20">
        <CommonButton label="Back to home" href="/" />
        <CommonButton label="Company overview" href="/about/overview" variant="outline-dark" />
      </Reveal>
    </div>
  </section>
);

export default NotFoundView;
