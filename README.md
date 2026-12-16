# 우리반클래스

반 전체가 이름과 한마디를 남기는 보드예요. Next.js + Supabase.
무엇을 만드는지는 [SPEC.md](SPEC.md), 작업 규칙은 [CLAUDE.md](CLAUDE.md)를 보세요.

## 내 컴퓨터에서 실행

1. `.env.local` 파일에 아래 두 이름으로 값을 넣어요. (값은 Supabase › Project Settings › API 에 있어요. **이 파일은 깃에 올리지 않아요.**)
   ```
   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
   ```
2. `npm install`
3. `npm run dev` → http://localhost:3000

## Supabase 에서 한 번만 할 일

- `supabase/posts_checks.sql` 을 SQL Editor 에서 실행 (이름 20자, 한마디 200자 규칙을 DB 에도 걸어요)

## Vercel 배포 순서 (순서가 중요해요)

1. Vercel 에서 이 저장소를 가져오기(Import)
2. **배포 버튼을 누르기 전에** Settings › Environment Variables 에 위 두 이름과 값을 넣기
3. 배포(Deploy)
4. 값을 나중에 넣었거나 바꿨다면 **Redeploy** 를 한 번 더 — 이 값은 빌드할 때 화면 코드에 들어가기 때문이에요

열쇠 값이 빠진 채로 배포하면 화면 전체가 오류로 떠요.
