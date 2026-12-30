create table public.kum_profiles(
 id uuid primary key default auth.uid() references auth.users on delete cascade,
 username text not null check(length(username) between 3 and 64 and username !~ '[[:space:]]'),
 name text not null check(length(name) between 1 and 150),
 bio text not null default '' check(length(bio)<=2000),
 avatar text check(avatar like id::text || '/%')
);
create unique index kum_username on public.kum_profiles(lower(username));
create table public.kum_private(
 id uuid primary key default auth.uid() references public.kum_profiles on delete cascade,
 details jsonb not null default '{}'
);
create table public.kum_posts(
 id uuid primary key default gen_random_uuid(),
 author uuid not null default auth.uid() references public.kum_profiles on delete cascade,
 body text not null default '' check(length(body)<=5000),
 media text check(media like author::text || '/%'), mime text,
 created_at timestamptz not null default now(),
 check(length(trim(body))>0 or media is not null)
);
create index kum_by_author on public.kum_posts(author,created_at desc);
create index kum_recent on public.kum_posts(created_at desc);
create table public.kum_follows(
 follower uuid default auth.uid() references public.kum_profiles on delete cascade,
 target uuid references public.kum_profiles on delete cascade,
 primary key(follower,target),check(follower<>target)
);
create index kum_followed on public.kum_follows(target);
create table public.kum_reactions(
 author uuid default auth.uid() references public.kum_profiles on delete cascade,
 post uuid references public.kum_posts on delete cascade,
 emoji text not null check(emoji in ('❤️','😂','😮','😢','😡')),
 primary key(author,post)
);
create index kum_reacted on public.kum_reactions(post);
create table public.kum_comments(
 id uuid primary key default gen_random_uuid(),
 author uuid not null default auth.uid() references public.kum_profiles on delete cascade,
 post uuid not null references public.kum_posts on delete cascade,
 body text not null check(length(trim(body)) between 1 and 2000),
 created_at timestamptz not null default now()
);
create index kum_commented on public.kum_comments(post,created_at);
create index kum_commenter on public.kum_comments(author);
create table public.kum_messages(
 id uuid primary key default gen_random_uuid(),
 sender uuid not null default auth.uid() references public.kum_profiles on delete cascade,
 recipient uuid not null references public.kum_profiles on delete cascade,
 body text not null check(length(trim(body)) between 1 and 4000),
 shared uuid references public.kum_posts on delete set null,
 created_at timestamptz not null default now(),
 check(sender<>recipient)
);
create index kum_inbox on public.kum_messages(recipient,created_at desc);
create index kum_outbox on public.kum_messages(sender,created_at desc);
create index kum_shared on public.kum_messages(shared);
do $$
declare t text; k text;
begin
 for t,k in select * from (values
 ('kum_profiles','id'),('kum_private','id'),('kum_posts','author'),
 ('kum_follows','follower'),('kum_reactions','author'),('kum_comments','author'),('kum_messages','sender')
 ) as items(tab,owner_col)
 loop
  execute format('alter table public.%I enable row level security',t);
  execute format('revoke all on public.%I from public,anon,authenticated',t);
  execute format('grant select on public.%I to authenticated',t);
  execute format('create policy read_rows on public.%I for select to authenticated using (%s)',t,
   case t when 'kum_private' then 'id=(select auth.uid())'
    when 'kum_messages' then '(select auth.uid()) in (sender,recipient)' else 'true' end);
  execute format('create policy add_own on public.%I for insert to authenticated with check (%I=(select auth.uid()))',t,k);
  if t in ('kum_profiles','kum_private','kum_reactions') then
   execute format('create policy edit_own on public.%I for update to authenticated using (%I=(select auth.uid())) with check (%I=(select auth.uid()))',t,k,k);
  end if;
  if t in ('kum_posts','kum_follows','kum_reactions','kum_comments') then
   execute format('grant delete on public.%I to authenticated',t);
   execute format('create policy delete_own on public.%I for delete to authenticated using (%I=(select auth.uid()))',t,k);
  end if;
 end loop;
end $$;
grant insert,update on public.kum_profiles,public.kum_private,public.kum_reactions to authenticated;
grant insert(target) on public.kum_follows to authenticated;
grant insert(body,media,mime) on public.kum_posts to authenticated;
grant insert(post,body) on public.kum_comments to authenticated;
grant insert(recipient,body,shared) on public.kum_messages to authenticated;
create view public.kum_people with(security_invoker=true) as
 select p.*,
 (select count(*) from public.kum_follows where target=p.id) as followers,
 (select count(*) from public.kum_follows where follower=p.id) as following,
 (select count(*) from public.kum_posts where author=p.id) as total,
 exists(select from public.kum_follows where follower=(select auth.uid()) and target=p.id) as followed,
 exists(select from public.kum_follows where target=(select auth.uid()) and follower=p.id) as follows_you
 from public.kum_profiles p;
revoke all on public.kum_people from public,anon,authenticated;
grant select on public.kum_people to authenticated;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('kum','kum',false,52428800,array['image/jpeg','image/webp','image/png','image/gif','video/mp4','video/webm','video/quicktime']);
create policy kum_upload on storage.objects for insert to authenticated
 with check(bucket_id='kum' and (storage.foldername(name))[1]=(select auth.uid())::text);
create policy kum_read on storage.objects for select to authenticated
 using(bucket_id='kum' and ((storage.foldername(name))[1]=(select auth.uid())::text
 or exists(select from public.kum_profiles where avatar=objects.name)
 or exists(select from public.kum_posts where media=objects.name)));
create policy kum_remove on storage.objects for delete to authenticated
 using(bucket_id='kum' and (storage.foldername(name))[1]=(select auth.uid())::text);
