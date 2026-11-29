import { site, capabilities } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { Hero } from "@/components/scenes/hero";
import { Statement } from "@/components/scenes/statement";
import { SelectedWork } from "@/components/scenes/selected-work";
import { Experience } from "@/components/scenes/experience";
import { Capabilities } from "@/components/scenes/capabilities";
import { AiWorkflow } from "@/components/scenes/ai-workflow";
import { Ending } from "@/components/scenes/ending";

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          mainEntity: {
            "@type": "Person",
            "@id": `${site.url}/#person`,
            name: site.name,
            jobTitle: site.role,
            url: site.url,
            email: `mailto:${site.email}`,
            address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "IN" },
            sameAs: [site.socials.github, site.socials.linkedin],
            knowsAbout: capabilities.flatMap((c) => c.tools),
          },
        }}
      />
      <Hero />
      <Statement />
      <SelectedWork />
      <Experience />
      <Capabilities />
      <AiWorkflow />
      <Ending />
    </>
  );
}
