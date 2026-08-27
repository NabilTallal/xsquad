// components/Layout.js
import Head from 'next/head';

export default function Layout({ children, title = 'X SQUAD — Visual Storytelling' }) {
    return (
        <>
            <Head>
                <title>{title}</title>
                <meta name="description" content="X SQUAD — Photography & videography collective. Weddings, events, ads, and visual storytelling." />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.ico" />
            </Head>
            <div className="bg-white text-black min-h-screen">
                {children}
            </div>
        </>
    );
}