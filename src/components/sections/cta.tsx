import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { eyebrowClass } from "@/components/ui/eyebrow";
import { SectionWave } from "@/components/visuals/section-wave";
import { site } from "@/lib/site";

export function CtaSection() {
  return (
    <section className="cta-atmosphere relative overflow-hidden text-[#f4f4f2]">
      <SectionWave variant="enter" />
      <Container className="relative z-10 pt-16 pb-8 sm:pt-20 sm:pb-10 lg:pt-24 lg:pb-10">
        <Reveal className="max-w-2xl">
          <p className={`${eyebrowClass} text-teal-300/80`}>
            Next step
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            Have a software problem worth solving?
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/65 sm:text-lg">
            Tell us what you are building. We reply{" "}
            {site.responseTime.toLowerCase()} with a clear next step.
          </p>
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
            <ButtonLink
              href="/start"
              data-analytics="contact_cta"
              data-analytics-detail="closing"
              className="bg-[#f4f4f2] text-[#0c0d0c] hover:bg-white"
            >
              Start a project
            </ButtonLink>
            <a
              href={`mailto:${site.email}`}
              data-analytics="contact_cta"
              data-analytics-detail="email"
              className="text-sm text-white/70 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
            >
              or email {site.email}
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
