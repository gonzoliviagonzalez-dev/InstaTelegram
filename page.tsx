"use client";

import { useState } from "react";

const demoPosts = [
  { name: "amara_style", place: "Lagos, Nigeria", caption: "A little style inspiration for today ✨", color: "linear-gradient(135deg,#f6bd60,#f28482)" },
  { name: "ezra_daily", place: "Umuahia, Nigeria", caption: "Good things take time. Keep building. 🙌", color: "linear-gradient(135deg,#84a59d,#f7ede2)" }
];

export default function Home() {
  const [tab, setTab] = useState("Home");
  const [likes, setLikes] = useState<number[]>([]);
  return <main className="shell">
    <header><strong>InstaTelegram</strong><span>♡　✉</span></header>
    <section className="stories">
      {["Your story","amara","chidi","ruth","fashion"].map((s,i)=><div className="story" key={s}><div className={"ring ring"+i}>{i===0?"+":s[0].toUpperCase()}</div><small>{s}</small></div>)}
    </section>
    <div className="feed">{demoPosts.map((p,i)=><article className="post" key={p.name}>
      <div className="posthead"><b>{p.name}</b><small>{p.place}</small></div>
      <div className="picture" style={{background:p.color}}><span>{i===0?"STYLE & CONFIDENCE":"KEEP GOING"}</span></div>
      <div className="actions"><button onClick={()=>setLikes(v=>v.includes(i)?v.filter(x=>x!==i):[...v,i])}>{likes.includes(i)?"♥":"♡"} Like</button><button>Comment</button><button>Share</button></div>
      <p><b>{p.name}</b> {p.caption}</p>
    </article>)}</div>
    <nav>{["Home","Explore","Reels","Messages","Profile"].map(t=><button className={tab===t?"active":""} onClick={()=>setTab(t)} key={t}>{t}</button>)}</nav>
    <p className="notice">Starter preview — connect Supabase and Telegram before launching publicly.</p>
  </main>;
}
