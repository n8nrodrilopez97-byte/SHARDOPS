-- SHARDOPS - Acceso administrativo de service_role
-- service_role solo se usa en entornos de servidor/administracion (nunca en
-- el navegador ni en variables NEXT_PUBLIC_*). Sigue siendo el unico rol que
-- omite RLS; anon y authenticated permanecen sujetos a las politicas.

grant all on public.profiles to service_role;
grant all on public.projects to service_role;
