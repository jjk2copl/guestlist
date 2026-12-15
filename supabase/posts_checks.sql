-- 3-2 글자 수 DB 규칙 (SPEC 2번: 이름 1~20자, 한마디 1~200자, 앞뒤 공백·줄바꿈 제외)
-- Supabase 화면 > SQL Editor 에 붙여 넣고 Run. 여러 번 실행해도 괜찮아요.
-- 화면 코드가 1차로 막고, 이 규칙이 마지막 문지기.
-- btrim(x) 만 쓰면 띄어쓰기만 빼고 줄바꿈(엔터)은 남아서, 엔터만 친 글이 통과해요.
-- 그래서 띄어쓰기·탭·줄바꿈을 모두 빼고 센다.

alter table public.posts drop constraint if exists posts_name_length;
alter table public.posts
  add constraint posts_name_length
  check (char_length(btrim(name, E' \t\r\n')) between 1 and 20);

alter table public.posts drop constraint if exists posts_message_length;
alter table public.posts
  add constraint posts_message_length
  check (char_length(btrim(message, E' \t\r\n')) between 1 and 200);

-- ── 확인용 (실행하면 모두 "violates check constraint" 오류가 나야 정상) ──
-- insert into public.posts (name, message) values (repeat('가', 21), '테스트');
-- insert into public.posts (name, message) values ('테스트', '   ');
-- insert into public.posts (name, message) values ('테스트', E'  \n  ');
