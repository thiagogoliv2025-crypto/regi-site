import { NextResponse } from "next/server";
import { getSiteContent } from "@/lib/site-content";

type InstagramMedia = {
  id: string;
  media_type: string;
  media_url: string;
  thumbnail_url?: string;
  permalink: string;
  caption?: string;
};

export async function GET() {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  const content = await getSiteContent();

  if (token) {
    const url =
      "https://graph.instagram.com/me/media?fields=id,media_type,media_url,thumbnail_url,permalink,caption&limit=3&access_token=" +
      token;

    const response = await fetch(url, { next: { revalidate: 900 } });
    if (response.ok) {
      const payload = (await response.json()) as { data?: InstagramMedia[] };
      const posts =
        payload.data?.map((post) => ({
          id: post.id,
          mediaType: post.media_type === "VIDEO" ? "video" : "image",
          mediaUrl: post.media_url,
          thumbnailUrl: post.thumbnail_url,
          permalink: post.permalink,
          caption: post.caption ?? "",
        })) ?? [];

      if (posts.length > 0) {
        return NextResponse.json({ posts: posts.slice(0, 3), source: "instagram-graph" });
      }
    }
  }

  const username = extractInstagramUsername(content.instagram.profileUrl);
  if (username) {
    const publicPosts = await fetchPublicInstagramPosts(username);
    if (publicPosts.length > 0) {
      return NextResponse.json({ posts: publicPosts.slice(0, 3), source: "instagram-public" });
    }
  }

  const fallback = content.instagram.fallbackPosts.map((post, index) => ({
    id: `fallback-${index}`,
    mediaType: post.mediaType,
    mediaUrl: post.mediaUrl,
    thumbnailUrl: post.thumbnailUrl,
    permalink: post.permalink,
    embedUrl: buildEmbedUrl(post.permalink) ?? buildEmbedUrl(post.mediaUrl),
    caption: "",
  }));

  return NextResponse.json({ posts: fallback.slice(0, 3), source: "fallback" });
}

function extractInstagramUsername(profileUrl: string) {
  try {
    const url = new URL(profileUrl);
    if (!url.hostname.includes("instagram.com")) return null;
    const parts = url.pathname.split("/").filter(Boolean);
    return parts[0] || null;
  } catch {
    return null;
  }
}

async function fetchPublicInstagramPosts(username: string) {
  try {
    const response = await fetch(
      `https://i.instagram.com/api/v1/users/web_profile_info/?username=${encodeURIComponent(username)}`,
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
          "x-ig-app-id": "936619743392459",
        },
        next: { revalidate: 900 },
      },
    );

    if (!response.ok) return [];

    const payload = (await response.json()) as {
      data?: {
        user?: {
          edge_owner_to_timeline_media?: {
            edges?: Array<{
              node?: {
                id?: string;
                display_url?: string;
                shortcode?: string;
                edge_media_to_caption?: {
                  edges?: Array<{ node?: { text?: string } }>;
                };
              };
            }>;
          };
        };
      };
    };

    const edges = payload.data?.user?.edge_owner_to_timeline_media?.edges ?? [];
    return edges
      .map((edge) => edge.node)
      .filter((node): node is NonNullable<typeof node> => Boolean(node?.id && node?.display_url))
      .map((node) => ({
        id: node.id as string,
        mediaType: "image" as const,
        mediaUrl: node.display_url as string,
        permalink: `https://www.instagram.com/p/${node.shortcode}/`,
        caption: node.edge_media_to_caption?.edges?.[0]?.node?.text ?? "",
      }));
  } catch {
    return [];
  }
}

function buildEmbedUrl(rawUrl: string) {
  try {
    const url = new URL(rawUrl);
    const host = url.hostname.replace(/^www\./, "");

    if (host.includes("instagram.com")) {
      const parts = url.pathname.split("/").filter(Boolean);
      if (parts.length >= 2 && (parts[0] === "p" || parts[0] === "reel")) {
        return `https://www.instagram.com/${parts[0]}/${parts[1]}/embed`;
      }
    }

    if (host.includes("youtube.com") || host.includes("youtu.be")) {
      const videoId = getYouTubeVideoId(url);
      if (videoId) {
        return `https://www.youtube.com/embed/${videoId}`;
      }
    }

    if (host.includes("facebook.com") || host.includes("fb.watch")) {
      return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url.toString())}&show_text=false`;
    }
  } catch {
    return undefined;
  }

  return undefined;
}

function getYouTubeVideoId(url: URL) {
  const host = url.hostname.replace(/^www\./, "");

  if (host === "youtu.be") {
    return url.pathname.split("/").filter(Boolean)[0];
  }

  if (url.pathname.startsWith("/shorts/")) {
    return url.pathname.split("/").filter(Boolean)[1];
  }

  if (url.pathname === "/watch") {
    return url.searchParams.get("v") ?? undefined;
  }

  if (url.pathname.startsWith("/embed/")) {
    return url.pathname.split("/").filter(Boolean)[1];
  }

  return undefined;
}
