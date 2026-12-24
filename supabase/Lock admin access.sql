-- NEXCRAFT: lock admin access to one account and limit public input.
-- Already applied to the live database. Re-run this AFTER any other script in
-- this folder, because the older scripts grant access to any signed-in user.

alter policy "authenticated can read messages" on public.messages using ((select auth.uid()) = 'ed6fe00d-40af-47b0-8310-e373b2cb4510');
alter policy "authenticated can update messages" on public.messages using ((select auth.uid()) = 'ed6fe00d-40af-47b0-8310-e373b2cb4510');
alter policy "authenticated full access portfolio items" on public.portfolio_items using ((select auth.uid()) = 'ed6fe00d-40af-47b0-8310-e373b2cb4510') with check ((select auth.uid()) = 'ed6fe00d-40af-47b0-8310-e373b2cb4510');
alter policy "authenticated full access web projects" on public.web_projects using ((select auth.uid()) = 'ed6fe00d-40af-47b0-8310-e373b2cb4510') with check ((select auth.uid()) = 'ed6fe00d-40af-47b0-8310-e373b2cb4510');
alter policy "authenticated full access uiux projects" on public.uiux_projects using ((select auth.uid()) = 'ed6fe00d-40af-47b0-8310-e373b2cb4510') with check ((select auth.uid()) = 'ed6fe00d-40af-47b0-8310-e373b2cb4510');
alter policy "authenticated can upload portfolio images" on storage.objects with check (bucket_id = 'portfolio-images' and (select auth.uid()) = 'ed6fe00d-40af-47b0-8310-e373b2cb4510');
alter policy "authenticated can update portfolio images" on storage.objects using (bucket_id = 'portfolio-images' and (select auth.uid()) = 'ed6fe00d-40af-47b0-8310-e373b2cb4510');
alter policy "authenticated can delete portfolio images" on storage.objects using (bucket_id = 'portfolio-images' and (select auth.uid()) = 'ed6fe00d-40af-47b0-8310-e373b2cb4510');
alter policy "authenticated can upload project videos" on storage.objects with check (bucket_id = 'project-videos' and (select auth.uid()) = 'ed6fe00d-40af-47b0-8310-e373b2cb4510');
alter policy "authenticated can update project videos" on storage.objects using (bucket_id = 'project-videos' and (select auth.uid()) = 'ed6fe00d-40af-47b0-8310-e373b2cb4510');
alter policy "authenticated can delete project videos" on storage.objects using (bucket_id = 'project-videos' and (select auth.uid()) = 'ed6fe00d-40af-47b0-8310-e373b2cb4510');

alter policy "public can insert messages" on public.messages with check (status = 'NEW');
do $$ begin
  if exists (select 1 from pg_policies where tablename = 'messages' and policyname = 'authenticated can insert messages') then
    alter policy "authenticated can insert messages" on public.messages with check (status = 'NEW');
  end if;
end $$;
alter table public.messages drop constraint if exists messages_field_lengths;
alter table public.messages add constraint messages_field_lengths check (
  length(name) <= 200 and length(email) <= 320 and length(coalesce(phone,'')) <= 50
  and length(coalesce(whatsapp,'')) <= 50 and length(coalesce(company,'')) <= 200
  and length(coalesce(project_type,'')) <= 100 and length(message) <= 5000
);

update storage.buckets set allowed_mime_types = array['image/jpeg','image/png','image/webp','image/gif','image/avif'], file_size_limit = 10485760 where id = 'portfolio-images';
update storage.buckets set allowed_mime_types = array['video/mp4','video/webm','video/quicktime'] where id = 'project-videos';
