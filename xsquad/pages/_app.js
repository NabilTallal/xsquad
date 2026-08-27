import "@/styles/globals.css";
import Head from "next/head";

export default function App({ Component, pageProps }) {
    return (<>
        <Head>
            <title> Xsquad Studio </title>
            <link rel="icon" href="https://res.cloudinary.com/fvcf72w8/image/upload/v1787859947/logo.jpg" type="image/jpeg" />
        </Head>
        <Component {...pageProps} />
    </>);
}
