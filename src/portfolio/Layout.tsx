import { ReactNode } from "react";
import { NextSeo } from "next-seo";
import Link from "next/link";
import { useRouter } from "next/router";
import { asset, siteUrl } from "@/config/config";

export const links = {
  email: "magicsm23@gmail.com",
  github: "https://github.com/leoPlayground",
  linkedin: "https://www.linkedin.com/in/leoplayground/",
  medimeet: "https://medimeet.co.kr/",
  rx: "https://medimeet.co.kr/solutions/rx-agent/",
};
export function Meta({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  const url = siteUrl + path;
  return (
    <NextSeo
      title={title}
      description={description}
      canonical={url}
      openGraph={{
        url,
        title,
        description,
        locale: "ko_KR",
        type: "website",
        siteName: "Leo Park",
        images: [
          {
            url: siteUrl + "/images/portfolio/share.png",
            width: 1200,
            height: 630,
            alt: "Leo Park · 박성민",
          },
        ],
      }}
    />
  );
}
export function Out({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}{" "}
      <span className="out" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}
export function Layout({ children }: { children: ReactNode }) {
  const router = useRouter();
  return (
    <>
      <a className="skip" href="#main">
        본문 바로가기
      </a>
      <header className="wrap header" id="top">
        <Link href="/" className="brand" aria-label="Leo Park 홈">
          <span aria-hidden="true" />
          leoPlayground
        </Link>
        <nav aria-label="주요 메뉴">
          {Object.entries({ work: "프로젝트", about: "소개" }).map(
            ([path, label]) => (
              <Link
                key={path}
                href={"/" + path + "/"}
                aria-current={
                  router.pathname.split("/")[1] === path ? "page" : undefined
                }
              >
                {label}
              </Link>
            )
          )}
          <a className="contactLink" href="#contact">
            연락처
          </a>
        </nav>
      </header>
      <main id="main">{children}</main>
      <footer id="contact">
        <div className="wrap">
          <div className="contact">
            <h2>이야기 나눠요.</h2>
            <div>
              <p>
                함께 만들고 싶은 제품이 있거나 제 작업이 궁금하다면 편하게 메일
                주세요.
              </p>
              <a className="email" href={"mailto:" + links.email}>
                {links.email} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className="foot">
            <div>
              <Out href={links.github}>GitHub</Out>
              <Out href={links.linkedin}>LinkedIn</Out>
              <Out href={links.medimeet}>Medimeet</Out>
            </div>
            <a href="#top">맨 위로 ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
export function Phone() {
  return (
    <figure className="phone">
      <button
        type="button"
        aria-label="케어톡RX 문진 화면 크게 보기"
        onClick={() =>
          (document.getElementById("zoom") as HTMLDialogElement).showModal()
        }
      >
        <img
          src={asset("caretoc-rx.png")}
          width={864}
          height={1764}
          alt="증상 빈도를 선택하는 케어톡RX 환자용 문진 화면 예시"
        />
      </button>
      <figcaption>
        케어톡RX · 예시 응답{" "}
        <button
          type="button"
          onClick={() =>
            (document.getElementById("zoom") as HTMLDialogElement).showModal()
          }
        >
          크게 보기
        </button>
      </figcaption>
      <dialog
        id="zoom"
        aria-label="케어톡RX 문진 예시"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <form method="dialog">
          케어톡RX 문진 예시 <button>닫기</button>
        </form>
        <img
          src={asset("caretoc-rx.png")}
          width={864}
          height={1764}
          alt="최근 2주 동안의 증상 빈도를 표시한 문진 예시"
        />
      </dialog>
    </figure>
  );
}
