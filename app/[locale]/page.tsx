import { notFound } from "next/navigation";
import { About } from "@/components/aeline/about";
import { AgentChat } from "@/components/aeline/agent-chat";
import { Contact } from "@/components/aeline/contact";
import { Experience } from "@/components/aeline/experience";
import { Expertise } from "@/components/aeline/expertise";
import { Footer } from "@/components/aeline/footer";
import { Hero } from "@/components/aeline/hero";
import { LogoLoop } from "@/components/aeline/logo-loop";
import { AelineMotion } from "@/components/aeline/motion";
import { Navbar } from "@/components/aeline/navbar";
import { Projects } from "@/components/aeline/projects";
import { Services } from "@/components/aeline/services";
import { TechStack } from "@/components/aeline/tech-stack";
import { Testimonials } from "@/components/aeline/testimonials";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getContent } from "@/lib/i18n/content";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { SITE_NAME, SITE_URL, serializeJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l: Locale = locale;
  const { profile } = getContent(l);
  const dict = getDictionary(l);

  const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: dict.meta.description,
        inLanguage: dict.meta.htmlLang,
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}${l === "vi" ? "/vi" : ""}/blog?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Nguyen Duy Thai",
        alternateName: profile.name,
        url: SITE_URL,
        email: profile.email,
        jobTitle: profile.role,
        description: dict.meta.description,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Hanoi",
          addressCountry: "VN",
        },
        sameAs: profile.socials.map((s) => s.href),
        knowsAbout: [
          "Next.js",
          "React",
          "TypeScript",
          "Java",
          "Spring Boot",
          "Microservices",
          "RabbitMQ",
          "Kafka",
          "PostgreSQL",
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd) }}
      />
      <AelineMotion />
      <Navbar locale={l} />
      <Hero locale={l} />
      <LogoLoop locale={l} />
      <About locale={l} />
      <Experience locale={l} />
      <Services locale={l} />
      <Expertise locale={l} />
      <TechStack locale={l} />
      <Projects locale={l} />
      <Testimonials locale={l} />
      <Contact locale={l} />
      <Footer locale={l} />
      <AgentChat locale={l} />
    </main>
  );
}
