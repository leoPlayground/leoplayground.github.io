import { useState } from "react";
import Link from "next/link";

const passes = [
  {
    name: "인천공항 제2터미널",
    top: "Incheon Airport",
    label: "Valet Parking",
    code: "ICN",
    stub: "T2",
    description: "공식 주차대행 예약",
    detail: "운영 당시 일평균 예약자 600명 이상",
    target: "incheon-airport",
    date: "2023",
  },
  {
    name: "카카오 주차 시스템",
    top: "Kakao Parking System",
    label: "Mobility",
    code: "KPS",
    stub: "P",
    description: "주차장 운영 시스템",
    detail: "관리자 화면 · 실시간 관제 · 사전 정산기",
    target: "kps",
    date: "2022 – 2025",
  },
  {
    name: "케어톡RX",
    top: "Medimeet",
    label: "Healthcare",
    code: "RX",
    stub: "Rx",
    description: "병원용 문진 서비스",
    detail: "환자용 문진표와 의료진 검토 화면",
    target: "caretoc",
    date: "2025 – 현재",
  },
];
export function Ticket({ index }: { index: number }) {
  const p = passes[index];
  return (
    <span className={"ticket design" + index}>
      <span className="face">
        <span className="ribbon">
          <strong>{p.top}</strong>
          <span>{p.date}</span>
        </span>
        <span className="destination">
          <strong>{p.code}</strong>
          <svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
            {index === 0 ? (
              <path
                transform="rotate(39 50 50)"
                d="M45 37V15Q45 2 50 2T55 15V37L96 61V68L55 56V80L69 91V96L50 91L31 96V91L45 80V56L4 68V61Z"
              />
            ) : index === 1 ? (
              <path
                fillRule="evenodd"
                d="M12 42L22 18Q24 13 30 13H70Q76 13 78 18L88 42L95 47V82Q95 88 89 88H82Q76 88 76 82V77H24V82Q24 88 18 88H11Q5 88 5 82V47ZM22 40H78L71 22H29ZM17 59a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M69 59a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"
              />
            ) : (
              <path
                stroke="currentColor"
                strokeWidth="23"
                d="M50 6V94M6 50H94"
              />
            )}
          </svg>
        </span>
        <span className="service">
          <strong>{p.description}</strong>
          <span>{p.detail}</span>
        </span>
      </span>
      <span className="stub">
        <strong>{p.stub}</strong>
        <span>{p.label}</span>
        <i />
      </span>
    </span>
  );
}
export function Passes() {
  const [active, setActive] = useState(0);
  const turn = (step: number) =>
    setActive((i) => (i + step + passes.length) % passes.length);
  const current = passes[active];
  return (
    <div
      className="album"
      role="group"
      aria-label="대표 프로젝트 둘러보기"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          turn(e.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <Link
        href={"/work/" + current.target + "/"}
        className="stack"
        aria-label={current.name + " 상세 보기"}
      >
        {passes.map((p, i) => (
          <span
            key={p.code}
            className="slip"
            data-pos={(i - active + passes.length) % passes.length}
            aria-hidden={i !== active}
          >
            <Ticket index={i} />
          </span>
        ))}
      </Link>
      <div className="bar">
        <button aria-label="이전 프로젝트" onClick={() => turn(-1)}>
          ←
        </button>
        <span aria-live="polite">
          {current.name}{" "}
          <b>
            {active + 1} / {passes.length}
          </b>
        </span>
        <button aria-label="다음 프로젝트" onClick={() => turn(1)}>
          →
        </button>
      </div>
    </div>
  );
}
