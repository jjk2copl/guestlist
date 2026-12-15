# DESIGN.md — 우리클라쓰 디자인 토큰

## 느낌 잡기
- 참고: Envato "New Year Party Microphone 3D Icon" — 귀엽고 통통한(stylized, cartoon) 3D 아이콘, 파티 · 무대 · 카운트다운 · 노래방 분위기
- 우리 말로: **밤 무대 위의 금빛 마이크.** 어두운 무대 배경에 금색과 분홍 색종이가 또렷하게 튄다.
- SPEC 분위기 "또렷하고 힘 있게" → 진한 대비, 굵은 글씨, 통통한 둥근 모서리, 아래로 떨어지는 단단한 그림자(3D 아이콘처럼 도톰하게)

> 참고 페이지 글에는 색 정보가 없어서, 색은 "새해 파티 마이크" 주제에서 골랐어요. 실제 그림과 다르면 알려 주세요.

---

## 1. 색

| 토큰 | 값 | 쓰는 곳 |
|---|---|---|
| `--color-bg` | `#14103A` | 화면 배경 (밤 무대 남색) |
| `--color-surface` | `#221B5C` | 쓰기 칸 · 글 카드 바탕 |
| `--color-surface-edge` | `#0B0826` | 카드 아래 단단한 그림자 색 |
| `--color-text` | `#FFFFFF` | 기본 글자 |
| `--color-text-soft` | `#B9B3E6` | 시각 · 보조 글자 |
| `--color-primary` | `#FFC83D` | 금빛 마이크: 제목 강조, [남기기] 버튼 |
| `--color-primary-ink` | `#14103A` | 금색 버튼 위 글자 |
| `--color-primary-deep` | `#D99A00` | 버튼 아래 두께(3D 그림자) |
| `--color-accent` | `#FF4D8D` | 분홍 색종이: 이름 표시, 포커스 테두리 |
| `--color-accent-2` | `#3DDCFF` | 하늘색 색종이: 장식 점, 링크 |
| `--color-error` | `#FF6B6B` | 실패 · 빈칸 알림 |
| `--color-input-bg` | `#0F0B2E` | 입력칸 바탕 |

대비(읽기 쉬움): 흰 글자/남색 배경, 남색 글자/금색 버튼 모두 7:1 이상.

## 2. 글꼴

| 토큰 | 값 | 쓰는 곳 |
|---|---|---|
| `--font-display` | `"Black Han Sans", "Pretendard", sans-serif` | 제목 "우리클라쓰" (굵고 힘 있게) |
| `--font-body` | `"Pretendard", system-ui, sans-serif` | 본문 · 입력칸 · 버튼 |
| `--text-title` | `clamp(2.5rem, 8vw, 4rem)` | 제목 |
| `--text-name` | `1.125rem` / 굵기 800 | 카드 이름 |
| `--text-body` | `1rem` / 줄 간격 1.6 | 한마디 |
| `--text-small` | `0.8125rem` | 시각 |

## 3. 간격

| 토큰 | 값 |
|---|---|
| `--space-1` | `4px` |
| `--space-2` | `8px` |
| `--space-3` | `16px` |
| `--space-4` | `24px` |
| `--space-5` | `40px` |
| `--page-max` | `640px` (화면 가운데 한 줄) |

## 4. 모양 · 그림자 (3D 아이콘 느낌)

| 토큰 | 값 | 쓰는 곳 |
|---|---|---|
| `--radius-card` | `20px` | 카드 · 쓰기 칸 (통통하게) |
| `--radius-pill` | `999px` | 버튼 |
| `--radius-input` | `12px` | 입력칸 |
| `--shadow-card` | `0 6px 0 var(--color-surface-edge)` | 카드 두께 |
| `--shadow-button` | `0 5px 0 var(--color-primary-deep)` | 버튼 두께 |
| `--shadow-button-press` | `0 1px 0 var(--color-primary-deep)` + 아래로 4px 이동 | 버튼 누를 때 "쑥" 들어감 |
| `--ring-focus` | `0 0 0 3px var(--color-accent)` | 키보드 포커스 |

## 5. 움직임

| 토큰 | 값 | 쓰는 곳 |
|---|---|---|
| `--motion-fast` | `120ms ease-out` | 버튼 눌림 |
| `--motion-pop` | `240ms cubic-bezier(.34,1.56,.64,1)` | 새 카드가 톡 튀어나옴 |
| 움직임 줄이기 | `prefers-reduced-motion` 이면 끔 | 접근성 |

## 6. 장식
- 배경에 금 · 분홍 · 하늘색 **색종이 점** 몇 개 (CSS 로만, 그림 파일 없음)
- 제목 옆 🎤 대신 CSS 로 만든 작은 금빛 원 — 이모지·외부 이미지는 쓰지 않음
- 참고 아이콘 그림 자체는 쓰지 않는다 (유료 라이선스 자료)
