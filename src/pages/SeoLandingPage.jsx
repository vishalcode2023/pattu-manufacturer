import { Link } from "react-router-dom";
import { track } from "@vercel/analytics";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getWhatsAppLink } from "../config/site";

export default function SeoLandingPage({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  sections,
  related,
  contactDetails,
}) {
  const trackEnquiry = () =>
    track("seo_enquiry_click", { page: window.location.pathname, channel: "whatsapp" });

  return (
    <>
      <main id="main-content" className="min-h-screen bg-ivory">
        <Navbar variant="light" />
        <header className="bg-[#EEE4D3] px-5 pb-12 pt-32 sm:px-8 sm:pb-16 sm:pt-40">
          <div className="mx-auto max-w-5xl">
            <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-wine">
              {eyebrow}
            </p>
            <h1 className="mt-5 max-w-4xl font-display text-4xl leading-tight text-wine-dark sm:text-6xl">
              {title}
            </h1>
            <p className="mt-6 max-w-3xl font-body text-base leading-8 text-charcoal/75 sm:text-lg">
              {intro}
            </p>
            <a
              href={getWhatsAppLink(`Hi, I'd like to enquire about ${title}.`)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackEnquiry}
              className="mt-8 inline-flex items-center rounded-sm bg-wine px-7 py-4 font-body text-sm font-semibold text-cream"
            >
              Enquire on WhatsApp
            </a>
          </div>
        </header>

        <article className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
          {image && (
            <img
              src={image}
              alt={imageAlt}
              width="1122"
              height="1402"
              loading="lazy"
              decoding="async"
              className="mb-12 h-[420px] w-full object-cover object-top sm:h-[560px]"
            />
          )}
          {sections.map((section) => (
            <section key={section.heading} className="mt-10 first:mt-0">
              <h2 className="font-display text-2xl text-wine-dark sm:text-3xl">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-4 max-w-4xl font-body leading-8 text-charcoal/80">
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="mt-5 list-disc space-y-2 pl-6 font-body leading-7 text-charcoal/80">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {contactDetails && (
            <section className="mt-12 border-t border-gold-pale pt-8">
              <h2 className="font-display text-2xl text-wine-dark sm:text-3xl">
                Visit {contactDetails.name} in Mysuru
              </h2>
              <address className="mt-4 not-italic font-body leading-7 text-charcoal/80">
                {contactDetails.name}
                {contactDetails.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <p className="mt-4 font-body leading-7 text-charcoal/80">
                Call{" "}
                <a className="font-semibold text-wine underline" href={contactDetails.phoneHref}>
                  {contactDetails.phone}
                </a>{" "}
                to confirm current opening hours, product availability and directions.
              </p>
            </section>
          )}

          {related?.length > 0 && (
            <nav aria-label="Related pages" className="mt-12 border-t border-gold-pale pt-8">
              <h2 className="font-display text-2xl text-wine-dark">Explore related pages</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {related.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="block border border-gold-pale bg-cream px-5 py-4 font-body font-semibold text-wine"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </article>
      </main>
      <Footer />
    </>
  );
}
