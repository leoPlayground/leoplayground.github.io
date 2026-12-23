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
        title="소개 | Leo Park"
        description="모빌리티 운영 시스템을 개발하고 메디밋을 창업하기까지, 박성민의 일 이야기입니다."
        path="/about/"
      />
      <p className="category">박성민 · Leo Park</p>
      <h1>
        주차 예약 화면을 만들던 제가
        <br />
        요즘은 병원 문진표를 봅니다.
      </h1>
      <section className="chapter">
        <h2>
          차를 맡기는 사람과
          <br />
          차를 받는 사람
        </h2>
        <div>
          <p>
            인천공항 제2터미널의 공식 주차대행 예약 화면을 개발했습니다. 당시
            하루 평균 600명 이상이 이 서비스로 예약했습니다.
          </p>
          <p>
            운전자는 비행기 출발 시간에 맞춰 차를 맡길 수 있는지 궁금합니다.
            현장 직원은 같은 시간대에 몇 대가 들어오는지, 어떤 차가 이미
            도착했는지 확인해야 하죠.
          </p>
          <p>
            카카오 주차 시스템에서는 관리자 화면과 실시간 관제 시스템, 운전자가
            출차 전에 요금을 내는 사전 정산기를 개발했습니다. 같은 차량이라도
            누가 언제 보느냐에 따라 필요한 정보가 달랐어요.
          </p>
          <Link href="/work/kps/" className="underline">
            카카오 주차 시스템 보기
          </Link>
        </div>
      </section>
      <section className="chapter">
        <h2>
          문진표를 쓰는 사람과
          <br />
          답변을 읽는 사람
        </h2>
        <div>
          <p>
            2025년 메디밋을 창업했습니다. 지금은 병·의원이 기능의학을 진료에
            활용하도록 돕는 제품을 기획하고 개발합니다.
          </p>
          <p>
            예를 들어 문진표에서 증상이 ‘가끔 있다’고 답할 때 사람마다 떠올리는
            횟수가 다릅니다. 그래서 케어톡RX 문진표에는 ‘가끔 있다’ 아래에
            ‘1~6일’을 함께 표시합니다.
          </p>
          <p>
            문진표를 쓴 환자와 답변을 읽는 의료진이 같은 기준으로 이야기할 수
            있도록, 두 사람이 보는 화면을 함께 살핍니다.
          </p>
          <Link href="/work/caretoc/" className="underline">
            케어톡RX 보기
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
        </div>
      </section>
      <section className="chapter">
        <h2>주로 쓰는 기술</h2>
        <div>
          <p>
            웹은 React와 Next.js, Vue와 Nuxt.js로 개발합니다. 서버와 데이터
            작업에는 Node.js, FastAPI, MySQL, PostgreSQL을 사용합니다.
          </p>
          <p>
            모바일 앱에는 Flutter를, 병원 시스템과 조제기를 연결하는 데스크톱
            프로그램에는 Electron을 썼습니다.
          </p>
          <Link href="/work/" className="underline">
            전체 프로젝트 보기
          </Link>
        </div>
      </section>
    </div>
  );
}
