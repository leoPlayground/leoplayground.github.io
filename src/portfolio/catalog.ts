// Only import this module from static page generation. The old profile and
// its full history stay in data.json instead of being sent to each visitor.
import profile from "../../data.json";
const { project, workExperience } = profile;

type Entry = {
  id: number;
  slug: string;
  title: string;
  group: string;
  short: string;
  code: string;
  body: string;
};

const descriptions: Entry[] = [
  {
    id: 11,
    slug: "medimeet",
    title: "메디밋",
    group: "헬스케어",
    short: "기능의학 진료를 시작하는 병원을 위한 서비스",
    code: "M",
    body: "메디밋을 창업해 제품의 방향을 정하고 직접 개발합니다. 의료진이 진료 전에 어떤 정보를 확인하는지, 직원이 환자에게 어떻게 안내하는지 살펴보고 병원마다 필요한 문진과 진료 준비 절차를 제품에 담습니다.",
  },
  {
    id: 12,
    slug: "caretoc",
    title: "케어톡RX",
    group: "헬스케어",
    short: "환자 문진과 의료진 검토, 조제기 연동",
    code: "RX",
    body: "환자는 휴대폰으로 증상과 생활 습관을 기록합니다. 의료진은 진료 전에 답변을 검토하고 환자에게 필요한 안내를 준비합니다. 랩스와이즈넷과 협업해 환자와 의료진, 운영자가 각자 맡은 일을 처리하는 화면과 서버를 설계했습니다.",
  },
  {
    id: 8,
    slug: "incheon-airport",
    title: "인천공항 제2터미널",
    group: "모빌리티",
    short: "공식 주차대행 예약 서비스",
    code: "T2",
    body: "운전자는 출국 일정에 맞춰 차를 맡길 시간을 정합니다. 현장 직원은 같은 시간대에 들어올 차량을 살핍니다. 저는 제2터미널의 공식 주차대행 예약 화면을 개발하고 예약 정보가 현장 운영 시스템에 전달되도록 연동했습니다.",
  },
  {
    id: 6,
    slug: "kps",
    title: "카카오 주차 시스템",
    group: "모빌리티",
    short: "관리자 화면 · 실시간 관제 시스템 · 사전 정산기",
    code: "P",
    body: "카카오모빌리티 주차 사업 부문에서 카카오 주차 시스템(KPS)을 개발했습니다. 관리자는 여러 주차장의 운영 이력을 살피고, 관제 담당자는 지금 들어오고 나가는 차량을 확인합니다. 운전자는 출차 전에 사전 정산기에서 요금을 결제합니다.",
  },
  {
    id: 10,
    slug: "earln",
    title: "Earln",
    group: "물류",
    short: "스마트 빌딩 물류 접수와 배송 상태 관리",
    code: "E",
    body: "건물 이용자는 맡긴 물품이 어디에 있는지 확인하고, 운영자는 여러 건의 물품을 접수하고 처리합니다. 두 사용자가 필요한 정보를 각자의 화면에서 볼 수 있도록 물류 상태와 비용, 알림 기능을 연결했습니다.",
  },
  {
    id: 9,
    slug: "kps-kiosk",
    title: "KPS 사전 정산기",
    group: "모빌리티",
    short: "출차 전 주차 요금 결제와 기기 운영 화면",
    code: "KPS",
    body: "주차장을 나가기 전에 운전자가 직접 주차 요금을 정산하는 기기를 개발했습니다. 운전자가 이용하는 결제 화면과 운영자가 기기 상태를 확인하는 화면을 나눴습니다.",
  },
  {
    id: 7,
    slug: "weather-cat",
    title: "냥씨알림",
    group: "개인 작업",
    short: "iOS·안드로이드 알림 앱 기획과 출시",
    code: "AWC",
    body: "원하는 날과 시간을 정하면 그때 날씨를 알려주는 앱입니다. 개인 프로젝트로 기획하고 개발해 iOS와 안드로이드로 출시했습니다.",
  },
  {
    id: 5,
    slug: "ntb",
    title: "NTB 기술 관계망",
    group: "공공·교육",
    short: "공공기술 간의 관계를 보여주는 탐색 화면",
    code: "NTB",
    body: "기술 정보를 찾는 사람이 하나의 기술에서 연관된 다른 기술을 따라갈 수 있게 관계망을 시각화했습니다. 탐색 중에 어떤 정보를 선택했는지 관리하는 기능도 다뤘습니다.",
  },
  {
    id: 4,
    slug: "hangeulu",
    title: "한그루",
    group: "공공·교육",
    short: "한글 쓰기와 듣기 학습 서비스",
    code: "한",
    body: "한글을 배우는 사람이 직접 글자를 쓰고 소리를 들으며 익히는 화면을 개발했습니다. 콘텐츠를 올리고 관리하는 웹사이트와 배포 후 유지보수도 맡았습니다.",
  },
  {
    id: 3,
    slug: "sellermatch",
    title: "샐러매치",
    group: "커머스",
    short: "B2B 위탁판매 플랫폼 개편과 결제 연동",
    code: "SM",
    body: "위탁판매 플랫폼을 개편하면서 판매자가 쓰는 서비스와 고객 관리 도구를 함께 개발했습니다. 단건 결제와 정기결제를 연동하고 출시 후 운영을 지원했습니다.",
  },
  {
    id: 2,
    slug: "museum",
    title: "어린이박물관",
    group: "공공·교육",
    short: "상설 전시와 연계한 어린이 교육 게임",
    code: "놀이",
    body: "어린이가 전시를 보면서 참여할 수 있는 웹·앱 교육 콘텐츠를 제작했습니다. 게임 진행과 순위 데이터를 연결하고 전시장에 배포한 뒤 유지보수도 맡았습니다.",
  },
  {
    id: 1,
    slug: "dtpia",
    title: "DTPIA",
    group: "커머스",
    short: "모바일 인쇄 주문 서비스",
    code: "D",
    body: "기존 인쇄 주문 서비스를 휴대폰에서 이용할 수 있도록 화면을 다시 구성했습니다. 모바일 웹과 앱에서 입력한 주문 정보를 기존 시스템에 연동했습니다.",
  },
  {
    id: 0,
    slug: "okta",
    title: "세계한인무역협회",
    group: "공공·교육",
    short: "해외 한인 무역인을 위한 사업별 웹사이트",
    code: "OKTA",
    body: "세계한인무역협회의 사업별 웹사이트를 개발했습니다. 다양한 기기에서 쓸 수 있도록 화면을 만들고 사업별 데이터 처리와 운영 기능을 구현했습니다.",
  },
];

