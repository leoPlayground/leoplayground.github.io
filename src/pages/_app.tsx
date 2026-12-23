import "@/styles/portfolio.css";
import type { AppProps } from "next/app";
import Head from "next/head";
import { Layout } from "@/portfolio/Layout";
import { asset } from "@/config/config";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <Layout>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href={asset("icon.svg")} type="image/svg+xml" />
      </Head>
      <Component {...pageProps} />
    </Layout>
  );
}
