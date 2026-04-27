"use client";

import Image from "next/image";
import { ChangeEvent, useEffect, useState } from "react";
import { defaultContent, SiteContent } from "@/lib/content";

type AdminDashboardProps = {
  initialContent: SiteContent;
};

const serviceIcons = ["sparkles", "heart", "baby", "brain", "cloud-rain", "flower"];

export function AdminDashboard({ initialContent }: AdminDashboardProps) {
  const [content, setContent] = useState<SiteContent>(initialContent);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [authLoading, setAuthLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function validateSession() {
      try {
        const response = await fetch("/api/admin/session");
        const data = (await response.json()) as { authenticated?: boolean };
        setAuthenticated(Boolean(data.authenticated));
      } catch {
        setAuthenticated(false);
      } finally {
        setCheckingSession(false);
      }
    }

    validateSession();
  }, []);

  async function handleLogin() {
    setAuthLoading(true);
    setStatus("");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = (await response.json()) as { message: string };

      if (!response.ok) {
        setStatus(`Erro: ${data.message}`);
        return;
      }

      setAuthenticated(true);
      setStatus("Login realizado. Painel liberado.");
    } catch {
      setStatus("Erro ao autenticar. Tente novamente.");
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setPassword("");
    setStatus("Sessao encerrada.");
  }

  async function handleSave() {
    setSaving(true);
    setStatus("");

    try {
      const response = await fetch("/api/site-content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });

      const data = (await response.json()) as { message: string };
      if (!response.ok) {
        if (response.status === 401) setAuthenticated(false);
        setStatus(`Erro: ${data.message}`);
      } else {
        setStatus(data.message);
      }
    } catch {
      setStatus("Erro ao salvar. Verifique sua conexao e tente novamente.");
    } finally {
      setSaving(false);
    }
  }

  if (checkingSession) {
    return (
      <main className="min-h-screen bg-[#f8f4ef] px-5 py-10 text-[#2f2724] md:px-10">
        <div className="mx-auto w-full max-w-md rounded-3xl border border-[#d7cdc0] bg-white p-6">
          <p className="text-sm text-[#5f5551]">Validando acesso ao painel...</p>
        </div>
      </main>
    );
  }

  if (!authenticated) {
    return (
      <main className="min-h-screen bg-[#f8f4ef] px-5 py-10 text-[#2f2724] md:px-10">
        <div className="mx-auto w-full max-w-md rounded-3xl border border-[#d7cdc0] bg-white p-6">
          <h1 className="text-2xl font-semibold">Login do painel admin</h1>
          <p className="mt-2 text-sm text-[#5f5551]">
            Informe usuario e senha para acessar o painel do Espaco Lelo.
          </p>
          <div className="mt-4 space-y-3">
            <input
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Usuario"
              className="w-full rounded-xl border border-[#d7cdc0] px-4 py-3 outline-none ring-[#7f4f3a] focus:ring-2"
            />
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Senha"
              className="w-full rounded-xl border border-[#d7cdc0] px-4 py-3 outline-none ring-[#7f4f3a] focus:ring-2"
            />
            <button
              type="button"
              onClick={handleLogin}
              disabled={authLoading}
              className="w-full rounded-xl bg-[#2f2724] px-6 py-3 text-sm font-semibold text-white transition hover:bg-black disabled:opacity-60"
            >
              {authLoading ? "Entrando..." : "Entrar no painel"}
            </button>
          </div>
          {status && <p className="mt-3 text-sm text-[#7f4f3a]">{status}</p>}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8f4ef] px-5 py-10 text-[#2f2724] md:px-10">
      <div className="mx-auto w-full max-w-5xl space-y-6">
        <header className="rounded-3xl border border-[#d7cdc0] bg-white p-6">
          <h1 className="text-2xl font-semibold">Painel administrativo - Espaco Lelo</h1>
          <p className="mt-2 text-sm text-[#5f5551]">
            Edite os textos e imagens com campos simples. Tambem e possivel enviar fotos direto do dispositivo.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="rounded-xl bg-[#2f2724] px-6 py-3 text-sm font-semibold text-white transition hover:bg-black disabled:opacity-60"
            >
              {saving ? "Salvando..." : "Salvar alteracoes"}
            </button>
            <button
              type="button"
              onClick={() => setContent(defaultContent)}
              className="rounded-xl border border-[#2f2724] px-6 py-3 text-sm font-semibold transition hover:bg-[#2f2724] hover:text-white"
            >
              Restaurar padrao
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-xl border border-[#7f4f3a] px-6 py-3 text-sm font-semibold text-[#7f4f3a] transition hover:bg-[#7f4f3a] hover:text-white"
            >
              Sair
            </button>
          </div>
          {status && <p className="mt-3 text-sm text-[#7f4f3a]">{status}</p>}
        </header>

        <Section title="Marca">
          <Field
            label="Nome da marca"
            value={content.branding.name}
            onChange={(value) =>
              setContent((prev) => ({ ...prev, branding: { ...prev.branding, name: value } }))
            }
          />
          <Field
            label="Subtitulo"
            value={content.branding.subtitle}
            onChange={(value) =>
              setContent((prev) => ({
                ...prev,
                branding: { ...prev.branding, subtitle: value },
              }))
            }
          />
        </Section>

        <Section title="Hero">
          <Field
            label="Headline"
            value={content.hero.headline}
            onChange={(value) =>
              setContent((prev) => ({ ...prev, hero: { ...prev.hero, headline: value } }))
            }
          />
          <Field
            label="Subheadline"
            value={content.hero.subheadline}
            multiline
            onChange={(value) =>
              setContent((prev) => ({ ...prev, hero: { ...prev.hero, subheadline: value } }))
            }
          />
          <Field
            label="Texto do botao"
            value={content.hero.ctaLabel}
            onChange={(value) =>
              setContent((prev) => ({ ...prev, hero: { ...prev.hero, ctaLabel: value } }))
            }
          />
          <Field
            label="Link do botao"
            value={content.hero.ctaLink}
            onChange={(value) =>
              setContent((prev) => ({ ...prev, hero: { ...prev.hero, ctaLink: value } }))
            }
          />
          <ImageField
            label="Foto principal"
            value={content.hero.imageUrl}
            onChange={(value) =>
              setContent((prev) => ({ ...prev, hero: { ...prev.hero, imageUrl: value } }))
            }
          />
        </Section>

        <Section title="Servicos">
          <Field
            label="Titulo da secao"
            value={content.helpTitle}
            onChange={(value) => setContent((prev) => ({ ...prev, helpTitle: value }))}
          />
          <div className="space-y-4">
            {content.services.map((service, index) => (
              <Card key={`${service.title}-${index}`}>
                <div className="grid gap-3 md:grid-cols-2">
                  <Field
                    label={`Servico ${index + 1} - titulo`}
                    value={service.title}
                    onChange={(value) =>
                      setContent((prev) => {
                        const items = [...prev.services];
                        items[index] = { ...items[index], title: value };
                        return { ...prev, services: items };
                      })
                    }
                  />
                  <SelectField
                    label="Icone"
                    value={service.icon}
                    options={serviceIcons}
                    onChange={(value) =>
                      setContent((prev) => {
                        const items = [...prev.services];
                        items[index] = { ...items[index], icon: value };
                        return { ...prev, services: items };
                      })
                    }
                  />
                </div>
                <Field
                  label="Descricao"
                  value={service.description}
                  multiline
                  onChange={(value) =>
                    setContent((prev) => {
                      const items = [...prev.services];
                      items[index] = { ...items[index], description: value };
                      return { ...prev, services: items };
                    })
                  }
                />
                <button
                  type="button"
                  onClick={() =>
                    setContent((prev) => ({
                      ...prev,
                      services: prev.services.filter((_, itemIndex) => itemIndex !== index),
                    }))
                  }
                  className="rounded-lg border border-red-300 px-3 py-2 text-xs font-semibold text-red-700"
                >
                  Remover servico
                </button>
              </Card>
            ))}
            <button
              type="button"
              onClick={() =>
                setContent((prev) => ({
                  ...prev,
                  services: [
                    ...prev.services,
                    { title: "Novo servico", description: "Descricao", icon: "sparkles" },
                  ],
                }))
              }
              className="rounded-xl border border-[#2f2724] px-4 py-2 text-sm font-semibold"
            >
              Adicionar servico
            </button>
          </div>
        </Section>

        <Section title="Sobre mim">
          <Field
            label="Titulo"
            value={content.about.title}
            onChange={(value) =>
              setContent((prev) => ({ ...prev, about: { ...prev.about, title: value } }))
            }
          />
          <Field
            label="Historia"
            value={content.about.story}
            multiline
            onChange={(value) =>
              setContent((prev) => ({ ...prev, about: { ...prev.about, story: value } }))
            }
          />
          <Field
            label="Destaque"
            value={content.about.highlight}
            multiline
            onChange={(value) =>
              setContent((prev) => ({ ...prev, about: { ...prev.about, highlight: value } }))
            }
          />
          <ImageField
            label="Foto da secao Sobre"
            value={content.about.imageUrl}
            onChange={(value) =>
              setContent((prev) => ({ ...prev, about: { ...prev.about, imageUrl: value } }))
            }
          />
        </Section>

        <Section title="Como funciona">
          <Field
            label="Titulo da secao"
            value={content.process.title}
            onChange={(value) =>
              setContent((prev) => ({ ...prev, process: { ...prev.process, title: value } }))
            }
          />
          <div className="space-y-4">
            {content.process.steps.map((step, index) => (
              <Card key={`${step.title}-${index}`}>
                <Field
                  label={`Passo ${index + 1} - titulo`}
                  value={step.title}
                  onChange={(value) =>
                    setContent((prev) => {
                      const items = [...prev.process.steps];
                      items[index] = { ...items[index], title: value };
                      return { ...prev, process: { ...prev.process, steps: items } };
                    })
                  }
                />
                <Field
                  label="Descricao"
                  value={step.description}
                  multiline
                  onChange={(value) =>
                    setContent((prev) => {
                      const items = [...prev.process.steps];
                      items[index] = { ...items[index], description: value };
                      return { ...prev, process: { ...prev.process, steps: items } };
                    })
                  }
                />
                <button
                  type="button"
                  onClick={() =>
                    setContent((prev) => ({
                      ...prev,
                      process: {
                        ...prev.process,
                        steps: prev.process.steps.filter((_, itemIndex) => itemIndex !== index),
                      },
                    }))
                  }
                  className="rounded-lg border border-red-300 px-3 py-2 text-xs font-semibold text-red-700"
                >
                  Remover passo
                </button>
              </Card>
            ))}
            <button
              type="button"
              onClick={() =>
                setContent((prev) => ({
                  ...prev,
                  process: {
                    ...prev.process,
                    steps: [...prev.process.steps, { title: "Novo passo", description: "Descricao" }],
                  },
                }))
              }
              className="rounded-xl border border-[#2f2724] px-4 py-2 text-sm font-semibold"
            >
              Adicionar passo
            </button>
          </div>
        </Section>

        <Section title="Depoimentos">
          <Field
            label="Titulo"
            value={content.testimonialsTitle}
            onChange={(value) => setContent((prev) => ({ ...prev, testimonialsTitle: value }))}
          />
          <div className="space-y-4">
            {content.testimonials.map((item, index) => (
              <Card key={`${item.name}-${index}`}>
                <div className="grid gap-3 md:grid-cols-2">
                  <Field
                    label="Nome"
                    value={item.name}
                    onChange={(value) =>
                      setContent((prev) => {
                        const items = [...prev.testimonials];
                        items[index] = { ...items[index], name: value };
                        return { ...prev, testimonials: items };
                      })
                    }
                  />
                  <Field
                    label="Cargo/descricao"
                    value={item.role}
                    onChange={(value) =>
                      setContent((prev) => {
                        const items = [...prev.testimonials];
                        items[index] = { ...items[index], role: value };
                        return { ...prev, testimonials: items };
                      })
                    }
                  />
                </div>
                <Field
                  label="Depoimento"
                  value={item.content}
                  multiline
                  onChange={(value) =>
                    setContent((prev) => {
                      const items = [...prev.testimonials];
                      items[index] = { ...items[index], content: value };
                      return { ...prev, testimonials: items };
                    })
                  }
                />
                <button
                  type="button"
                  onClick={() =>
                    setContent((prev) => ({
                      ...prev,
                      testimonials: prev.testimonials.filter((_, itemIndex) => itemIndex !== index),
                    }))
                  }
                  className="rounded-lg border border-red-300 px-3 py-2 text-xs font-semibold text-red-700"
                >
                  Remover depoimento
                </button>
              </Card>
            ))}
            <button
              type="button"
              onClick={() =>
                setContent((prev) => ({
                  ...prev,
                  testimonials: [
                    ...prev.testimonials,
                    { name: "Novo nome", role: "Descricao", content: "Novo depoimento" },
                  ],
                }))
              }
              className="rounded-xl border border-[#2f2724] px-4 py-2 text-sm font-semibold"
            >
              Adicionar depoimento
            </button>
          </div>
        </Section>

        <Section title="Instagram">
          <Field
            label="Titulo da secao"
            value={content.instagram.title}
            onChange={(value) =>
              setContent((prev) => ({
                ...prev,
                instagram: { ...prev.instagram, title: value },
              }))
            }
          />
          <Field
            label="Link do perfil"
            value={content.instagram.profileUrl}
            onChange={(value) =>
              setContent((prev) => ({
                ...prev,
                instagram: { ...prev.instagram, profileUrl: value },
              }))
            }
          />
          <Field
            label="Texto do botao"
            value={content.instagram.profileLabel}
            onChange={(value) =>
              setContent((prev) => ({
                ...prev,
                instagram: { ...prev.instagram, profileLabel: value },
              }))
            }
          />
          <div className="space-y-4">
            {content.instagram.fallbackPosts.map((post, index) => (
              <Card key={`${post.permalink}-${index}`}>
                <Field
                  label={`Post fallback ${index + 1} - link`}
                  value={post.permalink}
                  onChange={(value) =>
                    setContent((prev) => {
                      const items = [...prev.instagram.fallbackPosts];
                      items[index] = { ...items[index], permalink: value };
                      return {
                        ...prev,
                        instagram: { ...prev.instagram, fallbackPosts: items },
                      };
                    })
                  }
                />
                <SelectField
                  label="Tipo de midia"
                  value={post.mediaType}
                  options={["image", "video"]}
                  onChange={(value) =>
                    setContent((prev) => {
                      const items = [...prev.instagram.fallbackPosts];
                      items[index] = {
                        ...items[index],
                        mediaType: value as "image" | "video",
                      };
                      return {
                        ...prev,
                        instagram: { ...prev.instagram, fallbackPosts: items },
                      };
                    })
                  }
                />
                <MediaField
                  label="Midia fallback"
                  value={post.mediaUrl}
                  mediaType={post.mediaType}
                  thumbnailUrl={post.thumbnailUrl}
                  onChange={(value, mediaType, thumbnailUrl) =>
                    setContent((prev) => {
                      const items = [...prev.instagram.fallbackPosts];
                      items[index] = { ...items[index], mediaUrl: value, mediaType, thumbnailUrl };
                      return {
                        ...prev,
                        instagram: { ...prev.instagram, fallbackPosts: items },
                      };
                    })
                  }
                />
                <button
                  type="button"
                  onClick={() =>
                    setContent((prev) => ({
                      ...prev,
                      instagram: {
                        ...prev.instagram,
                        fallbackPosts: prev.instagram.fallbackPosts.filter(
                          (_, itemIndex) => itemIndex !== index,
                        ),
                      },
                    }))
                  }
                  className="rounded-lg border border-red-300 px-3 py-2 text-xs font-semibold text-red-700"
                >
                  Remover post fallback
                </button>
              </Card>
            ))}
            <button
              type="button"
              onClick={() =>
                setContent((prev) => ({
                  ...prev,
                  instagram: {
                    ...prev.instagram,
                    fallbackPosts: [
                      ...prev.instagram.fallbackPosts,
                        {
                          mediaType: "image",
                          mediaUrl: prev.hero.imageUrl,
                          permalink: prev.instagram.profileUrl,
                        },
                    ],
                  },
                }))
              }
              className="rounded-xl border border-[#2f2724] px-4 py-2 text-sm font-semibold"
            >
              Adicionar post fallback
            </button>
          </div>
        </Section>

        <Section title="FAQ">
          <Field
            label="Titulo"
            value={content.faqTitle}
            onChange={(value) => setContent((prev) => ({ ...prev, faqTitle: value }))}
          />
          <div className="space-y-4">
            {content.faqs.map((faq, index) => (
              <Card key={`${faq.question}-${index}`}>
                <Field
                  label={`Pergunta ${index + 1}`}
                  value={faq.question}
                  onChange={(value) =>
                    setContent((prev) => {
                      const items = [...prev.faqs];
                      items[index] = { ...items[index], question: value };
                      return { ...prev, faqs: items };
                    })
                  }
                />
                <Field
                  label="Resposta"
                  value={faq.answer}
                  multiline
                  onChange={(value) =>
                    setContent((prev) => {
                      const items = [...prev.faqs];
                      items[index] = { ...items[index], answer: value };
                      return { ...prev, faqs: items };
                    })
                  }
                />
                <button
                  type="button"
                  onClick={() =>
                    setContent((prev) => ({
                      ...prev,
                      faqs: prev.faqs.filter((_, itemIndex) => itemIndex !== index),
                    }))
                  }
                  className="rounded-lg border border-red-300 px-3 py-2 text-xs font-semibold text-red-700"
                >
                  Remover FAQ
                </button>
              </Card>
            ))}
            <button
              type="button"
              onClick={() =>
                setContent((prev) => ({
                  ...prev,
                  faqs: [...prev.faqs, { question: "Nova pergunta", answer: "Nova resposta" }],
                }))
              }
              className="rounded-xl border border-[#2f2724] px-4 py-2 text-sm font-semibold"
            >
              Adicionar FAQ
            </button>
          </div>
        </Section>

        <Section title="CTA final e rodape">
          <Field
            label="CTA final - titulo"
            value={content.finalCta.title}
            onChange={(value) =>
              setContent((prev) => ({ ...prev, finalCta: { ...prev.finalCta, title: value } }))
            }
          />
          <Field
            label="CTA final - subtitulo"
            value={content.finalCta.subtitle}
            multiline
            onChange={(value) =>
              setContent((prev) => ({
                ...prev,
                finalCta: { ...prev.finalCta, subtitle: value },
              }))
            }
          />
          <Field
            label="CTA final - texto do botao"
            value={content.finalCta.ctaLabel}
            onChange={(value) =>
              setContent((prev) => ({
                ...prev,
                finalCta: { ...prev.finalCta, ctaLabel: value },
              }))
            }
          />
          <Field
            label="CTA final - link do botao"
            value={content.finalCta.ctaLink}
            onChange={(value) =>
              setContent((prev) => ({
                ...prev,
                finalCta: { ...prev.finalCta, ctaLink: value },
              }))
            }
          />
          <Field
            label="Rodape - email"
            value={content.footer.contactEmail}
            onChange={(value) =>
              setContent((prev) => ({ ...prev, footer: { ...prev.footer, contactEmail: value } }))
            }
          />
          <Field
            label="Rodape - WhatsApp"
            value={content.footer.whatsapp}
            onChange={(value) =>
              setContent((prev) => ({ ...prev, footer: { ...prev.footer, whatsapp: value } }))
            }
          />
          <Field
            label="Rodape - Instagram"
            value={content.footer.instagram}
            onChange={(value) =>
              setContent((prev) => ({ ...prev, footer: { ...prev.footer, instagram: value } }))
            }
          />
          <Field
            label="Rodape - copyright"
            value={content.footer.copyright}
            onChange={(value) =>
              setContent((prev) => ({ ...prev, footer: { ...prev.footer, copyright: value } }))
            }
          />
        </Section>
      </div>
    </main>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-[#d7cdc0] bg-white p-6">
      <h2 className="mb-4 text-lg font-semibold">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return <div className="rounded-2xl border border-[#e5dbcf] bg-[#fffdfb] p-4">{children}</div>;
}

function Field({
  label,
  value,
  onChange,
  multiline = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
}) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block font-medium">{label}</span>
      {multiline ? (
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="min-h-24 w-full rounded-xl border border-[#d7cdc0] px-4 py-3 text-sm outline-none ring-[#7f4f3a] focus:ring-2"
        />
      ) : (
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="w-full rounded-xl border border-[#d7cdc0] px-4 py-3 text-sm outline-none ring-[#7f4f3a] focus:ring-2"
        />
      )}
    </label>
  );
}

function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block font-medium">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-xl border border-[#d7cdc0] px-4 py-3 text-sm outline-none ring-[#7f4f3a] focus:ring-2"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function ImageField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    const dataUrl = await fileToDataUrl(file);
    onChange(dataUrl);
  }

  return (
    <div className="space-y-2">
      <Field label={`${label} (URL)`} value={value} onChange={onChange} />
      <label className="block text-sm">
        <span className="mb-1 block font-medium">{label} (arquivo do dispositivo)</span>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="w-full rounded-xl border border-[#d7cdc0] px-4 py-3 text-sm"
        />
      </label>
      {value ? (
        <Image
          src={value}
          alt={label}
          width={420}
          height={260}
          unoptimized
          className="h-40 w-full max-w-md rounded-xl object-cover"
        />
      ) : null}
    </div>
  );
}

