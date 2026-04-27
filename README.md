# Espaco Lelo - Site Premium

Projeto em `Next.js + Tailwind` com foco em conversao, UX moderna, performance e painel administrativo sem codigo.

## Recursos implementados

- Arquitetura em abas/paginas para navegacao profissional
- Home enxuta com foco na primeira dobra e CTA principal
- Secoes: hero, como posso ajudar, sobre mim, processo, depoimentos, Instagram, FAQ, CTA final e footer
- Responsividade mobile-first com ajuste dinamico de layout
- Animacoes suaves por scroll reveal e microinteracoes de hover
- Integracao de Instagram via API (`/api/instagram`) com fallback de posts
- Painel administrativo em `/admin` para editar todo conteudo do site
- Persistencia de conteudo no Supabase (tabela `site_content`)

## Tecnologias

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS
- Supabase (`@supabase/supabase-js`)
- Lucide Icons

## Como rodar localmente

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## Variaveis de ambiente

Crie um arquivo `.env.local` com base no `.env.example`.

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
ADMIN_USERNAME=
ADMIN_PASSWORD=
ADMIN_SESSION_TOKEN=
INSTAGRAM_ACCESS_TOKEN=
```

## Setup do Supabase (obrigatorio para salvar via painel)

Execute este SQL no Supabase:

```sql
create table if not exists public.site_content (
  id text primary key,
  content jsonb not null,
  updated_at timestamptz default now()
);
```

Depois:

- Defina `ADMIN_USERNAME` e `ADMIN_PASSWORD` no `.env.local` (ou use o arquivo `admin-acesso.txt`)
- Acesse `http://localhost:3000/admin`
- Faça login com usuario e senha
- Edite os blocos e clique em **Salvar alteracoes**

## Instagram

- Com `INSTAGRAM_ACCESS_TOKEN` configurado, o site exibe os ultimos posts reais
- Sem token do Instagram, usa os posts fallback definidos no painel admin

## SEO e performance

- Fontes otimizadas com `next/font`
- Imagens principais com `next/image` e lazy loading
- Renderizacao com revalidacao periodica de conteudo

## Observacao

O projeto foi criado dentro da pasta `regi-site` (restricao do npm para nomes sem letras maiusculas no diretorio raiz).

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
