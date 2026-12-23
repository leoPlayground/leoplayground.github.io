import { readFile } from "fs/promises";
import path from "path";
import Link from "next/link";
import { asset } from "@/config/config";
import { Meta, links, Out, Phone } from "@/portfolio/Layout";
import { projects, Project } from "@/portfolio/catalog";
import { Ticket } from "@/portfolio/Passes";

export function getStaticPaths() {
  return {
    paths: projects.map((p) => ({ params: { slug: p.slug } })),
    fallback: false,
  };
}
export async function getStaticProps({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug)!;
  const contents = await readFile(
    path.join(process.cwd(), "public/markdown/project", project.id + ".md"),
    "utf8"
  );
  const tasks = contents
    .split("\n")
    .filter((line) => line.startsWith("- "))
    .map((line) => line.slice(2).replaceAll("`", ""));
  return { props: { project, tasks } };
}
function Artwork({ slug }: { slug: string }) {
  switch (slug) {
    case "caretoc":
      return (
        <div className="caseArt ice">
          <Phone />
        </div>
      );
    case "medimeet":
      return (
        <figure className="caseArt ice">
          <img
            width={780}
            height={702}
            src={asset("rx-basic.png")}
            alt="병원 전용 쇼핑몰의 PC와 모바일 화면"
          />
          <figcaption>메디밋 RX Basic · 병원 전용 쇼핑몰</figcaption>
        </figure>
      );
    case "kps":
    case "kps-kiosk":
    case "incheon-airport":
      return (
        <div className="caseArt">
          <div className="single">
            <Ticket index={slug === "incheon-airport" ? 0 : 1} />
          </div>
        </div>
      );
    case "weather-cat":
      return (
        <figure className="caseArt">
          <img
            src={asset("weather.png")}
            width={800}
            height={800}
            alt="냥씨알림의 비 오는 날 알림 그림"
          />
        </figure>
      );
    default:
      return null;
  }
}
const detailLists: Record<string, string[]> = {
  medimeet: [
    "병원 직원이 환자에게 문진을 안내하고 의료진이 답변을 검토하는 절차를 설계했습니다.",
    "병원 전용 쇼핑몰과 검사·소분조제 연동을 기획하고 개발합니다.",
    "복약 정보와 건강기능식품의 성분을 함께 검토할 수 있도록 의약품과 성분, 질환 사이의 관계를 정리했습니다.",
  ],
  caretoc: [
    "환자용 문진표와 의료진용 검토 화면, 운영자용 관리 도구를 나눠 설계했습니다.",
    "병원에서 환자에게 제품을 안내하고 환자가 주문할 수 있도록 병원 전용 쇼핑몰을 연동했습니다.",
    "조제 데이터를 받아 장비에 전달하고 처리 상태를 표시하는 데스크톱 프로그램을 개발했습니다.",
  ],
  "incheon-airport": [
    "인천공항 제2터미널 공식 주차대행 예약 화면 개발",
    "사용자 예약 정보와 외부 운영 시스템 연동",
    "운영 당시 하루 평균 600명 이상이 예약한 서비스의 유지보수와 운영",
  ],
};
export default function Detail({
  project: p,
  tasks,
}: {
  project: Project;
  tasks: string[];
}) {
  const kiosk = p.slug === "kps-kiosk",
    kps = p.slug === "kps";
  return (
    <article className="wrap sub detailPage">
      <Meta
        title={p.title + " | Leo Park"}
        description={p.short}
        path={"/work/" + p.slug + "/"}
      />
      <Link href="/work/" className="back">
        ← 전체 프로젝트
      </Link>
      <p className="category">
        {p.group} · {p.years}
      </p>
      <h1>{p.title}</h1>
      <p className="subtitle">{p.short}</p>
      <div className="caseBody">
        <div className="prose">
          <p>{p.body}</p>
          <h2>맡은 일</h2>
          <ul>
            {(detailLists[p.slug] || tasks).map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          {p.tech.length > 0 && (
            <>
              <h2>사용한 기술</h2>
              <p className="technology">{p.tech.join(" · ")}</p>
            </>
          )}
          <div className="caseLinks">
            {kps && <Link href="/work/kps-kiosk/">사전 정산기 개발 보기</Link>}
            {kiosk && <Link href="/work/kps/">KPS 전체 보기</Link>}
            {p.slug === "medimeet" && (
              <>
                <Link href="/work/caretoc/">케어톡RX 개발 보기</Link>
                <Out href={links.medimeet}>메디밋</Out>
              </>
            )}
            {p.slug === "caretoc" && (
              <Out href={links.rx}>RX Agent 살펴보기</Out>
            )}
            {p.slug === "incheon-airport" && (
              <Link href="/work/kps/">카카오 주차 시스템 보기</Link>
            )}
          </div>
        </div>
        <Artwork slug={p.slug} />
      </div>
      <Link href="/work/" className="underline">
        다른 작업 보기
      </Link>
    </article>
  );
}
