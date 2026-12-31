-- The learner's own flashcards: one row per card added and one per card removed. Append-only, like the other
-- three tables: clients can insert and read their own rows, never update or delete.
begin;
-- "including all" copies the checks, the 16 KB limit, the primary key and the received_at index, but not the foreign key.
create table public.learner_cards (like public.learner_quizzes including all);
alter table public.learner_cards add foreign key (user_id) references auth.users(id) on delete cascade;

-- Restrict INSERT columns so a client cannot forge the server receipt timestamp.
revoke all on public.learner_cards from anon, authenticated;
grant select on public.learner_cards to authenticated;
grant insert (user_id, id, payload) on public.learner_cards to authenticated;

alter table public.learner_cards enable row level security;
create policy own_cards_read on public.learner_cards for select to authenticated using ((select auth.uid()) = user_id);
create policy own_cards_insert on public.learner_cards for insert to authenticated with check ((select auth.uid()) = user_id);
commit;
