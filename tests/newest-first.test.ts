// 약속: 목록이 최신순으로 보인다
// 글이 어떤 순서로 들어오든, 화면에 보일 순서는 "가장 최근에 쓴 글이 맨 위"여야 한다.
// 돌리는 명령: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { newestFirst } from "../lib/newest-first.ts";

// 시험용 글 하나 만들기 (DB 에 저장하지 않는 가짜 글)
function post(id: string, created_at: string) {
  return { id, name: "반친구", message: `${id} 번 글`, created_at };
}

test("뒤섞여 들어와도 가장 최근 글이 맨 위에 온다", () => {
  const rows = [
    post("어제", "2026-12-15T09:00:00Z"),
    post("방금", "2026-12-16T09:00:00Z"),
    post("그제", "2026-12-14T09:00:00Z"),
  ];
  assert.deepEqual(
    newestFirst(rows).map((p) => p.id),
    ["방금", "어제", "그제"],
  );
});

test("오래된 순으로 들어오면 뒤집어서 최신순으로 만든다", () => {
  const rows = [
    post("1등", "2026-12-16T08:00:00Z"),
    post("2등", "2026-12-16T08:30:00Z"),
    post("3등", "2026-12-16T09:00:00Z"),
  ];
  assert.deepEqual(
    newestFirst(rows).map((p) => p.id),
    ["3등", "2등", "1등"],
  );
});

test("시간대 표기가 달라도 실제 시각으로 비교한다", () => {
  // 한국 시간 18:00(+09:00) = 세계 표준시 09:00 → 08:59Z 보다 1분 늦다
  const rows = [
    post("표준시", "2026-12-16T08:59:00Z"),
    post("한국시간", "2026-12-16T18:00:00+09:00"),
  ];
  assert.deepEqual(
    newestFirst(rows).map((p) => p.id),
    ["한국시간", "표준시"],
  );
});

test("원래 목록은 건드리지 않는다(새 목록을 돌려준다)", () => {
  const rows = [
    post("옛날", "2026-12-14T09:00:00Z"),
    post("최근", "2026-12-16T09:00:00Z"),
  ];
  newestFirst(rows);
  assert.deepEqual(
    rows.map((p) => p.id),
    ["옛날", "최근"],
  );
});

test("빈 목록이면 빈 목록", () => {
  assert.deepEqual(newestFirst([]), []);
});
