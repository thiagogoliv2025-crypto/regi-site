import { FAQSection, FinalCTASection } from "@/components/site/section-blocks";
import { SiteShell } from "@/components/site/site-shell";
import { getSiteContent } from "@/lib/site-content";

export const revalidate = 60;

export default async function FAQPage() {
  const content = await getSiteContent();

  return (
    <SiteShell content={content}>
      <FAQSection content={content} />
      <FinalCTASection content={content} />
    </SiteShell>
  );
}
