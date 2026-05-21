import { AppProps } from "next/app";
import { DefaultSeo } from "next-seo";
import { GoogleAnalytics } from "@next/third-parties/google";
import SEO from "../next-seo.config";
import "yet-another-react-lightbox/styles.css";

import "../styles/globals.css";

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <DefaultSeo {...SEO} />
      <Component {...pageProps} />
      <GoogleAnalytics gaId="G-SC19DDZJYL" />
    </>
  );
}

export default MyApp;
