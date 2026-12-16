// 롤링페이퍼 펜 (DESIGN.md v3): 친구마다 펜 색 하나, 메모마다 살짝 기울기
// 값은 globals.css 의 --pen-* 토큰 이름
export const PENS = ["violet", "magenta", "green", "blue"] as const;
export type Pen = (typeof PENS)[number];

// 글자를 숫자로 바꾸는 간단한 방법 (같은 글자 → 언제나 같은 숫자)
function hash(text: string): number {
  let h = 0;
  for (const ch of text) h = (h * 31 + ch.codePointAt(0)!) >>> 0;
  return h;
}

export function penFor(name: string): Pen {
  return PENS[hash(name.trim()) % PENS.length];
}

// -1도 ~ +1도, 0.5도 단위
export function tiltFor(id: string): number {
  return ((hash(id) % 5) - 2) / 2;
}
