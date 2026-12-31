import { Navbar } from "@/components/xavertise/landing/navbar";
import { Hero } from "@/components/xavertise/landing/hero";
import { Overview } from "@/components/xavertise/landing/overview";
import { Modules } from "@/components/xavertise/landing/modules";
import { OpenSource } from "@/components/xavertise/landing/open-source";
import { Footer } from "@/components/xavertise/landing/footer";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Overview />
        <Modules />
        <OpenSource />
      </main>
      <Footer />
    </>
  );
}
