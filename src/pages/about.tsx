import Link from "next/link";
import { companies } from "@/portfolio/catalog";
import { Meta } from "@/portfolio/Layout";

export function getStaticProps() {
  return { props: { history: companies } };
}

export default function About({ history }: { history: typeof companies }) {
  return (
    <div className="wrap sub about">
      <Meta
        title="제가 일하는 방식 | 박성민 · Leo Park"
        description="인천공항 주차대행 예약 서비스를 만들던 개발자 박성민이 메디밋을 창업하고 병원의 문진과 진료 준비를 돕는 제품을 만들기까지."
        path="/about/"
      />
      <p className="category">박성민 · 메디밋 창업자이자 개발자</p>
      <h1>
        예약 버튼을 누른 뒤에는
        <br />
        누가 무슨 일을 할까요?
      </h1>
      <section className="chapter">
        <h2>공항에서 배운 것</h2>
        <div>
          <p>
            인천공항 제2터미널의 공식 주차대행 예약 화면을 개발했습니다. 당시
            하루 평균 600명 이상이 이 서비스로 예약했습니다.
          </p>
          <p>
            운전자는 비행기 출발 시간에 맞춰 차를 맡길 수 있는지 궁금합니다.
            현장 직원은 같은 시간대에 몇 대가 들어오는지, 어떤 차가 이미
            도착했는지 확인해야 하죠. 저는 운전자가 입력한 예약 정보를 현장
            직원이 쓰는 시스템에 연결했습니다.
          </p>
          <p>
            카카오 주차 시스템에서도 같은 차 한 대를 두고 각자 필요한 정보가
            달랐습니다. 출차를 앞둔 운전자에게는 결제할 금액이, 관제
            담당자에게는 차량이 드나드는 시점과 설비 상태가 중요했습니다.
          </p>
          <Link href="/work/kps/" className="underline">
            카카오 주차 시스템 보기
          </Link>
        </div>
      </section>
      <section className="chapter">
        <h2>메디밋에서 내리는 결정</h2>
        <div>
          <p>
            2025년 메디밋을 창업했습니다. 지금은 병·의원이 기능의학을 진료에
            활용하도록 돕는 제품을 만듭니다. 무엇을 먼저 개발할지 정하기 전에
            병원 직원과 의료진이 어떤 순서로 일하는지 살핍니다.
          </p>
          <p>
            문진표를 예로 들면, 환자가 첫 질문을 읽기 전에 병원 직원이 문진을
            안내합니다. 환자가 마지막 답을 보내고 나면 의료진이 진료 전에 검토할
            차례입니다.
          </p>
          <p>
            랩스와이즈넷과 함께 케어톡RX를 만들면서 환자가 답하는 화면, 의료진이
            답변을 읽는 화면, 직원이 문진을 관리하는 화면을 각각 설계했습니다.
            저는 제품의 방향을 정하고 직접 개발하는 일까지 맡고 있습니다.
          </p>
          <Link href="/work/medimeet/" className="underline">
            메디밋에서 하는 일
          </Link>
        </div>
      </section>
      <section className="chapter" id="experience">
        <h2>함께 일한 곳</h2>
        <div>
          {history.map((c) => (
            <div className="company" key={c.name}>
              <span>{c.dates}</span>
              <strong>{c.name}</strong>
              <span>{c.role}</span>
            </div>
          ))}
          <Link href="/work/" className="underline">
            전체 프로젝트 보기
          </Link>
        </div>
      </section>
    </div>
  );
}
