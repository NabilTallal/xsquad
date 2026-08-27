// pages/index.js
import Layout from '@/components/Layout';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Reels from '@/components/Reels';
import Team from '@/components/Team';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Location from "@/components/Location";
import FilmStrip from "@/components/Filmstrip";
import FloatingSocial from "@/components/FloatingSocial";
import StatsMarquee from "@/components/StatsMarquee";
import AsSeenInStrip from "@/components/BrandStrip";

export default function Home() {
    return (
        <Layout>
            <Header />
            <Hero />
            <FilmStrip />
            <Reels />
            <Team />
            <StatsMarquee />
            <Location />
            <FloatingSocial />
            <Contact />
            <Footer />
        </Layout>
    );
}