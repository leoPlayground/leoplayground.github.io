import Link from "next/link";
import { featured, items, Listing } from "@/portfolio/catalog";
import { Meta, Phone } from "@/portfolio/Layout";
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
        description="메디밋을 창업한 개발자 박성민입니다. 인천공항 주차대행 예약 서비스와 카카오 주차 시스템을 개발했습니다. 지금은 환자와 의료진이 쓰는 제품을 직접 설계하고 개발합니다."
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
              저는 버튼을 누른 다음이 궁금합니다. 인천공항에선 주차 예약을 받는
              직원이, 병원에선 문진표를 읽는 의료진이 무엇을 확인하는지 살피며
              제품을 설계하고 직접 개발합니다.
            </p>
            <div className="profiles">
              <Link href="/about/">
                제가 일하는 방식 <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <Passes />
        </section>
        <section id="work">
          <div className="listing">
            <h2>대표 프로젝트</h2>
            <Link href="/work/">
              전체 프로젝트 {count}개 <span aria-hidden="true">→</span>
            </Link>
          </div>
          <List items={highlights} featured />
        </section>
      </div>
      <section className="now">
        <div className="wrap">
          <div className="nowText">
            <p className="category">지금 만드는 제품 · 케어톡RX</p>
            <h2>‘가끔’은 며칠일까요?</h2>
            <p>
              지난 2주 동안 하루만 불편했던 사람도, 닷새쯤 불편했던 사람도
              문진표에 ‘가끔 있다’고 답할 수 있습니다.
            </p>
            <p>
              그래서 케어톡RX에서는 ‘가끔 있다’ 아래에 ‘1~6일’을 함께
              표시했습니다. 환자가 고른 답을 의료진도 같은 기준으로 읽을 수
              있게요.
            </p>
            <Link className="underline" href="/work/caretoc/">
              케어톡RX에서 맡은 일
            </Link>
          </div>
          <Phone />
        </div>
      </section>
      <section className="wrap story">
        <div>
          <p className="category">메디밋을 창업하고</p>
          <h2>어디까지 자동화할까?</h2>
        </div>
        <div>
          <p>
            메디밋에서는 복용 중인 약과 영양제의 성분을 함께 살펴볼 수 있는
            제품을 만듭니다. 같은 성분이 여러 이름으로 불리기도 하고 기록에
            필요한 정보가 빠져 있기도 합니다.
          </p>
          <p>
            저는 같은 성분의 여러 이름을 하나의 표준명에 연결하고 그 근거를
            남기도록 설계했습니다. 어떤 경우에 추천을 보류하고 의료진의 검토를
            거쳐야 할지도 정리했습니다.
          </p>
          <Link href="/work/medimeet/" className="underline">
            메디밋에서 하는 일
          </Link>
        </div>
      </section>
    </>
  );
}
