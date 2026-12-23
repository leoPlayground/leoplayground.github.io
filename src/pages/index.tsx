import Link from "next/link";
import { featured, items, Listing } from "@/portfolio/catalog";
import { links, Meta, Out, Phone } from "@/portfolio/Layout";
import { Passes } from "@/portfolio/Passes";
import List from "@/portfolio/List";

export function getStaticProps() {
  return { props: { highlights: featured, count: items.length } };
}
export default function Home({
  highlights,
  count,
}: {
  highlights: Listing[];
  count: number;
}) {
  return (
    <>
      <Meta
        title="Leo Park · 박성민 | 메디밋 창업자 · 개발자"
        description="인천공항 주차대행 예약과 카카오 주차 시스템을 개발한 박성민입니다. 지금은 메디밋에서 병원의 문진과 진료 준비를 돕는 제품을 만듭니다."
        path="/"
      />
      <div className="wrap">
        <section className="intro">
          <div className="lead">
            <h1 lang="en">
              Leo Park<span>.</span>
            </h1>
            <p className="role">
              <Link href="/work/medimeet/">메디밋</Link>을 창업한 개발자
              박성민입니다.
            </p>
            <p>
              인천공항 제2터미널 주차대행 예약 화면과 카카오 주차 시스템을
              개발했습니다. 지금은 의료진이 환자의 문진 답변을 검토하고 진료를
              준비하는 일을 돕고 있습니다.
            </p>
            <div className="profiles">
              <Out href={links.github}>GitHub</Out>
              <Out href={links.medimeet}>Medimeet</Out>
            </div>
          </div>
          <Passes />
        </section>
        <section id="work">
          <div className="listing">
            <h2>대표 작업</h2>
            <Link href="/work/">
              전체 프로젝트 {count}개 <span aria-hidden="true">→</span>
            </Link>
          </div>
          <List items={highlights} />
        </section>
      </div>
      <section className="now">
        <div className="wrap">
          <div className="nowText">
            <p className="category">지금 만드는 제품 · 케어톡RX</p>
            <h2>
              환자가 쓴 문진표를
              <br />
              의료진은 어떻게 읽을까요?
            </h2>
            <p>
              환자가 휴대폰으로 지난 2주 동안 겪은 증상을 기록하면 의료진은 진료
              전에 답변을 검토합니다. 저는 환자가 답하기 쉬운 문진표와 의료진이
              진료를 준비하는 화면을 함께 설계합니다.
            </p>
            <Link className="underline" href="/work/caretoc/">
              케어톡RX 개발 이야기
            </Link>
          </div>
          <Phone />
        </div>
      </section>
      <section className="wrap story">
        <div>
          <p className="category">개발자로 시작해 창업하기까지</p>
          <h2>예약 버튼을 누른 뒤</h2>
        </div>
        <div>
          <p>
            공항에 차를 맡기는 사람에게는 내 예약 한 건이지만, 현장 직원에게는
            그날 처리할 여러 건 중 하나입니다.
          </p>
          <p>
            사용자와 운영자의 화면을 둘 다 만들다 보니 이런 게 궁금해졌어요.
            누군가 버튼을 누른 다음엔 누가 어떤 일을 할까? 요즘은 병원에서 그
            질문을 자주 합니다.
          </p>
          <Link href="/about/" className="underline">
            제 이야기 읽기
          </Link>
        </div>
      </section>
    </>
  );
}
