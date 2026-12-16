# CLAUDE.md — 우리반클래스 작업 규칙

## 말하기
- 설명은 **한국어로, 쉽게** 한다. 어려운 용어는 한 줄로 풀어 준다.
- 단계는 사용자가 하나씩 넘긴다. 시키지 않은 다음 단계로 넘어가지 않는다.

## 비밀 지키기
- **열쇠 값(API 키, URL 비밀값, 비밀번호)은 어떤 파일·답변에도 적지 않는다.**
  코드에는 `process.env.NEXT_PUBLIC_SUPABASE_URL` 처럼 이름만 쓴다.
- 열쇠 값은 `.env.local` 에만 넣는다.
- **`.env.local` 은 깃(git)에 올리지 않는다.** `.gitignore` 에 꼭 넣는다.
- Vercel 에는 열쇠를 화면의 "Environment Variables" 칸에 직접 넣는다.

## 기준 문서
- 무엇을 만들지는 `SPEC.md` 를 따른다. SPEC 에 없는 기능은 만들지 않는다.
