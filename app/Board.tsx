"use client";

import { useEffect, useRef, useState } from "react";
import { supabase, type Post } from "@/lib/supabase";
import { newestFirst } from "@/lib/newest-first";
import { penFor, tiltFor } from "@/lib/pen";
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
const SAVE_TIMEOUT_MS = 8000;

// 빈 줄이 여러 개 이어지면 빈 줄 하나로 줄이고, 앞뒤 공백을 뺀다
// (저장할 때 + 이미 저장된 글을 보여 줄 때 둘 다 쓴다)
function tidyMessage(text: string): string {
  return text
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

// GET 목록 (SPEC 3번 계약표): 최신순, 50개
// 실패하면 null (인터넷 끊김처럼 예외가 나도 null)
async function fetchPosts(): Promise<Post[] | null> {
  try {
    const { data, error } = await supabase
      .from("posts")
      .select("id, name, message, created_at")
      .order("created_at", { ascending: false })
      .limit(50);
    if (error) {
      console.error("목록 불러오기 실패:", error.message);
      return null;
    }
    return newestFirst(data ?? []);
  } catch (e) {
    console.error("목록 불러오기 실패:", e);
    return null;
  }
}

// 방금 보낸 것과 같은 글이 1분 안에 이미 저장돼 있는지
// (8초에서 끊었는데 사실은 저장된 경우를 알아내려고 쓴다)
function alreadySaved(rows: Post[] | null, name: string, message: string): boolean {
  if (!rows) return false;
  return rows.some(
    (p) =>
      p.name === name &&
      p.message === message &&
      Date.now() - new Date(p.created_at).getTime() < 60_000,
  );
}

type ListStatus = "loading" | "ready" | "error";

export default function Board() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [listStatus, setListStatus] = useState<ListStatus>("loading");
  // 방금 남긴 글 하나만 종이 위에 "톡" 나타나게 (DESIGN.md v3 움직임)
  const [freshId, setFreshId] = useState<string | null>(null);

  // 목록 결과를 화면 상태로 (실패면 "불러오지 못했어요")
  function applyRows(rows: Post[] | null) {
    if (rows) {
      setPosts(rows);
      setListStatus("ready");
    } else {
      setListStatus("error");
    }
  }

  // 처음 열릴 때 한 번 불러오기
  useEffect(() => {
    let alive = true;
    fetchPosts().then((rows) => {
      if (!alive) return;
      if (rows) {
        setPosts(rows);
        setListStatus("ready");
      } else {
        setListStatus("error");
      }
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
    const cleanMessage = tidyMessage(message);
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
      // 3-4 저장 실패 → 알림, 입력 내용은 그대로 둔다
      let saved: Post | null = null;
      let failed = false;
      try {
        const { data, error } = await supabase
          .from("posts")
          .insert({ name: cleanName, message: cleanMessage })
          .select("id, name, message, created_at")
          // 인터넷이 느리거나 끊기면 버튼이 오래 잠기지 않도록 8초에서 끊는다
          .abortSignal(AbortSignal.timeout(SAVE_TIMEOUT_MS));
        if (error) {
          console.error("저장 실패:", error.message);
          failed = true;
        } else {
          saved = data?.[0] ?? null;
        }
      } catch (e) {
        console.error("저장 실패:", e);
        failed = true;
      }

      const rows = await fetchPosts();
      // 실패로 보였지만 사실은 저장됐다면(늦게 도착) 성공으로 친다 → 같은 글이 두 번 올라가는 것 막기
      if (failed && alreadySaved(rows, cleanName, cleanMessage)) failed = false;
      if (failed) {
        if (rows) applyRows(rows);
        setFormError("저장하지 못했어요. 다시 눌러 주세요");
        return;
      }
      setName("");
      setMessage("");
      if (saved) setFreshId(saved.id);
      if (rows) {
        applyRows(rows);
      } else if (saved) {
        // 저장은 됐는데 목록 다시 읽기만 실패 → 방금 글을 맨 위에 붙여서 보여 준다
        const mine = saved;
        setPosts((prev) => newestFirst([mine, ...prev.filter((p) => p.id !== mine.id)]).slice(0, 50));
        setListStatus("ready");
      }
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  }

  return (
    <>
      <form aria-label="한마디 남기기" className={styles.form} onSubmit={handleSubmit}>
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

      <section aria-label="남긴 한마디" className={styles.paper}>
        <h2 className={styles.listTitle}>
          남긴 한마디
          {listStatus === "ready" && (
            // 50개까지만 보여 주므로, 꽉 차면 "전체 개수"로 오해하지 않게 "최근 50"
            <span className={styles.badge}>{posts.length >= 50 ? "최근 50개" : `${posts.length}개`}</span>
          )}
        </h2>
        {listStatus === "loading" && (
          <p role="status" className={styles.notice}>불러오는 중…</p>
        )}
        {listStatus === "error" && (
          <p role="alert" className={`${styles.notice} ${styles.noticeError}`}>불러오지 못했어요</p>
        )}
        {listStatus === "ready" && posts.length === 0 && (
          <p role="status" className={styles.notice}>첫 한마디를 남겨 보세요!</p>
        )}
        <ul className={styles.posts}>
          {posts.map((post) => (
            <li
              key={post.id}
              className={`${styles.note} ${styles[penFor(post.name)]} ${post.id === freshId ? styles.fresh : ""}`}
              style={{ "--tilt": `${tiltFor(post.id)}deg` } as React.CSSProperties}
            >
              <div className={styles.noteHead}>
                <strong className={styles.name}>{post.name}</strong>
                <time dateTime={post.created_at} className={styles.time}>
                  {timeFormat.format(new Date(post.created_at))}
                </time>
              </div>
              <p className={styles.message}>{tidyMessage(post.message)}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