export const projects = descriptions.map((item) => {
  const source = project.find((p) => p.id === item.id);
  if (!source) throw Error("Unknown project " + item.slug);
  const year = source.period[0].slice(0, 4);
  const end =
    source.period[1] === "now" ? "현재" : source.period[1].slice(0, 4);
  const years =
    item.slug === "kps"
      ? "2022 – 2025"
      : end && end !== year
      ? year + " – " + end
      : year;
  return { ...item, years, tech: source.techStack || [] };
});
export type Project = (typeof projects)[number];
export type Listing = Omit<Project, "body" | "tech">;
export const items: Listing[] = projects.map(
  ({ id, slug, title, group, short, code, years }) => ({
    id,
    slug,
    title,
    group,
    short,
    code,
    years,
  })
);
export const featured = [
  "medimeet",
  "kps",
  "incheon-airport",
  "caretoc",
  "earln",
].map((slug) => items.find((p) => p.slug === slug)!);
export const companies = workExperience
  .slice()
  .reverse()
  .map((company) => ({
    name: company.name,
    role:
      company.id === 3
        ? "관리자 화면 · 실시간 관제 시스템 · 사전 정산기 개발"
        : company.position,
    dates: company.period
      .map((s) => (s === "now" ? "현재" : s.replace(/\s/g, "")))
      .join(" – "),
  }));
