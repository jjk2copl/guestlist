import Board from "./Board";
import styles from "./page.module.css";

// 롤링페이퍼 (DESIGN.md v3): 큰 제목 · 쓰는 칸 · 한 장의 종이
export default function Home() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>
          <span>
            우리반
            <span aria-hidden="true" className={styles.mic}>
              <span className={styles.micHead} />
              <span className={styles.micBand} />
              <span className={styles.micGreen} />
              <span className={styles.micPink} />
              <span className={styles.micGreen2} />
              <span className={styles.micTip} />
            </span>
          </span>
          <span>클래스</span>
        </h1>
        <p className={styles.lead}>우리 반 모두의 한마디. 짧고 또렷하게 남겨 주세요.</p>
      </header>

      {/* 쓰는 칸 + 종이 (Supabase 와 주고받음) */}
      <Board />
    </main>
  );
}
