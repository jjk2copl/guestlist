// 약속: 롤링페이퍼처럼 친구마다 펜 색이 정해지고, 같은 친구는 언제나 같은 색
// 돌리는 명령: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { PENS, penFor, tiltFor } from "../lib/pen.ts";

test("같은 이름은 언제나 같은 펜 색", () => {
  assert.equal(penFor("김하늘"), penFor("김하늘"));
});

test("펜 색은 정해 둔 4가지 중 하나", () => {
  for (const name of ["김하늘", "YB", "상훈", "kwangs", "", "가나다라마바사"]) {
    assert.ok(PENS.includes(penFor(name)), `${name} → ${penFor(name)}`);
  }
});

test("여러 친구가 쓰면 펜 색이 한 가지로 몰리지 않는다", () => {
  const names = ["김영환", "YB", "상훈", "kwangs", "jskfjdk", "민지", "서준", "하은"];
  assert.ok(new Set(names.map(penFor)).size >= 3);
});

test("메모 기울기는 -1도 ~ +1도, 같은 글은 언제나 같은 기울기", () => {
  for (const id of ["a1", "b2", "c3", "0f8e-uuid", ""]) {
    const t = tiltFor(id);
    assert.ok(t >= -1 && t <= 1, `${id} → ${t}`);
    assert.equal(t, tiltFor(id));
  }
});
