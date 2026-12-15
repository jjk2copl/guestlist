import { createClient } from "@supabase/supabase-js";

// 열쇠 값은 .env.local 에만 있다. 여기서는 이름으로만 읽는다. (CLAUDE.md 규칙)
// NEXT_PUBLIC_ 이름은 빌드할 때 값이 화면 코드에 들어간다. 공개용 열쇠(publishable)라 괜찮다.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!url || !key) {
  throw new Error(
    ".env.local 에 NEXT_PUBLIC_SUPABASE_URL 과 NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY 를 넣어 주세요.",
  );
}

export const supabase = createClient(url, key);

// SPEC.md 2번 posts 표와 같은 모양
export type Post = {
  id: string; // Supabase 표의 id 는 UUID(긴 무작위 문자열)
  name: string;
  message: string;
  created_at: string;
};
