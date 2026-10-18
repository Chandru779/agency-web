import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Section, homeBandSpacing } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { mvpDiscoveryOffer } from "@/content/engagements";

export function MvpOfferBand() {
  return (
    <Section className={`${homeBandSpacing} border-t border-border`}>
      <Container>
        <div
          id="mvp-discovery"
          className="scroll-mt-24 grid gap-8 border border-border p-6 sm:p-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-12"
        >
          <div>
            <Eyebrow>MVP development</Eyebrow>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
              A limited MVP, free for now.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {mvpDiscoveryOffer.summary} A larger requirement is quoted
              separately.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink
                href={mvpDiscoveryOffer.href}
                data-analytics="mvp_offer_cta"
                data-analytics-detail="home"
              >
                {mvpDiscoveryOffer.cta}
              </ButtonLink>
              <Link
                href="/pricing#mvp-discovery"
                className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                See what is included
              </Link>
            </div>
          </div>
          <div className="flex flex-col justify-center border border-border bg-card px-5 py-6 sm:px-6">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
              This MVP
            </p>
            <p className="mt-3 flex items-baseline gap-3">
              <span className="sr-only">Introductory price </span>
              <span className="text-4xl font-semibold tracking-tight text-brand">
                {mvpDiscoveryOffer.introductoryPrice}
              </span>
              <span className="sr-only">, listed price </span>
              <span className="text-base text-muted-foreground line-through decoration-foreground/35">
                {mvpDiscoveryOffer.listedPrice}
              </span>
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              About {mvpDiscoveryOffer.introductoryUsd} · listed{" "}
              {mvpDiscoveryOffer.listedUsd}
            </p>
          </div>
        </div>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {mvpDiscoveryOffer.priceNote}
        </p>
      </Container>
    </Section>
  );
}
