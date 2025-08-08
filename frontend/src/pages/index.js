// src/pages/index.js
import Head from "next/head";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Head>
        <title>GAU-GradeView | Home</title>
        <meta
          name="description"
          content="Access your academic records, view grades, and manage your transcripts at Garissa University."
        />
      </Head>
      <main className="bg-gray-50 min-h-screen">
        <Navbar />
        <HeroSection />
        <Footer/>
      </main>
    </>
  );
}
