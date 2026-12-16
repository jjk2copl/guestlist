import type { Post } from "./supabase";

// 약속: 목록은 최신순 (SPEC 1번) — 가장 최근에 쓴 글이 맨 위
// 쓴 시각(created_at)을 실제 시각으로 바꿔 비교한다. 원래 목록은 건드리지 않고 새 목록을 돌려준다.
export function newestFirst(rows: Post[]): Post[] {
  return [...rows].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
  );
}
