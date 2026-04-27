import { defaultContent, SiteContent } from "@/lib/content";
import { createSupabaseAdminClient } from "@/lib/supabase";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const CONTENT_ID = "main";
const LOCAL_DATA_PATH = path.join(process.cwd(), "data", "site-content.json");

type LegacyInstagramFallbackPost = {
  mediaType?: "image" | "video";
  mediaUrl?: string;
  imageUrl?: string;
  thumbnailUrl?: string;
  permalink?: string;
};

function mergeContent(content?: Partial<SiteContent> | null): SiteContent {
  if (!content) return defaultContent;

  return {
    ...defaultContent,
    ...content,
    branding: { ...defaultContent.branding, ...content.branding },
    hero: { ...defaultContent.hero, ...content.hero },
    about: { ...defaultContent.about, ...content.about },
    process: {
      ...defaultContent.process,
      ...content.process,
      steps: content.process?.steps ?? defaultContent.process.steps,
    },
    instagram: {
      ...defaultContent.instagram,
      ...content.instagram,
      fallbackPosts: normalizeFallbackPosts(
        content.instagram?.fallbackPosts as LegacyInstagramFallbackPost[] | undefined,
      ),
    },
    finalCta: { ...defaultContent.finalCta, ...content.finalCta },
    footer: { ...defaultContent.footer, ...content.footer },
    services: content.services ?? defaultContent.services,
    testimonials: content.testimonials ?? defaultContent.testimonials,
    faqs: content.faqs ?? defaultContent.faqs,
  };
}

function normalizeFallbackPosts(posts?: LegacyInstagramFallbackPost[]) {
  if (!posts || posts.length === 0) return defaultContent.instagram.fallbackPosts;

  return posts.map((post, index) => ({
    mediaType: post.mediaType ?? "image",
    mediaUrl:
      post.mediaUrl ??
      post.imageUrl ??
      defaultContent.instagram.fallbackPosts[index % defaultContent.instagram.fallbackPosts.length]
        .mediaUrl,
    thumbnailUrl: post.thumbnailUrl,
    permalink: post.permalink ?? defaultContent.instagram.profileUrl,
  }));
}

export async function getSiteContent(): Promise<SiteContent> {
  const supabase = createSupabaseAdminClient();
  if (!supabase) {
    return readLocalContent();
  }

  const { data, error } = await supabase
    .from("site_content")
    .select("content")
    .eq("id", CONTENT_ID)
    .single();

  if (error || !data) {
    return readLocalContent();
  }

  return mergeContent((data as { content?: Partial<SiteContent> }).content);
}

export async function saveSiteContent(content: SiteContent) {
  const supabase = createSupabaseAdminClient();
  if (!supabase) {
    await writeLocalContent(content);
    return {
      ok: true,
      message: "Conteudo salvo com sucesso (armazenamento local).",
    };
  }

  const { error } = await supabase.from("site_content").upsert(
    {
      id: CONTENT_ID,
      content,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "id" },
  );

  if (error) {
    await writeLocalContent(content);
    return {
      ok: true,
      message:
        "Conteudo salvo localmente. Verifique configuracao do Supabase para sincronizar na nuvem.",
    };
  }

  return { ok: true, message: "Conteudo atualizado com sucesso." };
}

async function readLocalContent(): Promise<SiteContent> {
  try {
    const file = await readFile(LOCAL_DATA_PATH, "utf8");
    const parsed = JSON.parse(file) as Partial<SiteContent>;
    return mergeContent(parsed);
  } catch {
    return defaultContent;
  }
}

async function writeLocalContent(content: SiteContent) {
  const dir = path.dirname(LOCAL_DATA_PATH);
  await mkdir(dir, { recursive: true });
  await writeFile(LOCAL_DATA_PATH, JSON.stringify(content, null, 2), "utf8");
}
