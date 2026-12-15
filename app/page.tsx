import styles from "./page.module.css";

// SPEC.md 2번 posts 표와 같은 모양
type Post = {
  id: number;
  name: string;
  message: string;
  created_at: string;
};

// 묶음 1: 가짜 글 세 개. 묶음 2에서 Supabase 로 바꾼다.
const FAKE_POSTS: Post[] = [
  { id: 1, name: "김하늘", message: "우리클라쓰 첫 글! 남은 겨울방학까지 힘내자.", created_at: "2026-12-15T00:05:00Z" },
  { id: 3, name: "박서준", message: "올해 체육대회 계주 역전승, 평생 못 잊어. 다들 고마워!", created_at: "2026-12-15T05:40:00Z" },
  { id: 2, name: "이수아", message: "내년에도 같은 반 되자. 진짜로.", created_at: "2026-12-15T04:12:00Z" },
];

const timeFormat = new Intl.DateTimeFormat("ko-KR", {
  month: "long",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Asia/Seoul",
});

export default function Home() {
  // 최신순 (SPEC: created_at 내림차순)
  const posts = [...FAKE_POSTS].sort((a, b) => b.created_at.localeCompare(a.created_at));

  return (
    <div className={styles.stage}>
      <div aria-hidden="true" className={styles.confetti}>
        <span /><span /><span /><span /><span /><span /><span />
      </div>

      <main className={styles.main}>
        <header className={styles.header}>
          <div className={styles.titleRow}>
            <span aria-hidden="true" className={styles.mic} />
            <h1 className={styles.title}>
              우리<span className={styles.titleGold}>클라쓰</span>
            </h1>
          </div>
          <p className={styles.lead}>우리 반 모두의 한마디. 짧고 또렷하게 남겨 주세요.</p>
        </header>

        <section aria-label="한마디 남기기" className={styles.card}>
          <div className={styles.field}>
            <label htmlFor="name" className={styles.label}>이름</label>
            <input id="name" name="name" maxLength={20} placeholder="예: 김하늘" className={styles.input} />
          </div>
          <div className={styles.field}>
            <div className={styles.labelRow}>
              <label htmlFor="message" className={styles.label}>한마디</label>
              <span className={styles.count}>0 / 200</span>
            </div>
            <textarea
              id="message"
              name="message"
              maxLength={200}
              rows={3}
              placeholder="우리 반에게 하고 싶은 말"
              className={`${styles.input} ${styles.textarea}`}
            />
          </div>
          {/* 묶음 1: 아직 저장하지 않는다 */}
          <button type="button" className={styles.button}>남기기</button>
        </section>

        <section aria-label="남긴 한마디" className={styles.list}>
          <h2 className={styles.listTitle}>
            남긴 한마디 <span className={styles.badge}>{posts.length}</span>
          </h2>
          <ul className={styles.posts}>
            {posts.map((post) => (
              <li key={post.id} className={`${styles.card} ${styles.post}`}>
                <div className={styles.postHead}>
                  <strong className={styles.name}>{post.name}</strong>
                  <time dateTime={post.created_at} className={styles.time}>
                    {timeFormat.format(new Date(post.created_at))}
                  </time>
                </div>
                <p className={styles.message}>{post.message}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
