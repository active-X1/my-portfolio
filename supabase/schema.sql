-- Reviews table for the portfolio. Run in the Supabase SQL editor.
-- Submissions start as 'pending'. Only 'approved' rows are readable by the public.

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 80),
  role text check (role is null or char_length(role) <= 100),
  rating smallint not null check (rating between 1 and 5),
  message text not null check (char_length(message) between 20 and 1000),
  project_slug text check (project_slug is null or char_length(project_slug) <= 80),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

alter table public.reviews enable row level security;

-- Start from nothing, then grant only what the public site needs.
revoke all on public.reviews from anon, authenticated;

-- Public can read approved reviews (and only these columns).
grant select (id, name, role, rating, message, project_slug, created_at)
  on public.reviews to anon, authenticated;
create policy "Public can read approved reviews"
  on public.reviews for select to anon, authenticated
  using (status = 'approved');

-- Public can submit, but never choose the status: it always defaults to 'pending'.
grant insert (name, role, rating, message, project_slug)
  on public.reviews to anon, authenticated;
create policy "Public can submit pending reviews"
  on public.reviews for insert to anon, authenticated
  with check (status = 'pending');

-- No update or delete policies exist, so the public cannot change existing reviews.
-- Moderate in the Supabase dashboard (Table editor): set status to 'approved' or 'rejected'.
-- The dashboard uses a privileged role and bypasses RLS. Never ship the service-role key in this app.


-- ============================================================================
-- Review engagement: likes and comments. Run this block after the reviews table above.
-- review_id is plain text (not a foreign key) because hand-curated reviews in src/data/reviews.ts
-- have slug ids and submitted reviews have uuid ids.
-- ============================================================================

-- Likes. Never readable or writable directly: the two functions below are the only way in.
-- voter_id is an anonymous random token the browser generates. It is not an account.
create table if not exists public.review_likes (
  review_id text not null check (char_length(review_id) between 1 and 80),
  voter_id uuid not null,
  created_at timestamptz not null default now(),
  primary key (review_id, voter_id)
);
alter table public.review_likes enable row level security;
revoke all on public.review_likes from anon, authenticated;

-- Comments. Submitted as 'pending'; set status to 'approved' in the Table editor to show one.
create table if not exists public.review_comments (
  id uuid primary key default gen_random_uuid(),
  review_id text not null check (char_length(review_id) between 1 and 80),
  name text not null check (char_length(name) between 2 and 80),
  message text not null check (char_length(message) between 2 and 500),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);
create index if not exists review_comments_review_idx on public.review_comments (review_id, created_at);

alter table public.review_comments enable row level security;
revoke all on public.review_comments from anon, authenticated;

grant select (id, review_id, name, message, created_at)
  on public.review_comments to anon, authenticated;
create policy "Public can read approved comments"
  on public.review_comments for select to anon, authenticated
  using (status = 'approved');

grant insert (review_id, name, message)
  on public.review_comments to anon, authenticated;
create policy "Public can submit pending comments"
  on public.review_comments for insert to anon, authenticated
  with check (status = 'pending');

-- Like count for a review, and whether the given voter has liked it.
create or replace function public.get_review_likes(p_review_id text, p_voter uuid)
returns table (likes bigint, liked boolean)
language sql
stable
security definer
set search_path = public
as $$
  select count(*)::bigint, coalesce(bool_or(voter_id = p_voter), false)
  from public.review_likes
  where review_id = p_review_id;
$$;

-- Adds the voter's like, or removes it if it already exists. Returns the new count.
create or replace function public.toggle_review_like(p_review_id text, p_voter uuid)
returns table (likes bigint, liked boolean)
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_review_id is null or char_length(p_review_id) not between 1 and 80 or p_voter is null then
    raise exception 'invalid arguments';
  end if;

  if exists (select 1 from public.review_likes l where l.review_id = p_review_id and l.voter_id = p_voter) then
    delete from public.review_likes l where l.review_id = p_review_id and l.voter_id = p_voter;
  else
    insert into public.review_likes (review_id, voter_id) values (p_review_id, p_voter)
    on conflict do nothing;
  end if;

  return query select g.likes, g.liked from public.get_review_likes(p_review_id, p_voter) g;
end;
$$;

revoke all on function public.get_review_likes(text, uuid) from public;
revoke all on function public.toggle_review_like(text, uuid) from public;
grant execute on function public.get_review_likes(text, uuid) to anon, authenticated;
grant execute on function public.toggle_review_like(text, uuid) to anon, authenticated;
