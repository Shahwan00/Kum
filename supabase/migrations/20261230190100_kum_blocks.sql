create table public.kum_blocks(
 owner_id uuid default auth.uid() references public.kum_profiles on delete cascade,
 target uuid references public.kum_profiles on delete cascade,
 primary key(owner_id,target),check(owner_id<>target)
);
create index kum_blocked on public.kum_blocks(target);
alter table public.kum_blocks enable row level security;
revoke all on public.kum_blocks from public,anon,authenticated;
grant select,delete,insert(target) on public.kum_blocks to authenticated;
create policy read_pair on public.kum_blocks for select to authenticated using ((select auth.uid()) in (owner_id,target));
create policy block_own on public.kum_blocks for insert to authenticated with check(owner_id=(select auth.uid()));
create policy unblock_own on public.kum_blocks for delete to authenticated using(owner_id=(select auth.uid()));
create policy respect_blocks on public.kum_messages as restrictive for insert to authenticated
 with check(not exists(select from public.kum_blocks b where
 (b.owner_id=sender and b.target=recipient) or (b.owner_id=recipient and b.target=sender)));
alter table public.kum_follows add column created_at timestamptz not null default now();
alter table public.kum_reactions add column created_at timestamptz not null default now();
