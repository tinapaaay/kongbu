begin;

-- Flashcard and form-drill answers. Like every other progress table: append-only, one owner per row.
-- "including all" copies the primary key, size limits, defaults and the (user_id, received_at, id) index.
create table public.learner_word_reviews (like public.learner_quizzes including all);
create table public.learner_drill_reviews (like public.learner_quizzes including all);
alter table public.learner_word_reviews add foreign key (user_id) references auth.users(id) on delete cascade;
alter table public.learner_drill_reviews add foreign key (user_id) references auth.users(id) on delete cascade;

-- Restrict INSERT columns so a client cannot forge the server receipt timestamp.
revoke all on public.learner_word_reviews, public.learner_drill_reviews from anon, authenticated;
grant select on public.learner_word_reviews, public.learner_drill_reviews to authenticated;
grant insert (user_id, id, payload) on public.learner_word_reviews to authenticated;
grant insert (user_id, id, payload) on public.learner_drill_reviews to authenticated;

alter table public.learner_word_reviews enable row level security;
alter table public.learner_drill_reviews enable row level security;
create policy word_reviews_read on public.learner_word_reviews for select to authenticated using ((select auth.uid()) = user_id);
create policy word_reviews_insert on public.learner_word_reviews for insert to authenticated with check ((select auth.uid()) = user_id);
create policy drill_reviews_read on public.learner_drill_reviews for select to authenticated using ((select auth.uid()) = user_id);
create policy drill_reviews_insert on public.learner_drill_reviews for insert to authenticated with check ((select auth.uid()) = user_id);

commit;
