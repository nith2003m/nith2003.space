alter table public.certificates
  add column if not exists credential_url text;

alter table public.projects
  add column if not exists order_index integer not null default 0;

create index if not exists projects_order_index_idx
  on public.projects (order_index, id);
