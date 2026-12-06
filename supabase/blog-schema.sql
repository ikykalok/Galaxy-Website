-- Future-ready Supabase PostgreSQL schema for Galaxy Blog
-- Maps 1-to-1 with content/blog/*.mdx frontmatter + body

create table if not exists public.blogs (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  meta_title text not null,
  meta_description text not null,
  excerpt text not null,
  category text not null,
  tags text[] not null default '{}',
  primary_keyword text not null,
  secondary_keywords text[] not null default '{}',
  search_intent text not null check (
    search_intent in ('informational', 'comparison', 'troubleshooting', 'tutorial', 'listicle')
  ),
  cluster text not null,
  published_at date not null,
  updated_at date not null,
  author_name text not null default 'Alok',
  author_role text not null default 'Independent Android Developer',
  reading_time integer not null default 5,
  featured boolean not null default false,
  status text not null default 'published' check (status in ('draft', 'published')),
  cover_alt text not null,
  faqs jsonb not null default '[]'::jsonb,
  content_mdx text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_blogs_slug on public.blogs (slug);
create index if not exists idx_blogs_category on public.blogs (category);
create index if not exists idx_blogs_cluster on public.blogs (cluster);
create index if not exists idx_blogs_status_published on public.blogs (status, published_at desc);
create index if not exists idx_blogs_tags on public.blogs using gin (tags);

alter table public.blogs enable row level security;

create policy "Public can read published blogs"
  on public.blogs
  for select
  using (status = 'published');
