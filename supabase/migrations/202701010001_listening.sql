begin;

-- Listening answers. Like every other progress table: append-only, one owner per row.
-- "including all" copies the primary key, size limits, defaults and the (user_id, received_at, id) index.
create table public.learner_listening (like public.learner_quizzes including all);
alter table public.learner_listening add foreign key (user_id) references auth.users(id) on delete cascade;

-- Restrict INSERT columns so a client cannot forge the server receipt timestamp.
revoke all on public.learner_listening from anon, authenticated;
grant select on public.learner_listening to authenticated;
grant insert (user_id, id, payload) on public.learner_listening to authenticated;

alter table public.learner_listening enable row level security;
create policy listening_read on public.learner_listening for select to authenticated using ((select auth.uid()) = user_id);
create policy listening_insert on public.learner_listening for insert to authenticated with check ((select auth.uid()) = user_id);

commit;
