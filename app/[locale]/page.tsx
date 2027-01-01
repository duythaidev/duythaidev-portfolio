import { About } from "@/components/portfolio/about";
import { AgentChat } from "@/components/portfolio/agent-chat";
import { Contact } from "@/components/portfolio/contact";
import { Experience } from "@/components/portfolio/experience";
import { Expertise } from "@/components/portfolio/expertise";
import { Footer } from "@/components/portfolio/footer";
import { Hero } from "@/components/portfolio/hero";
import { LogoLoop } from "@/components/portfolio/logo-loop";
import { PortfolioMotion } from "@/components/portfolio/motion";
import { Navbar } from "@/components/portfolio/navbar";
import { Projects } from "@/components/portfolio/projects";
import { Services } from "@/components/portfolio/services";
import { TechStack } from "@/components/portfolio/tech-stack";
import { Testimonials } from "@/components/portfolio/testimonials";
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
      <PortfolioMotion />
      <Navbar locale={locale} email={profile.email} />
      <Hero locale={locale} />
      <LogoLoop locale={locale} />
      <About locale={locale} />
      <Experience locale={locale} />
      <Services locale={locale} />
      <Expertise locale={locale} />
      <TechStack locale={locale} />
      <Projects locale={locale} />
      <Testimonials locale={locale} />
      <Contact locale={locale} email={profile.email} />
      <Footer locale={locale} email={profile.email} />
      <AgentChat locale={locale} />
    </main>
  );
}
