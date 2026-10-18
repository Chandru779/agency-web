import Link from "next/link";

import { TrackView } from "@/components/analytics/analytics";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/layout/section";
import { CtaSection } from "@/components/sections/cta";
import { ButtonLink } from "@/components/ui/button-link";
import { Disclosure } from "@/components/ui/disclosure";
import {
  engagements,
  mvpDiscoveryOffer,
  pricingFaqs,
  quoteSteps,
} from "@/content/engagements";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/pricing",
  title: "Pricing",
  description:
    "How miqode prices a limited MVP, fixed-scope engineering, a monthly engineering partnership, and AI workflow implementation. A few limited MVPs are free while the offer is on.",
});

export default function PricingPage() {
  return (
    <>
      <TrackView event="Pricing" />
      <PageHero
        eyebrow="Pricing"
        title="Four ways to work with us."
        description={`A few limited MVPs are free right now. The listed price is ${mvpDiscoveryOffer.listedPrice} (about ${mvpDiscoveryOffer.listedUsd}), and it returns when the offer ends. The other figures are starting points for a written scope.`}
      />
      <Section>
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {engagements.map((item) => {
              const featured = item.id === "mvp-starter";
              const struck = "struckPrice" in item ? item.struckPrice : null;
              return (
                <article
                  key={item.id}
                  id={featured ? mvpDiscoveryOffer.id : item.id}
                  className={`relative flex h-full scroll-mt-24 flex-col border bg-card p-6 transition-colors ${featured ? "border-brand hover:bg-muted/30" : "border-border hover:border-foreground/20 hover:bg-muted/40"}`}
                >
                  {featured ? (
                    <span className="absolute top-0 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 bg-foreground px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.18em] text-background uppercase whitespace-nowrap">
                      Limited offer
                    </span>
                  ) : null}
                  <span className="font-mono text-[11px] font-medium tracking-[0.2em] text-brand">
                    {item.number}
                  </span>
                  <h2 className="mt-6 text-xl font-semibold tracking-tight">
                    {item.shortTitle}
                  </h2>
                  <p className="mt-2 min-h-12 text-sm leading-relaxed whitespace-pre-line text-muted-foreground">
                    {item.card}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
                    {item.includes.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6">
                    {struck ? (
                      <>
                        <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
                          Now
                        </p>
                        <p className="mt-2 flex items-baseline gap-2.5">
                          <span className="sr-only">Introductory price </span>
                          <span className="text-3xl font-semibold tracking-tight text-brand">
                            {item.priceLabel}
                          </span>
                          <span className="sr-only">, listed price </span>
                          <span className="text-sm text-muted-foreground line-through decoration-foreground/35">
                            {struck}
                          </span>
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
                          From
                        </p>
                        <p className="mt-2 text-3xl font-semibold tracking-tight">
                          <span className="sr-only">Starting from </span>
                          {item.priceLabel}
                        </p>
                      </>
                    )}
                    <p className="mt-1 text-sm text-muted-foreground">{item.usdNote}</p>
                    <p className="mt-1 min-h-12 text-sm leading-relaxed text-muted-foreground">
                      {item.priceHint}
                    </p>
                  </div>
                  <div className="pt-6">
                    <ButtonLink
                      href={item.next.href}
                      variant={featured ? "default" : "outline"}
                      className="w-full"
                      data-analytics={item.next.analytics}
                      data-analytics-detail={item.id}
                    >
                      {item.action}
                    </ButtonLink>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-8 max-w-2xl pb-6 text-sm leading-relaxed text-muted-foreground">
            {mvpDiscoveryOffer.priceNote} The other figures are starting points
            for the scope on the card. Dollar amounts are approximate, at about
            ₹95 to $1. Tax is stated on the invoice.
          </p>

          <div className="mt-10">
            <h2 className="text-xl font-semibold tracking-tight">
              How a quote is produced
            </h2>
            <ol className="mt-4 divide-y divide-border border-y border-border">
              {quoteSteps.map((step, index) => (
                <li key={step.title} className="grid gap-2 py-5 sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:gap-6">
                  <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-brand">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold tracking-tight">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-10">
            <h2 className="text-xl font-semibold tracking-tight">
              What each price includes
            </h2>
            <div className="mt-4">
              {engagements.map((item) => (
                <Disclosure
                  key={item.id}
                  id={`${item.id}-detail`}
                  title={item.title}
                >
                  <div className="grid gap-6 sm:grid-cols-3">
                    <DetailList title="You receive" items={item.receives} />
                    <DetailList title="Not included" items={item.excluded} />
                    <div>
                      <h3 className="text-sm font-semibold tracking-tight">
                        How the price is set
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.pricing}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {item.fit}
                      </p>
                    </div>
                  </div>
                </Disclosure>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <h2 className="text-xl font-semibold tracking-tight">
              Questions before you write
            </h2>
            <div className="mt-4">
              {pricingFaqs.map((item) => (
                <Disclosure key={item.question} title={item.question}>
                  <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {item.answer}
                  </p>
                </Disclosure>
              ))}
            </div>
            <p className="mt-10 max-w-2xl pb-16 text-sm leading-relaxed text-muted-foreground">
              The agreement names ownership, handover, and any support after
              delivery. A proposal does not start the work.{" "}
              <Link
                href="/services"
                className="text-foreground underline underline-offset-4"
              >
                See the services
              </Link>
              .
            </p>
          </div>
        </Container>
      </Section>
      <CtaSection />
    </>
  );
}

function DetailList({
  title,
  items,
}: {
  title: string;
  items: readonly string[];
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold tracking-tight">{title}</h3>
      <ul className="mt-2 space-y-2 text-sm leading-relaxed text-muted-foreground">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
