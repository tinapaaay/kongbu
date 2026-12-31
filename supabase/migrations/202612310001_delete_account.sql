begin;

-- Lets a signed-in learner delete their own account. Their synced records go with it (on delete cascade).
-- It takes no input, so there is no way to name another account: only the caller's own sign-in decides which one goes.
-- "security definer" is needed because learners can't touch auth.users themselves; the empty search_path keeps
-- anyone from swapping in another object under the same name.
create function public.delete_my_account() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then
    raise exception 'Sign in first' using errcode = '42501';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;

revoke all on function public.delete_my_account() from public, anon, authenticated;
grant execute on function public.delete_my_account() to authenticated;

commit;
