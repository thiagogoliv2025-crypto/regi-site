"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { ImageLoaderProps } from "next/image";
import {
  Baby,
  Brain,
  ChevronDown,
  CloudRain,
  Flower2,
  Heart,
  MessageCircleHeart,
  Sparkles,
} from "lucide-react";
import { SiteContent } from "@/lib/content";

type InstagramPost = {
  id: string;
  mediaType: "image" | "video";
  mediaUrl: string;
  thumbnailUrl?: string;
  embedUrl?: string;
  permalink: string;
  caption: string;
};

const iconMap = {
  sparkles: Sparkles,
  heart: Heart,
  baby: Baby,
  brain: Brain,
  "cloud-rain": CloudRain,
  flower: Flower2,
};

const instagramLoader = ({ src }: ImageLoaderProps) => src;

export function HeroSection({ content }: { content: SiteContent }) {
  return (
    <section className="relative overflow-hidden px-6 py-16 md:px-10 md:py-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,var(--mist),transparent_46%),radial-gradient(circle_at_bottom_right,var(--earth),transparent_36%)] opacity-70" />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <span className="inline-flex items-center rounded-full border border-[var(--line)] bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em]">
            {content.branding.name}
          </span>
          <h1 className="text-4xl leading-tight font-semibold md:text-5xl">{content.hero.headline}</h1>
          <p className="max-w-xl text-lg leading-relaxed text-[var(--ink-soft)]">
            {content.hero.subheadline}
          </p>
          <Link
            href={content.hero.ctaLink}
            className="inline-flex items-center justify-center rounded-full bg-[var(--ink)] px-7 py-4 text-sm font-semibold tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-black"
          >
            {content.hero.ctaLabel}
          </Link>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-2 -z-10 rounded-[2rem] bg-[var(--earth)] blur-3xl" />
          <Image
            src={content.hero.imageUrl}
            alt="Psicanalista em ambiente acolhedor"
            width={700}
            height={860}
            priority
            className="h-[460px] w-full rounded-[2rem] object-cover shadow-xl md:h-[560px]"
          />
        </div>
      </div>
    </section>
  );
}

