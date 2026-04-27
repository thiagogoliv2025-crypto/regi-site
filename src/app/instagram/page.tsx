import { FinalCTASection, InstagramSection } from "@/components/site/section-blocks";
import { SiteShell } from "@/components/site/site-shell";
import { getSiteContent } from "@/lib/site-content";

export const revalidate = 60;

export default async function InstagramPage() {
  const content = await getSiteContent();

  return (
    <SiteShell content={content}>
      <InstagramSection content={content} />
      <FinalCTASection content={content} />
    </SiteShell>
  );
}
