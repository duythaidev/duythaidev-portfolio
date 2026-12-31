import { Navbar } from "@/components/aeline/navbar";
import { AelineMotion } from "@/components/aeline/motion";
import { Hero } from "@/components/aeline/hero";
import { LogoLoop } from "@/components/aeline/logo-loop";
import { About } from "@/components/aeline/about";
import { Services } from "@/components/aeline/services";
import { Expertise } from "@/components/aeline/expertise";
import { TechStack } from "@/components/aeline/tech-stack";
import { Projects } from "@/components/aeline/projects";
import { Experience } from "@/components/aeline/experience";
import { Testimonials } from "@/components/aeline/testimonials";
import { Contact } from "@/components/aeline/contact";
import { Footer } from "@/components/aeline/footer";
import { AgentChat } from "@/components/aeline/agent-chat";
import { profile } from "@/data/portfolio";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  serializeJsonLd,
} from "@/lib/seo";

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE_URL}/blog?q={search_term_string}`,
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
      description: SITE_DESCRIPTION,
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

export default function Page() {
  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd) }}
      />
      <AelineMotion />
      <Navbar />
      <Hero />
      <LogoLoop />
      <About />
      <Experience />
      <Services />
      <Expertise />
      <TechStack />
      <Projects />
      <Testimonials />
      <Contact />
      <Footer />
      <AgentChat />
    </main>
  );
}
