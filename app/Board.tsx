"use client";

import { useEffect, useState } from "react";
import { supabase, type Post } from "@/lib/supabase";
import styles from "./page.module.css";

const timeFormat = new Intl.DateTimeFormat("ko-KR", {
  month: "long",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Asia/Seoul",
});

// GET 목록 (SPEC 3번 계약표): 최신순, 50개
async function fetchPosts(): Promise<Post[] | null> {
  const { data, error } = await supabase
    .from("posts")
    .select("id, name, message, created_at")
    .order("created_at", { ascending: false })
    .limit(50);
  if (error) {
    console.error("목록 불러오기 실패:", error.message);
    return null;
  }
  return data ?? [];
}

export default function Board() {
  const [posts, setPosts] = useState<Post[]>([]);

  // 처음 열릴 때 한 번 불러오기
  useEffect(() => {
    let alive = true;
    fetchPosts().then((rows) => {
      if (alive && rows) setPosts(rows);
    });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <>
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
    </>
  );
}
