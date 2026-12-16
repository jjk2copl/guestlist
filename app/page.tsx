import Board from "./Board";
import styles from "./page.module.css";

const STAR = "12,2 15,9 22,9.5 16.5,14 18.5,21 12,17 5.5,21 7.5,14 2,9.5 9,9";
const RIBBON = "M4 20 C 14 4, 24 36, 34 20 S 54 4, 66 20";

// 장식: 별 · 꼬불 리본 · 반짝 구슬 (DESIGN.md 6번)
function Decor() {
  return (
    <div aria-hidden="true" className={styles.decor}>
      <svg viewBox="0 0 24 24" className={styles.star1}><polygon points={STAR} className={styles.star} /></svg>
      <svg viewBox="0 0 24 24" className={styles.star2}><polygon points={STAR} className={styles.star} /></svg>
      <svg viewBox="0 0 24 24" className={styles.star3}><polygon points={STAR} className={styles.star} /></svg>
      <svg viewBox="0 0 70 40" className={`${styles.ribbon} ${styles.ribbon1}`}><path d={RIBBON} /></svg>
      <svg viewBox="0 0 70 40" className={`${styles.ribbon} ${styles.ribbon2}`}><path d={RIBBON} /></svg>
      <svg viewBox="0 0 70 40" className={`${styles.ribbon} ${styles.ribbon3}`}><path d={RIBBON} /></svg>
      <span className={`${styles.ball} ${styles.ball1}`} />
      <span className={`${styles.ball} ${styles.ball2}`} />
      <span className={`${styles.ball} ${styles.ball3}`} />
      <span className={`${styles.ball} ${styles.ball4}`} />
    </div>
  );
}

export default function Home() {
  return (
    <div className={styles.stage}>
      <Decor />

      <main className={styles.main}>
        <header className={styles.header}>
          <div className={styles.titleRow}>
            <span aria-hidden="true" className={styles.mic}>
              <span className={styles.micHead} />
              <span className={styles.micBand} />
              <span className={styles.micGreen} />
              <span className={styles.micPink} />
              <span className={styles.micGreen2} />
              <span className={styles.micTip} />
            </span>
            <h1 className={styles.title}>
              우리반<span className={styles.titleAccent}>클래스</span>
            </h1>
          </div>
          <p className={styles.lead}>우리 반 모두의 한마디. 짧고 또렷하게 남겨 주세요.</p>
        </header>

        {/* 쓰기 칸 + 목록 (Supabase 와 주고받음) */}
        <Board />
      </main>
    </div>
  );
}
