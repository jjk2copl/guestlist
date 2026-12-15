-- 3-2 글자 수 DB 규칙 (SPEC 2번: 이름 1~20자, 한마디 1~200자, 앞뒤 공백 제외)
-- Supabase 화면 > SQL Editor 에 붙여 넣고 Run.
-- 화면 코드가 1차로 막고, 이 규칙이 마지막 문지기.

alter table public.posts
  add constraint posts_name_length
  check (char_length(btrim(name)) between 1 and 20);

alter table public.posts
  add constraint posts_message_length
  check (char_length(btrim(message)) between 1 and 200);

-- ── 확인용 (실행하면 둘 다 "violates check constraint" 오류가 나야 정상) ──
-- insert into public.posts (name, message) values (repeat('가', 21), '테스트');
-- insert into public.posts (name, message) values ('테스트', '   ');
