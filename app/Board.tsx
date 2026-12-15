"use client";

import { useEffect, useRef, useState } from "react";
import { supabase, type Post } from "@/lib/supabase";
import styles from "./page.module.css";

const timeFormat = new Intl.DateTimeFormat("ko-KR", {
  month: "long",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Asia/Seoul",
});

// SPEC 2번 글자 수 규칙
const NAME_MAX = 20;
const MESSAGE_MAX = 200;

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

  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const savingRef = useRef(false);

  // POST 남기기 (SPEC 3번 계약표): 저장 → 입력칸 비우기 → 목록 다시 읽기
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanMessage = message.trim();
    // 3-1 빈칸 막기: 앞뒤 공백을 빼고 검사
    if (!cleanName || !cleanMessage) {
      setFormError("이름과 한마디를 모두 써 주세요");
      return;
    }
    // 3-2 글자 수 막기: 입력칸 maxLength 를 우회해도 여기서 한 번 더 (DB check 가 마지막 문지기)
    if (cleanName.length > NAME_MAX || cleanMessage.length > MESSAGE_MAX) {
      setFormError(`이름은 ${NAME_MAX}자, 한마디는 ${MESSAGE_MAX}자까지 쓸 수 있어요`);
      return;
    }
    setFormError(null);

    // 3-3 저장 중 잠금: 화면이 다시 그려지기 전의 빠른 두 번째 클릭도 ref 로 막는다
    if (savingRef.current) return;
    savingRef.current = true;
    setSaving(true);
    try {
      const { error } = await supabase
        .from("posts")
        .insert({ name: cleanName, message: cleanMessage });
      if (error) {
        console.error("저장 실패:", error.message);
        return;
      }
      setName("");
      setMessage("");
      const rows = await fetchPosts();
      if (rows) setPosts(rows);
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  }

  return (
    <>
      <form aria-label="한마디 남기기" className={styles.card} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label htmlFor="name" className={styles.label}>이름</label>
          <input
            id="name"
            name="name"
            maxLength={NAME_MAX}
            placeholder="예: 김하늘"
            className={styles.input}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setFormError(null);
            }}
          />
        </div>
        <div className={styles.field}>
          <div className={styles.labelRow}>
            <label htmlFor="message" className={styles.label}>한마디</label>
            <span className={styles.count}>{message.length} / {MESSAGE_MAX}</span>
          </div>
          <textarea
            id="message"
            name="message"
            maxLength={MESSAGE_MAX}
            rows={3}
            placeholder="우리 반에게 하고 싶은 말"
            className={`${styles.input} ${styles.textarea}`}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setFormError(null);
            }}
          />
        </div>
        {formError && (
          <p role="alert" className={styles.alert}>{formError}</p>
        )}
        <button type="submit" className={styles.button} disabled={saving} aria-busy={saving}>
          {saving ? "남기는 중…" : "남기기"}
        </button>
      </form>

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
