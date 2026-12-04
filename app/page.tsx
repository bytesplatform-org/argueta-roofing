import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import Preloader from "@/components/Preloader";
import ChatWidget from "@/components/ChatWidget";
import Areas from "@/components/sections/Areas";
import Estimate from "@/components/sections/Estimate";
import Faq from "@/components/sections/Faq";
import Habits from "@/components/sections/Habits";
import Hero from "@/components/sections/Hero";
import OurPromise from "@/components/sections/OurPromise";
import Process from "@/components/sections/Process";
import Reviews from "@/components/sections/Reviews";
import Services from "@/components/sections/Services";
import Work from "@/components/sections/Work";
import { faqs } from "@/lib/content";

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

/** One workday on the roof, 7 AM to 7 PM, top to bottom. */
export default function HomePage() {
  return (
    <>
      <Preloader />
      <Nav />
      <main>
        <Hero />
        <Services />
        <Habits />
        <Process />
        <Work />
        <OurPromise />
        <Reviews />
        <Areas />
        <Faq />
        <Estimate />
      </main>
      <Footer />
      <ChatWidget />
      <Experience />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </>
  );
}