function MediaField({
  label,
  value,
  mediaType,
  thumbnailUrl,
  onChange,
}: {
  label: string;
  value: string;
  mediaType: "image" | "video";
  thumbnailUrl?: string;
  onChange: (
    value: string,
    mediaType: "image" | "video",
    thumbnailUrl?: string,
  ) => void;
}) {
  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    const dataUrl = await fileToDataUrl(file);
    const detectedType = file.type.startsWith("video/") ? "video" : "image";
    onChange(dataUrl, detectedType, detectedType === "video" ? thumbnailUrl : undefined);
  }

  return (
    <div className="space-y-2">
      <Field label={`${label} (URL)`} value={value} onChange={(next) => onChange(next, mediaType, thumbnailUrl)} />
      <label className="block text-sm">
        <span className="mb-1 block font-medium">{label} (arquivo do dispositivo)</span>
        <input
          type="file"
          accept="image/*,video/*"
          onChange={handleFileChange}
          className="w-full rounded-xl border border-[#d7cdc0] px-4 py-3 text-sm"
        />
      </label>
      {value ? <MediaPreview label={label} value={value} mediaType={mediaType} /> : null}
    </div>
  );
}

function MediaPreview({
  label,
  value,
  mediaType,
}: {
  label: string;
  value: string;
  mediaType: "image" | "video";
}) {
  const embedUrl = resolveEmbedUrl(value);

  if (embedUrl) {
    return (
      <iframe
        src={embedUrl}
        title={label}
        loading="lazy"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        className="h-64 w-full max-w-md rounded-xl border border-[#d7cdc0]"
      />
    );
  }

  if (mediaType === "video") {
    return <video src={value} controls className="h-48 w-full max-w-md rounded-xl object-cover" />;
  }

  return (
    <Image
      src={value}
      alt={label}
      width={420}
      height={260}
      unoptimized
      className="h-40 w-full max-w-md rounded-xl object-cover"
    />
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

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = () => reject(new Error("Falha ao carregar imagem."));
    reader.readAsDataURL(file);
  });
}
