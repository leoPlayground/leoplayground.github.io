import Link from "next/link";
import Head from "next/head";
export default function Missing() {
  return (
    <div className="wrap sub">
      <Head>
        <title>페이지를 찾을 수 없습니다 | Leo Park</title>
        <meta name="robots" content="noindex" />
      </Head>
      <h1>페이지를 찾을 수 없습니다.</h1>
      <Link className="underline" href="/">
        홈으로 돌아가기
      </Link>
    </div>
  );
}
