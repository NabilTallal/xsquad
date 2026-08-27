import "@/styles/globals.css";
import Head from "next/head";

export default function App({ Component, pageProps }) {
    return (<>
        <Head>
            <title> Xsquad Studio </title>
            <link rel="icon" href="/Images/logo.jpg" type="image/jpeg" />
        </Head>
        <Component {...pageProps} />
    </>);
}
