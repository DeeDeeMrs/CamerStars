import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/page-intro";
import { countryPageDrafts } from "@/lib/country-page-drafts";
import { pageMetadata } from "@/lib/metadata";

type PageProps = {
  params: Promise<{ country: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return countryPageDrafts.map(({ slug }) => ({ country: slug }));
}

function getCountryDraft(slug: string) {
  const country = countryPageDrafts.find((draft) => draft.slug === slug);
  if (!country) notFound();
  return country;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { country: slug } = await params;
  const country = getCountryDraft(slug);
  const route = `/become-a-webcam-model/${country.slug}`;
  const title = country.availabilityConfirmed
    ? `Become a Webcam Model in ${country.name} (Draft)`
    : `CamerStars Applicant Availability in ${country.name} (Draft)`;
  const description = country.availabilityConfirmed
    ? `Draft for adults 18+ in ${country.name}. Confirm local eligibility, work options, payment terms, privacy, and language support before publication.`
    : `Review draft for adults 18+ in ${country.name}. CamerStars has not confirmed applicant availability, local eligibility, payment, or language support.`;

  return {
    ...pageMetadata(title, description, route),
    robots: { index: false, follow: false },
    other: {
      "target-language": country.primaryLanguage,
      "planned-hreflang": country.hreflang,
      "keyword-research-status": "suggestion-not-verified",
    },
  };
}

export default async function CountryDraftPage({ params }: PageProps) {
  const { country: slug } = await params;
  const country = getCountryDraft(slug);

  return (
    <main id="main-content">
      <PageIntro
        description={
          country.availabilityConfirmed
            ? `Review draft for adults aged 18 and over. CamerStars has confirmed applicant acceptance for ${country.name}; country-specific terms and language support still need review.`
            : `Review draft for adults aged 18 and over. CamerStars has not confirmed applicant availability or country-specific support in ${country.name}. This is not an offer.`
        }
        eyebrow={`Applicant guide draft / ${country.name}`}
        title={
          country.availabilityConfirmed
            ? `Become a webcam model in ${country.name}`
            : `CamerStars applicant availability in ${country.name}`
        }
      />
      <section className="content-section">
        <div className="content-wrap">
          <p className="eyebrow">Draft - not approved for publication or indexing</p>
          <h2>Local language and search intent.</h2>
          <p>
            The planned primary language is {country.primaryLanguage}. The initial local-search
            suggestion is “{country.targetKeyword}”. This is a research suggestion, not a verified
            search-volume or ranking claim. A native-language page must be written and reviewed by
            a fluent human editor before publication.
          </p>
          <p>
            Planned regional hreflang value: <code>{country.hreflang}</code>. Hreflang must not be
            added until a genuinely localized, indexable version is ready and the URL relationship
            is complete.
          </p>
          <h2>Start with eligibility and a clear conversation.</h2>
          <p>
            {country.availabilityConfirmed
              ? `CamerStars has confirmed that it accepts applicants from ${country.name}.`
              : `CamerStars has not confirmed that it accepts or can support applicants from ${country.name}. This draft is not an offer or invitation to apply.`}{" "}
            Every opportunity is for adults aged 18 or over. Confirm current age,
            identity-verification, and local eligibility requirements before applying.
          </p>
          <p>
            The general careers page uses WhatsApp to discuss roles and next steps; that contact
            route does not confirm availability in {country.name}.{" "}
            {country.availabilityConfirmed
              ? "Ask which application steps and secure onboarding process apply to you."
              : "Do not promote this contact route to applicants from this country until availability and support are confirmed."}{" "}
            Do not send identity or bank documents through ordinary chat.
          </p>
          <p>
            Read the general <Link href="/jobs">open roles</Link> and{" "}
            <Link href="/work-from-home">remote-work guide</Link> before deciding whether the
            opportunity fits. These general pages do not confirm country-specific availability.
          </p>
        </div>
      </section>
      <section className="content-section">
        <div className="content-wrap">
          <p className="eyebrow">Work arrangement and pay</p>
          <h2>Confirm the terms for your location.</h2>
          <p>
            CamerStars describes model work as remote or in-studio, but has not specified which
            arrangement is available to applicants in {country.name}. Confirm the location,
            schedule, responsibilities, and written agreement before making plans.
          </p>
          <p>
            The general site currently lists a 50-70% commission and payments every two weeks on
            Friday. These published terms have not been confirmed for {country.name}. Ask for the
            applicable written terms, payout method, currency, fees, thresholds, and any required
            tax or payment-provider checks. Earnings are not guaranteed.
          </p>
          <p>
            <Link href="/about-us">Review CamerStars&apos; general published terms</Link>; do not treat
            them as a country-specific offer until CamerStars confirms them in writing.
          </p>
        </div>
      </section>
      <section className="content-section">
        <div className="content-wrap">
          <p className="eyebrow">Privacy, safety, and support</p>
          <h2>Set boundaries and verify the process.</h2>
          <p>
            The general site describes using a pseudonym and choosing confidentiality or promotion.
            A pseudonym does not guarantee anonymity. Confirm how identity documents are collected,
            protected, and retained, and use only a verified secure onboarding process. Choose
            boundaries you are comfortable maintaining and use a private space for remote work.
          </p>
          <p>
            CamerStars&apos; general page advertises personalized training and 24/7 support. Confirm
            whether those services are available to you, which languages are supported, and how to
            contact support if a safety or payment issue arises.
          </p>
          <p>
            <Link href="/privacy">Read the current privacy information</Link> and ask for details
            about any country-specific data handling before sharing sensitive information.
          </p>
        </div>
      </section>
      <section className="content-section">
        <div className="content-wrap">
          <p className="eyebrow">Required local review</p>
          <h2>Questions to resolve for {country.name}.</h2>
          <p>{country.reviewFocus}</p>
          <h3>Before you commit time or money</h3>
          <ul>
            {country.applicantActions.map((action) => (
              <li key={action}>{action}</li>
            ))}
          </ul>
          <h3>Questions for CamerStars and local reviewers</h3>
          <ul>
            {country.reviewQuestions.map((question) => (
              <li key={question}>{question}</li>
            ))}
          </ul>
          <p>These are questions to verify, not claims about local law or service availability.</p>
          <h3>Checks for every country page</h3>
          <ul>
            <li>Have a qualified reviewer confirm local legal and age-eligibility requirements.</li>
            <li>Confirm that the chosen payment provider can lawfully serve the applicant and business.</li>
            <li>Check current sanctions and other restrictions with appropriate compliance counsel.</li>
            <li>Confirm the language of support and have any translated copy reviewed by a fluent human editor.</li>
          </ul>
        </div>
      </section>
      <section className="content-section">
        <div className="content-wrap">
          <p className="eyebrow">Explore general information</p>
          <ul>
            <li><Link href="/jobs">CamerStars roles and application contact</Link></li>
            <li><Link href="/work-from-home">Remote setup, boundaries, and verification</Link></li>
            <li><Link href="/about-us">General support and published payment terms</Link></li>
            <li><Link href="/privacy">Privacy information</Link></li>
          </ul>
        </div>
      </section>
    </main>
  );
}
