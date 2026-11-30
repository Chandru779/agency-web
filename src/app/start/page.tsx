import Link from "next/link";

import { InquiryForm } from "@/components/inquiry/inquiry-form";
import { StudioFacts } from "@/components/inquiry/studio-facts";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/layout/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { mvpDiscoveryOffer } from "@/content/engagements";
import { engagementSteps } from "@/content/leadership";
import { pageMetadata } from "@/lib/seo";
import { intentFromSearchParam } from "@/lib/inquiry";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/start",
  title: "Start a project",
  description:
    "Tell miqode what you are building. Share your email and phone number and we reply within one business day.",
});

export default async function StartPage({
  searchParams,
}: PageProps<"/start">) {
  const params = await searchParams;
  const intent = intentFromSearchParam(params.intent);
  const mvp = intent === mvpDiscoveryOffer.id;

  return (
    <>
      <PageHero
        eyebrow={mvp ? "MVP development" : "Start a project"}
        title={
          mvp
            ? "Tell us what the first version needs."
            : "Tell us what you are building."
        }
        description={
          mvp
            ? "This request is for a limited MVP. We agree the feature list before any work starts. A few of these are free while the offer is on. Sending the form does not start the build."
            : "A short brief is enough. The note below is ready to edit. Add how we should reach you, and we will reply with a clear next step."
        }
      />
      <Section>
        <Container className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <div className={mvp ? "order-2 lg:order-1" : undefined}>
            <InquiryForm
              id="start-project"
              variant="page"
              initialIntent={intent}
            />
          </div>
          <aside
            className={`space-y-8 lg:sticky lg:top-24 ${mvp ? "order-1 lg:order-2" : ""}`}
          >
            {mvp ? (
              <div>
                <Eyebrow>Offer terms</Eyebrow>
                <h2 className="mt-3 text-lg font-semibold tracking-tight">
                  What the limited MVP includes
                </h2>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {mvpDiscoveryOffer.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <h3 className="mt-6 text-sm font-semibold tracking-tight">
                  Not included
                </h3>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {mvpDiscoveryOffer.excluded.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Listed price {mvpDiscoveryOffer.listedPrice} (about{" "}
                  {mvpDiscoveryOffer.listedUsd}). Free while the
                  offer is on, for a few limited MVPs.{" "}
                  <Link
                    href="/pricing#mvp-discovery"
                    className="text-foreground underline underline-offset-4"
                  >
                    Full details
                  </Link>
                  .
                </p>
              </div>
            ) : (
              <div>
                <Eyebrow>What happens next</Eyebrow>
                <ol className="mt-5 space-y-5">
                  {engagementSteps.map((step, index) => (
                    <li
                      key={step.title}
                      className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3"
                    >
                      <span className="font-mono text-xs tracking-widest text-brand tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="text-sm font-semibold tracking-tight">
                          {step.title}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            <StudioFacts />
            <p className="text-sm leading-relaxed text-muted-foreground">
              Prefer to read how we work first?{" "}
              <Link href="/process" className="text-foreground underline underline-offset-4">
                See the process
              </Link>
              . Questions about the studio are on the{" "}
              <Link href="/about" className="text-foreground underline underline-offset-4">
                about page
              </Link>
              . You can also write to{" "}
              <a
                href={`mailto:${site.email}`}
                data-analytics="contact_cta"
                data-analytics-detail="email"
                className="text-foreground underline underline-offset-4"
              >
                {site.email}
              </a>{" "}
              directly.
            </p>
          </aside>
        </Container>
      </Section>
    </>
  );
}
