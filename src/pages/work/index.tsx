import { useState } from "react";
import { items, Listing } from "@/portfolio/catalog";
import List from "@/portfolio/List";
import { Meta } from "@/portfolio/Layout";
export function getStaticProps() {
  return { props: { all: items } };
}
export default function Work({ all }: { all: Listing[] }) {
  const [filter, setFilter] = useState("전체");
  const [grid, setGrid] = useState(false);
  const categories = ["전체", ...Array.from(new Set(all.map((p) => p.group)))];
  const filtered = all.filter((p) => filter === "전체" || p.group === filter);
  return (
    <div className="wrap sub">
      <Meta
        title="작업 | Leo Park"
        description="의료, 모빌리티, 물류, 커머스, 교육 분야에서 참여한 프로젝트와 담당 업무입니다."
        path="/work/"
      />
      <h1>
        프로젝트 <sup aria-live="polite">{filtered.length}</sup>
      </h1>
      <div className="filters">
        <div role="group" aria-label="분야별 보기">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              aria-pressed={c === filter}
            >
              {c}
            </button>
          ))}
        </div>
        <div role="group" aria-label="보기 방식">
          <button onClick={() => setGrid(false)} aria-pressed={!grid}>
            목록
          </button>
          <button onClick={() => setGrid(true)} aria-pressed={grid}>
            갤러리
          </button>
        </div>
      </div>
      <List items={filtered} grid={grid} />
    </div>
  );
}
