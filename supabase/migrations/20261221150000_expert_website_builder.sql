-- Website drafts are private; only the server service role can read or write them.
create table public.expert_site_settings (
  expert_id uuid primary key references public.expert_profiles(id) on delete cascade,
  draft jsonb not null default '{}'::jsonb check(jsonb_typeof(draft)='object'),
  published_config jsonb not null default '{}'::jsonb check(jsonb_typeof(published_config)='object'),
  username text unique,
  published boolean not null default true,
  updated_at timestamptz not null default now(),
  check(username is null or username ~ '^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$')
);
alter table public.expert_site_settings enable row level security;
revoke all on public.expert_site_settings from anon, authenticated;
grant select, insert, update, delete on public.expert_site_settings to service_role;

create function public.save_expert_website(p_expert uuid, p_config jsonb, p_action text)
returns void language plpgsql security invoker set search_path = public as $$
declare p public.expert_profiles%rowtype; u text;
begin
  if p_action not in ('save','publish','unpublish') then raise exception 'Invalid action'; end if;
  perform pg_advisory_xact_lock(728431905);
  select * into p from public.expert_profiles where id=p_expert for update;
  if not found or p.status <> 'approved' or p.is_guest then raise exception 'Expert unavailable'; end if;
  u := nullif(p_config->>'username','');
  if u is not null and (u !~ '^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$' or u in ('www','admin','api','app','auth','dashboard','expert','experts','mail','smtp','imap','pop','ftp','dns','ns1','ns2','cdn','assets','static','status','support','billing','payments','checkout','track','scout','staging','dev','preview','autodiscover','autoconfig')) then
    raise exception 'Invalid subdomain';
  end if;
  if p_action='publish' then
    if not p.is_public then raise exception 'Profile must be approved for public visibility first'; end if;
    if u is null then u:=p.slug; end if;
    if u is null or u !~ '^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$' or u in ('www','admin','api','app','auth','dashboard','expert','experts','mail','smtp','imap','pop','ftp','dns','ns1','ns2','cdn','assets','static','status','support','billing','payments','checkout','track','scout','staging','dev','preview','autodiscover','autoconfig') then raise exception 'Choose a valid subdomain'; end if;
    if exists(select 1 from public.expert_profiles where slug=u and id<>p_expert)
      or exists(select 1 from public.expert_slug_aliases where slug=u and expert_id<>p_expert)
      or exists(select 1 from public.expert_site_settings where username=u and expert_id<>p_expert) then
      raise exception 'Subdomain already taken';
    end if;
    -- Existing slug allocator consults this history table under the same lock.
    if u<>p.slug then insert into public.expert_slug_aliases(slug,expert_id) values(u,p_expert) on conflict(slug) do nothing; end if;
  end if;
  insert into public.expert_site_settings(expert_id,draft,published_config,username,published)
    values(p_expert,p_config,case when p_action='publish' then p_config else '{}'::jsonb end,
      case when p_action='publish' then u else null end,p_action='publish' or (p_action='save' and p.is_public))
    on conflict(expert_id) do update set draft=excluded.draft, updated_at=now(),
      published_config=case when p_action='publish' then excluded.published_config else expert_site_settings.published_config end,
      username=case when p_action='publish' then excluded.username else expert_site_settings.username end,
      published=case when p_action='publish' then true when p_action='unpublish' then false else expert_site_settings.published end;
end $$;
revoke all on function public.save_expert_website(uuid,jsonb,text) from public, anon, authenticated;
grant execute on function public.save_expert_website(uuid,jsonb,text) to service_role;