export function ServicesSection({ content }: { content: SiteContent }) {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-16 md:px-10">
      <h2 className="text-3xl font-semibold md:text-4xl">{content.helpTitle}</h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {content.services.map((service) => {
          const Icon = iconMap[service.icon as keyof typeof iconMap] ?? MessageCircleHeart;
          return (
            <article
              key={service.title}
              className="group rounded-3xl border border-[var(--line)] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 inline-flex rounded-2xl bg-[var(--sand-deep)] p-3 text-[var(--accent)]">
                <Icon size={20} />
              </div>
              <h3 className="text-xl font-semibold">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">{service.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function AboutSection({ content }: { content: SiteContent }) {
  return (
    <section className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-16 md:grid-cols-[0.85fr_1fr] md:px-10">
      <div className="relative max-w-md">
        <Image
          src={content.about.imageUrl}
          alt="Foto profissional da psicanalista"
          width={800}
          height={1000}
          loading="lazy"
          className="h-[440px] w-full rounded-3xl object-cover shadow-md"
        />
      </div>
      <div className="flex flex-col justify-center">
        <h2 className="text-3xl font-semibold md:text-4xl">{content.about.title}</h2>
        <p className="mt-5 leading-relaxed text-[var(--ink-soft)]">{content.about.story}</p>
        <p className="mt-5 rounded-2xl border border-[var(--line)] bg-white p-5 text-sm font-medium text-[var(--accent)]">
          {content.about.highlight}
        </p>
      </div>
    </section>
  );
}

export function ProcessSection({ content }: { content: SiteContent }) {
  return (
    <section className="bg-white/70 px-6 py-16 md:px-10">
      <div className="mx-auto w-full max-w-6xl">
        <h2 className="text-3xl font-semibold md:text-4xl">{content.process.title}</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {content.process.steps.map((step, index) => (
            <article
              key={step.title}
              className="relative rounded-3xl border border-[var(--line)] bg-[var(--sand)] p-6"
            >
              <span className="text-sm font-semibold text-[var(--accent)]">Passo {index + 1}</span>
              <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection({ content }: { content: SiteContent }) {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-16 md:px-10">
      <h2 className="text-3xl font-semibold md:text-4xl">{content.testimonialsTitle}</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {content.testimonials.map((testimonial) => (
          <article key={testimonial.name} className="rounded-3xl border border-[var(--line)] bg-white p-6">
            <p className="text-sm leading-relaxed text-[var(--ink-soft)]">&quot;{testimonial.content}&quot;</p>
            <p className="mt-4 text-sm font-semibold">{testimonial.name}</p>
            <p className="text-xs text-[var(--ink-soft)]">{testimonial.role}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function InstagramSection({ content }: { content: SiteContent }) {
  const [posts, setPosts] = useState<InstagramPost[]>([]);
  const [source, setSource] = useState("fallback");

  useEffect(() => {
    async function loadInstagram() {
      try {
        const response = await fetch("/api/instagram");
        const data = (await response.json()) as {
          posts?: InstagramPost[];
          source?: string;
        };
        setPosts(data.posts ?? []);
        setSource(data.source ?? "fallback");
      } catch {
        setPosts([]);
        setSource("fallback");
      }
    }
    loadInstagram();
  }, []);

  return (
    <section className="bg-white/80 px-6 py-16 md:px-10">
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl font-semibold md:text-4xl">{content.instagram.title}</h2>
          <Link
            href={content.instagram.profileUrl}
            target="_blank"
            className="rounded-full border border-[var(--ink)] px-5 py-2 text-sm font-semibold transition hover:bg-[var(--ink)] hover:text-white"
          >
            {content.instagram.profileLabel}
          </Link>
        </div>
        {source === "fallback" ? (
          <p className="mb-4 text-sm text-[var(--ink-soft)]">
            Exibindo posts de fallback. Para puxar automaticamente as ultimas 3 postagens reais,
            configure o `INSTAGRAM_ACCESS_TOKEN`.
          </p>
        ) : null}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <Link key={post.id} href={post.permalink} target="_blank" className="group overflow-hidden rounded-2xl">
              {resolveEmbedUrl(post.embedUrl ?? post.mediaUrl ?? post.permalink) ? (
                <iframe
                  src={resolveEmbedUrl(post.embedUrl ?? post.mediaUrl ?? post.permalink)}
                  title="Post do Instagram"
                  loading="lazy"
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="aspect-square w-full border-0"
                />
              ) : post.mediaType === "video" ? (
                <video
                  src={post.mediaUrl}
                  poster={post.thumbnailUrl}
                  muted
                  playsInline
                  loop
                  autoPlay
                  className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"
                />
              ) : (
                <Image
                  src={post.mediaUrl}
                  loader={instagramLoader}
                  alt={post.caption || "Post do Instagram"}
                  width={500}
                  height={500}
                  unoptimized
                  loading="lazy"
                  className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"
                />
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function resolveEmbedUrl(rawUrl?: string) {
  if (!rawUrl) return undefined;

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
      const id = getYouTubeId(url);
      if (id) return `https://www.youtube.com/embed/${id}`;
    }

    if (host.includes("facebook.com") || host.includes("fb.watch")) {
      return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url.toString())}&show_text=false`;
    }
  } catch {
    return undefined;
  }

  return undefined;
}

function getYouTubeId(url: URL) {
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

export function FAQSection({ content }: { content: SiteContent }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className="mx-auto w-full max-w-4xl px-6 py-16 md:px-10">
      <h2 className="text-3xl font-semibold md:text-4xl">{content.faqTitle}</h2>
      <div className="mt-8 space-y-3">
        {content.faqs.map((faq, index) => {
          const expanded = openFaq === index;
          return (
            <article key={faq.question} className="rounded-2xl border border-[var(--line)] bg-white px-5 py-4">
              <button
                type="button"
                onClick={() => setOpenFaq(expanded ? null : index)}
                className="flex w-full items-center justify-between gap-4 text-left"
              >
                <span className="font-medium">{faq.question}</span>
                <ChevronDown size={18} className={`transition ${expanded ? "rotate-180" : ""}`} />
              </button>
              {expanded && <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">{faq.answer}</p>}
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function FinalCTASection({ content }: { content: SiteContent }) {
  return (
    <section className="px-6 pb-16 md:px-10">
      <div className="mx-auto max-w-6xl rounded-[2rem] bg-[var(--ink)] px-8 py-12 text-white md:px-14">
        <h2 className="max-w-2xl text-3xl font-semibold md:text-4xl">{content.finalCta.title}</h2>
        <p className="mt-4 max-w-2xl text-white/80">{content.finalCta.subtitle}</p>
        <Link
          href={content.finalCta.ctaLink}
          className="mt-8 inline-flex rounded-full bg-white px-7 py-3 text-sm font-semibold text-[var(--ink)] transition hover:-translate-y-0.5"
        >
          {content.finalCta.ctaLabel}
        </Link>
      </div>
    </section>
  );
}
