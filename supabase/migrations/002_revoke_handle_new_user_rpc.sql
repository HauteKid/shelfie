-- Не давать вызывать handle_new_user через PostgREST /rpc (триггер на auth.users продолжит работать).
REVOKE EXECUTE ON FUNCTION public.handle_new_user () FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.handle_new_user () FROM anon, authenticated;
GRANT EXECUTE ON FUNCTION public.handle_new_user () TO service_role;
