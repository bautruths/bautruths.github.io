-- BAUTRUTHS · lista de correo
-- Ejecutar en Supabase (proyecto bautruths-app) → SQL Editor.
-- Crea la tabla de suscriptores y la deja de forma que:
--   · la web pueda dar de alta un correo,
--   · NADIE pueda leer la lista con la clave pública, solo tú desde el panel.

create table if not exists public.suscriptores (
  id         uuid        primary key default gen_random_uuid(),
  email      text        not null,
  origen     text,                 -- de dónde venía: bio, anuncio, google, directo
  pagina     text,                 -- en qué página lo dejó
  creado_en  timestamptz not null default now(),
  baja_en    timestamptz           -- se rellena si pide la baja
);

-- Un correo una sola vez, salvo que se haya dado de baja y vuelva.
create unique index if not exists suscriptores_email_unico
  on public.suscriptores (lower(email))
  where baja_en is null;

-- Para buscar rápido por fecha.
create index if not exists suscriptores_creado_en
  on public.suscriptores (creado_en desc);

alter table public.suscriptores enable row level security;

-- Alta: cualquiera puede añadirse. Es lo único que se permite desde fuera.
drop policy if exists "alta publica" on public.suscriptores;
create policy "alta publica"
  on public.suscriptores
  for insert
  to anon
  with check (
    email is not null
    and length(email) between 6 and 254
    and email like '%_@_%._%'
    and baja_en is null
  );

-- No se crea ninguna política de SELECT, UPDATE ni DELETE para 'anon'.
-- Resultado: con la clave pública se puede dar de alta un correo y nada más.
-- La lista solo la ves tú, en el panel de Supabase o con la clave de servicio.
