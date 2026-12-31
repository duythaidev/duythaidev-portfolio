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
import { JsonLd } from "@/components/seo/json-ld";
import { getContent } from "@/lib/i18n/content";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { requireLocale } from "@/lib/i18n/guards";
import { buildHomeJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export default async function Page({ params }: Props) {
  const locale = requireLocale((await params).locale);
  const { profile } = getContent(locale);
  const dict = getDictionary(locale);

  return (
    <main className="min-h-screen bg-white">
      <JsonLd data={buildHomeJsonLd(locale, dict.meta.description, profile)} />
      <AelineMotion />
      <Navbar locale={locale} />
      <Hero locale={locale} />
      <LogoLoop locale={locale} />
      <About locale={locale} />
      <Experience locale={locale} />
      <Services locale={locale} />
      <Expertise locale={locale} />
      <TechStack locale={locale} />
      <Projects locale={locale} />
      <Testimonials locale={locale} />
      <Contact locale={locale} />
      <Footer locale={locale} />
      <AgentChat locale={locale} />
    </main>
  );
}
