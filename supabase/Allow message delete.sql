-- Lets only the NEXCRAFT admin account delete contact messages.
drop policy if exists "admin can delete messages" on public.messages;
create policy "admin can delete messages" on public.messages for delete to authenticated
  using ((select auth.uid()) = 'ed6fe00d-40af-47b0-8310-e373b2cb4510');
