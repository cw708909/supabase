-- Let signed-in people use the todos table. Signed-out visitors get nothing.
-- The row level security rules in the first migration still decide which
-- rows each person can actually see or change.
grant select, insert, update, delete on public.todos to authenticated;
